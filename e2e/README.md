# Opaque-Box E2E Test Suite (`e2e/`)

Standalone Playwright + system Chrome E2E suite (120 tests across Tiers 1–4) for the Dutch A2 learning web application.
Does not import from `src/` or modify `package.json`, `src/`, or `public/`.

## Prerequisites
- Node.js `>= 20`
- Google Chrome installed at `C:\Program Files\Google\Chrome\Application\chrome.exe` (or set `E2E_CHROME_PATH`)
- `playwright-core` / `playwright` available via `PLAYWRIGHT_PATH`, `e2e/node_modules`, root `node_modules`, or `%LOCALAPPDATA%\npm-cache\_npx\*\node_modules\playwright-core`
- App dependencies (`node_modules/` and `.env.local`) provisioned in the repo root

## Usage
```powershell
# List all 120 registered tests and run the opaque-box static guard
node e2e/run-e2e.mjs --list

# Run full Tiers 1-4 suite (auto-detects build/ or starts dev server)
node e2e/run-e2e.mjs --tier=all

# Run a specific tier or test ID/prefix
node e2e/run-e2e.mjs --tier=1
node e2e/run-e2e.mjs --tier=1 --filter=T1-01

# Target an already running app or serve production build/
node e2e/run-e2e.mjs --tier=all --base-url=http://localhost:3000
node e2e/run-e2e.mjs --tier=all --serve-build
node e2e/run-e2e.mjs --tier=1 --start-dev --headless=false
```

## Output Artifacts
Generated under `e2e/results/` (gitignored):
- `e2e/results/e2e-report.json`
- `e2e/results/e2e-results.tap`
- `e2e/results/e2e-summary.md`
- `e2e/results/screenshots/*.png` (on test failure)
