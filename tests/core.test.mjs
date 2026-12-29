import test from 'node:test';
import assert from 'node:assert';
import { execFileSync, spawnSync } from 'node:child_process';
import { load, validate, root } from '../scripts/catalog.mjs';
const cli = (...a) => execFileSync('node', [`${root}bin/opendeploy.mjs`, ...a]).toString();
test('repository content is valid', () => assert.deepEqual(validate(load()), []));
test('rejects duplicates and unproven verification', () => {
  const d = load();
  d.recipes.push({ ...d.recipes[0], verification: { status: 'local-verified', evidence: [] } });
  const e = validate(d).join();
  assert.match(e, /duplicate id/);
  assert.match(e, /requires passing evidence/);
});
test('search is case-insensitive', () => assert.match(cli('troubleshoot', 'eresolve'), /npm-eresolve/));
test('empty search', () => assert.match(cli('search', 'zzzz'), /No matches/));
test('--json prints the same records as the text output', () => {
  for (const args of [['list'], ['search', 'react'], ['troubleshoot', 'eresolve']]) {
    const records = JSON.parse(cli(...args, '--json'));
    assert.ok(records.length > 0);
    assert.equal(records.map((r) => `${r.id}\t${r.title}\n`).join(''), cli(...args));
  }
});
test('--json prints an empty array without matches', () => assert.deepEqual(JSON.parse(cli('search', 'zzzz', '--json')), []));
test('list --platform filters recipes case-insensitively', () => {
  const out = cli('list', '--platform', 'render');
  assert.match(out, /express-render/);
  assert.match(out, /fastapi-render/);
  assert.doesNotMatch(out, /nextjs-vercel/);
  assert.deepEqual(JSON.parse(cli('list', '--platform=RENDER', '--json')).map((r) => r.id),
    out.trim().split('\n').map((line) => line.split('\t')[0]));
});
test('list --platform accepts platform ids and reports no matches', () => {
  assert.match(cli('list', '--platform', 'cloudflare-pages'), /astro-cloudflare/);
  assert.match(cli('list', '--platform', 'Railway'), /No matches/);
  assert.deepEqual(JSON.parse(cli('list', '--platform', 'Railway', '--json')), []);
});
test('list --platform rejects unknown platforms', () => {
  const r = spawnSync('node', [`${root}bin/opendeploy.mjs`, 'list', '--platform', 'nope'], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Unknown platform "nope"/);
  assert.match(r.stderr, /Render/);
});
test('unknown recipe fails', () => assert.equal(spawnSync('node', [`${root}bin/opendeploy.mjs`, 'recipe', 'nope']).status, 1));
