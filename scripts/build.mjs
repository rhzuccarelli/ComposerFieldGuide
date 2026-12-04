// Composer Field Guide — static site + booklet PDF builder.
// Reads content/volumes/*.json, writes the GitHub Pages site to docs/.
//   npm run build        site + PDFs
//   npm run build -- --no-pdf   site only
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { renderProgressions } from './notation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'docs');
const withPdf = !process.argv.includes('--no-pdf');

const site = JSON.parse(fs.readFileSync(path.join(root, 'content/site.json'), 'utf8'));
const volumes = fs.readdirSync(path.join(root, 'content/volumes'))
  .filter((f) => f.endsWith('.json')).sort()
  .map((f) => JSON.parse(fs.readFileSync(path.join(root, 'content/volumes', f), 'utf8')));

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');
const pdfName = (v) => `composer-field-guide-vol-${v.slug}.pdf`;
const FOOT = 'Composer Field Guide · zuccarelli · barcelona';

// ---------- booklet pages (B7 passport, 88 × 125 mm) ----------

function row(idx, label, value, extra = '') {
  return `<div class="row ${extra}"><span class="r-i">${esc(idx)}</span><span class="r-l">${label}</span><span class="r-v">${value}</span></div>`;
}

function section(idx, label, body) {
  return `<section class="sec"><h3><span class="s-i">${esc(idx)}</span>${esc(label)}</h3>${body}</section>`;
}

function bookletPages(v, svgs) {
  const pages = [];
  let part = '00';
  const P = (kind, html) => pages.push({ kind, html, part });

  // Cover
  P('cover', `
    <div class="cover-top"><p class="cover-series">Composer Field Guide</p></div>
    <div class="cover-mid">
      <p class="code">Vol. ${pad(v.number)}</p>
      <h1 class="vol-title">${esc(v.title)}</h1>
      <p class="comment">${esc(v.subtitle)} ${esc(v.comment)}</p>
    </div>
    <div class="cover-foot"><p class="meta">${esc(v.mood)}</p></div>`);

  // Contents and how to read
  const toc = v.progressions.map((p, i) =>
    row(p.id, '', `${esc(p.name)}<br><span class="code">${esc(p.chords.map((c) => c.symbol).join(' – '))}</span>`, 'wide')).join('');
  P('front', `
    ${v.intro.map((t) => `<p class="lede">${esc(t)}</p>`).join('')}
    ${section('00', 'Contents', toc + row(pad(v.progressions.length + 1), '', 'Same dust<br><span class="meta-inline">Listening list.</span>', 'wide'))}
    ${section('00.1', 'How to read a chord', [
      row('Am7', 'Letter', 'The chord, as on a lead sheet.'),
      row('i7', 'Roman', 'Its degree in the key. Lower case is minor.'),
      row('La m7', 'Solfège', 'The same chord in Do Re Mi.'),
    ].join(''))}`);

  P('front', `
    ${section('00.2', 'Solfège', `<div class="solf">${[['C', 'Do'], ['D', 'Re'], ['E', 'Mi'], ['F', 'Fa'], ['G', 'Sol'], ['A', 'La'], ['B', 'Si']]
      .map(([l, s]) => `<span class="code">${l}</span><span>${s}</span>`).join('')}</div>
      <p class="small">♯ sostenido, ♭ bemol. Fa♯ = F♯.</p>`)}
    ${section('00.3', 'The drums', `<p class="small">${esc(v.drums)}</p>`)}
    ${section('00.4', 'Use', `<p class="small">Loop each progression for a few minutes. Change one thing. Write down what happened on the last pages.</p>`)}`);

  // Chapters
  for (const p of v.progressions) {
    part = p.id;
    P('chapter', `
      <div class="ch-head">
        <span class="code ch-i">${esc(p.id)}</span>
        <div><h2 class="ch-title">${esc(p.name)}</h2><p class="comment">${esc(p.comment)}</p></div>
      </div>
      ${row(`${p.id}.0`, 'Key', `<span class="code">${esc(p.key)}</span>`)}
      <figure class="staff">${svgs[p.id]}</figure>
      ${section(`${p.id}.1`, 'Spelled', [...new Map(p.chords.map((c) => [c.symbol, c])).values()]
        .map((c, i) => row(`${p.id}.1.${i + 1}`, `<span class="code">${esc(c.symbol)}</span>`, esc(c.spelled))).join(''))}`);

    P('chapter', `
      ${section(`${p.id}.2`, 'Why it works', p.why.map((t, i) => row(`${p.id}.2.${i + 1}`, '', esc(t), 'wide')).join(''))}
      ${section(`${p.id}.3`, 'Over the drums', `<p class="small">${esc(p.drums)}</p>`)}`);

    P('chapter', `
      ${section(`${p.id}.4`, 'Try', p.try.map((t, i) => row(`${p.id}.4.${i + 1}`, '', esc(t), 'wide')).join(''))}
      ${section(`${p.id}.5`, 'Heard in', p.heard.map((h, i) => `
        <div class="heard"><span class="r-i">${p.id}.5.${i + 1}</span><div>
          <p class="h-song">${esc(h.song)}</p><p class="h-artist">${esc(h.artist)}</p><p class="h-note">${esc(h.note)}</p>
        </div></div>`).join(''))}`);
  }

  // Back matter
  const n = pad(v.progressions.length + 1);
  part = n;
  P('back', `
    ${section(n, 'Same dust', v.listen.map((l, i) => `
      <div class="heard"><span class="r-i">${n}.${i + 1}</span><div>
        <p class="h-song">${esc(l.artist)}</p><p class="h-artist">${esc(l.what)}</p><p class="h-note">${esc(l.note)}</p>
      </div></div>`).join(''))}`);

  P('back', `
    ${section(pad(v.progressions.length + 2), 'Legend', v.legend.map((t) => `<p class="small">${esc(t)}</p>`).join(''))}
    <p class="meta colophon">Composer Field Guide, Vol. ${pad(v.number)}. ${esc(v.code)} · Rev. ${esc(v.rev)}.<br>Format B7, 88 × 125 mm. Passport size.<br>Set in Schibsted Grotesk and OCR B.</p>`);

  // Blank staff pages for notes, padding the booklet to a multiple of 4 (one folded sheet = 4 pages).
  const blank = `<p class="code notes-h">Notes</p>${Array.from({ length: 5 }, () => '<div class="blank-staff"><i></i><i></i><i></i><i></i><i></i></div>').join('')}`;
  while (pages.length % 4 !== 3) P('notes', blank);
  P('back-cover', `<div class="bc"><p class="cover-series">Composer Field Guide</p><p class="meta">${esc(v.code)} · Rev. ${esc(v.rev)}</p><p class="meta">${esc(site.url)}</p></div>`);

  const total = pages.length;
  return pages.map((pg, i) => {
    const sheet = `Sheet ${pad(i + 1)}/${pad(total)}`;
    const head = pg.kind === 'cover' || pg.kind === 'back-cover' ? '' :
      `<header class="p-head code-meta">${pg.part} · ${esc(v.code)} · Rev. ${esc(v.rev)} · ${sheet}</header>`;
    const foot = pg.kind === 'cover' || pg.kind === 'back-cover' ? '' : `<footer class="p-foot meta">${FOOT}</footer>`;
    return `<section class="page page-${pg.kind}">${head}<div class="p-body">${pg.html}</div>${foot}</section>`;
  });
}

// ---------- documents ----------

function doc({ title, description, css, body, depth }) {
  const up = depth ? '../'.repeat(depth) : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${css.map((c) => `<link rel="stylesheet" href="${up}assets/${c}">`).join('\n')}
</head>
<body>
${body}
</body>
</html>
`;
}

function sheetHeader(idx, kind, code) {
  return `<header class="d-head code-meta">${idx} · ${kind} · ${code} · Rev. A · Sheet 1/1</header>`;
}

function homePage() {
  const vols = site.volumes.map((sv) => {
    const v = volumes.find((x) => x.number === sv.number);
    if (v) {
      return row(pad(v.number), `<a href="volumes/${v.slug}/">${esc(v.title)}</a>`,
        `${esc(sv.mood)} <a href="volumes/${v.slug}/${pdfName(v)}">Download PDF.</a>`);
    }
    return row(pad(sv.number), esc(sv.title), `${esc(sv.mood)} <span class="meta-inline">In preparation.</span>`);
  }).join('');
  return doc({
    title: 'Composer Field Guide',
    description: site.description,
    css: ['base.css', 'site.css'],
    depth: 0,
    body: `<main class="sheet">
${sheetHeader('00.0', 'Index', 'CFG')}
<div class="d-title"><span class="code-meta">CFG</span><div><h1 class="name">Composer Field Guide</h1><p class="comment">${esc(site.comment)}</p></div></div>
${section('01', 'What this is', site.about.map((t, i) => row(`01.${i + 1}`, '', esc(t), 'wide')).join(''))}
${section('02', 'Volumes', vols)}
${section('03', 'Printing', [
      row('03.1', 'Format', '<span class="code">B7 · 88 × 125 mm</span> Passport size.'),
      row('03.2', 'Paper', 'Print at 100 %, not "fit to page". On A4, print several pages per sheet at actual size and trim.'),
      row('03.3', 'Pages', 'Always a multiple of 4. One folded sheet holds four.'),
    ].join(''))}
${section('04', 'Next', site.next.map((t, i) => row(`04.${i + 1}`, '', esc(t), 'wide')).join(''))}
<footer class="d-foot meta">Notation rendered with VexFlow. Set in Schibsted Grotesk and OCR B. ${FOOT}</footer>
</main>`,
  });
}

function volumePage(v, pages) {
  return doc({
    title: `${v.title} · Composer Field Guide Vol. ${pad(v.number)}`,
    description: `${v.subtitle} ${v.mood}`,
    css: ['base.css', 'site.css', 'booklet.css'],
    depth: 2,
    body: `<main class="sheet">
${sheetHeader(`${pad(v.number)}.0`, 'Volume', v.code)}
<p class="code-meta crumbs"><a href="../../">Composer Field Guide</a> / Vol. ${pad(v.number)}</p>
<div class="d-title"><span class="code-meta">Vol. ${pad(v.number)}</span><div><h1 class="name">${esc(v.title)}</h1><p class="comment">${esc(v.subtitle)} ${esc(v.comment)}</p></div></div>
${section('01', 'Booklet', [
      row('01.1', 'Download', `<a href="${pdfName(v)}">PDF, ${pages.length} pages.</a> <a href="booklet.html">Print view.</a>`),
      row('01.2', 'Format', `<span class="code">B7 · 88 × 125 mm · ${pages.length} pp</span>`),
      row('01.3', 'Mood', esc(v.mood)),
      row('01.4', 'Contents', v.progressions.map((p) => `${esc(p.id)} ${esc(p.name)}`).join('. ') + '.'),
    ].join(''))}
${section('02', 'Pages', '<p class="small">The booklet, as printed. 1:1 on most screens.</p>')}
</main>
<div class="spread">${pages.join('\n')}</div>
<footer class="sheet d-foot meta">${FOOT}</footer>`,
  });
}

function bookletDoc(v, pages) {
  return doc({
    title: `Composer Field Guide Vol. ${pad(v.number)} · ${v.title}`,
    description: v.subtitle,
    css: ['base.css', 'booklet.css'],
    depth: 2,
    body: `<div class="print">${pages.join('\n')}</div>`,
  });
}

// ---------- build ----------

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(root, 'site'), out, { recursive: true });
fs.writeFileSync(path.join(out, '.nojekyll'), '');

const built = [];
for (const v of volumes) {
  const svgs = await renderProgressions(v.progressions);
  const pages = bookletPages(v, svgs);
  const dir = path.join(out, 'volumes', v.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), volumePage(v, pages));
  fs.writeFileSync(path.join(dir, 'booklet.html'), bookletDoc(v, pages));
  built.push({ v, dir, pages: pages.length });
}
fs.writeFileSync(path.join(out, 'index.html'), homePage());

if (withPdf) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const { v, dir, pages } of built) {
    await page.goto('file://' + path.join(dir, 'booklet.html'));
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(dir, pdfName(v)), width: '88mm', height: '125mm', printBackground: true, preferCSSPageSize: true });
    console.log(`PDF  vol ${pad(v.number)}  ${pages} pages  ${path.relative(root, path.join(dir, pdfName(v)))}`);
  }
  await browser.close();
}
console.log(`Site ${path.relative(root, out)}/  (${volumes.length} volume${volumes.length === 1 ? '' : 's'})`);
