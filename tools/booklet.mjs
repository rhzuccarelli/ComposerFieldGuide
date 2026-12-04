// Prints every volume's booklet views to PDF in pdf/:
//   <volume>-passport.pdf     reader, B7 passport, 88 × 125 mm, one page per sheet
//   <volume>-a6.pdf           reader, A6, 105 × 148 mm
// Signatures (N sheets folded together, on A4 or A3) are made from these in the browser, by Export to PDF.
// The site needs no build step; this is only for the PDFs.  npm install && npm run booklet
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VOLUMES = ['dust-and-groove'];
const OUTPUTS = [
  { suffix: 'passport', q: 'booklet=b7', size: { width: '88mm', height: '125mm' } },
  { suffix: 'a6', q: 'booklet=a6', size: { width: '105mm', height: '148mm' } },
];

const browser = await chromium.launch();
const page = await browser.newPage();
page.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
for (const v of VOLUMES) {
  const counts = {};
  for (const o of OUTPUTS) {
    await page.goto(`file://${path.join(root, v + '.html')}?${o.q}`);
    await page.waitForFunction(() => document.body.dataset.pages);
    const { pages } = await page.evaluate(() => ({ ...document.body.dataset }));
    const file = `pdf/${v}-${o.suffix}.pdf`;
    await page.pdf({ path: path.join(root, file), ...o.size, printBackground: true, preferCSSPageSize: true });
    console.log(`${file}  ${pages} pages`);
    counts[o.q.match(/booklet=(\w+)/)[1]] = { pages: +pages };
  }
  // write the page counts into the volume, for its Export panel
  const html = path.join(root, v + '.html');
  const src = fs.readFileSync(html, 'utf8');
  // v changes whenever a PDF changes, so browsers fetch the new one instead of a cached copy
  const ver = hash(...OUTPUTS.map((o) => `pdf/${v}-${o.suffix}.pdf`));
  const line = `const EXPORT = { slug: '${v}', v: '${ver}', b7: { pages: ${counts.b7.pages} }, a6: { pages: ${counts.a6.pages} } };`;
  fs.writeFileSync(html, src.replace(/^const EXPORT = .*$/m, line));
}
// stamp the shared engine into every page the same way: assets/cfg.js?v=…, assets/cfg.css?v=…
const assetVer = hash('assets/cfg.js', 'assets/cfg.css');
for (const f of [...VOLUMES.map((v) => v + '.html'), 'index.html']) {
  const p = path.join(root, f);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/assets\/cfg\.(js|css)(\?v=\w+)?"/g, `assets/cfg.$1?v=${assetVer}"`));
}
function hash(...files) {
  const h = crypto.createHash('sha256');
  files.forEach((f) => h.update(fs.readFileSync(path.join(root, f))));
  return h.digest('hex').slice(0, 8);
}
await browser.close();
