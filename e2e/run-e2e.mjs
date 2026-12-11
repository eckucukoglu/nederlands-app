import fs from 'node:fs';
import path from 'node:path';
import { CONFIG, E2E_DIR } from './config.mjs';
import { resolveServer } from './lib/server.mjs';
import { launchBrowser } from './lib/browser.mjs';
import { writeReports } from './lib/reporter.mjs';
import { tier1Tests } from './tiers/tier1-coverage.mjs';
import { tier2Tests } from './tiers/tier2-boundaries.mjs';
import { tier3Tests } from './tiers/tier3-combos.mjs';
import { tier4Tests } from './tiers/tier4-scenarios.mjs';

function parseArgs(argv) {
  const opts = {
    tier: 'all',
    filter: null,
    baseUrl: null,
    browser: CONFIG.defaultBrowser || 'chromium',
    serveBuild: false,
    startDev: false,
    headless: true,
    list: false
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--list') opts.list = true;
    else if (arg === '--serve-build') opts.serveBuild = true;
    else if (arg === '--start-dev') opts.startDev = true;
    else if (arg.startsWith('--tier=')) opts.tier = arg.slice('--tier='.length);
    else if (arg === '--tier' && argv[i + 1]) opts.tier = argv[++i];
    else if (arg.startsWith('--filter=')) opts.filter = arg.slice('--filter='.length);
    else if (arg === '--filter' && argv[i + 1]) opts.filter = argv[++i];
    else if (arg.startsWith('--base-url=')) opts.baseUrl = arg.slice('--base-url='.length);
    else if (arg === '--base-url' && argv[i + 1]) opts.baseUrl = argv[++i];
    else if (arg.startsWith('--browser=')) opts.browser = arg.slice('--browser='.length).toLowerCase().trim();
    else if (arg === '--browser' && argv[i + 1]) opts.browser = argv[++i].toLowerCase().trim();
    else if (arg.startsWith('--headless=')) opts.headless = arg.slice('--headless='.length) !== 'false';
  }
  return opts;
}

function collectMjsFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'results') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectMjsFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.mjs')) out.push(full);
  }
  return out;
}

function extractBalanced(str, openIdx, openChar, closeChar) {
  if (str[openIdx] !== openChar) return null;
  let depth = 0;
  let quote = null;
  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch;
      continue;
    }
    if (ch === openChar) depth++;
    else if (ch === closeChar) {
      depth--;
      if (depth === 0) {
        return { inner: str.slice(openIdx + 1, i), endIdx: i };
      }
    }
  }
  return null;
}

function splitTopLevel(str, sep = ',') {
  const out = [];
  let depthParen = 0;
  let depthBrace = 0;
  let depthBracket = 0;
  let quote = null;
  let start = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === '(') depthParen++;
    else if (ch === ')') depthParen--;
    else if (ch === '{') depthBrace++;
    else if (ch === '}') depthBrace--;
    else if (ch === '[') depthBracket++;
    else if (ch === ']') depthBracket--;
    else if (ch === sep && depthParen === 0 && depthBrace === 0 && depthBracket === 0) {
      out.push(str.slice(start, i));
      start = i + 1;
    }
  }
  out.push(str.slice(start));
  return out;
}

function findTopLevelChar(str, target) {
  let depthParen = 0;
  let depthBrace = 0;
  let depthBracket = 0;
  let quote = null;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === '(') depthParen++;
    else if (ch === ')') depthParen--;
    else if (ch === '{') depthBrace++;
    else if (ch === '}') depthBrace--;
    else if (ch === '[') depthBracket++;
    else if (ch === ']') depthBracket--;
    else if (ch === target && depthParen === 0 && depthBrace === 0 && depthBracket === 0) {
      return i;
    }
  }
  return -1;
}

function isPlainStringLiteral(expr) {
  const s = (expr || '').trim();
  if (/^(['"])(?:\\.|(?!\1)[^\\\n])*\1$/.test(s)) return true;
  if (/^`(?:\\.|[^`\\$]|\$(?!\{))*`$/.test(s)) return true;
  return false;
}

function runOpaqueBoxStaticGuard() {
  const files = collectMjsFiles(E2E_DIR);
  const srcToken = 's' + 'rc';
  const forbiddenSegment = ['..', srcToken].join('/');
  const srcSegmentRe = new RegExp(`(?:^|/)${srcToken}(?:/|$)`);
  const forbiddenLitRe = new RegExp(`\\.\\.[/\\\\]${srcToken}(?:[/\\\\]|$)|[/\\\\]${srcToken}[/\\\\]`);

  const importStmtRe = /(?:import\s+(?:[^'"`\n]*\s+from\s+)?|import\s*\(|require\s*\()\s*(['"`])([^'"`]+)\1/g;
  const newUrlLitRe = /new\s+URL\s*\(\s*(['"`])([^'"`]+)\1/g;
  const dynamicImportRe = /\bimport\s*\(/g;
  const dynamicRequireRe = /\brequire\s*\(/g;
  const dynamicUrlRe = /\bnew\s+URL\s*\(/g;

  const fsReadList = 'readFileSync|readFile|open|openSync|createReadStream';
  const fsReadNames = new Set(['readFileSync', 'readFile', 'open', 'openSync', 'createReadStream']);
  const pathFnNames = new Set(['join', 'resolve']);
  const fsModuleSpec = '(?:node:)?fs(?:\\/promises)?';
  const pathModuleSpec = '(?:node:)?path';

  const promisesLit = `(?:'promises'|"promises"|\`promises\`|'default'|"default"|\`default\`)`;
  const promisesSuffix = `(?:\\s*(?:\\?\\.)?\\s*(?:\\.(?:promises|default)(?![\\w$])|\\[\\s*${promisesLit}\\s*\\]))*`;
  const readMethodBracketLit = `(?:'(?:${fsReadList})'|"(?:${fsReadList})"|\`(?:${fsReadList})\`)`;

  const srcArgLitRe = new RegExp(`(['"\`])${srcToken}\\1`);
  const createRequireToken = ['create', 'Require'].join('');
  const createRequireRe = new RegExp(`\\b${createRequireToken}\\b`);
  const getBuiltinToken = ['getBuiltin', 'Module'].join('');
  const getBuiltinRe = new RegExp(`\\b${getBuiltinToken}\\b`);
  const nodeModuleRe = new RegExp(`(['"\`])(?:node:)?${['mod', 'ule'].join('')}\\1`);
  const identRe = /^[A-Za-z_$][\w$]*$/;
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const hasSrcPathArg = (rawArgs) => {
    const normArgs = rawArgs.replace(/\\/g, '/');
    if (normArgs.includes(forbiddenSegment) || srcArgLitRe.test(rawArgs)) return true;
    const litRe = /(['"`])([^'"`\n]+)\1/g;
    let lm;
    while ((lm = litRe.exec(normArgs)) !== null) {
      if (srcSegmentRe.test(lm[2])) return true;
    }
    return false;
  };

  const normalizeDestructuredKey = (rawKey) => {
    const trimmed = (rawKey || '').trim();
    const computedMatch = trimmed.match(/^\[\s*(['"`])([^'"`]+)\1\s*\]$/);
    if (computedMatch) return computedMatch[2];
    return trimmed.replace(/^(['"`])([^'"`]+)\1$/, '$2');
  };

  const stripDefaultExpr = (rawVal) => {
    const eqIdx = findTopLevelChar(rawVal, '=');
    return (eqIdx === -1 ? rawVal : rawVal.slice(0, eqIdx)).trim();
  };

  const collectDestructuredAliases = (patternInner, readAliases, moduleAliases, targetSetForKey = null) => {
    let changed = false;
    for (const rawEntry of splitTopLevel(patternInner, ',')) {
      const entry = rawEntry.trim();
      if (!entry) continue;
      if (entry.startsWith('...')) {
        const restName = entry.slice(3).trim();
        if (identRe.test(restName) && !moduleAliases.has(restName)) {
          moduleAliases.add(restName);
          changed = true;
        }
        continue;
      }
      const colonIdx = findTopLevelChar(entry, ':');
      if (colonIdx === -1) {
        const localIdent = stripDefaultExpr(entry);
        if (!identRe.test(localIdent)) continue;
        if (targetSetForKey) {
          if (targetSetForKey.has(localIdent) && !readAliases.has(localIdent)) {
            readAliases.add(localIdent);
            changed = true;
          } else if (localIdent === 'default' && !moduleAliases.has(localIdent)) {
            moduleAliases.add(localIdent);
            changed = true;
          }
        } else {
          if (fsReadNames.has(localIdent) && !readAliases.has(localIdent)) {
            readAliases.add(localIdent);
            changed = true;
          } else if ((localIdent === 'promises' || localIdent === 'default') && !moduleAliases.has(localIdent)) {
            moduleAliases.add(localIdent);
            changed = true;
          }
        }
      } else {
        const key = normalizeDestructuredKey(entry.slice(0, colonIdx));
        const rawVal = entry.slice(colonIdx + 1).trim();
        if (rawVal.startsWith('{')) {
          const bal = extractBalanced(rawVal, 0, '{', '}');
          const allowNested = targetSetForKey ? key === 'default' : (key === 'promises' || key === 'default');
          if (bal && allowNested) {
            if (collectDestructuredAliases(bal.inner, readAliases, moduleAliases, targetSetForKey)) {
              changed = true;
            }
          }
        } else {
          const localIdent = stripDefaultExpr(rawVal);
          if (!identRe.test(localIdent)) continue;
          if (targetSetForKey) {
            if (targetSetForKey.has(key) && !readAliases.has(localIdent)) {
              readAliases.add(localIdent);
              changed = true;
            } else if (key === 'default' && !moduleAliases.has(localIdent)) {
              moduleAliases.add(localIdent);
              changed = true;
            }
          } else {
            if (fsReadNames.has(key) && !readAliases.has(localIdent)) {
              readAliases.add(localIdent);
              changed = true;
            } else if ((key === 'promises' || key === 'default') && !moduleAliases.has(localIdent)) {
              moduleAliases.add(localIdent);
              changed = true;
            }
          }
        }
      }
    }
    return changed;
  };

  const violations = [];

  for (const filePath of files) {
    const relPath = path.relative(E2E_DIR, filePath);
    const relNorm = relPath.replace(/\\/g, '/');
    const isPlaywrightLoader = relNorm === 'lib/playwright-loader.mjs';
    const content = fs.readFileSync(filePath, 'utf8');

    let concatCollapsed = content;
    for (let pass = 0; pass < 6; pass++) {
      const next = concatCollapsed.replace(
        /(['"])((?:\\.|(?!\1)[^\\\n])*)\1\s*\+\s*(['"])((?:\\.|(?!\3)[^\\\n])*)\3/g,
        (_, q1, a, _q2, b) => `${q1}${a}${b}${q1}`
      );
      if (next === concatCollapsed) break;
      concatCollapsed = next;
    }
    const variants = concatCollapsed === content ? [content] : [content, concatCollapsed];

    for (const text of variants) {
      let match;
      importStmtRe.lastIndex = 0;
      while ((match = importStmtRe.exec(text)) !== null) {
        const spec = match[2].replace(/\\/g, '/');
        if (spec.includes(forbiddenSegment) || srcSegmentRe.test(spec)) {
          violations.push(`${relPath} imports "${match[2]}"`);
        }
      }

      newUrlLitRe.lastIndex = 0;
      while ((match = newUrlLitRe.exec(text)) !== null) {
        const spec = match[2].replace(/\\/g, '/');
        if (spec.includes(forbiddenSegment) || srcSegmentRe.test(spec)) {
          violations.push(`${relPath} resolves URL "${match[2]}"`);
        }
      }

      if (!isPlaywrightLoader) {
        if (createRequireRe.test(text)) {
          violations.push(`${relPath} uses disallowed ${createRequireToken}`);
        }
        if (nodeModuleRe.test(text)) {
          violations.push(`${relPath} imports disallowed node module loader`);
        }
      }
      if (getBuiltinRe.test(text)) {
        violations.push(`${relPath} uses disallowed ${getBuiltinToken}`);
      }
    }

    let dynMatch;
    dynamicImportRe.lastIndex = 0;
    while ((dynMatch = dynamicImportRe.exec(content)) !== null) {
      const openIdx = dynMatch.index + dynMatch[0].length - 1;
      const bal = extractBalanced(content, openIdx, '(', ')');
      if (!bal) continue;
      const arg = bal.inner.trim();
      if (!isPlainStringLiteral(arg)) {
        violations.push(`${relPath} uses disallowed dynamic module loader (${arg})`);
      }
    }

    dynamicRequireRe.lastIndex = 0;
    while ((dynMatch = dynamicRequireRe.exec(content)) !== null) {
      const openIdx = dynMatch.index + dynMatch[0].length - 1;
      const bal = extractBalanced(content, openIdx, '(', ')');
      if (!bal) continue;
      const arg = bal.inner.trim();
      const isAllowedLoaderRequire = isPlaywrightLoader && (arg === 'candidate' || arg === 'pkgName');
      if (!isPlainStringLiteral(arg) && !isAllowedLoaderRequire) {
        violations.push(`${relPath} uses disallowed dynamic module-require: ${arg}`);
      }
    }

    dynamicUrlRe.lastIndex = 0;
    while ((dynMatch = dynamicUrlRe.exec(content)) !== null) {
      const openIdx = dynMatch.index + dynMatch[0].length - 1;
      const bal = extractBalanced(content, openIdx, '(', ')');
      if (!bal) continue;
      const parts = splitTopLevel(bal.inner, ',');
      const arg = (parts[0] || '').trim();
      const baseArg = (parts[1] || '').trim();
      const isAllowedBrowserOrigin = relNorm === 'lib/browser.mjs' && arg === 'baseUrl' && !baseArg;
      const baseOk = !baseArg || isPlainStringLiteral(baseArg) || baseArg === 'import.meta.url';
      if ((!isPlainStringLiteral(arg) || !baseOk || hasSrcPathArg(bal.inner)) && !isAllowedBrowserOrigin) {
        violations.push(`${relPath} uses disallowed dynamic URL(${bal.inner.trim()})`);
      }
    }

    const fsModuleAliases = new Set(['fs', 'fsp']);
    const pathModuleAliases = new Set(['path']);
    const readAliases = new Set();
    const pathFnAliases = new Set();
    const reflectFnAliases = new Set();

    const reflectDestructRe = /(?:const|let|var)?\s*\{/g;
    const reflectRhsRe = /^\s*=\s*(?<![\w$])(Reflect|Object)(?![\w$])/;
    const reflectPropRe = /(?:(?:const|let|var)\s+(?<lhs1>[A-Za-z_$][\w$]*)|(?:^|[;\n},])\s*(?<lhs2>[A-Za-z_$][\w$]*))\s*=\s*(?:Reflect(?:\s*\?\.)?\s*(?:\.\s*(?:get|apply)(?![\w$])|\[\s*(?<rq>['"`])(?:get|apply)\k<rq>\s*\])|Object(?:\s*\?\.)?\s*(?:\.\s*getOwnPropertyDescriptors?(?![\w$])|\[\s*(?<oq>['"`])getOwnPropertyDescriptors?\k<oq>\s*\]))(?!\s*(?:\?\.|[.\[(]))/g;

    for (const scanText of variants) {
      let rm;
      reflectDestructRe.lastIndex = 0;
      while ((rm = reflectDestructRe.exec(scanText)) !== null) {
        const openBraceIdx = rm.index + rm[0].length - 1;
        const bal = extractBalanced(scanText, openBraceIdx, '{', '}');
        if (!bal) continue;
        const rhsMatch = scanText.slice(bal.endIdx + 1).match(reflectRhsRe);
        if (!rhsMatch) continue;
        const targetObj = rhsMatch[1];
        for (const spec of splitTopLevel(bal.inner, ',')) {
          const ci = findTopLevelChar(spec, ':');
          const k = normalizeDestructuredKey(ci === -1 ? spec : spec.slice(0, ci));
          const v = stripDefaultExpr(ci === -1 ? spec : spec.slice(ci + 1));
          if (v && identRe.test(v) && ((targetObj === 'Reflect' && (k === 'get' || k === 'apply')) || (targetObj === 'Object' && (k === 'getOwnPropertyDescriptor' || k === 'getOwnPropertyDescriptors')))) {
            reflectFnAliases.add(v);
          }
        }
      }

      reflectPropRe.lastIndex = 0;
      while ((rm = reflectPropRe.exec(scanText)) !== null) {
        const lhs = rm.groups?.lhs1 || rm.groups?.lhs2;
        if (lhs && identRe.test(lhs)) reflectFnAliases.add(lhs);
      }
    }

    const fsImportRe = new RegExp(`\\bimport\\s+([^;'"\`\\n]+?)\\s+from\\s*(['"\`])${fsModuleSpec}\\2`, 'g');
    const pathImportRe = new RegExp(`\\bimport\\s+([^;'"\`\\n]+?)\\s+from\\s*(['"\`])${pathModuleSpec}\\2`, 'g');

    const fsSourceAssignRe = new RegExp(
      `(?:(?:const|let|var)\\s+(?<lhs1>[A-Za-z_$][\\w$]*)|(?:^|[;\\n},])\\s*(?<lhs2>[A-Za-z_$][\\w$]*))\\s*=\\s*\\(?\\s*(?:await\\s+import|require)\\s*\\(\\s*(?<sq>['"\`])${fsModuleSpec}\\k<sq>\\s*\\)\\s*\\)?${promisesSuffix}(?:\\s*(?:\\?\\.)?\\s*(?:\\.(?<mDot>${fsReadList})(?![\\w$])|\\[\\s*(?<mq>['"\`])(?<mBr>${fsReadList})\\k<mq>\\s*\\]))?(?:\\s*(?:\\?\\.)?\\s*\\.\\s*bind\\s*\\([^)]*\\))?(?!\\s*(?:\\?\\.|[.\\[(]))`,
      'g'
    );
    const pathSourceAssignRe = new RegExp(
      `(?:(?:const|let|var)\\s+(?<lhs1>[A-Za-z_$][\\w$]*)|(?:^|[;\\n},])\\s*(?<lhs2>[A-Za-z_$][\\w$]*))\\s*=\\s*\\(?\\s*(?:await\\s+import|require)\\s*\\(\\s*(?<sq>['"\`])${pathModuleSpec}\\k<sq>\\s*\\)\\s*\\)?(?:\\s*(?:\\?\\.)?\\s*(?:\\.default(?![\\w$])|\\[\\s*(?<pq>['"\`])default\\k<pq>\\s*\\]))*(?!\\s*(?:\\?\\.|[.\\[(]))`,
      'g'
    );
    const rhsFsSourceRe = new RegExp(
      `^\\s*=\\s*\\(?\\s*(?:await\\s+import|require)\\s*\\(\\s*(?<sq>['"\`])${fsModuleSpec}\\k<sq>\\s*\\)\\s*\\)?${promisesSuffix}(?!\\s*(?:\\?\\.|[.\\[(]))`
    );
    const rhsPathSourceRe = new RegExp(
      `^\\s*=\\s*\\(?\\s*(?:await\\s+import|require)\\s*\\(\\s*(?<sq>['"\`])${pathModuleSpec}\\k<sq>\\s*\\)\\s*\\)?(?:\\s*(?:\\?\\.)?\\s*(?:\\.default(?![\\w$])|\\[\\s*(?<pq>['"\`])default\\k<pq>\\s*\\]))*(?!\\s*(?:\\?\\.|[.\\[(]))`
    );

    for (const scanText of variants) {
      let impMatch;
      fsImportRe.lastIndex = 0;
      while ((impMatch = fsImportRe.exec(scanText)) !== null) {
        const clause = impMatch[1].trim();
        const starMatch = clause.match(/^\*\s+as\s+([A-Za-z_$][\w$]*)$/);
        if (starMatch) {
          fsModuleAliases.add(starMatch[1]);
          continue;
        }
        const braceIdx = clause.indexOf('{');
        if (braceIdx !== -1) {
          const defaultPart = clause.slice(0, braceIdx).replace(/,/, '').trim();
          if (identRe.test(defaultPart)) fsModuleAliases.add(defaultPart);
          const bal = extractBalanced(clause, braceIdx, '{', '}');
          if (bal) {
            for (const spec of splitTopLevel(bal.inner, ',')) {
              const parts = spec.trim().split(/\s+as\s+/);
              const orig = normalizeDestructuredKey(parts[0]);
              const local = (parts[1] || parts[0])?.trim();
              if (!orig || !local || !identRe.test(local)) continue;
              if (fsReadNames.has(orig)) readAliases.add(local);
              else if (orig === 'promises' || orig === 'default') fsModuleAliases.add(local);
            }
          }
        } else if (identRe.test(clause)) {
          fsModuleAliases.add(clause);
        }
      }

      pathImportRe.lastIndex = 0;
      while ((impMatch = pathImportRe.exec(scanText)) !== null) {
        const clause = impMatch[1].trim();
        const starMatch = clause.match(/^\*\s+as\s+([A-Za-z_$][\w$]*)$/);
        if (starMatch) {
          pathModuleAliases.add(starMatch[1]);
          continue;
        }
        const braceIdx = clause.indexOf('{');
        if (braceIdx !== -1) {
          const defaultPart = clause.slice(0, braceIdx).replace(/,/, '').trim();
          if (identRe.test(defaultPart)) pathModuleAliases.add(defaultPart);
          const bal = extractBalanced(clause, braceIdx, '{', '}');
          if (bal) {
            for (const spec of splitTopLevel(bal.inner, ',')) {
              const parts = spec.trim().split(/\s+as\s+/);
              const orig = normalizeDestructuredKey(parts[0]);
              const local = (parts[1] || parts[0])?.trim();
              if (!orig || !local || !identRe.test(local)) continue;
              if (pathFnNames.has(orig)) pathFnAliases.add(local);
              else if (orig === 'default') pathModuleAliases.add(local);
            }
          }
        } else if (identRe.test(clause)) {
          pathModuleAliases.add(clause);
        }
      }

      fsSourceAssignRe.lastIndex = 0;
      while ((impMatch = fsSourceAssignRe.exec(scanText)) !== null) {
        const lhs = impMatch.groups?.lhs1 || impMatch.groups?.lhs2;
        const method = impMatch.groups?.mDot || impMatch.groups?.mBr;
        if (lhs && identRe.test(lhs)) {
          if (method && fsReadNames.has(method)) readAliases.add(lhs);
          else fsModuleAliases.add(lhs);
        }
      }

      pathSourceAssignRe.lastIndex = 0;
      while ((impMatch = pathSourceAssignRe.exec(scanText)) !== null) {
        const lhs = impMatch.groups?.lhs1 || impMatch.groups?.lhs2;
        if (lhs && identRe.test(lhs)) pathModuleAliases.add(lhs);
      }

      const fsSourceDestructPrefixRe = /(?:const|let|var)?\s*\{/g;
      let dm;
      while ((dm = fsSourceDestructPrefixRe.exec(scanText)) !== null) {
        const openBraceIdx = dm.index + dm[0].length - 1;
        const bal = extractBalanced(scanText, openBraceIdx, '{', '}');
        if (!bal) continue;
        const afterBrace = scanText.slice(bal.endIdx + 1);
        if (rhsFsSourceRe.test(afterBrace)) {
          collectDestructuredAliases(bal.inner, readAliases, fsModuleAliases);
        }
        if (rhsPathSourceRe.test(afterBrace)) {
          collectDestructuredAliases(bal.inner, pathFnAliases, pathModuleAliases, pathFnNames);
        }
      }
    }

    let changed = true;
    while (changed) {
      changed = false;
      for (const scanText of variants) {
        for (const aliasName of [...fsModuleAliases]) {
          const esc = escRe(aliasName);

          const chainRe = new RegExp(
            `(?:(?:const|let|var)\\s+(?<lhs1>[A-Za-z_$][\\w$]*)|(?:^|[;\\n},])\\s*(?<lhs2>[A-Za-z_$][\\w$]*))\\s*=\\s*(?<![\\w$])${esc}(?![\\w$])${promisesSuffix}(?!\\s*(?:\\?\\.|[.\\[(]))`,
            'g'
          );
          let cm;
          while ((cm = chainRe.exec(scanText)) !== null) {
            const target = cm.groups?.lhs1 || cm.groups?.lhs2;
            if (target && !fsModuleAliases.has(target)) {
              fsModuleAliases.add(target);
              changed = true;
            }
          }

          const methodAssignRe = new RegExp(
            `(?:(?:const|let|var)\\s+(?<lhs1>[A-Za-z_$][\\w$]*)|(?:^|[;\\n},])\\s*(?<lhs2>[A-Za-z_$][\\w$]*))\\s*=\\s*(?<![\\w$])${esc}(?![\\w$])${promisesSuffix}\\s*(?:\\?\\.)?\\s*(?:\\.(?<mDot>${fsReadList})(?![\\w$])|\\[\\s*(?<mq>['"\`])(?<mBr>${fsReadList})\\k<mq>\\s*\\])(?:\\s*(?:\\?\\.)?\\s*\\.\\s*bind\\s*\\([^)]*\\))?(?!\\s*(?:\\?\\.|[.\\[(]))`,
            'g'
          );
          while ((cm = methodAssignRe.exec(scanText)) !== null) {
            const target = cm.groups?.lhs1 || cm.groups?.lhs2;
            const method = cm.groups?.mDot || cm.groups?.mBr;
            if (target && method && fsReadNames.has(method) && !readAliases.has(target)) {
              readAliases.add(target);
              changed = true;
            }
          }

          const destructBraceRe = /(?:const|let|var)?\s*\{/g;
          const rhsAliasRe = new RegExp(
            `^\\s*=\\s*(?<![\\w$])${esc}(?![\\w$])${promisesSuffix}(?!\\s*(?:\\?\\.|[.\\[(]))`
          );
          while ((cm = destructBraceRe.exec(scanText)) !== null) {
            const openBraceIdx = cm.index + cm[0].length - 1;
            const bal = extractBalanced(scanText, openBraceIdx, '{', '}');
            if (!bal) continue;
            const afterBrace = scanText.slice(bal.endIdx + 1);
            if (rhsAliasRe.test(afterBrace)) {
              if (collectDestructuredAliases(bal.inner, readAliases, fsModuleAliases)) {
                changed = true;
              }
            }
          }
        }

        for (const rAlias of [...readAliases]) {
          const escR = escRe(rAlias);
          const rChainRe = new RegExp(
            `(?:(?:const|let|var)\\s+(?<lhs1>[A-Za-z_$][\\w$]*)|(?:^|[;\\n},])\\s*(?<lhs2>[A-Za-z_$][\\w$]*))\\s*=\\s*(?<![.\\w$])${escR}(?![\\w$])(?:\\s*(?:\\?\\.)?\\s*\\.\\s*bind\\s*\\([^)]*\\))?(?!\\s*(?:\\?\\.|[.\\[(]))`,
            'g'
          );
          let rm;
          while ((rm = rChainRe.exec(scanText)) !== null) {
            const target = rm.groups?.lhs1 || rm.groups?.lhs2;
            if (target && !readAliases.has(target)) {
              readAliases.add(target);
              changed = true;
            }
          }
        }

        for (const pAlias of [...pathModuleAliases]) {
          const escP = escRe(pAlias);
          const pChainRe = new RegExp(
            `(?:(?:const|let|var)\\s+(?<lhs1>[A-Za-z_$][\\w$]*)|(?:^|[;\\n},])\\s*(?<lhs2>[A-Za-z_$][\\w$]*))\\s*=\\s*(?<![\\w$])${escP}(?![\\w$])(?:\\s*(?:\\?\\.)?\\s*(?:\\.default(?![\\w$])|\\[\\s*(?<pq>['"\`])default\\k<pq>\\s*\\]))*(?!\\s*(?:\\?\\.|[.\\[(]))`,
            'g'
          );
          let pm;
          while ((pm = pChainRe.exec(scanText)) !== null) {
            const target = pm.groups?.lhs1 || pm.groups?.lhs2;
            if (target && !pathModuleAliases.has(target)) {
              pathModuleAliases.add(target);
              changed = true;
            }
          }

          const pDestructBraceRe = /(?:const|let|var)?\s*\{/g;
          const rhsPathAliasRe = new RegExp(
            `^\\s*=\\s*(?<![\\w$])${escP}(?![\\w$])(?:\\s*(?:\\?\\.)?\\s*(?:\\.default(?![\\w$])|\\[\\s*(?<pq>['"\`])default\\k<pq>\\s*\\]))*(?!\\s*(?:\\?\\.|[.\\[(]))`
          );
          while ((pm = pDestructBraceRe.exec(scanText)) !== null) {
            const openBraceIdx = pm.index + pm[0].length - 1;
            const bal = extractBalanced(scanText, openBraceIdx, '{', '}');
            if (!bal) continue;
            if (rhsPathAliasRe.test(scanText.slice(bal.endIdx + 1))) {
              if (collectDestructuredAliases(bal.inner, pathFnAliases, pathModuleAliases, pathFnNames)) {
                changed = true;
              }
            }
          }
        }
      }
    }

    const fsObjPattern = [...fsModuleAliases].map(escRe).join('|');
    const pathObjPattern = [...pathModuleAliases].map(escRe).join('|');

    const fsOrPathCallRe = new RegExp(
      `(?:(?<![\\w$])(?:${fsObjPattern})(?![\\w$])${promisesSuffix}\\s*(?:\\?\\.)?\\s*\\.\\s*\\w+|(?<![.\\w$])(?:readFileSync|readFile|existsSync|statSync|readdirSync)(?![\\w$])|(?<![\\w$])(?:${pathObjPattern})(?![\\w$])\\s*(?:\\?\\.)?\\s*\\.\\s*(?:join|resolve)(?![\\w$]))\\s*(?:\\?\\.)?\\(`,
      'g'
    );
    const fsOrPathBracketCallRe = new RegExp(
      `(?<![\\w$])(?:(?:${fsObjPattern})(?![\\w$])${promisesSuffix}|(?:${pathObjPattern})(?![\\w$]))\\s*(?:\\?\\.)?\\s*\\[\\s*(?<bq>['"\`])\\w+\\k<bq>\\s*\\]\\s*(?:\\?\\.)?\\(`,
      'g'
    );

    const fsReadDotCallRe = new RegExp(
      `(?:(?<![\\w$])(?:${fsObjPattern})(?![\\w$])${promisesSuffix}\\s*(?:\\?\\.)?\\s*\\.\\s*(?:${fsReadList})(?![\\w$])|(?<![.\\w$])(?:readFileSync|readFile|openSync|createReadStream)(?![\\w$]))(?:\\s*(?:\\?\\.)?\\s*\\.\\s*(?<invoke>call|apply|bind)(?![\\w$]))?\\s*(?:\\?\\.)?\\(`,
      'g'
    );
    const fsReadBracketCallRe = new RegExp(
      `(?<![\\w$])(?:${fsObjPattern})(?![\\w$])${promisesSuffix}\\s*(?:\\?\\.)?\\s*\\[\\s*${readMethodBracketLit}\\s*\\](?:\\s*(?:\\?\\.)?\\s*\\.\\s*(?<invoke>call|apply|bind)(?![\\w$]))?\\s*(?:\\?\\.)?\\(`,
      'g'
    );
    const fsParenCallRe = new RegExp(
      `(?:\\(|,\\s*)(?:${fsObjPattern})(?![\\w$])${promisesSuffix}\\s*(?:\\?\\.)?\\s*(?:\\.\\s*(?:${fsReadList})(?![\\w$])|\\[\\s*${readMethodBracketLit}\\s*\\])(?:\\s*(?:\\?\\.)?\\s*\\.\\s*(?<invoke>call|apply|bind)(?![\\w$]))?\\s*\\)\\s*(?:\\?\\.)?\\(`,
      'g'
    );

    const reflectHeadParts = [
      `(?<![\\w$])Reflect(?:\\s*\\?\\.)?\\s*(?:\\.\\s*(?:get|apply)(?![\\w$])|\\[\\s*(?<rq>['"\`])(?:get|apply)\\k<rq>\\s*\\])`,
      `(?<![\\w$])Object(?:\\s*\\?\\.)?\\s*(?:\\.\\s*getOwnPropertyDescriptors?(?![\\w$])|\\[\\s*(?<oq>['"\`])getOwnPropertyDescriptors?\\k<oq>\\s*\\])`
    ];
    if (reflectFnAliases.size > 0) {
      reflectHeadParts.push(`(?<![.\\w$])(?:${[...reflectFnAliases].map(escRe).join('|')})(?![\\w$])`);
    }
    const reflectGetCallRe = new RegExp(`(?:${reflectHeadParts.join('|')})\\s*(?:\\?\\.)?\\(`, 'g');
    const fsTargetParts = [`(?<![\\w$])(?:${fsObjPattern})(?![\\w$])`];
    if (readAliases.size > 0) {
      fsTargetParts.push(`(?<![.\\w$])(?:${[...readAliases].map(escRe).join('|')})(?![\\w$])`);
    }
    const fsRootArgRe = new RegExp(fsTargetParts.join('|'));
    const directFsImportArgRe = new RegExp(`(?:await\\s+import|require)\\s*\\(\\s*(['"\`])${fsModuleSpec}\\1\\s*\\)`);

    for (const scanText of variants) {
      for (const re of [fsOrPathCallRe, fsOrPathBracketCallRe]) {
        re.lastIndex = 0;
        let m;
        while ((m = re.exec(scanText)) !== null) {
          const openIdx = m.index + m[0].length - 1;
          const bal = extractBalanced(scanText, openIdx, '(', ')');
          if (!bal) continue;
          if (hasSrcPathArg(bal.inner)) {
            violations.push(`${relPath} accesses ${srcToken}/ via fs/path: ${scanText.slice(m.index, bal.endIdx + 1).slice(0, 80)}`);
          }
        }
      }

      for (const pf of pathFnAliases) {
        const escPf = escRe(pf);
        const pfRe = new RegExp(`(?<![.\\w$])${escPf}(?![\\w$])\\s*(?:\\?\\.)?\\(`, 'g');
        let m;
        while ((m = pfRe.exec(scanText)) !== null) {
          const openIdx = m.index + m[0].length - 1;
          const bal = extractBalanced(scanText, openIdx, '(', ')');
          if (bal && hasSrcPathArg(bal.inner)) {
            violations.push(`${relPath} accesses ${srcToken}/ via path helper: ${scanText.slice(m.index, bal.endIdx + 1).slice(0, 80)}`);
          }
        }
      }

      const checkReadInvocation = (callStartIdx, openParenIdx, invokeKind) => {
        const bal = extractBalanced(scanText, openParenIdx, '(', ')');
        if (!bal) return;
        let rawArgs = bal.inner.trim();
        let endIdx = bal.endIdx;
        if (invokeKind === 'bind') {
          const afterBind = scanText.slice(bal.endIdx + 1);
          const immCall = afterBind.match(/^\s*(?:\?\.)?\(/);
          if (immCall) {
            const bal2 = extractBalanced(scanText, bal.endIdx + 1 + immCall[0].length - 1, '(', ')');
            if (bal2) {
              rawArgs = bal2.inner.trim();
              endIdx = bal2.endIdx;
            }
          }
        }
        const argsList = splitTopLevel(rawArgs, ',');
        const pathArg = (invokeKind === 'call' ? argsList[1] : invokeKind === 'apply' ? argsList[1] : argsList[0] || '').trim();
        const isAllowedHarnessRead =
          (relNorm === 'run-e2e.mjs' || relNorm === 'lib/server.mjs') && pathArg === 'filePath' && !invokeKind;
        const snippet = scanText.slice(callStartIdx, endIdx + 1).slice(0, 80);
        if (!isAllowedHarnessRead && hasSrcPathArg(rawArgs)) {
          violations.push(`${relPath} accesses ${srcToken}/ via fs read: ${snippet}`);
        } else if (pathArg && !isPlainStringLiteral(pathArg) && !isAllowedHarnessRead) {
          violations.push(`${relPath} uses disallowed non-literal fs read: ${snippet}`);
        }
      };

      for (const re of [fsReadDotCallRe, fsReadBracketCallRe, fsParenCallRe]) {
        re.lastIndex = 0;
        let m;
        while ((m = re.exec(scanText)) !== null) {
          checkReadInvocation(m.index, m.index + m[0].length - 1, m.groups?.invoke);
        }
      }

      const directFsImportUseRe = new RegExp(
        `(?:await\\s+import|import|require)\\s*\\(\\s*(?<dq>['"\`])${fsModuleSpec}\\k<dq>\\s*\\)\\s*\\)?${promisesSuffix}\\s*(?:\\?\\.)?\\s*(?:\\.\\s*(?<prop>${fsReadList}|then)(?![\\w$])|\\[)`,
        'g'
      );
      let m;
      while ((m = directFsImportUseRe.exec(scanText)) !== null) {
        if (m.groups?.prop === 'then') {
          violations.push(`${relPath} uses disallowed chained fs loader (.then)`);
          continue;
        }
        const tailIdx = m.index + m[0].length;
        if (m[0].endsWith('[')) {
          const balBr = extractBalanced(scanText, tailIdx - 1, '[', ']');
          if (balBr) {
            const keyExpr = balBr.inner.trim();
            if (!isPlainStringLiteral(keyExpr)) {
              violations.push(`${relPath} uses disallowed dynamic fs property access: ${scanText.slice(m.index, balBr.endIdx + 1).slice(0, 80)}`);
            } else {
              const after = scanText.slice(balBr.endIdx + 1).match(/^\s*(?:\?\.)?\(/);
              if (after) {
                checkReadInvocation(m.index, balBr.endIdx + 1 + after[0].length - 1, null);
              }
            }
          }
        } else {
          const after = scanText.slice(tailIdx).match(/^\s*(?:\?\.)?\(/);
          if (after) {
            checkReadInvocation(m.index, tailIdx + after[0].length - 1, null);
          }
        }
      }

      for (const alias of readAliases) {
        const escapedAlias = escRe(alias);
        const aliasCallRe = new RegExp(
          `(?<![.\\w$])${escapedAlias}(?![\\w$])(?:\\s*(?:\\?\\.)?\\s*\\.\\s*(call|apply|bind)(?![\\w$]))?\\s*(?:\\?\\.)?\\(`,
          'g'
        );
        const aliasParenCallRe = new RegExp(
          `(?:\\(|,\\s*)${escapedAlias}(?![\\w$])(?:\\s*(?:\\?\\.)?\\s*\\.\\s*(call|apply|bind)(?![\\w$]))?\\s*\\)\\s*(?:\\?\\.)?\\(`,
          'g'
        );
        for (const aRe of [aliasCallRe, aliasParenCallRe]) {
          aRe.lastIndex = 0;
          while ((m = aRe.exec(scanText)) !== null) {
            const invokeKind = m[1];
            const openIdx = m.index + m[0].length - 1;
            const bal = extractBalanced(scanText, openIdx, '(', ')');
            if (!bal) continue;
            let rawArgs = bal.inner.trim();
            let endIdx = bal.endIdx;
            if (invokeKind === 'bind') {
              const afterBind = scanText.slice(bal.endIdx + 1);
              const immCall = afterBind.match(/^\s*(?:\?\.)?\(/);
              if (immCall) {
                const bal2 = extractBalanced(scanText, bal.endIdx + 1 + immCall[0].length - 1, '(', ')');
                if (bal2) { rawArgs = bal2.inner.trim(); endIdx = bal2.endIdx; }
              }
            }
            const argsList = splitTopLevel(rawArgs, ',');
            const pathArg = (invokeKind === 'call' ? argsList[1] : invokeKind === 'apply' ? argsList[1] : argsList[0] || '').trim();
            if (hasSrcPathArg(rawArgs) || (pathArg && !isPlainStringLiteral(pathArg))) {
              violations.push(`${relPath} uses disallowed aliased fs read: ${scanText.slice(m.index, endIdx + 1).slice(0, 80)}`);
            }
          }
        }
      }

      reflectGetCallRe.lastIndex = 0;
      while ((m = reflectGetCallRe.exec(scanText)) !== null) {
        const openIdx = scanText.lastIndexOf('(', reflectGetCallRe.lastIndex - 1);
        const bal = extractBalanced(scanText, openIdx, '(', ')');
        if (!bal) continue;
        const arg0 = (splitTopLevel(bal.inner, ',')[0] || '').trim();
        const arg0NoStrings = arg0.replace(/(['"`])(?:\\.|(?!\1)[^\\\n])*\1/g, '""');
        if (directFsImportArgRe.test(arg0) || fsRootArgRe.test(arg0NoStrings)) {
          violations.push(`${relPath} uses disallowed reflection on fs: ${scanText.slice(m.index, bal.endIdx + 1).slice(0, 80)}`);
        }
      }
    }

    for (const fsObj of fsModuleAliases) {
      const escFs = escRe(fsObj);
      const dynBracketRe = new RegExp(
        `(?<![\\w$])${escFs}(?![\\w$])${promisesSuffix}\\s*(?:\\?\\.)?\\s*\\[`,
        'g'
      );
      let dm;
      while ((dm = dynBracketRe.exec(content)) !== null) {
        const openBrIdx = dm.index + dm[0].length - 1;
        const bal = extractBalanced(content, openBrIdx, '[', ']');
        if (!bal) continue;
        const keyExpr = bal.inner.trim();
        if (!isPlainStringLiteral(keyExpr)) {
          violations.push(`${relPath} uses disallowed dynamic fs property access: ${content.slice(dm.index, bal.endIdx + 1).slice(0, 80)}`);
        }
      }
    }

    if (!fsModuleAliases.has('promises')) {
      const promisesCallRe = /(?<![.\w$])promises(?![\w$])\s*(?:\?\.)?\s*\[/g;
      while ((dynMatch = promisesCallRe.exec(content)) !== null) {
        const openBrIdx = dynMatch.index + dynMatch[0].length - 1;
        const bal = extractBalanced(content, openBrIdx, '[', ']');
        if (!bal) continue;
        const afterBr = content.slice(bal.endIdx + 1);
        if (!/^\s*(?:\?\.)?\(/.test(afterBr)) continue;
        const keyExpr = bal.inner.trim();
        if (!isPlainStringLiteral(keyExpr)) {
          violations.push(`${relPath} uses disallowed dynamic promises property access: ${content.slice(dynMatch.index, bal.endIdx + 1).slice(0, 80)}`);
        }
      }
    }

    const anyLitRe = /(['"`])([^'"`\n]+)\1/g;
    let litMatch;
    while ((litMatch = anyLitRe.exec(concatCollapsed)) !== null) {
      if (forbiddenLitRe.test(litMatch[2])) {
        violations.push(`${relPath} contains forbidden ${srcToken}/ path literal "${litMatch[2]}"`);
      }
    }
  }

  const deduped = [...new Set(violations)];
  if (deduped.length > 0) {
    throw new Error(`Opaque-box violation(s) detected:\n- ${deduped.join('\n- ')}`);
  }
  return files.length;
}

function selectTests(opts) {
  const all = [...tier1Tests, ...tier2Tests, ...tier3Tests, ...tier4Tests];
  const tierTokens = opts.tier === 'all'
    ? new Set(['1', '2', '3', '4'])
    : new Set(opts.tier.split(',').map(s => s.trim()));

  return all.filter(t => {
    const tierNum = t.tier.replace('Tier ', '').trim();
    if (!tierTokens.has(tierNum)) return false;
    if (opts.filter) {
      const f = opts.filter.toLowerCase();
      return t.id.toLowerCase().includes(f) || t.feature.toLowerCase().includes(f) || t.title.toLowerCase().includes(f);
    }
    return true;
  });
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const scannedFiles = runOpaqueBoxStaticGuard();
  const tests = selectTests(opts);

  if (opts.list) {
    console.log(`Opaque-box guard PASSED (${scannedFiles} .mjs files scanned, 0 src/ imports).`);
    console.log(`Registered tests (${tests.length}):`);
    console.log(`  Tier 1: ${tier1Tests.length} | Tier 2: ${tier2Tests.length} | Tier 3: ${tier3Tests.length} | Tier 4: ${tier4Tests.length}`);
    for (const t of tests) {
      console.log(`  ${t.id.padEnd(6)} [${t.tier}] [${t.feature}] ${t.title}`);
    }
    return;
  }

  if (tests.length === 0) {
    console.error('No tests matched the given --tier / --filter criteria.');
    process.exit(1);
  }

  if (!CONFIG.supportedBrowsers.includes(opts.browser)) {
    console.error(`Unsupported --browser="${opts.browser}". Supported: ${CONFIG.supportedBrowsers.join(', ')}`);
    process.exit(1);
  }

  console.log(`Opaque-box guard PASSED (${scannedFiles} files). Running ${tests.length} test(s) on ${opts.browser}...`);

  let server = null;
  let browser = null;
  const startedAt = Date.now();
  const results = [];

  try {
    server = await resolveServer({
      baseUrl: opts.baseUrl,
      serveBuild: opts.serveBuild,
      startDev: opts.startDev
    });
    console.log(`Target app ready at ${server.baseUrl} (mode: ${server.mode})`);

    const launched = await launchBrowser({ headless: opts.headless, browserName: opts.browser });
    browser = launched.browser;
    console.log(`${launched.browserName} launched via Playwright (${launched.resolvedFrom})`);

    for (const t of tests) {
      const t0 = Date.now();
      let timeoutId = null;
      try {
        await Promise.race([
          t.run({ browser, baseUrl: server.baseUrl, config: CONFIG }),
          new Promise((_, reject) => {
            timeoutId = setTimeout(
              () => reject(new Error(`Test timeout after ${CONFIG.timeouts.testMs}ms`)),
              CONFIG.timeouts.testMs
            );
          })
        ]);
        const dur = Date.now() - t0;
        results.push({
          id: t.id,
          tier: t.tier,
          feature: t.feature,
          title: t.title,
          status: 'passed',
          durationMs: dur,
          error: null,
          screenshotPath: null
        });
        console.log(`PASS  ${t.id.padEnd(6)} (${dur}ms) ${t.title}`);
      } catch (err) {
        const dur = Date.now() - t0;
        const message = err?.message || String(err);
        results.push({
          id: t.id,
          tier: t.tier,
          feature: t.feature,
          title: t.title,
          status: 'failed',
          durationMs: dur,
          error: message,
          screenshotPath: err?.screenshotPath || null
        });
        console.error(`FAIL  ${t.id.padEnd(6)} (${dur}ms) ${t.title}\n      -> ${message}`);
      } finally {
        if (timeoutId !== null) clearTimeout(timeoutId);
      }
    }
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (server) await server.stop().catch(() => {});
  }

  const totalDuration = Date.now() - startedAt;
  const { jsonPath, tapPath, mdPath, report } = writeReports({
    results,
    durationMs: totalDuration,
    meta: {
      browserName: opts.browser,
      baseUrl: server?.baseUrl || opts.baseUrl || null,
      serverMode: server?.mode || null,
      tierFilter: opts.tier,
      idFilter: opts.filter
    }
  });

  console.log(`\nSummary: ${report.passed}/${report.total} passed, ${report.failed} failed in ${(totalDuration / 1000).toFixed(2)}s`);
  console.log(`Reports:\n  - ${jsonPath}\n  - ${tapPath}\n  - ${mdPath}`);

  if (report.failed > 0 || report.passed !== tests.length) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
