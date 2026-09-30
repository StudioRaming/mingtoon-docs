import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./new-patch-note.mjs', import.meta.url));
const dirs = ['docs/changelog', 'i18n/en/docusaurus-plugin-content-docs/current/changelog',
  'i18n/ja/docusaurus-plugin-content-docs/current/changelog'];

function fixture(t, newline = '\n') {
  const root = mkdtempSync(join(tmpdir(), 'mingtoon-patch-note-test-'));
  t.after(() => rmSync(root, {recursive: true, force: true}));
  mkdirSync(join(root, dirs[0]), {recursive: true});
  writeFileSync(join(root, dirs[0], '_template.md'), [
    '---', 'id: vTEMPLATE', 'title: TEMPLATE', '---',
    '<!-- template instructions -->', '# Release summary', '',
  ].join(newline));
  return root;
}

for (const newline of ['\n', '\r\n']) {
  test(`creates all preview locales and removes template metadata (${JSON.stringify(newline)})`, t => {
    const root = fixture(t, newline);
    const run = spawnSync(process.execPath, [script, '0.1.12-preview.1'], {cwd: root, encoding: 'utf8'});
    assert.equal(run.status, 0, run.stderr);
    for (const dir of dirs) {
      const body = readFileSync(join(root, dir, '0.1.12-preview.1.md'), 'utf8');
      assert.match(body, /^---\nid: v0\.1\.12-preview\.1\n/);
      assert.match(body, /slug: \/changelog\/0\.1\.12-preview\.1\n/);
      assert.match(body, /sidebar_position: -112\n/);
      assert.ok(!body.includes('vTEMPLATE'));
      assert.ok(!body.includes('template instructions'));
      assert.ok(body.includes('# Release summary'));
    }
  });
}

test('does not overwrite existing notes', t => {
  const root = fixture(t);
  for (const dir of dirs) {
    mkdirSync(join(root, dir), {recursive: true});
    writeFileSync(join(root, dir, '0.1.12-preview.1.md'), `author content ${dir}`);
  }
  const run = spawnSync(process.execPath, [script, '0.1.12-preview.1'], {cwd: root, encoding: 'utf8'});
  assert.equal(run.status, 0);
  for (const dir of dirs) {
    assert.equal(readFileSync(join(root, dir, '0.1.12-preview.1.md'), 'utf8'), `author content ${dir}`);
  }
});

test('keeps stable and historical single-suffix versions supported', t => {
  const root = fixture(t);
  for (const version of ['0.1.12', '0.1.12-preview']) {
    const run = spawnSync(process.execPath, [script, version], {cwd: root, encoding: 'utf8'});
    assert.equal(run.status, 0, run.stderr);
    assert.ok(existsSync(join(root, dirs[0], `${version}.md`)));
  }
});

test('rejects malformed versions and path escapes without writing notes', t => {
  const root = fixture(t);
  for (const version of ['../outside', '0.1.12-preview..1', '0.1.12-preview.1/../../outside']) {
    const run = spawnSync(process.execPath, [script, version], {cwd: root, encoding: 'utf8'});
    assert.equal(run.status, 1);
    assert.match(run.stderr, /^usage:/);
  }
  assert.ok(!existsSync(join(root, dirs[0], '0.1.12-preview.1.md')));
});
