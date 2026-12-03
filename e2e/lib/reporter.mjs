import fs from 'node:fs';
import path from 'node:path';
import { RESULTS_DIR } from '../config.mjs';

export function writeReports({ results, durationMs, meta }) {
  fs.mkdirSync(RESULTS_DIR, { recursive: true });

  const total = results.length;
  const passed = results.filter(r => r.status === 'passed').length;
  const failed = results.filter(r => r.status === 'failed').length;
  const skipped = results.filter(r => r.status === 'skipped').length;

  const byTier = {};
  const byFeature = {};
  for (const r of results) {
    byTier[r.tier] = byTier[r.tier] || { total: 0, passed: 0, failed: 0 };
    byTier[r.tier].total += 1;
    byTier[r.tier][r.status === 'passed' ? 'passed' : 'failed'] += 1;

    byFeature[r.feature] = byFeature[r.feature] || { total: 0, passed: 0, failed: 0 };
    byFeature[r.feature].total += 1;
    byFeature[r.feature][r.status === 'passed' ? 'passed' : 'failed'] += 1;
  }

  const report = {
    generatedAt: new Date().toISOString(),
    ...meta,
    total,
    passed,
    failed,
    skipped,
    durationMs,
    tiers: byTier,
    features: byFeature,
    results
  };

  const jsonPath = path.join(RESULTS_DIR, 'e2e-report.json');
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), 'utf8');

  const tapLines = ['TAP version 13', `1..${total}`];
  results.forEach((r, idx) => {
    const num = idx + 1;
    const prefix = r.status === 'passed' ? 'ok' : 'not ok';
    tapLines.push(`${prefix} ${num} - ${r.id} [${r.tier}/${r.feature}] ${r.title}`);
    if (r.status !== 'passed' && r.error) {
      tapLines.push('  ---');
      tapLines.push(`  message: ${JSON.stringify(r.error)}`);
      if (r.screenshotPath) {
        tapLines.push(`  screenshot: ${JSON.stringify(r.screenshotPath)}`);
      }
      tapLines.push('  ...');
    }
  });
  const tapPath = path.join(RESULTS_DIR, 'e2e-results.tap');
  fs.writeFileSync(tapPath, tapLines.join('\n') + '\n', 'utf8');

  const mdLines = [
    '# E2E Test Execution Summary',
    '',
    `- **Generated:** ${report.generatedAt}`,
    `- **Base URL:** ${meta.baseUrl || 'N/A'} (${meta.serverMode || 'N/A'})`,
    `- **Total:** ${total} | **Passed:** ${passed} | **Failed:** ${failed} | **Duration:** ${(durationMs / 1000).toFixed(2)}s`,
    '',
    '## By Tier',
    '| Tier | Total | Passed | Failed |',
    '|---|---:|---:|---:|',
    ...Object.entries(byTier).map(([tier, s]) => `| ${tier} | ${s.total} | ${s.passed} | ${s.failed} |`),
    '',
    '## By Feature',
    '| Feature | Total | Passed | Failed |',
    '|---|---:|---:|---:|',
    ...Object.entries(byFeature).sort((a, b) => a[0].localeCompare(b[0])).map(([feat, s]) => `| ${feat} | ${s.total} | ${s.passed} | ${s.failed} |`)
  ];

  const failures = results.filter(r => r.status !== 'passed');
  if (failures.length > 0) {
    mdLines.push('', '## Failures', '');
    for (const f of failures) {
      mdLines.push(`- **${f.id}** (${f.tier}, ${f.feature}) — ${f.title}: \`${f.error}\`${f.screenshotPath ? ` (screenshot: \`${f.screenshotPath}\`)` : ''}`);
    }
  }

  const mdPath = path.join(RESULTS_DIR, 'e2e-summary.md');
  fs.writeFileSync(mdPath, mdLines.join('\n') + '\n', 'utf8');

  return { jsonPath, tapPath, mdPath, report };
}
