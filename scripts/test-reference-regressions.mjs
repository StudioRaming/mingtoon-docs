#!/usr/bin/env node
// Focused regressions for row-owned gates and runtime Korean UI labels.
// Regenerates only the 21 owned reference pages; no site build or product write.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readKoreanLabelNormalizer, readTextCatalogue } from './lib-inspector-order.mjs';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = process.argv[2] || process.env.MINGTOON_ROOT ||
  'C:/Users/zmnbn/AppData/Local/VRChatCreatorCompanion/VRChatProjects/New Project1231231234/Assets/StudioRaming/MingToon';
const reportPath = path.join(SITE, 'work/release-refresh-20260930/reference-generator.json');
const pages = ['basics', 'light-and-shadow', 'rim', 'depth-effects', 'detail-maps', 'character', 'outline'];
const locales = ['ko', 'en', 'ja'];
const localeRoot = (locale) => locale === 'ko' ? 'docs' : `i18n/${locale}/docusaurus-plugin-content-docs/current`;
const files = locales.flatMap((locale) => pages.map((page) => `${localeRoot(locale)}/reference/${page}.md`));
const read = (relative) => fs.readFileSync(path.join(SITE, relative), 'utf8');
const hash = (relative) => crypto.createHash('sha256').update(read(relative)).digest('hex');
const ids = (text) => [...text.matchAll(/\{#([^}]+)\}|<span id="([^"]+)"/g)].map((m) => m[1] || m[2]);
const normalize = readKoreanLabelNormalizer(ROOT);
const { entries: catalogue } = readTextCatalogue(ROOT);
const expectedPrefix = { ko: '표시 조건:', en: 'Visibility:', ja: '表示条件：' };

function generate() {
  const result = spawnSync(process.execPath, [path.join(SITE, 'scripts/gen-reference.mjs'), ROOT, SITE], {
    cwd: SITE, encoding: 'utf8', env: { ...process.env, MINGTOON_GEN_REPORT: reportPath },
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
}

const results = [];
function check(name, fn) {
  fn();
  results.push({ name, passed: true });
}

try {
  generate();
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  const sourceRows = report.sourceMap;
  const find = (prop) => sourceRows.find((row) => row.prop === prop);
  const renderedRow = (locale, page, prop) => read(`${localeRoot(locale)}/${page}`)
    .split('\n').find((line) => line.startsWith('| **') && line.includes(`\`${prop}\``));

  check('partial MLC: only emission master is gated, normal emission remains available', () => {
    assert.equal(find('_EmissionMasterIntensity').gate, 'mlc');
    for (const prop of ['_EmissionEnabled', '_EmissionMap', '_EmissionIntensity']) assert.equal(find(prop).gate, null);
    for (const locale of locales) {
      const master = renderedRow(locale, 'reference/detail-maps.md', '_EmissionMasterIntensity');
      assert.ok(master.includes(expectedPrefix[locale]) && master.includes('Ming Light Controller'));
      for (const prop of ['_EmissionEnabled', '_EmissionMap', '_EmissionIntensity'])
        assert.ok(!renderedRow(locale, 'reference/detail-maps.md', prop).includes(expectedPrefix[locale]));
    }
  });

  check('unified shadow: only the second band is hidden; form shadow stays available', () => {
    const form = sourceRows.filter((row) => row.section === 'form_shadow');
    const gated = form.filter((row) => row.gate === 'unified_shadow_off');
    assert.ok(gated.length > 0);
    assert.ok(gated.every((row) => row.prop.startsWith('_FormShadow2nd')));
    for (const prop of ['_FormShadowEnabled', '_FormShadowColor', '_FormShadowMidPoint', '_UnifiedShadowEnabled', '_UnifiedShadowColorMap'])
      assert.equal(find(prop).gate, null);
    for (const locale of locales) for (const row of form) {
      const line = renderedRow(locale, row.page, row.prop);
      assert.equal(line.includes(expectedPrefix[locale]), Boolean(row.gate), `${locale} ${row.prop}`);
    }
  });

  check('row gate descriptions never become a module-wide paragraph', () => {
    for (const locale of locales) for (const page of pages) {
      const relative = `${localeRoot(locale)}/reference/${page}.md`;
      const rows = sourceRows.filter((row) => row.page === `reference/${page}.md`);
      for (const row of rows) {
        const line = renderedRow(locale, row.page, row.prop);
        assert.ok(line, `${locale} ${row.prop} is absent`);
        assert.equal(line.includes(expectedPrefix[locale]), Boolean(row.gate), `${locale} ${row.prop}`);
      }
      const prose = read(relative).split('\n').filter((line) => !line.startsWith('|')).join('\n');
      assert.ok(!prose.includes(expectedPrefix[locale]), relative);
      assert.ok(!prose.includes('Ming Light Controller'), `${relative} broad MLC prerequisite`);
    }
  });

  check('Korean labels follow the live normalizer; tooltip wording stays separate', () => {
    assert.equal(normalize('노말 MatCap 맷캡 뎁스 번짐 부드러움 흐림'), '노멀 매트캡 매트캡 깊이 흐리게 흐리게 흐리게');
    assert.equal(find('_NormalMapShadowEnabled').label.ko, '노멀맵 그림자 사용');
    const soft = renderedRow('ko', 'reference/light-and-shadow.md', '_FormShadow2ndSoftness');
    assert.ok(soft.includes('**2차 그림자 흐리게**'));
    assert.ok(soft.includes('번짐 폭'), 'GetTooltip must retain the source word 번짐');
    const normal = renderedRow('ko', 'reference/detail-maps.md', '_NormalMapShadowEnabled');
    assert.ok(normal.includes('노말 레이어'), 'GetTooltip must retain the source word 노말');
    for (const row of sourceRows) assert.equal(row.label.ko, normalize(row.label.ko), row.prop);
    const entry = catalogue.get('prop._NormalMapShadowEnabled');
    for (const locale of ['en', 'ja']) assert.equal(find('_NormalMapShadowEnabled').label[locale], entry[locale]);
  });

  check('locale rows/IDs, source coverage and existing anchors remain intact', () => {
    const rowCounts = locales.map((locale) => report.locales[locale].reduce((sum, page) => sum + page.rows, 0));
    assert.deepEqual(rowCounts, [733, 733, 733]);
    assert.equal(sourceRows.length, 733);
    assert.ok(sourceRows.every((row) => row.source));
    assert.equal(report.unplaced.filter((row) => row.why.startsWith('not collected')).length, 0);
    assert.equal(report.maskPacks.length, 9);
    for (const relative of files) {
      const text = read(relative), current = ids(text);
      assert.equal(current.length, new Set(current).size, `${relative} duplicate id`);
      const old = execFileSync('git', ['show', `HEAD:${relative}`], { cwd: SITE, encoding: 'utf8' });
      for (const id of ids(old)) assert.ok(current.includes(id), `${relative} missing ${id}`);
      for (const line of text.split('\n').filter((line) => line.startsWith('| **')))
        assert.equal((line.match(/(?<!\\)\|/g) || []).length, 7, `${relative} malformed table`);
    }
    for (const page of pages) for (const locale of ['en', 'ja'])
      assert.deepEqual(ids(read(`${localeRoot(locale)}/reference/${page}.md`)), ids(read(`docs/reference/${page}.md`)));
  });

  check('regeneration preserves SHA256 for all 21 reference pages', () => {
    const before = files.map(hash);
    generate();
    assert.deepEqual(files.map(hash), before);
  });

  console.log(JSON.stringify({ passed: true, regressions: results.length, rowsPerLocale: 733, referenceFiles: files.length, results }, null, 2));
} catch (error) {
  console.error(JSON.stringify({ passed: false, completedChecks: results, error: error.message }, null, 2));
  process.exitCode = 1;
}
