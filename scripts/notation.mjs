// Renders chord progressions to SVG staff notation with VexFlow, inside headless Chromium.
// Output SVG is self-contained (glyphs are paths), so the site and the PDF share it.
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const vexflowPath = fileURLToPath(new URL('../node_modules/vexflow/build/cjs/vexflow.js', import.meta.url));

// Geometry of one 4-bar line, in SVG user units (1 unit ≈ 1 CSS px at booklet size).
export const LAYOUT = { width: 280, height: 132, firstBar: 82, staveY: 14 };

function renderInPage({ chords, layout }) {
  const VF = Vex.Flow;
  const { Renderer, Stave, StaveNote, Voice, Formatter, Accidental } = VF;
  const div = document.createElement('div');
  document.body.appendChild(div);
  const r = new Renderer(div, Renderer.Backends.SVG);
  r.resize(layout.width, layout.height);
  const ctx = r.getContext();
  ctx.setFillStyle('#111111');
  ctx.setStrokeStyle('#111111');

  const rest = (layout.width - layout.firstBar - 1) / (chords.length - 1);
  let x = 0;
  const bars = [];
  chords.forEach((c, i) => {
    const w = i === 0 ? layout.firstBar : rest;
    const stave = new Stave(x, layout.staveY, w, { space_above_staff_ln: 2, space_below_staff_ln: 2 });
    stave.setStyle({ strokeStyle: '#111111', fillStyle: '#111111' });
    if (i === 0) stave.addClef('treble');
    if (i === chords.length - 1) stave.setEndBarType(VF.Barline.type.END);
    stave.setContext(ctx).draw();

    const note = new StaveNote({ keys: c.notes, duration: 'w', align_center: true });
    note.setStyle({ fillStyle: '#111111', strokeStyle: '#111111' });
    c.notes.forEach((k, idx) => {
      const acc = k.split('/')[0].slice(1);
      if (acc) note.addModifier(new Accidental(acc), idx);
    });
    const voice = new Voice({ num_beats: 4, beat_value: 4 }).addTickables([note]);
    new Formatter().joinVoices([voice]).format([voice], w - (i === 0 ? stave.getNoteStartX() - x : 0) - 10);
    voice.draw(ctx, stave);
    bars.push({ x0: i === 0 ? stave.getNoteStartX() : x, x1: x + w });
    x += w;
  });
  const svg = div.querySelector('svg');
  svg.removeAttribute('width');
  svg.removeAttribute('height');
  svg.removeAttribute('style');
  svg.setAttribute('viewBox', `0 0 ${layout.width} ${layout.height}`);
  svg.setAttribute('class', 'notation');
  svg.setAttribute('role', 'img');
  return { inner: svg.innerHTML, bars, topLine: layout.staveY + 20, bottomLine: layout.staveY + 60 };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export async function renderProgressions(progressions) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent('<!doctype html><body></body>');
  await page.addScriptTag({ path: vexflowPath });
  const out = {};
  for (const p of progressions) {
    const r = await page.evaluate(renderInPage, { chords: p.chords, layout: LAYOUT });
    // Text rows drawn by us so they inherit the site fonts: chord symbol above, Roman numeral and solfège below.
    const rows = p.chords.map((c, i) => {
      const cx = (r.bars[i].x0 + r.bars[i].x1) / 2;
      return `<text class="n-sym" x="${cx}" y="10" text-anchor="middle">${esc(c.symbol)}</text>` +
        `<text class="n-rom" x="${cx}" y="${LAYOUT.height - 20}" text-anchor="middle">${esc(c.roman)}</text>` +
        `<text class="n-sol" x="${cx}" y="${LAYOUT.height - 6}" text-anchor="middle">${esc(c.solfege)}</text>`;
    }).join('');
    const label = `${p.name}: ${p.chords.map((c) => c.symbol).join(' – ')}`;
    out[p.id] = `<svg class="notation" viewBox="0 0 ${LAYOUT.width} ${LAYOUT.height}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${r.inner}${rows}</svg>`;
  }
  await browser.close();
  return out;
}
