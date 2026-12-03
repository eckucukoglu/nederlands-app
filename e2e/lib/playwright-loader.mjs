import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { E2E_DIR, ROOT_DIR } from '../config.mjs';

const require = createRequire(import.meta.url);

function findCandidatePaths() {
  const candidates = [];

  if (process.env.PLAYWRIGHT_PATH) {
    candidates.push(process.env.PLAYWRIGHT_PATH);
  }

  candidates.push(
    path.join(E2E_DIR, 'node_modules', 'playwright-core'),
    path.join(E2E_DIR, 'node_modules', 'playwright'),
    path.join(ROOT_DIR, 'node_modules', 'playwright-core'),
    path.join(ROOT_DIR, 'node_modules', 'playwright')
  );

  const localAppData = process.env.LOCALAPPDATA;
  if (localAppData) {
    const npxCacheDir = path.join(localAppData, 'npm-cache', '_npx');
    if (fs.existsSync(npxCacheDir)) {
      const entries = fs.readdirSync(npxCacheDir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isDirectory()) continue;
        const pwCore = path.join(npxCacheDir, entry.name, 'node_modules', 'playwright-core');
        const pwFull = path.join(npxCacheDir, entry.name, 'node_modules', 'playwright');
        if (fs.existsSync(pwCore)) candidates.push(pwCore);
        if (fs.existsSync(pwFull)) candidates.push(pwFull);
      }
    }
  }

  return candidates;
}

export function loadPlaywright() {
  const tried = [];
  for (const candidate of findCandidatePaths()) {
    if (!fs.existsSync(candidate)) continue;
    tried.push(candidate);
    try {
      const mod = require(candidate);
      if (mod && mod.chromium) {
        return { playwright: mod, resolvedFrom: candidate };
      }
    } catch {
      // try next candidate
    }
  }

  for (const pkgName of ['playwright-core', 'playwright']) {
    tried.push(pkgName);
    try {
      const mod = require(pkgName);
      if (mod && mod.chromium) {
        return { playwright: mod, resolvedFrom: pkgName };
      }
    } catch {
      // continue
    }
  }

  throw new Error(
    `Unable to resolve playwright-core or playwright. Checked:\n- ${tried.join('\n- ')}\nSet PLAYWRIGHT_PATH or install playwright-core in e2e/.`
  );
}
