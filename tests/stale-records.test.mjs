import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { staleRecords } from '../scripts/stale-records.mjs';
import { root } from '../scripts/catalog.mjs';

test('stale report excludes records on the cutoff and includes older records', () => {
  const data = { recipes: [
    { id: 'older', title: 'Older record', updated: '2026-01-09' },
    { id: 'cutoff', title: 'Cutoff record', updated: '2026-01-10' },
    { id: 'newer', title: 'Newer record', updated: '2026-01-11' }
  ] };

  assert.deepEqual(staleRecords(data, 10, '2026-01-20'), [{
    group: 'recipes',
    id: 'older',
    title: 'Older record',
    updated: '2026-01-09',
    ageDays: 11
  }]);
});

test('stale report CLI emits machine-readable JSON', () => {
  const result = spawnSync(process.execPath, [
    `${root}scripts/stale-records.mjs`, '--days', '0', '--as-of', '2026-12-23'
  ], { encoding: 'utf8' });

  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.thresholdDays, 0);
  assert.equal(report.asOf, '2026-12-23');
  assert.equal(report.cutoffDate, '2026-12-23');
  assert.ok(report.records.every(record => record.updated < report.cutoffDate));
});

test('stale report rejects invalid thresholds and dates', () => {
  assert.throws(() => staleRecords({}, -1, '2026-01-20'), /non-negative integer/);
  assert.throws(() => staleRecords({}, 10, '2026-02-31'), /valid YYYY-MM-DD/);
});
