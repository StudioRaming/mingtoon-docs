import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildRoot = path.resolve(root, 'build');
if (!fs.existsSync(buildRoot) || !fs.statSync(buildRoot).isDirectory()) {
  throw new Error(`postbuild redirect guard: missing build root ${buildRoot}`);
}

const base = '/mingtoon-docs';
const locales = [
  {dir: '', title: 'MingToon 0.1.12 초안'},
  {dir: 'en', title: 'MingToon 0.1.12 draft'},
  {dir: 'ja', title: 'MingToon 0.1.12 下書き'},
];
const versions = ['0.1.12-preview.1', '0.1.12-preview.2', '0.1.12-preview.3', '0.1.12-preview.4'];
const targetPath = (dir) => `${base}/${dir ? `${dir}/` : ''}changelog/0.1.12#v0112`;

for (const locale of locales) {
  for (const version of versions) {
    const relative = path.join(locale.dir, 'changelog', `${version}.html`);
    const output = path.resolve(buildRoot, relative);
    const withinBuild = path.relative(buildRoot, output);
    if (withinBuild.startsWith('..') || path.isAbsolute(withinBuild) || !output.startsWith(buildRoot + path.sep)) {
      throw new Error(`postbuild redirect guard: output escapes build root: ${output}`);
    }
    const parent = path.dirname(output);
    if (!fs.existsSync(parent)) {
      fs.mkdirSync(parent, {recursive: true});
    }
    const target = targetPath(locale.dir);
    const escapedTarget = JSON.stringify(target);
    const html = `<!doctype html>
<html lang="${locale.dir || 'ko'}">
<head>
<meta charset="utf-8">
<title>${locale.title}</title>
<meta http-equiv="refresh" content="0; url=${target}">
<link rel="canonical" href="${target}">
</head>
<body>
<p>This preview note is an internal archive. Read the <a href="${target}">MingToon 0.1.12 patch notes</a>.</p>
<script>location.replace(${escapedTarget});</script>
</body>
</html>
`;
    fs.writeFileSync(output, html, 'utf8');
  }
}
console.log(`Wrote ${locales.length * versions.length} preview redirect shells under ${buildRoot}`);
 
