import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { root } from '../scripts/catalog.mjs';
import { verificationReport } from '../scripts/verify.mjs';

const validReport = {
  recipe: 'fastapi-render',
  status: 'local-verified',
  evidence: [{
    type: 'local-verified',
    date: '2026-12-29',
    runtime: 'Python 3.14',
    command: 'python -m pytest',
    check: 'All tests passed',
    result: 'passed'
  }]
};

test('verification report accepts explicit passing local evidence', () => {
  const report = verificationReport(validReport);
  assert.equal(report.recipe.id, 'fastapi-render');
  assert.equal(report.verification.status, 'local-verified');
  assert.deepEqual(report.verification.evidence, validReport.evidence);
  assert.equal(report.valid, true);
});

test('verification report rejects invalid status, date, and evidence', () => {
  assert.throws(() => verificationReport({ ...validReport, status: 'live-verified' }), /Status must be local-verified/);
  assert.throws(() => verificationReport({
    ...validReport,
    evidence: [{ ...validReport.evidence[0], date: '2026-02-30' }]
  }), /valid YYYY-MM-DD date/);
  assert.throws(() => verificationReport({
    ...validReport,
    evidence: [{ ...validReport.evidence[0], result: 'failed' }]
  }), /result must be passed/);
  assert.throws(() => verificationReport({ ...validReport, evidence: [] }), /non-empty array/);
  assert.throws(() => verificationReport({ ...validReport, recipe: 'unknown-recipe' }), /Unknown recipe/);
});

test('CLI reports supplied evidence without executing its command text', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'recipe-verification-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const inputPath = path.join(directory, 'report.json');
  const sentinelPath = path.join(directory, 'command-was-run');
  const input = structuredClone(validReport);
  input.evidence[0].command = `node -e "require('node:fs').writeFileSync('${sentinelPath}', 'executed')"`;
  fs.writeFileSync(inputPath, JSON.stringify(input));

  const result = spawnSync(process.execPath, [`${root}scripts/verify.mjs`, inputPath], { encoding: 'utf8' });

  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).verification.evidence[0].command, input.evidence[0].command);
  assert.equal(fs.existsSync(sentinelPath), false);
});

test('CLI rejects malformed JSON and missing input', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'recipe-verification-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const inputPath = path.join(directory, 'malformed.json');
  fs.writeFileSync(inputPath, '{"recipe":');
  const malformed = spawnSync(process.execPath, [`${root}scripts/verify.mjs`, inputPath], { encoding: 'utf8' });
  const missing = spawnSync(process.execPath, [`${root}scripts/verify.mjs`], { encoding: 'utf8' });
  assert.equal(malformed.status, 1);
  assert.match(malformed.stderr, /JSON|position|property/i);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Usage:/);
});
