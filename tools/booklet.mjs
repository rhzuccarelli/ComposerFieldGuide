// Prints each volume's booklet view (volume.html?booklet) to a B7 PDF in pdf/.
// The site itself needs no build step; this is only for the PDFs.
//   npm install && npm run booklet
import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VOLUMES = ['dust-and-groove'];

const browser = await chromium.launch();
const page = await browser.newPage();
page.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
for (const v of VOLUMES) {
  await page.goto(`file://${path.join(root, v + '.html')}?booklet`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.body.dataset.pages);
  const n = await page.evaluate(() => document.body.dataset.pages);
  await page.pdf({ path: path.join(root, 'pdf', v + '.pdf'), width: '88mm', height: '125mm', printBackground: true, preferCSSPageSize: true });
  console.log(`pdf/${v}.pdf  ${n} pages`);
}
await browser.close();
