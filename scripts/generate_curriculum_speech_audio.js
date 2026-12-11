#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const vm = require('vm');
const crypto = require('crypto');
const { execFileSync, execFile } = require('child_process');
const { promisify } = require('util');
const babel = require('@babel/core');

const execFileAsync = promisify(execFile);

const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const OUTPUT_SPRITES_DIR = path.join(ROOT_DIR, 'public', 'audio', 'speech');
const MANIFEST_OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'speechAudioManifest.json');
const CACHE_DIR = path.join(os.tmpdir(), 'nederlands_speech_cache');

const { normalizeSpeechKey } = require(path.join(SRC_DIR, 'utils', 'speechKey.js'));

const SILENCE_GAP_SEC = 0.12;
const TARGET_SPRITE_COUNT = 20; // Targets ~15-25 sprite MP3 files
const MAX_TTS_CHARS = 180;
const MP3_SAMPLE_RATE = 24000;
const MP3_BITRATE = '24k';

function parseCliArgs(argv) {
  const opts = {
    dryRun: false,
    concurrency: 4,
    spriteCount: TARGET_SPRITE_COUNT,
  };
  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg.startsWith('--concurrency=')) {
      const n = parseInt(arg.split('=')[1], 10);
      if (Number.isFinite(n) && n >= 1 && n <= 8) opts.concurrency = n;
    } else if (arg.startsWith('--sprites=')) {
      const n = parseInt(arg.split('=')[1], 10);
      if (Number.isFinite(n) && n >= 1 && n <= 40) opts.spriteCount = n;
    }
  }
  return opts;
}

function canRunBinary(binPath, args = ['-version']) {
  try {
    execFileSync(binPath, args, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function resolveAudioTools() {
  let ffmpegStaticPath = null;
  try {
    ffmpegStaticPath = require('ffmpeg-static');
  } catch {
    ffmpegStaticPath = null;
  }

  const ffmpegCandidates = [
    process.env.FFMPEG_PATH,
    ffmpegStaticPath,
    'C:\\Program Files\\kdenlive\\bin\\ffmpeg.exe',
    'ffmpeg',
  ].filter(Boolean);

  const ffprobeCandidates = [
    process.env.FFPROBE_PATH,
    'C:\\Program Files\\kdenlive\\bin\\ffprobe.exe',
    'ffprobe',
  ].filter(Boolean);

  const ffmpegBin = ffmpegCandidates.find((candidate) => {
    if (path.isAbsolute(candidate) && !fs.existsSync(candidate)) return false;
    return canRunBinary(candidate);
  });

  const ffprobeBin = ffprobeCandidates.find((candidate) => {
    if (path.isAbsolute(candidate) && !fs.existsSync(candidate)) return false;
    return canRunBinary(candidate);
  });

  if (!ffmpegBin || !ffprobeBin) {
    throw new Error(
      `Missing required audio tools. Resolved ffmpeg=${ffmpegBin || 'NOT FOUND'}, ffprobe=${ffprobeBin || 'NOT FOUND'}. ` +
      'Set FFMPEG_PATH and FFPROBE_PATH or install ffmpeg/ffprobe.'
    );
  }

  return { ffmpegBin, ffprobeBin };
}

function createBabelModuleLoader() {
  const moduleCache = new Map();

  const reactStub = {
    Fragment: Symbol.for('react.fragment'),
    createElement: () => null,
    useState: (v) => [typeof v === 'function' ? v() : v, () => {}],
    useMemo: (fn) => fn(),
    useEffect: () => {},
    useCallback: (fn) => fn,
    useRef: (v) => ({ current: v }),
    createContext: () => ({ Provider: () => null, Consumer: () => null }),
    useContext: () => ({}),
  };

  const stubs = new Map([
    ['react', reactStub],
    ['react-dom', { createPortal: () => null }],
    [path.resolve(SRC_DIR, 'contexts', 'LanguageContext.js'), { useLanguage: () => ({ lang: 'en', isTr: false }) }],
    [path.resolve(SRC_DIR, 'components', 'QuizModule.js'), { __esModule: true, default: () => null }],
    [path.resolve(SRC_DIR, 'utils', 'safeStorage.js'), {
      safeParseJson: (_k, d) => d,
      safeParseJsonArray: (_k, d = []) => d,
      safeParseJsonObject: (_k, d = {}) => d,
    }],
  ]);

  function resolveModulePath(specifier, fromDir) {
    if (specifier === 'react' || specifier === 'react-dom') return specifier;
    if (!specifier.startsWith('.')) {
      return require.resolve(specifier, { paths: [fromDir, ROOT_DIR] });
    }
    const base = path.resolve(fromDir, specifier);
    const candidates = [
      base,
      `${base}.js`,
      `${base}.jsx`,
      `${base}.json`,
      path.join(base, 'index.js'),
    ];
    for (const c of candidates) {
      if (fs.existsSync(c) && fs.statSync(c).isFile()) {
        return c;
      }
    }
    throw new Error(`Cannot resolve module '${specifier}' from '${fromDir}'`);
  }

  function loadModule(absOrBuiltIn) {
    if (stubs.has(absOrBuiltIn)) {
      return stubs.get(absOrBuiltIn);
    }
    if (!absOrBuiltIn.startsWith(SRC_DIR)) {
      return require(absOrBuiltIn);
    }
    if (moduleCache.has(absOrBuiltIn)) {
      return moduleCache.get(absOrBuiltIn).exports;
    }
    if (absOrBuiltIn.endsWith('.json')) {
      const jsonMod = { exports: JSON.parse(fs.readFileSync(absOrBuiltIn, 'utf8')) };
      moduleCache.set(absOrBuiltIn, jsonMod);
      return jsonMod.exports;
    }

    const mod = { exports: {} };
    moduleCache.set(absOrBuiltIn, mod);

    const source = fs.readFileSync(absOrBuiltIn, 'utf8');
    const transformed = babel.transformSync(source, {
      filename: absOrBuiltIn,
      presets: [
        ['@babel/preset-env', { targets: { node: 'current' }, modules: 'commonjs' }],
        ['@babel/preset-react', { runtime: 'classic' }],
      ],
      babelrc: false,
      configFile: false,
    });

    const dir = path.dirname(absOrBuiltIn);
    const localRequire = (specifier) => {
      const resolved = resolveModulePath(specifier, dir);
      return loadModule(resolved);
    };

    const fn = vm.runInThisContext(
      `(function (exports, require, module, __filename, __dirname) {\n${transformed.code}\n})`,
      { filename: absOrBuiltIn }
    );
    fn(mod.exports, localRequire, mod, absOrBuiltIn, dir);
    return mod.exports;
  }

  return { loadModule };
}

function stripParentheticalsForSpeech(text) {
  if (!text || typeof text !== 'string') return '';
  const trimmed = text.trim();
  if (/\([^)]*\)/.test(trimmed)) {
    return trimmed.replace(/\s*\([^)]*\)/g, '').trim() || trimmed;
  }
  return trimmed;
}

function sanitizeSpeakableText(text) {
  if (!text || typeof text !== 'string') return '';
  const cleaned = text.replace(/_+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned || /^[\s().,?!–—…'"“”‘’]+$/.test(cleaned)) return '';
  return cleaned;
}

function extractCurriculumCorpus() {
  const { loadModule } = createBabelModuleLoader();
  const { vocabulary, dialogues, bookSections } = loadModule(path.join(SRC_DIR, 'data', 'index.js'));
  const { globalDictionary } = loadModule(path.join(SRC_DIR, 'data', 'globalDictionary.js'));
  const { quizQuestions } = loadModule(path.join(SRC_DIR, 'data', 'quiz', 'index.js'));
  const { CHAPTER_VOCAB_GUIDES } = loadModule(path.join(SRC_DIR, 'data', 'vocabGuides.js'));
  const { irregularVerbsData } = loadModule(path.join(SRC_DIR, 'components', 'IrregularVerbs.js'));
  const { fallbackDictionary } = loadModule(path.join(SRC_DIR, 'utils', 'dictionaryLookup.js'));
  const { parseTextTokens, cleanTextToken } = loadModule(path.join(SRC_DIR, 'utils', 'speech.js'));

  const corpusMap = new Map(); // normalizedKey -> { text, sources: Set<string> }
  const stats = {
    quizAudioPrompts: 0,
    irregularVerbConjugations: 0,
    irregularVerbExamples: 0,
    vocabAndDictEntries: 0,
    vocabGuideExamples: 0,
    exerciseQuestionPrompts: 0,
    testPhrases: 0,
    clickableTokens: 0,
  };

  function addEntry(rawText, sourceTag, { stripParens = false } = {}) {
    if (!rawText || typeof rawText !== 'string') return;
    let text = rawText.trim();
    if (stripParens) {
      text = stripParentheticalsForSpeech(text);
    }
    text = sanitizeSpeakableText(text);
    if (!text) return;

    const key = normalizeSpeechKey(text);
    if (!key || /^[\s().,?!–—…'"“”‘’]+$/.test(key)) return;

    if (!corpusMap.has(key)) {
      corpusMap.set(key, { key, text, sources: new Set([sourceTag]) });
    } else {
      corpusMap.get(key).sources.add(sourceTag);
    }
  }

  function collectTokensFromText(text, sourceTag) {
    if (!text || typeof text !== 'string') return;
    const tokens = parseTextTokens(text);
    for (const tok of tokens) {
      if (!tok || !tok.clean) continue;
      if (/_{2,}/.test(tok.raw) || /^_+$/.test(tok.clean)) continue;
      if (!/[a-zA-ZÀ-ÿ0-9]/.test(tok.clean)) continue;
      addEntry(tok.clean, sourceTag);
      stats.clickableTokens++;
    }
  }

  // 1. Listening quiz prompts (luisteren) & clickable tokens from quiz Dutch surfaces
  for (const q of quizQuestions) {
    if (q && typeof q.audioText === 'string' && q.audioText.trim()) {
      addEntry(q.audioText, 'quizAudioText');
      addEntry(q.audioText, 'quizAudioTextStripped', { stripParens: true });
      stats.quizAudioPrompts++;
    }
    collectTokensFromText(q?.questionNl, 'token:quiz');
    collectTokensFromText(q?.audioText, 'token:quiz');
  }

  // 2. Irregular verbs: verbAudioText + speakable ex.{pres,imp,perf} + inf
  const isSpeakableExample = (t) =>
    Boolean(t && t !== '-' && t !== '---' && t !== 'Geen perfectum vorm.');

  for (const verb of irregularVerbsData) {
    if (!verb) continue;
    const hasPerfectum = verb.perf !== '-' && verb.perf !== '---' && verb.aux !== '-';
    const verbAudioText = hasPerfectum ? `${verb.inf}, ${verb.imp}, ${verb.perf}` : verb.inf;
    addEntry(verbAudioText, 'irregularVerbAudio');
    addEntry(verb.inf, 'irregularVerbInf');
    stats.irregularVerbConjugations++;

    for (const tense of ['pres', 'imp', 'perf']) {
      const exText = verb.ex?.[tense];
      if (isSpeakableExample(exText)) {
        addEntry(exText, `irregularVerbEx:${tense}`);
        stats.irregularVerbExamples++;
        collectTokensFromText(exText, 'token:irregularVerb');
      }
    }
    collectTokensFromText(verb.inf, 'token:irregularVerb');
    collectTokensFromText(verb.imp, 'token:irregularVerb');
    collectTokensFromText(verb.perf, 'token:irregularVerb');
  }

  // 3. Vocabulary + globalDictionary entries (parenthetical-stripped matching speakDutch)
  const allVocabAndDict = [...vocabulary, ...globalDictionary];
  for (const item of allVocabAndDict) {
    if (!item || typeof item.nl !== 'string') continue;
    addEntry(item.nl, 'vocabDictStripped', { stripParens: true });
    stats.vocabAndDictEntries++;
    collectTokensFromText(stripParentheticalsForSpeech(item.nl), 'token:vocab');
  }

  // Fallback dictionary keys (used in WordLookupPopup)
  for (const fbKey of Object.keys(fallbackDictionary || {})) {
    addEntry(fbKey, 'fallbackDictionary');
    const tok = cleanTextToken(fbKey);
    if (tok) addEntry(tok, 'fallbackDictionary');
  }

  // 4. Dialogues, Reading passages (`readingPassage.paragraphs`), & Exercises
  for (const lines of Object.values(dialogues)) {
    if (!Array.isArray(lines)) continue;
    for (const line of lines) {
      if (!line || typeof line.text !== 'string') continue;
      collectTokensFromText(line.text, 'token:dialogue');
    }
  }

  for (const section of bookSections) {
    if (!section) continue;
    const rp = section.readingPassage || section.reading;
    if (rp && Array.isArray(rp.paragraphs)) {
      for (const para of rp.paragraphs) {
        const paraText = typeof para === 'string' ? para : para?.text;
        collectTokensFromText(paraText, 'token:reading');
      }
    }
    const hints = rp?.hints || section.hints;
    if (Array.isArray(hints)) {
      for (const hg of hints) {
        if (Array.isArray(hg?.items)) {
          for (const it of hg.items) {
            const term = typeof it === 'object' ? it.term : it;
            collectTokensFromText(term, 'token:readingHint');
          }
        }
      }
    }
    if (Array.isArray(section.exerciseGroups)) {
      for (const group of section.exerciseGroups) {
        if (!Array.isArray(group?.questions)) continue;
        for (const q of group.questions) {
          if (q?.audioText) {
            addEntry(q.audioText, 'exerciseAudioText');
            addEntry(q.audioText, 'exerciseAudioTextStripped', { stripParens: true });
            stats.exerciseQuestionPrompts++;
          }
          collectTokensFromText(q?.audioText, 'token:exercise');
          // Strip parenthetical English/Turkish hints when extracting Dutch tokens from q.question
          collectTokensFromText(stripParentheticalsForSpeech(q?.question), 'token:exercise');
        }
      }
    }
  }

  // 5. CHAPTER_VOCAB_GUIDES keyPatterns[].examples
  for (const guide of Object.values(CHAPTER_VOCAB_GUIDES || {})) {
    if (!guide || !Array.isArray(guide.keyPatterns)) continue;
    for (const pat of guide.keyPatterns) {
      if (!Array.isArray(pat?.examples)) continue;
      for (const ex of pat.examples) {
        if (typeof ex === 'string' && ex.trim()) {
          addEntry(ex, 'vocabGuideExample', { stripParens: true });
          stats.vocabGuideExamples++;
          collectTokensFromText(ex, 'token:vocabGuide');
        }
      }
    }
  }

  // 6. testDutchSpeech sample phrases (from src/utils/speech.js + spec prompts)
  const testPhrases = [
    'Goedemorgen! Hoe gaat het met u?',
    'Welkom in Nederland, laten we samen oefenen.',
    'Hallo! Dit is een test voor de uitspraak.',
    'Welkom bij Nederlands voor artsen.',
    'Hoe gaat het met u vandaag?',
    'De patiënt heeft koorts en keelpijn.',
  ];
  for (const phrase of testPhrases) {
    addEntry(phrase, 'testDutchSpeech');
    stats.testPhrases++;
  }

  const entries = Array.from(corpusMap.values()).sort((a, b) => a.key.localeCompare(b.key));
  return { entries, stats };
}

function splitTextForTts(text, maxLen = MAX_TTS_CHARS) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return [clean];

  const chunks = [];

  function pushWords(segment) {
    const words = segment.split(/\s+/).filter(Boolean);
    let current = '';
    for (const w of words) {
      if (!current) {
        if (w.length <= maxLen) {
          current = w;
        } else {
          // Extremely rare single token > maxLen
          for (let i = 0; i < w.length; i += maxLen) {
            chunks.push(w.slice(i, i + maxLen));
          }
        }
      } else if (current.length + 1 + w.length <= maxLen) {
        current += ' ' + w;
      } else {
        chunks.push(current);
        current = w;
      }
    }
    if (current) chunks.push(current);
  }

  function pushClauses(sentence) {
    if (sentence.length <= maxLen) {
      chunks.push(sentence);
      return;
    }
    const clauses = sentence.split(/(?<=[,;:\-–—])\s+/).filter(Boolean);
    let current = '';
    for (const clause of clauses) {
      if (clause.length > maxLen) {
        if (current) {
          chunks.push(current);
          current = '';
        }
        pushWords(clause);
      } else if (!current) {
        current = clause;
      } else if (current.length + 1 + clause.length <= maxLen) {
        current += ' ' + clause;
      } else {
        chunks.push(current);
        current = clause;
      }
    }
    if (current) chunks.push(current);
  }

  const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
  let currentSentenceGroup = '';
  for (const sent of sentences) {
    if (sent.length > maxLen) {
      if (currentSentenceGroup) {
        chunks.push(currentSentenceGroup);
        currentSentenceGroup = '';
      }
      pushClauses(sent);
    } else if (!currentSentenceGroup) {
      currentSentenceGroup = sent;
    } else if (currentSentenceGroup.length + 1 + sent.length <= maxLen) {
      currentSentenceGroup += ' ' + sent;
    } else {
      chunks.push(currentSentenceGroup);
      currentSentenceGroup = sent;
    }
  }
  if (currentSentenceGroup) chunks.push(currentSentenceGroup);

  return chunks;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchTtsMpeg(text) {
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=nl&client=tw-ob&q=${encodeURIComponent(text)}`;
  const maxAttempts = 6;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          Accept: 'audio/mpeg, */*',
        },
        signal: AbortSignal.timeout(20000),
      });

      if (res.status === 429 || res.status >= 500) {
        throw new Error(`HTTP ${res.status}`);
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} (${res.statusText})`);
      }

      const arrayBuffer = await res.arrayBuffer();
      const buf = Buffer.from(arrayBuffer);
      if (buf.length <= 200) {
        throw new Error(`Response too small (${buf.length} bytes)`);
      }
      return buf;
    } catch (err) {
      if (attempt === maxAttempts) {
        throw new Error(`TTS fetch failed after ${maxAttempts} attempts for "${text.slice(0, 60)}": ${err.message}`);
      }
      const backoffMs = Math.min(30000, 700 * Math.pow(2, attempt - 1)) + Math.floor(Math.random() * 400);
      await sleep(backoffMs);
    }
  }
}

async function probeDuration(ffprobeBin, filePath) {
  const { stdout } = await execFileAsync(ffprobeBin, [
    '-v', 'quiet',
    '-show_entries', 'format=duration',
    '-of', 'json',
    filePath,
  ]);
  const parsed = JSON.parse(stdout);
  const dur = parseFloat(parsed?.format?.duration);
  if (!Number.isFinite(dur) || dur <= 0) {
    throw new Error(`Invalid ffprobe duration for ${filePath}: ${stdout}`);
  }
  return dur;
}

async function normalizeToStandardMp3(ffmpegBin, inputPath, outputPath) {
  await execFileAsync(ffmpegBin, [
    '-y',
    '-v', 'error',
    '-i', inputPath,
    '-ar', String(MP3_SAMPLE_RATE),
    '-ac', '1',
    '-c:a', 'libmp3lame',
    '-b:a', MP3_BITRATE,
    '-write_xing', '0',
    outputPath,
  ]);
}

function getEntryCachePaths(entry) {
  const hash = crypto.createHash('sha256').update(`nl-tts-v1:${entry.key}`).digest('hex');
  return {
    hash,
    normPath: path.join(CACHE_DIR, `norm_${hash}.mp3`),
    metaPath: path.join(CACHE_DIR, `meta_${hash}.json`),
  };
}

function readCachedEntry(entry) {
  const { normPath, metaPath } = getEntryCachePaths(entry);
  if (fs.existsSync(normPath) && fs.existsSync(metaPath)) {
    const stat = fs.statSync(normPath);
    if (stat.size > 200) {
      try {
        const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        if (typeof meta.duration === 'number' && meta.duration > 0.05) {
          return { normPath, duration: meta.duration, cached: true };
        }
      } catch {
        // Regenerate if metadata is malformed
      }
    }
  }
  return null;
}

async function synthesizeAndNormalizeEntries(entries, tools, ttsConcurrency) {
  const results = new Array(entries.length);
  const uncachedIndices = [];
  const subClipsToFetch = new Map(); // subHash -> { subText, rawPath }

  for (let i = 0; i < entries.length; i++) {
    const cached = readCachedEntry(entries[i]);
    if (cached) {
      results[i] = { entry: entries[i], ...cached };
    } else {
      uncachedIndices.push(i);
      const subTexts = splitTextForTts(entries[i].text, MAX_TTS_CHARS);
      for (const subText of subTexts) {
        const subHash = crypto.createHash('sha256').update(`nl-sub-v1:${subText}`).digest('hex');
        const rawPath = path.join(CACHE_DIR, `raw_${subHash}.mp3`);
        if (!fs.existsSync(rawPath) || fs.statSync(rawPath).size <= 200) {
          if (!subClipsToFetch.has(subHash)) {
            subClipsToFetch.set(subHash, { subHash, subText, rawPath });
          }
        }
      }
    }
  }

  const cachedCount = entries.length - uncachedIndices.length;
  console.log(`Cache status: ${cachedCount} hit(s), ${uncachedIndices.length} to process (${subClipsToFetch.size} TTS request(s)).`);

  // Stage 1: Polite concurrent TTS fetching
  const fetchList = Array.from(subClipsToFetch.values());
  let fetched = 0;
  if (fetchList.length > 0) {
    await runWithConcurrency(fetchList, ttsConcurrency, async (item) => {
      await sleep(50 + Math.floor(Math.random() * 90));
      const buf = await fetchTtsMpeg(item.subText);
      fs.writeFileSync(item.rawPath, buf);
      fetched++;
      if (fetched % 250 === 0 || fetched === fetchList.length) {
        console.log(`  TTS fetched ${fetched}/${fetchList.length} clips`);
      }
    });
  }

  // Stage 2: Parallel local ffmpeg normalization + ffprobe duration validation
  const localConcurrency = Math.min(8, Math.max(4, os.cpus().length));
  let processed = 0;
  await runWithConcurrency(uncachedIndices, localConcurrency, async (entryIdx) => {
    const entry = entries[entryIdx];
    const { hash, normPath, metaPath } = getEntryCachePaths(entry);
    const subTexts = splitTextForTts(entry.text, MAX_TTS_CHARS);
    const tempFiles = [];

    try {
      if (subTexts.length === 1) {
        const subHash = crypto.createHash('sha256').update(`nl-sub-v1:${subTexts[0]}`).digest('hex');
        const rawPath = path.join(CACHE_DIR, `raw_${subHash}.mp3`);
        await normalizeToStandardMp3(tools.ffmpegBin, rawPath, normPath);
      } else {
        const partPaths = [];
        for (let j = 0; j < subTexts.length; j++) {
          const subHash = crypto.createHash('sha256').update(`nl-sub-v1:${subTexts[j]}`).digest('hex');
          const rawPath = path.join(CACHE_DIR, `raw_${subHash}.mp3`);
          const partPath = path.join(CACHE_DIR, `part_${hash}_${j}.mp3`);
          await normalizeToStandardMp3(tools.ffmpegBin, rawPath, partPath);
          const partStat = fs.statSync(partPath);
          const partDur = await probeDuration(tools.ffprobeBin, partPath);
          if (partStat.size <= 200 || partDur <= 0.05) {
            throw new Error(`Invalid sub-clip for "${subTexts[j]}" (size=${partStat.size}, dur=${partDur})`);
          }
          partPaths.push(partPath);
          tempFiles.push(partPath);
        }

        const concatListPath = path.join(CACHE_DIR, `concat_${hash}.txt`);
        fs.writeFileSync(
          concatListPath,
          partPaths.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n'),
          'utf8'
        );
        tempFiles.push(concatListPath);

        await execFileAsync(tools.ffmpegBin, [
          '-y',
          '-v', 'error',
          '-f', 'concat',
          '-safe', '0',
          '-i', concatListPath,
          '-c', 'copy',
          normPath,
        ]);
      }

      const finalStat = fs.statSync(normPath);
      const finalDur = await probeDuration(tools.ffprobeBin, normPath);
      if (finalStat.size <= 200 || finalDur <= 0.05) {
        throw new Error(`Invalid final clip for "${entry.key}" (size=${finalStat.size}, dur=${finalDur})`);
      }

      fs.writeFileSync(metaPath, JSON.stringify({ key: entry.key, duration: finalDur }), 'utf8');
      results[entryIdx] = { entry, normPath, duration: finalDur, cached: false };
      processed++;
      if (processed % 250 === 0 || processed === uncachedIndices.length) {
        console.log(`  Normalized & validated ${processed}/${uncachedIndices.length} clips`);
      }
    } finally {
      for (const f of tempFiles) {
        try {
          if (fs.existsSync(f)) fs.unlinkSync(f);
        } catch {
          // Ignore temp cleanup errors in os.tmpdir
        }
      }
    }
  });

  return results;
}

async function runWithConcurrency(items, concurrency, workerFn) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (true) {
      const idx = nextIndex++;
      if (idx >= items.length) return;
      results[idx] = await workerFn(items[idx], idx);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

async function createSilenceMp3(tools, durationSec, outputPath) {
  await execFileAsync(tools.ffmpegBin, [
    '-y',
    '-f', 'lavfi',
    '-i', `anullsrc=r=${MP3_SAMPLE_RATE}:cl=mono`,
    '-t', String(durationSec),
    '-ar', String(MP3_SAMPLE_RATE),
    '-ac', '1',
    '-c:a', 'libmp3lame',
    '-b:a', MP3_BITRATE,
    '-write_xing', '0',
    outputPath,
  ]);
  return probeDuration(tools.ffprobeBin, outputPath);
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  console.log('Extracting curriculum Dutch speech corpus...');
  const { entries, stats } = extractCurriculumCorpus();

  const longEntries = entries.filter((e) => e.text.length > MAX_TTS_CHARS);
  console.log('Corpus extraction summary:', {
    uniqueNormalizedEntries: entries.length,
    entriesOver180Chars: longEntries.length,
    maxTextLength: entries.reduce((m, e) => Math.max(m, e.text.length), 0),
    ...stats,
  });

  if (opts.dryRun) {
    console.log('Sample long entries (>180 chars):');
    for (const le of longEntries.slice(0, 5)) {
      console.log(`  [${le.text.length}] ${le.text} -> ${splitTextForTts(le.text).length} sub-clips`);
    }
    return;
  }

  const tools = resolveAudioTools();
  console.log('Using audio tools:', tools);

  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.mkdirSync(OUTPUT_SPRITES_DIR, { recursive: true });

  // Clean previous sprite_*.mp3 files before writing new set
  for (const file of fs.readdirSync(OUTPUT_SPRITES_DIR)) {
    if (/^sprite_\d+\.mp3$/i.test(file)) {
      fs.unlinkSync(path.join(OUTPUT_SPRITES_DIR, file));
    }
  }

  const clipResults = await synthesizeAndNormalizeEntries(entries, tools, opts.concurrency);

  const silencePath = path.join(CACHE_DIR, `silence_${SILENCE_GAP_SEC}s_${MP3_SAMPLE_RATE}_${MP3_BITRATE}.mp3`);
  const silenceDur = await createSilenceMp3(tools, SILENCE_GAP_SEC, silencePath);
  console.log(`Generated ${SILENCE_GAP_SEC}s silence spacer (measured ${silenceDur.toFixed(4)}s).`);

  // Balance clips across opts.spriteCount sprites by total duration so sprite sizes are uniform
  const totalAudioDur = clipResults.reduce((sum, c) => sum + c.duration, 0);
  const targetDurPerSprite = totalAudioDur / opts.spriteCount;

  const spriteBuckets = [];
  let currentBucket = [];
  let currentBucketDur = 0;

  for (let i = 0; i < clipResults.length; i++) {
    const clip = clipResults[i];
    const remainingBuckets = opts.spriteCount - spriteBuckets.length;
    const remainingClips = clipResults.length - i;

    if (
      currentBucket.length > 0 &&
      spriteBuckets.length < opts.spriteCount - 1 &&
      (currentBucketDur + clip.duration > targetDurPerSprite || remainingClips <= remainingBuckets - 1)
    ) {
      spriteBuckets.push(currentBucket);
      currentBucket = [];
      currentBucketDur = 0;
    }

    currentBucket.push(clip);
    currentBucketDur += clip.duration;
  }
  if (currentBucket.length > 0) {
    spriteBuckets.push(currentBucket);
  }

  console.log(`Packing ${clipResults.length} clips into ${spriteBuckets.length} sprite MP3 files...`);

  const sprites = [];
  const manifestEntries = {};

  for (let sIdx = 0; sIdx < spriteBuckets.length; sIdx++) {
    const bucket = spriteBuckets[sIdx];
    const spriteFilename = `sprite_${String(sIdx).padStart(2, '0')}.mp3`;
    const spritePath = path.join(OUTPUT_SPRITES_DIR, spriteFilename);
    const spritePublicPath = `/audio/speech/${spriteFilename}`;
    sprites.push(spritePublicPath);

    const concatFiles = [];
    let curTime = 0;

    for (let j = 0; j < bucket.length; j++) {
      const item = bucket[j];
      const startSec = Number(curTime.toFixed(3));
      const endSec = Number((curTime + item.duration).toFixed(3));
      if (!(startSec >= 0 && startSec < endSec)) {
        throw new Error(`Invalid timestamp range for "${item.entry.key}": [${startSec}, ${endSec}]`);
      }
      manifestEntries[item.entry.key] = [sIdx, startSec, endSec];
      concatFiles.push(item.normPath);
      curTime += item.duration;

      if (j < bucket.length - 1) {
        concatFiles.push(silencePath);
        curTime += silenceDur;
      }
    }

    const concatListPath = path.join(CACHE_DIR, `sprite_concat_${sIdx}.txt`);
    fs.writeFileSync(
      concatListPath,
      concatFiles.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n'),
      'utf8'
    );

    try {
      await execFileAsync(tools.ffmpegBin, [
        '-y',
        '-f', 'concat',
        '-safe', '0',
        '-i', concatListPath,
        '-c', 'copy',
        spritePath,
      ]);
    } finally {
      if (fs.existsSync(concatListPath)) fs.unlinkSync(concatListPath);
    }

    const spriteDur = await probeDuration(tools.ffprobeBin, spritePath);
    const spriteSize = fs.statSync(spritePath).size;
    const drift = Math.abs(spriteDur - curTime);
    console.log(
      `  ${spriteFilename}: ${bucket.length} clips, ${(spriteSize / 1024).toFixed(1)} KB, ` +
      `duration=${spriteDur.toFixed(2)}s (expected=${curTime.toFixed(2)}s, drift=${drift.toFixed(3)}s)`
    );
  }

  const manifest = {
    version: 1,
    format: 'audio/mpeg',
    sprites,
    entries: manifestEntries,
  };

  fs.writeFileSync(MANIFEST_OUTPUT_PATH, JSON.stringify(manifest), 'utf8');
  console.log(`\nManifest written to ${MANIFEST_OUTPUT_PATH} (${Object.keys(manifestEntries).length} entries).`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error('FATAL:', err);
    process.exit(1);
  });
}

module.exports = {
  extractCurriculumCorpus,
  splitTextForTts,
};
