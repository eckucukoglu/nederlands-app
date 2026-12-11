import fs from 'node:fs';
import path from 'node:path';
import { CONFIG, SCREENSHOTS_DIR } from '../config.mjs';
import { loadPlaywright } from './playwright-loader.mjs';

export async function launchBrowser({ headless = true, browserName = CONFIG.defaultBrowser || 'chromium' } = {}) {
  const engine = String(browserName || 'chromium').toLowerCase().trim();
  if (!CONFIG.supportedBrowsers.includes(engine)) {
    throw new Error(
      `Unsupported browser "${browserName}". Expected one of: ${CONFIG.supportedBrowsers.join(', ')}`
    );
  }

  const { playwright, resolvedFrom } = loadPlaywright();

  let browser;
  if (engine === 'chromium') {
    if (process.env.E2E_CHROME_PATH && !fs.existsSync(CONFIG.chromePath)) {
      throw new Error(`Chrome executable not found at "${CONFIG.chromePath}". Check E2E_CHROME_PATH.`);
    }
    const launchOptions = {
      headless,
      args: [
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--mute-audio',
        '--autoplay-policy=no-user-gesture-required'
      ]
    };
    if (CONFIG.chromePath && fs.existsSync(CONFIG.chromePath)) {
      launchOptions.executablePath = CONFIG.chromePath;
    }
    browser = await playwright.chromium.launch(launchOptions);
  } else if (engine === 'firefox') {
    browser = await playwright.firefox.launch({
      headless,
      firefoxUserPrefs: {
        'media.volume_scale': '0.0',
        'media.autoplay.default': 0
      }
    });
  } else {
    browser = await playwright.webkit.launch({
      headless
    });
  }

  return { browser, resolvedFrom, browserName: engine };
}

export async function runWithContext(browser, baseUrl, options, testFn) {
  const {
    testId = 'unknown',
    viewport = CONFIG.viewports.desktop,
    seedStorage = null,
    allowHttpStatusesFor = [],
    setupContext = null
  } = options || {};

  const context = await browser.newContext({
    viewport,
    ignoreHTTPSErrors: true
  });

  if (seedStorage && typeof seedStorage === 'object') {
    await context.addInitScript((seed) => {
      if (!window.sessionStorage.getItem('__e2e_seeded')) {
        window.sessionStorage.setItem('__e2e_seeded', '1');
        window.localStorage.clear();
        for (const [k, v] of Object.entries(seed)) {
          window.localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
        }
      }
    }, seedStorage);
  }

  const page = await context.newPage();
  page.setDefaultTimeout(CONFIG.timeouts.actionMs);

  const pageErrors = [];
  const consoleErrors = [];
  const httpErrors = [];
  const externalFailedRequests = [];
  const sameOriginFailedRequests = [];
  const origin = new URL(baseUrl).origin;

  page.on('pageerror', (err) => {
    pageErrors.push(err.message || String(err));
  });

  page.on('requestfailed', (req) => {
    try {
      const reqUrl = req.url();
      if (reqUrl.startsWith(origin)) {
        sameOriginFailedRequests.push(reqUrl);
      } else {
        externalFailedRequests.push(reqUrl);
      }
    } catch {
      // ignore malformed URLs
    }
  });

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const txt = msg.text();
      // Ignore noisy third-party CDN or intentionally triggered probe messages if matched
      const allowed = allowHttpStatusesFor.some(pat => txt.includes(pat));
      if (!allowed) {
        consoleErrors.push(txt);
      }
    }
  });

  page.on('response', (res) => {
    try {
      const resUrl = res.url();
      if (resUrl.startsWith(origin) && res.status() >= 400) {
        const allowed = allowHttpStatusesFor.some(pat => resUrl.includes(pat));
        if (!allowed) {
          httpErrors.push(`${res.status()} ${resUrl}`);
        }
      }
    } catch {
      // ignore malformed URLs
    }
  });

  let setupResult = null;
  if (typeof setupContext === 'function') {
    setupResult = await setupContext(context, page);
  }

  let screenshotPath = null;
  try {
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: CONFIG.timeouts.bootMs });
    await testFn({ page, context, pageErrors, consoleErrors, httpErrors, setupResult });

    if (pageErrors.length > 0) {
      throw new Error(`Uncaught pageerror(s): ${pageErrors.join(' | ')}`);
    }
    if (httpErrors.length > 0) {
      throw new Error(`App HTTP >=400 error(s): ${httpErrors.join(' | ')}`);
    }
    const remainingConsoleErrors = consoleErrors.filter((txt) => {
      if (
        txt.includes('Failed to load resource: SSL connect error') &&
        externalFailedRequests.length > 0 &&
        sameOriginFailedRequests.length === 0
      ) {
        return false;
      }
      return true;
    });
    if (remainingConsoleErrors.length > 0) {
      throw new Error(`Console error(s): ${remainingConsoleErrors.join(' | ')}`);
    }
  } catch (err) {
    try {
      fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
      screenshotPath = path.join(SCREENSHOTS_DIR, `${testId.replace(/[^a-zA-Z0-9_-]/g, '_')}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
    } catch {
      screenshotPath = null;
    }
    err.screenshotPath = screenshotPath;
    throw err;
  } finally {
    await context.close().catch(() => {});
  }
}
