import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn, execSync } from 'node:child_process';
import { CONFIG, ROOT_DIR } from '../config.mjs';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8'
};

const ASSET_EXTENSIONS = new Set(Object.keys(MIME_TYPES).filter(ext => ext !== '.html'));

async function getFreePort(preferred = 0) {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', (err) => {
      if (preferred !== 0) {
        srv.close();
        getFreePort(0).then(resolve, reject);
      } else {
        reject(err);
      }
    });
    srv.listen(preferred, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : preferred;
      srv.close(() => resolve(port));
    });
  });
}

async function waitForHttpReady(url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  let lastErr = null;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, {
        method: 'GET',
        signal: AbortSignal.timeout(3000)
      });
      if (res.status >= 200 && res.status < 400) {
        return;
      }
      lastErr = new Error(`HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise(r => setTimeout(r, 750));
  }
  throw new Error(`Timed out waiting for ${url} after ${timeoutMs}ms: ${lastErr?.message || 'unreachable'}`);
}

export async function startBuildServer(buildDir = path.join(ROOT_DIR, 'build'), { preferredPort = 4173 } = {}) {
  const indexPath = path.join(buildDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Cannot serve build: ${indexPath} does not exist. Run "npm run build" first.`);
  }

  const port = await getFreePort(preferredPort);
  const server = http.createServer(async (req, res) => {
    try {
      const rawUrl = (req.url || '/').split('?')[0];
      let decodedPath;
      try {
        decodedPath = decodeURIComponent(rawUrl);
      } catch {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Bad Request');
        return;
      }

      const safeRel = path.normalize(decodedPath).replace(/^(\.\.[/\\])+/, '').replace(/^[/\\]+/, '');
      let filePath = path.join(buildDir, safeRel);

      try {
        const st = await fs.promises.stat(filePath);
        if (st.isDirectory()) {
          filePath = path.join(filePath, 'index.html');
        }
      } catch {
        // file or dir doesn't exist; fall through to asset/SPA check
      }

      const ext = path.extname(decodedPath).toLowerCase();
      let isValidFile = false;
      try {
        const st = await fs.promises.stat(filePath);
        isValidFile = st.isFile();
      } catch {
        isValidFile = false;
      }

      if (!isValidFile) {
        if (ASSET_EXTENSIONS.has(ext)) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not Found');
          return;
        }
        filePath = indexPath;
      }

      const data = await fs.promises.readFile(filePath);
      const finalExt = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[finalExt] || 'application/octet-stream';
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': data.byteLength
      });
      res.end(data);
    } catch {
      if (!res.headersSent) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
      } else {
        res.destroy();
      }
    }
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });

  const baseUrl = `http://127.0.0.1:${port}`;
  return {
    mode: 'serve-build',
    baseUrl,
    stop: async () => {
      server.closeAllConnections?.();
      await new Promise((resolve) => server.close(() => resolve()));
    }
  };
}

function killProcessTree(child) {
  if (!child || child.killed) return;
  try {
    if (process.platform === 'win32' && child.pid) {
      execSync(`taskkill /PID ${child.pid} /T /F`, { stdio: 'ignore' });
    } else {
      child.kill('SIGTERM');
    }
  } catch {
    // ignore already-exited process
  }
}

export async function startDevServer() {
  const port = await getFreePort(3000);
  const env = {
    ...process.env,
    BROWSER: 'none',
    PORT: String(port),
    HOST: '127.0.0.1'
  };

  const craStartScript = path.join(ROOT_DIR, 'node_modules', 'react-scripts', 'scripts', 'start.js');
  const child = fs.existsSync(craStartScript)
    ? spawn(process.execPath, [craStartScript], {
        cwd: ROOT_DIR,
        env,
        stdio: ['ignore', 'pipe', 'pipe']
      })
    : spawn(process.platform === 'win32' ? 'cmd.exe' : 'npm',
        process.platform === 'win32' ? ['/c', 'npm', 'start'] : ['start'], {
        cwd: ROOT_DIR,
        env,
        stdio: ['ignore', 'pipe', 'pipe']
      });

  let logs = '';
  const appendLog = (chunk) => {
    logs = (logs + chunk.toString()).slice(-6000);
  };
  child.stdout?.on('data', appendLog);
  child.stderr?.on('data', appendLog);

  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    await waitForHttpReady(baseUrl, CONFIG.timeouts.serverReadyMs);
  } catch (err) {
    killProcessTree(child);
    throw new Error(`${err.message}\nDev server logs:\n${logs}`);
  }

  return {
    mode: 'start-dev',
    baseUrl,
    stop: async () => {
      killProcessTree(child);
    }
  };
}

export async function resolveServer({ baseUrl, serveBuild, startDev } = {}) {
  const explicitUrl = baseUrl || process.env.E2E_BASE_URL;
  if (explicitUrl) {
    const normalized = explicitUrl.replace(/\/+$/, '');
    await waitForHttpReady(normalized, 15000);
    return {
      mode: 'external-url',
      baseUrl: normalized,
      stop: async () => {}
    };
  }

  if (serveBuild) {
    return startBuildServer();
  }

  if (startDev) {
    return startDevServer();
  }

  const buildIndex = path.join(ROOT_DIR, 'build', 'index.html');
  if (fs.existsSync(buildIndex)) {
    return startBuildServer();
  }

  return startDevServer();
}
