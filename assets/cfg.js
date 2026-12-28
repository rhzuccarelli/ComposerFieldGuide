// Glyph outlines from Bravura (SIL Open Font License 1.1, Steinberg Media Technologies), at 10 px per staff space.
// Origin: clef on the G line; accidentals and noteheads at their vertical centre, left edge.
const GLYPH = {
  gClef: 'M15.581 -17.222C15.523 -17.712,15.581 -17.741,15.84 -18C20.333 -22.176,23.731 -27.446,23.731 -33.811C23.731 -37.411,22.723 -40.982,21.024 -43.459C20.39 -44.381,19.325 -45.533,18.864 -45.533C18.288 -45.533,16.992 -44.467,16.186 -43.546C13.104 -40.147,12.096 -34.963,12.096 -30.643C12.096 -28.253,12.413 -25.546,12.701 -23.846C12.787 -23.357,12.816 -23.27,12.326 -22.838C6.336 -17.914,0 -11.981,0 -3.6C0 3.6,4.925 10.454,15.091 10.454C16.042 10.454,17.136 10.368,17.971 10.195C18.403 10.109,18.49 10.08,18.576 10.57C19.066 13.363,19.699 16.963,19.699 18.922C19.699 25.056,15.552 25.805,13.104 25.805C10.858 25.805,9.792 25.142,9.792 24.595C9.792 24.307,10.166 24.192,11.117 23.875C12.413 23.501,13.882 22.406,13.882 19.987C13.882 17.712,12.442 15.754,9.907 15.754C7.142 15.754,5.472 17.971,5.472 20.534C5.472 23.213,7.085 27.302,13.363 27.302C16.128 27.302,21.514 26.035,21.514 19.008C21.514 16.618,20.765 12.701,20.333 10.109C20.246 9.619,20.275 9.677,20.851 9.418C25.056 7.747,27.821 4.234,27.821 -0.461C27.821 -5.76,23.933 -10.454,17.827 -10.454C16.762 -10.454,16.762 -10.454,16.618 -11.203M19.498 -39.11C20.851 -39.11,21.974 -37.987,21.974 -35.712C21.974 -31.104,18.029 -27.36,14.774 -24.509C14.486 -24.25,14.314 -24.307,14.227 -24.854C14.054 -25.92,13.968 -27.331,13.968 -28.656C13.968 -35.136,16.963 -39.11,19.498 -39.11M14.976 -10.858C15.091 -10.08,15.091 -10.109,14.342 -9.878C10.714 -8.64,8.323 -5.357,8.323 -1.814C8.323 1.901,10.282 4.55,13.104 5.53C13.45 5.645,13.939 5.76,14.227 5.76C14.544 5.76,14.717 5.558,14.717 5.299C14.717 5.011,14.4 4.896,14.112 4.781C12.355 4.032,11.117 2.246,11.117 0.346C11.117 -2.045,12.73 -3.802,15.264 -4.522C15.926 -4.694,16.013 -4.637,16.099 -4.176L18.173 8.179C18.259 8.64,18.202 8.64,17.597 8.755C16.934 8.87,16.099 8.957,15.264 8.957C8.006 8.957,3.312 4.925,3.312 -0.835C3.312 -3.283,3.744 -6.566,7.171 -10.454C9.677 -13.219,11.578 -14.774,13.507 -16.33C13.939 -16.675,14.026 -16.618,14.112 -16.186M17.827 -4.262C17.741 -4.781,17.798 -4.896,18.288 -4.838C21.658 -4.55,24.422 -1.728,24.422 1.901C24.422 4.522,22.838 6.624,20.534 7.805C20.045 8.035,19.958 8.035,19.872 7.546',
  accidentalSharp: 'M9.821 -4.896C10.109 -5.011,10.339 -5.357,10.339 -5.587L10.339 -8.554C10.339 -8.755,10.195 -8.87,10.022 -8.87C9.965 -8.87,9.907 -8.87,9.821 -8.842C9.821 -8.842,8.986 -8.496,8.784 -8.467C8.496 -8.467,8.208 -8.669,8.208 -8.986L8.208 -14.054C8.208 -14.314,7.949 -14.515,7.632 -14.515C7.229 -14.515,6.97 -14.314,6.97 -14.054L6.97 -8.669C6.912 -8.266,6.797 -7.718,6.422 -7.459C5.933 -7.171,4.522 -6.595,3.802 -6.422C3.456 -6.422,3.312 -6.912,3.312 -7.258L3.312 -12.24C3.312 -12.47,3.024 -12.701,2.736 -12.701C2.333 -12.701,2.074 -12.47,2.074 -12.24L2.074 -6.624C2.074 -6.048,1.814 -5.645,1.584 -5.53C1.325 -5.386,0.49 -5.069,0.49 -5.069C0.202 -4.982,0 -4.637,0 -4.406L0 -1.44C0 -1.21,0.115 -1.066,0.374 -1.066L0.461 -1.123C0.49 -1.123,1.123 -1.382,1.44 -1.526L1.498 -1.584C1.814 -1.584,2.074 -1.152,2.074 -0.835L2.074 3.283C2.074 3.744,1.872 4.118,1.613 4.234C1.382 4.32,0.49 4.694,0.49 4.694C0.202 4.781,0 5.098,0 5.357L0 8.294C0 8.554,0.115 8.669,0.374 8.669L0.461 8.64C0.49 8.64,1.066 8.381,1.44 8.266C1.498 8.208,1.526 8.208,1.584 8.208C1.872 8.208,2.074 8.669,2.074 8.87L2.074 13.968C2.074 14.227,2.333 14.429,2.621 14.429C3.024 14.429,3.312 14.227,3.312 13.968L3.312 8.208C3.312 7.661,3.514 7.373,3.744 7.286L6.25 6.25C6.25 6.25,6.307 6.25,6.307 6.25L6.394 6.221C6.768 6.221,6.97 6.71,6.97 6.97L6.97 12.154C6.97 12.413,7.229 12.614,7.517 12.614C7.949 12.614,8.208 12.413,8.208 12.154L8.208 6.25C8.208 5.933,8.381 5.443,8.669 5.299C8.957 5.184,9.821 4.838,9.821 4.838C10.109 4.723,10.339 4.406,10.339 4.147L10.339 1.21C10.339 1.008,10.195 0.864,10.022 0.864C9.965 0.864,9.907 0.864,9.821 0.922L8.755 1.325C8.496 1.325,8.208 1.066,8.208 0.576L8.208 -3.283C8.208 -3.571,8.41 -4.349,8.755 -4.493M6.97 1.872C6.71 2.707,4.781 3.514,3.802 3.514C3.571 3.514,3.37 3.456,3.312 3.312C3.226 3.139,3.197 2.246,3.197 1.238C3.197 -0.029,3.226 -1.498,3.312 -1.814C3.398 -2.534,5.299 -3.398,6.336 -3.398C6.624 -3.398,6.883 -3.312,6.97 -3.139C7.056 -2.938,7.142 -1.901,7.142 -0.778C7.142 0.346,7.056 1.498,6.97 1.872',
  accidentalFlat: 'M0.49 7.056C0.634 7.229,0.749 7.258,0.864 7.258C1.008 7.258,1.123 7.171,1.123 7.171C2.362 6.48,3.37 5.357,4.406 4.637C8.093 2.074,9.36 -0.461,9.36 -2.362C9.36 -4.723,7.546 -6.221,5.645 -6.336C4.925 -6.336,3.946 -6.019,3.37 -5.645C3.11 -5.443,2.65 -5.069,2.448 -5.069C2.362 -5.069,2.333 -5.069,2.246 -5.098C1.958 -5.213,1.786 -5.53,1.786 -5.818C1.814 -6.71,2.074 -16.675,2.074 -17.51C2.074 -17.971,1.699 -18.202,1.296 -18.202C0.691 -18.202,0.029 -17.798,0 -17.05C0 -17.05,0.173 6.624,0.49 7.056M1.958 3.37C1.958 3.37,1.814 0.864,1.814 -0.778C1.814 -1.44,1.872 -1.958,1.901 -2.102C2.189 -2.938,3.859 -4.147,4.81 -4.147C6.019 -4.147,6.509 -2.765,6.509 -1.728C6.509 0.49,4.608 2.736,2.822 3.859C2.65 3.946,2.534 3.974,2.419 3.974C2.045 3.974,1.958 3.571,1.958 3.37',
  accidentalNatural: 'M5.846 -7.517C5.76 -7.517,5.731 -7.459,5.674 -7.459C5.674 -7.459,3.024 -6.509,1.958 -6.509C1.699 -6.509,1.526 -6.566,1.526 -6.71L1.526 -13.651C1.526 -13.939,1.296 -14.141,1.037 -14.141L0.49 -14.141C0.202 -14.141,0 -13.939,0 -13.651L0 7.718C0 7.949,0.115 8.093,0.374 8.093L0.461 8.035C0.49 8.035,0.576 8.035,0.634 8.006C1.21 7.747,3.514 6.768,4.723 6.768C5.155 6.768,5.443 6.883,5.443 7.229L5.443 13.392C5.443 13.68,5.645 13.882,5.933 13.882L6.48 13.882C6.71 13.882,6.97 13.68,6.97 13.392L6.97 -7.43C6.97 -7.632,6.797 -7.747,6.624 -7.747C6.595 -7.747,6.509 -7.747,6.48 -7.718M1.526 -1.613C1.526 -2.189,4.061 -3.283,5.069 -3.283C5.299 -3.283,5.443 -3.226,5.443 -3.082L5.443 1.21C5.443 1.958,3.082 2.909,2.045 2.909C1.728 2.909,1.526 2.822,1.526 2.65',
  noteheadWhole: 'M8.957 -5.184C3.456 -5.184,0 -2.909,0 -0.086C0 2.707,2.362 5.184,8.554 5.184C15.35 5.184,17.51 2.822,17.51 -0.086C17.51 -3.024,12.816 -5.184,8.957 -5.184M4.608 -2.621C5.069 -4.061,6.595 -4.262,7.891 -4.262C10.742 -4.262,13.018 -1.21,13.018 1.296C13.018 2.563,12.47 3.744,11.117 4.061C10.714 4.176,10.253 4.234,9.821 4.234C8.323 4.234,6.797 3.226,5.933 2.074C5.098 1.123,4.493 -0.288,4.493 -1.613C4.493 -1.958,4.522 -2.275,4.608 -2.621',
};

/* Composer Field Guide — shared engine.
   Notation (SVG, no dependencies), theory helpers, a small band (Web Audio) and the booklet layout.
   Every volume is one HTML file that loads this script and calls CFG.volume(DATA). */
(function () {
'use strict';

/* ---------- theory ---------- */
const LETTERS = 'CDEFGAB';
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const SOLF = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
const ACC = { '#': 1, 'b': -1, 'n': 0, '': 0 };
const SIGN = { 1: '♯', '-1': '♭', 0: '', 2: '𝄪', '-2': '𝄫' };

// "C#4" → {letter, acc, oct, step (diatonic), midi}
function parseNote(s) {
  const m = /^([A-G])([#bn]?)(-?\d)$/.exec(s);
  if (!m) throw new Error('Bad note ' + s);
  const [, letter, acc, o] = m, oct = +o;
  return { letter, acc, oct, step: oct * 7 + LETTERS.indexOf(letter), midi: 12 * (oct + 1) + PC[letter] + ACC[acc] };
}
// "F#m7b5" → {root:'F', acc:1, rest:'m7b5'}
function parseSymbol(sym) {
  const m = /^([A-G])([#b♯♭]?)(.*)$/.exec(sym);
  if (!m) return null;
  return { root: m[1], acc: /[#♯]/.test(m[2]) ? 1 : /[b♭]/.test(m[2]) ? -1 : 0, rest: m[3] };
}
const pretty = (s) => String(s).replace(/([A-G])#/g, '$1♯').replace(/([A-G])b(?![a-z])/g, '$1♭').replace(/b5/g, '♭5').replace(/b9/g, '♭9').replace(/#5/g, '♯5');
// Spell a pitch class in a key that prefers sharps or flats.
const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
function transposeSymbol(sym, semis, preferFlats) {
  const p = parseSymbol(sym); if (!p) return sym;
  const slash = p.rest.split('/');
  const pc = (PC[p.root] + p.acc + semis + 120) % 12;
  let out = (preferFlats ? FLAT_NAMES : SHARP_NAMES)[pc] + slash[0];
  if (slash[1]) out += '/' + transposeSymbol(slash[1], semis, preferFlats);
  return out;
}
function solfegeOf(sym) {
  const p = parseSymbol(sym); if (!p) return sym;
  const [q, bass] = p.rest.split('/');
  const quality = q.replace(/^m(?!aj)/, ' m').replace(/^(?=\d|maj|sus|add|°)/, ' ');
  return SOLF[p.root] + SIGN[p.acc] + pretty(quality).replace(/^ $/, '') + (bass ? '/' + solfegeOf(bass) : '');
}
const FLAT_KEYS = new Set([5, 10, 3, 8, 1, 6]); // F, B♭, E♭, A♭, D♭, G♭ roots prefer flats

/* ---------- notation ---------- */
// One chord per bar, whole notes, treble clef, no key signature (accidentals written).
// bars: [{sym, rom, notes:['E4','G4',...]}]. Returns an SVG string.
const S = 10;               // staff space
const TOP = 26;             // y of top staff line
const BOT = TOP + 4 * S;    // y of bottom line (E4)
const E4 = 4 * 7 + 2;
const yOf = (step) => BOT - (step - E4) * (S / 2);

function chordGlyphs(notes, cx) {
  const ns = notes.map(parseNote).sort((a, b) => a.step - b.step);
  let out = '';
  // second-interval displacement: the upper note of a second goes right
  let prevStep = -99, prevShift = false;
  const W = 17.5, half = W / 2;
  ns.forEach((n) => {
    n.shift = (n.step - prevStep === 1 && !prevShift);
    prevShift = n.shift; prevStep = n.step;
  });
  const anyShift = ns.some((n) => n.shift);
  const x0 = cx - half - (anyShift ? half : 0);
  // ledger lines
  const lo = ns[0].step, hi = ns[ns.length - 1].step;
  const lw = W + 8 + (anyShift ? W - 1 : 0);
  for (let st = E4 - 2; st >= lo; st -= 2) out += `<path d="M${x0 - 4} ${yOf(st)}h${lw}"/>`;
  for (let st = E4 + 10; st <= hi; st += 2) out += `<path d="M${x0 - 4} ${yOf(st)}h${lw}"/>`;
  // accidentals, stacked in columns from the top down
  const cols = [];
  [...ns].reverse().forEach((n) => {
    if (!n.acc) return;
    let c = 0; while ((cols[c] || []).some((s) => Math.abs(s - n.step) < 6)) c++;
    (cols[c] = cols[c] || []).push(n.step);
    const g = { '#': 'accidentalSharp', b: 'accidentalFlat', n: 'accidentalNatural' }[n.acc];
    out += `<path class="g" transform="translate(${x0 - 13 - c * 11} ${yOf(n.step)})" d="${GLYPH[g]}"/>`;
  });
  ns.forEach((n) => { out += `<path class="g" transform="translate(${x0 + (n.shift ? W - 1 : 0)} ${yOf(n.step)})" d="${GLYPH.noteheadWhole}"/>`; });
  return { svg: out, lo, hi };
}

function staff(bars, opt = {}) {
  // pocket: the booklet's grid. One staff line is 6 modules of 30 units (12 px at 0.4 px a unit):
  // chord symbol, three modules of staff with room for ledger lines, Roman numeral, solfège.
  const P = opt.pocket;
  const per = opt.perLine || 4;
  const clefW = P ? 60 : 40, lines = [];
  for (let i = 0; i < bars.length; i += per) lines.push(bars.slice(i, i + per));
  const lineH = P ? 180 : 116, dy = P ? 29 : 0;
  // opt.bar: bar width in units, so a page grid can stretch the staff to its measure (the clef stays 60)
  const width = P ? clefW + per * (opt.bar || 120) + (opt.bar ? 0 : 2) : (opt.width || 560);
  const ySym = P ? 22 : 12, yRom = P ? 142 : BOT + 34, ySol = P ? 172 : BOT + 48;
  let svg = '';
  lines.forEach((line, li) => {
    const oy = li * lineH;
    const bw = (width - clefW - 2) / per;
    let g = `<g transform="translate(0 ${oy})">`, st = `<g transform="translate(0 ${dy})">`;
    const end = clefW + bw * line.length;
    for (let k = 0; k < 5; k++) st += `<path d="M0 ${TOP + k * S}H${end}"/>`;
    st += `<path class="g" transform="translate(4 ${BOT - S})" d="${GLYPH.gClef}"/>`;
    st += `<path d="M0 ${TOP}V${BOT}"/>`;
    line.forEach((b, j) => {
      const bi = li * per + j;
      const x = clefW + j * bw, cx = x + bw / 2 + 2;
      g += `<rect class="bar-hl" data-bar="${bi}" x="${x}" y="2" width="${bw}" height="${lineH - 10}"/>`;
      st += chordGlyphs(b.notes, cx).svg;
      const isLast = bi === bars.length - 1;
      st += isLast ? `<path d="M${x + bw - 5} ${TOP}V${BOT}"/><rect class="g" x="${x + bw - 3}" y="${TOP}" width="3" height="${4 * S}"/>` : `<path d="M${x + bw} ${TOP}V${BOT}"/>`;
      g += `<text class="n-sym" x="${cx}" y="${ySym}">${pretty(b.sym)}</text>`;
      g += `<text class="n-rom" x="${cx}" y="${yRom}">${b.rom}</text>`;
      g += `<text class="n-sol" x="${cx}" y="${ySol}">${solfegeOf(b.sym)}</text>`;
    });
    svg += g + st + '</g></g>';
  });
  const h = lines.length * lineH;
  const label = bars.map((b) => pretty(b.sym)).join(' – ');
  const size = P ? ` width="${(width * 0.4).toFixed(1)}" height="${(h * 0.4).toFixed(1)}"` : '';
  return `<svg class="notation${P ? ' pocket' : ''}" viewBox="0 0 ${width} ${h}"${size} role="img" aria-label="Staff notation: ${label}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#111" stroke-width="${P ? 1.25 : 1}">${svg}</g></svg>`;
}

/* ---------- scales, lines and tablature ----------
   Same 542-unit width and 30-unit module as the pocket staff (12 px at 0.4 px a unit), so they sit on the booklet grid.
   Each function returns one SVG per line of music, so the booklet can break between lines. */
const BLACK = 'M4.023 5.185C7.715 5.185,12.237 1.784,12.237 -1.742C12.237 -3.858,10.578 -5.185,8.213 -5.185C3.651 -5.185,0 -1.825,0 1.742C0 3.899,1.784 5.185,4.023 5.185Z';
const W = 542, CLEF = 60, BAR0 = 120, DY = 29;
// degree of a note above a root: "1", "♭3", "♯4"…
function degree(root, n) {
  const d = ((n.step - root.step) % 7 + 7) % 7;
  const semis = ((n.midi - root.midi) % 12 + 12) % 12;
  const MAJ = [0, 2, 4, 5, 7, 9, 11][d];
  const off = ((semis - MAJ + 18) % 12) - 6;
  return (off < 0 ? '♭'.repeat(-off) : '♯'.repeat(off)) + (d + 1);
}
// opt.bar stretches a figure the same way as the staff: width = clef + 4 bars
const figW = (o) => o && o.bar ? CLEF + 4 * o.bar : W;
const svgWrap = (inner, h, label, pocket, w = W) => {
  const size = pocket ? ` width="${(w * 0.4).toFixed(1)}" height="${(h * 0.4).toFixed(1)}"` : '';
  return `<svg class="notation fig${pocket ? ' pocket' : ''}" viewBox="0 0 ${w} ${h}"${size} role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#111" stroke-width="1.25">${inner}</g></svg>`;
};
const staffLines = (end) => {
  let s = '';
  for (let k = 0; k < 5; k++) s += `<path d="M0 ${TOP + k * S}H${end}"/>`;
  return s + `<path class="g" transform="translate(4 ${BOT - S})" d="${GLYPH.gClef}"/><path d="M0 ${TOP}V${BOT}"/>`;
};
// one stemless black note at x; returns svg (inside the staff group)
function blackNote(n, x) {
  let o = '';
  for (let st = E4 - 2; st >= n.step; st -= 2) o += `<path d="M${x - 4} ${yOf(st)}h20"/>`;
  for (let st = E4 + 10; st <= n.step; st += 2) o += `<path d="M${x - 4} ${yOf(st)}h20"/>`;
  if (n.acc) o += `<path class="g" transform="translate(${x - 13} ${yOf(n.step)})" d="${GLYPH[{ '#': 'accidentalSharp', b: 'accidentalFlat', n: 'accidentalNatural' }[n.acc]]}"/>`;
  return o + `<path class="g" transform="translate(${x} ${yOf(n.step)})" d="${BLACK}"/>`;
}
const finalBar = (x) => `<path d="M${x - 5} ${TOP}V${BOT}"/><rect class="g" x="${x - 3}" y="${TOP}" width="3" height="${4 * S}"/>`;

// "A Dorian|A4 B4 C5 D5 E5 F#5* G5 A5": the scale on the staff, its degree under each note; * marks the colour note.
function scaleStaff(spec, opt = {}) {
  const [name, ns] = spec.split('|');
  const notes = ns.trim().split(/\s+/).map((t) => Object.assign(parseNote(t.replace('*', '')), { mark: t.endsWith('*') }));
  const FW = figW(opt), root = notes[0], gap = Math.min(opt.bar ? opt.bar / 2 : 60, (FW - 122) / Math.max(1, notes.length - 1));
  let st = staffLines(FW - 2), txt = `<text class="n-sym l" x="0" y="22">${esc(pretty(name))}</text>`;
  notes.forEach((n, i) => {
    const x = CLEF + 24 + i * gap;
    st += blackNote(n, x);
    const dg = degree(root, n), cx = x + 6;
    txt += `<text class="n-rom" x="${cx}" y="136">${dg}</text>`;
    if (n.mark) txt += `<rect x="${cx - 15}" y="119" width="30" height="24"/>`;
  });
  st += finalBar(FW - 2);
  return [svgWrap(`${txt}<g transform="translate(0 ${DY})">${st}</g>`, 150, `${pretty(name)}: ${notes.map((n) => pretty(n.letter + n.acc)).join(' ')}`, opt.pocket, FW)];
}

// "Am7: A4 C5 E5 . | D7: F#5 . . ." → bars of {sym, toks}
function parseBars(spec) {
  return spec.split('|').map((b) => { const m = /^\s*([^:]+):(.*)$/.exec(b); return { sym: m[1].trim(), toks: m[2].trim().split(/\s+/) }; });
}
const chunk = (a, n) => { const out = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; };

// A sung line: stemless notes in time slots (a dot is a rest), chord symbol over each bar, solfège under each note.
function voiceLine(spec, opt = {}) {
  const bars = parseBars(spec), BAR = opt.bar || BAR0, FW = figW(opt);
  return chunk(bars, 4).map((line, li, lines) => {
    let st = '', txt = '';
    const end = CLEF + line.length * BAR;
    line.forEach((b, j) => {
      const x0 = CLEF + j * BAR, slot = BAR / b.toks.length;
      txt += `<text class="n-sym" x="${x0 + BAR / 2}" y="22">${esc(pretty(b.sym))}</text>`;
      b.toks.forEach((t, i) => {
        if (t === '.') return;
        const n = parseNote(t), x = x0 + i * slot + slot / 2 - 4;
        st += blackNote(n, x);
        txt += `<text class="n-sol" x="${x + 6}" y="136">${SOLF[n.letter]}${SIGN[ACC[n.acc]]}</text>`;
      });
      const last = li === lines.length - 1 && j === line.length - 1;
      st += last ? finalBar(x0 + BAR) : `<path d="M${x0 + BAR} ${TOP}V${BOT}"/>`;
    });
    return svgWrap(`${txt}<g transform="translate(0 ${DY})">${staffLines(end)}${st}</g>`, 150, 'Voice: ' + line.map((b) => b.toks.filter((t) => t !== '.').map((t) => pretty(t.replace(/\d/, ''))).join(' ')).join(' | '), opt.pocket, FW);
  });
}

// Tablature. Bass tokens: string letter and fret, "A3" (strings E A D G). Guitar: string number and fret, "2:5" (1 = high E).
// "+" stacks notes in one slot, a trailing "/" slides into the next note, a trailing "b" bends it a whole step. A dot is a rest.
const TUNING = { bass: { names: ['G', 'D', 'A', 'E'], open: ['G2', 'D2', 'A1', 'E1'] }, guitar: { names: ['e', 'B', 'G', 'D', 'A', 'E'], open: ['E4', 'B3', 'G3', 'D3', 'A2', 'E2'] } };
function parseTab(tok, kind) {
  return tok.split('+').map((p) => {
    const m = kind === 'bass' ? /^([EADG])(\d+)([\/b]?)$/.exec(p) : /^([1-6]):(\d+)([\/b]?)$/.exec(p);
    if (!m) throw new Error('Bad tab ' + p);
    const s = kind === 'bass' ? TUNING.bass.names.indexOf(m[1]) : +m[1] - 1;
    return { s, fret: +m[2], fx: m[3], midi: parseNote(TUNING[kind].open[s]).midi + +m[2] };
  });
}
function tab(spec, kind, opt = {}) {
  const T = TUNING[kind], G = 18, top = 45, nS = T.names.length, bot = top + (nS - 1) * G;
  const H = opt.pocket ? (kind === 'bass' ? 120 : 150) : bot + 15, bars = parseBars(spec), BAR = opt.bar || BAR0, FW = figW(opt);
  // flatten to find where each slide goes
  const ev = [];
  bars.forEach((b, bi) => b.toks.forEach((t, i) => { if (t !== '.') ev.push({ bi, i, n: b.toks.length, notes: parseTab(t, kind) }); }));
  return chunk(bars, 4).map((line, li, lines) => {
    const end = CLEF + line.length * BAR, b0 = li * 4;
    let g = '', txt = '';
    for (let k = 0; k < nS; k++) { g += `<path d="M36 ${top + k * G}H${end}"/>`; txt += `<text class="t-str" x="16" y="${top + k * G + 4.5}">${T.names[k]}</text>`; }
    g += `<path d="M36 ${top}V${bot}"/>`;
    const xOf = (e) => CLEF + (e.bi - b0) * BAR + (e.i + 0.5) * (BAR / e.n);
    line.forEach((b, j) => {
      const x0 = CLEF + j * BAR;
      txt += `<text class="n-sym" x="${x0 + BAR / 2}" y="22">${esc(pretty(b.sym))}</text>`;
      const last = li === lines.length - 1 && j === line.length - 1;
      g += last ? `<path d="M${x0 + BAR - 5} ${top}V${bot}"/><rect class="g" x="${x0 + BAR - 3}" y="${top}" width="3" height="${bot - top}"/>` : `<path d="M${x0 + BAR} ${top}V${bot}"/>`;
    });
    ev.forEach((e, k) => {
      if (e.bi < b0 || e.bi >= b0 + line.length) return;
      const x = xOf(e);
      e.notes.forEach((n) => {
        const y = top + n.s * G, w = String(n.fret).length * 11 + 4;
        txt += `<rect class="ko" x="${x - w / 2}" y="${y - 7}" width="${w}" height="14"/><text class="t-fr" x="${x}" y="${y + 6}">${n.fret}</text>`;
        if (n.fx === '/') {
          const to = ev[k + 1] && ev[k + 1].bi < b0 + line.length ? ev[k + 1].notes.find((m) => m.s === n.s) : null;
          const up = to ? to.fret > n.fret : true, x2 = to ? xOf(ev[k + 1]) - w / 2 - 2 : x + w / 2 + 12;
          g += `<path d="M${x + w / 2 + 2} ${y + (up ? 4 : -4)}L${x2} ${y + (up ? -4 : 4)}"/>`;
        }
        if (n.fx === 'b') {
          const bx = x + w / 2 + 2;
          g += `<path d="M${bx} ${y}Q${bx + 7} ${y},${bx + 7} ${y - 22}"/><path class="g" d="M${bx + 3.5} ${y - 18}L${bx + 7} ${y - 26}L${bx + 10.5} ${y - 18}Z"/>`;
          txt += `<text class="t-fx" x="${bx + 7}" y="${y - 30}">full</text>`;
        }
      });
    });
    const label = (kind === 'bass' ? 'Bass tab: ' : 'Guitar tab: ') + line.map((b) => b.toks.filter((t) => t !== '.').map((t) => parseTab(t, kind).map((n) => midiName(n.midi)).join('+')).join(' ')).join(' | ');
    return svgWrap(`${g}${txt}`, H, label, opt.pocket, FW);
  });
}
const midiName = (m) => pretty(SHARP_NAMES[m % 12]) + (Math.floor(m / 12) - 1);

/* ---------- the band (Web Audio) ---------- */
const band = {
  ctx: null, playing: null, tempo: 100, drums: true, transpose: 0, timer: null,
  ensure() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = this.ctx = new AC();
    this.out = ctx.createDynamicsCompressor();
    this.out.threshold.value = -14; this.out.ratio.value = 3;
    this.master = ctx.createGain(); this.master.gain.value = 0.8;
    this.master.connect(this.out); this.out.connect(ctx.destination);
    const len = ctx.sampleRate; const buf = ctx.createBuffer(1, len, ctx.sampleRate); const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;
    return ctx;
  },
  freq: (midi) => 440 * Math.pow(2, (midi - 69) / 12),
  // a soft electric-piano-like voice: sine + quiet triangle an octave up, bell attack, long decay
  key(midi, t, dur, vel = 0.12) {
    const ctx = this.ctx, f = this.freq(midi);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.008);
    g.gain.exponentialRampToValueAtTime(vel * 0.35, t + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = f;
    const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f * 2.0;
    const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.25, t); g2.gain.exponentialRampToValueAtTime(0.01, t + 0.25);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); lp.connect(this.master);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  },
  bass(midi, t, dur) {
    const ctx = this.ctx, f = this.freq(midi);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.32, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.2); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
    o.connect(lp); lp.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  },
  kick(t, v = 1) {
    const ctx = this.ctx, o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(0.7 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.32);
  },
  hiss(t, dur, freq, type, v) {
    const ctx = this.ctx, s = ctx.createBufferSource(); s.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  },
  snare(t, v = 1) {
    this.hiss(t, 0.16 * (v < 0.5 ? 0.6 : 1), 1800, 'bandpass', 0.35 * v);
    const ctx = this.ctx, o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = 190; g.gain.setValueAtTime(0.18 * v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.1);
  },
  // An Afrobeat-style pattern in 16ths: busy hi-hat, kick that avoids beat 3, ghosted snare.
  // Written for this guide, loosely after the Tony Allen school. Not a transcription.
  PATTERN: {
    hat:   [1, .4, .8, .5, 1, .4, .8, .6, 1, .4, .8, .5, 1, .4, 0, .6],
    open:  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
    kick:  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    snare: [0, 0, .25, 0, 1, 0, 0, .3, 0, .25, 0, 0, 1, 0, .3, 0],
    comp:  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0],
  },
  play(sp, onBar) {
    this.ensure(); if (this.ctx.state === 'suspended') this.ctx.resume();
    this.stop();
    const ctx = this.ctx, bars = sp.bars;
    let bar = 0, step = 0, t = ctx.currentTime + 0.08;
    const tr = this.transpose;
    const tick = () => {
      const s16 = 60 / this.tempo / 4;
      while (t < ctx.currentTime + 0.15) {
        const b = bars[bar], P = this.PATTERN;
        const notes = b.notes.map((n) => parseNote(n).midi + tr);
        const root = parseSymbol((b.bass || b.sym).split('/').pop());
        const rootMidi = 36 + ((PC[root.root] + root.acc + tr + 120) % 12);
        if (step === 0) {
          const bi = bar; setTimeout(() => onBar && this.playing === sp.id && onBar(bi), Math.max(0, (t - ctx.currentTime) * 1000));
          notes.forEach((m) => this.key(m, t, s16 * 15, this.drums ? 0.09 : 0.12));
          this.bass(rootMidi, t, s16 * 5);
        } else if (this.drums && P.comp[step]) {
          notes.forEach((m) => this.key(m, t, s16 * 2, 0.05));
          if (step === 6 || step === 11) this.bass(rootMidi + (step === 11 ? 12 : 0), t, s16 * 2);
        }
        if (this.drums) {
          if (P.kick[step]) this.kick(t);
          if (P.snare[step]) this.snare(t, P.snare[step]);
          if (P.open[step]) this.hiss(t, 0.22, 7000, 'highpass', 0.12);
          else if (P.hat[step]) this.hiss(t, 0.04, 8000, 'highpass', 0.09 * P.hat[step]);
        }
        t += s16 * (step % 2 ? 0.92 : 1.08); // a little swing
        step = (step + 1) % 16;
        if (step === 0) bar = (bar + 1) % bars.length;
      }
    };
    tick(); this.timer = setInterval(tick, 25); this.playing = sp.id;
  },
  stop() { if (this.timer) clearInterval(this.timer); this.timer = null; this.playing = null; },
};

/* ---------- helpers ---------- */
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\[verify\]/g, '<span class="m">[verify]</span>');
const list = (v) => Array.isArray(v) ? '<ul>' + v.map((x) => '<li>' + md(x) + '</li>').join('') + '</ul>' : md(v);
const $ = (s, r = document) => r.querySelector(s);

window.CFG = { staff, scaleStaff, voiceLine, tab, band, pretty, solfegeOf, transposeSymbol, parseNote, parseSymbol, esc, md, list, FLAT_KEYS, PC, $ };
})();

/* ---------- a volume: screen page and booklet ---------- */
(function () {
'use strict';
const C = window.CFG, { esc, md, list, $ } = C;
const FIELDS = [['recognise', 'Recognise'], ['why', 'Why it works'], ['yes', 'Use when'], ['no', 'Avoid when'], ['drums', 'Over the drums'], ['scales', 'Scales'], ['bass', 'Bass'], ['lead', 'Guitar or lead'], ['voice', 'Voice'], ['try', 'Try'], ['goes', 'Goes with'], ['alike', 'Look-alikes'], ['habitat', 'Habitat'], ['mine', 'In my work']];
// the fields that come with music: scales on the staff, bass and guitar as tablature, the voice as a sung line
const FIGS = {
 scales: { get: (s, o) => (s.scaleStaff || []).flatMap((x) => C.scaleStaff(x, o)), cap: 'Degrees under the notes. The colour note is boxed.' },
 bass: { get: (s, o) => s.bassTab ? C.tab(s.bassTab, 'bass', o) : [], cap: 'Bass tab, G string on top. Numbers are frets, four beats a bar.' },
 lead: { get: (s, o) => s.leadTab ? C.tab(s.leadTab, 'guitar', o) : [], cap: 'Guitar tab, high e on top. Numbers are frets, four beats a bar.' },
 voice: { get: (s, o) => s.voiceLine ? C.voiceLine(s.voiceLine, o) : [], cap: 'Pitches to sing, with their solfège. The rhythm is yours.' },
 // the partner progression, in the key of the card: goesWith: { to: species id, as: 'Chorus' | 'Verse' | 'Bridge', bars }
 goes: { get: (s, o) => s.goesWith ? [C.staff(s.goesWith.bars, { perLine: 4, ...o })] : [] }
};
const figure = (s, k) => { const f = FIGS[k], svgs = f ? f.get(s, {}) : []; return svgs.length ? `<figure class="staff fig">${svgs.join('')}<div class="fig-cap">${f.cap}</div></figure>` : ''; };
const QUESTIONS = [
 { id: 'chords', q: 'How many different chords?', a: [['1', 'One'], ['2', 'Two'], ['3', 'Three or more']] },
 { id: 'tonic', q: 'Is the home chord major or minor?', a: [['minor', 'Minor'], ['major', 'Major']] },
 { id: 'walks', q: 'Does a line walk down step by step?', a: [['yes', 'Yes'], ['no', 'No']] }
];

C.volume = function (D) {
 const all = D.CHAPTERS.flatMap((ch) => ch.species.map((s) => Object.assign(s, { chapter: ch })));
 const byId = Object.fromEntries(all.map((s) => [s.id, s]));
 const partner = (s) => `${s.goesWith.as}: ${byId[s.goesWith.to].name}`;
 const last = +D.CHAPTERS[D.CHAPTERS.length - 1].n;
 const tail = ['listen', 'landmarks', 'reference', 'print-it', 'sources'];
 tail.forEach((t, i) => { const el = document.getElementById(t + '-n'); if (el) el.textContent = String(last + 1 + i).padStart(2, '0'); });
 const asWritten = (s) => [...new Set(s.bars.map((b) => C.pretty(b.sym)))].join(' – ');

 if (new URLSearchParams(location.search).has('booklet')) { document.body.classList.add('booklet'); return document.fonts.ready.then(() => booklet(D, all, byId, asWritten, partner)); }
 document.body.classList.add('screen');
 if (D.EXPORT) exportPanel(D);

 // contents inside the reading section
 const toc = '<div class="toc" style="margin-top:16px">' + D.CHAPTERS.map((ch) =>
  `<span class="k ch">${ch.n}</span><span class="ch"><a href="#ch-${ch.n}">${esc(ch.name)}</a></span><span></span>` +
  ch.species.map((s) => `<span class="k">${s.n}</span><span><a href="#${s.id}">${esc(s.name)}</a></span><span class="f">${esc(s.formula)}</span>`).join('')).join('') + '</div>';
 $('#read .body').insertAdjacentHTML('beforeend', toc);

 // chapters and species cards (two bars a line on a phone)
 const narrow = window.matchMedia('(max-width: 600px)').matches;
 const staffOpt = narrow ? { width: 340, perLine: 2 } : { width: 560, perLine: 4 };
 // the partner: its name, a button that plays both, its staff
 const goesFig = (s) => s.goesWith ? `<div class="formula"><span>${esc(s.goesWith.as)}: <a href="#${s.goesWith.to}">${esc(byId[s.goesWith.to].name)}</a></span><button class="btn play" data-id="${s.id}+" aria-pressed="false">▶ Play both</button></div><figure class="staff goes">${FIGS.goes.get(s, staffOpt).join('')}<div class="fig-cap">In the key of this card. The numerals count from its home chord.</div></figure>` : '';
 $('#chapters').innerHTML = D.CHAPTERS.map((ch) => `
<section class="chapter" id="ch-${ch.n}">
  <span class="n">${ch.n}</span><span class="h">${esc(ch.name)}<i>${esc(ch.sub)}</i></span>
  <div class="body"><p>${md(ch.intro)}</p><div class="rows">${ch.species.map((s) => `<span class="k m">${s.n}</span><span><a href="#${s.id}">${esc(s.name)}</a>. ${md(s.says)}</span>`).join('')}</div></div>
</section>
${ch.species.map((s) => `
<section id="${s.id}">
  <span class="n">${s.n}</span><span class="h">${esc(s.name)}<i>${esc(s.latin)}</i></span>
  <div class="body">
    <div class="formula"><span class="f">${esc(s.formula)}</span><span class="meta">${esc(s.key)}</span><button class="btn play" data-id="${s.id}" aria-pressed="false">▶ Play</button></div>
    <figure class="staff">${C.staff(s.bars, staffOpt)}<div class="fig-cap">Voicing for piano or guitar. Letters, Roman numerals and solfège under each bar.</div></figure>
    <div class="rows">${FIELDS.map(([k, l]) => `<span class="k">${l}</span><span>${k === 'goes' ? goesFig(s) : figure(s, k)}${list(s[k])}</span>`).join('')}</div>
  </div>
</section>`).join('')}`).join('');

 // verse to chorus
 if (D.COMBINE) {
  $('#combine-intro').textContent = D.COMBINE.intro;
  $('#combine-rows').innerHTML = D.COMBINE.moves.map(([k, v]) => `<span class="k">${esc(k)}</span><span>${md(v)}</span>`).join('');
 }

 // identification key
 const ans = {};
 $('#key').innerHTML = '<div class="key">' + QUESTIONS.map((q, i) => `<span class="k">02.${i + 1}</span><div class="opts"><span class="q">${q.q}</span>${q.a.map(([v, l]) => `<button class="btn" data-q="${q.id}" data-v="${v}" aria-pressed="false">${l}</button>`).join('')}</div>`).join('') +
  '<span class="k"></span><div class="opts"><button class="btn" id="key-reset">Start again</button></div></div>';
 const runKey = () => {
  const hits = all.filter((s) => Object.entries(ans).every(([k, v]) => s.tags[k] === v));
  $('#key-out').innerHTML = (Object.keys(ans).length ? '' : '<span class="k">All</span><span class="meta">No answers yet. Every species fits.</span>') +
   hits.map((s) => `<span class="k m">${s.n}</span><span><a href="#${s.id}">${esc(s.name)}</a> <span class="m meta">${esc(s.formula)}</span></span>`).join('') +
   (hits.length ? '' : '<span class="k">None</span><span>No species in this volume. <em>Maybe it belongs in the next one.</em></span>');
 };
 $('#key').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'key-reset') { Object.keys(ans).forEach((k) => delete ans[k]); $('#key').querySelectorAll('[data-q]').forEach((x) => x.setAttribute('aria-pressed', 'false')); return runKey(); }
  const q = b.dataset.q, v = b.dataset.v;
  if (ans[q] === v) delete ans[q]; else ans[q] = v;
  $('#key').querySelectorAll(`[data-q="${q}"]`).forEach((x) => x.setAttribute('aria-pressed', String(ans[q] === x.dataset.v)));
  runKey();
 });
 runKey();

 // the band
 const band = C.band;
 // what a Play button plays: a species, or (id+) a species and its partner in song order, four bars each twice.
 // cue: for every bar, the staff and the bar on it to light up
 const playable = { ...byId };
 all.forEach((s) => {
  const own = s.bars.map((_, i) => ({ fig: '.staff', bar: i }));
  s.cue = own;
  if (!s.goesWith) return;
  const twice = (a) => a.length > 4 ? a : [...a, ...a], g = s.goesWith;
  const A = [twice(s.bars), twice(own)], B = [twice(g.bars), twice(g.bars.map((_, i) => ({ fig: '.staff.goes', bar: i })))];
  const [x, y] = g.as === 'Verse' ? [B, A] : [A, B];
  playable[s.id + '+'] = { id: s.id + '+', home: s.id, key: s.key, bars: [...x[0], ...y[0]], cue: [...x[1], ...y[1]] };
 });
 const idle = (b) => { b.setAttribute('aria-pressed', 'false'); b.textContent = b.dataset.id.endsWith('+') ? '▶ Play both' : '▶ Play'; };
 const keyOut = () => {
  const t = band.transpose;
  $('#b-key-out').textContent = t === 0 ? 'As written' : `${t > 0 ? '+' : ''}${t} semitones. Am → ${C.pretty(C.transposeSymbol('Am', t, C.FLAT_KEYS.has((0 + t + 12) % 12)))}, C → ${C.pretty(C.transposeSymbol('C', t, C.FLAT_KEYS.has((0 + t + 12) % 12)))}.`;
  document.querySelectorAll('.play[aria-pressed="true"]').forEach((b) => b.querySelector && (b.textContent = '■ ' + playingLabel(playable[b.dataset.id])));
 };
 const playingLabel = (s) => {
  const t = band.transpose; if (!t) return 'Stop';
  return 'Stop · in ' + transposedKey(s, t);
 };
 const transposedKey = (s, t) => {
  const [root, ...rest] = s.key.split(' ');
  const flats = C.FLAT_KEYS.has((C.PC[root[0]] + t + 120) % 12);
  return C.pretty(C.transposeSymbol(root, t, flats)) + ' ' + rest.join(' ').replace(/,.*$/, '');
 };
 $('#b-tempo').addEventListener('input', (e) => { band.tempo = +e.target.value; $('#b-tempo-out').textContent = band.tempo + ' BPM'; });
 $('#b-key').addEventListener('input', (e) => { band.transpose = +e.target.value; keyOut(); if (band.playing) start(playable[band.playing]); });
 $('#b-drums').addEventListener('click', (e) => { band.drums = !band.drums; e.target.setAttribute('aria-pressed', String(band.drums)); e.target.textContent = band.drums ? 'On' : 'Off'; });
 const clearHl = () => document.querySelectorAll('.bar-hl.on').forEach((r) => r.classList.remove('on'));
 const start = (s) => {
  document.querySelectorAll('.play').forEach(idle);
  const btn = document.querySelector(`.play[data-id="${s.id}"]`);
  btn.setAttribute('aria-pressed', 'true'); btn.textContent = '■ ' + playingLabel(s);
  band.play(s, (bi) => { clearHl(); const r = document.querySelector(`#${s.home || s.id} ${s.cue[bi].fig} .bar-hl[data-bar="${s.cue[bi].bar}"]`); if (r) r.classList.add('on'); });
 };
 document.addEventListener('click', (e) => {
  const b = e.target.closest('.play'); if (!b) return;
  if (band.playing === b.dataset.id) { band.stop(); clearHl(); idle(b); return; }
  start(playable[b.dataset.id]);
 });

 // tail sections
 $('#listen-rows').innerHTML = D.LISTEN.map((l) => `<span class="y meta m">${esc(l.y)}</span><div><p><b>${esc(l.what)}</b></p><p>${md(l.why)}</p></div>`).join('');
 $('#lm').innerHTML = D.LM.map((l) => `<span class="y">${esc(l.y)}</span><div><p><b>${md(l.what)}</b>. ${esc(l.who)}.</p><p>${md(l.why)} <a href="#${l.link}">See ${esc((byId[l.link] || {}).name || (l.link === 'band' ? 'the band' : 'Same dust'))}.</a></p></div>`).join('');
 $('#ref-rows').innerHTML = all.map((s) => `<tr><td class="m">${s.n}</td><td><a href="#${s.id}">${esc(s.name)}</a></td><td class="m">${esc(s.formula)}</td><td class="m">${esc(asWritten(s))}</td><td>${md(s.says)}</td></tr>`).join('');
 $('#src').innerHTML = Object.values(D.SOURCES).map(([t, u, p]) => `<li><a href="${u}">${esc(t)}</a>. ${esc(p)}.</li>`).join('');
};

/* ---------- booklet ---------- */
/* ---------- export: one button, one pop-up ----------
   Plain PDF: the reader PDF in pdf/, one booklet page per PDF page.
   Signatures: made here, in the browser, from that same PDF (pdf-lib, loaded only when needed).
   A signature is a stack of N sheets folded together, so 4N booklet pages. Each folded sheet is a leaf:
   two booklet pages wide, printed on both sides. Leaves are placed on A4 or A3, as many per side as fit. */
const PAPERS = { a4: { w: 210, h: 297, label: 'A4' }, a3: { w: 297, h: 420, label: 'A3' } };

// how many leaves fit on one side of the paper, and where
function paperLayout(SZ, paperKey) {
 const P = PAPERS[paperKey], lw = 2 * SZ.w, lh = SZ.h;
 let best = null;
 for (const land of [false, true]) {
  const W = land ? P.h : P.w, H = land ? P.w : P.h;
  const cols = Math.floor(W / lw), rows = Math.floor(H / lh);
  if (!best || cols * rows > best.cols * best.rows) best = { land, W, H, cols, rows };
 }
 const b = best;
 b.gx = (b.W - b.cols * lw) / (b.cols + 1); b.gy = (b.H - b.rows * lh) / (b.rows + 1);
 b.per = b.cols * b.rows; b.lw = lw; b.lh = lh;
 b.marks = b.gx >= 6 && b.gy >= 6; // room for crop marks and labels between leaves
 return b;
}

// signatures of n sheets each (pages is a multiple of 4; exportPlan pads it to a multiple of 4n). Pages are 0-based.
function planSignatures(pages, n) {
 const leaves = pages / 4, sigs = [];
 for (let start = 0, k = 0; start < leaves; start += n, k++) {
  const m = Math.min(n, leaves - start), o = start * 4, P = 4 * m;
  const sig = { k, o, sheets: m, pages: P, leaves: [] };
  // leaf j counted from the outside: front [last − 2j | first + 2j], back [first + 2j + 1 | last − 2j − 1]
  for (let j = 0; j < m; j++) sig.leaves.push({ sig: k, j, front: [o + P - 1 - 2 * j, o + 2 * j], back: [o + 2 * j + 1, o + P - 2 - 2 * j] });
  sigs.push(sig);
 }
 return sigs;
}

// Every signature gets the full n sheets: the booklet is padded with blank pages to a multiple of 4n.
// The blanks go just before the back cover, so the cover stays outside. A blank slot is null.
// With a separate cover, the interior leaves out the cover and the back cover (first and last page);
// it is padded at its end instead, and the cover goes on its own sheet (makeCoverPDF).
function exportPlan(pages, SZ, n, paperKey, sepCover = false) {
 const inner = sepCover ? pages - 2 : pages;
 const full = Math.ceil(inner / (4 * n)) * 4 * n, blanks = full - inner;
 const src = sepCover ? (i) => i < inner ? i + 1 : null : (i) => i < pages - 1 ? i : i === full - 1 ? pages - 1 : null;
 const L = paperLayout(SZ, paperKey), sigs = planSignatures(full, n);
 sigs.forEach((sg) => sg.leaves.forEach((lf) => { lf.slots = { front: [...lf.front], back: [...lf.back] }; lf.front = lf.front.map(src); lf.back = lf.back.map(src); }));
 const leaves = sigs.flatMap((s) => s.leaves);
 return { L, sigs, leaves, blanks, inner, full, sheets: Math.ceil(leaves.length / L.per) };
}

const loadScript = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); document.head.appendChild(s); });

async function makeSignaturePDF(D, sizeKey, n, paperKey, gutter = 0, sepCover = false) {
 if (!window.PDFLib) await loadScript('assets/vendor/pdf-lib.min.js');
 if (!window.fontkit) await loadScript('assets/vendor/fontkit.umd.min.js');
 const { PDFDocument, rgb } = window.PDFLib, X = D.EXPORT, SZ = SIZES[sizeKey];
 const [src, font] = await Promise.all([
  // always ask the server: a cached copy of last week's booklet would be imposed without anyone noticing
  fetch(`pdf/${X.slug}-${sizeKey === 'a6' ? 'a6' : 'passport'}.pdf?v=${X.v}`, { cache: 'no-cache' }).then((r) => r.arrayBuffer()),
  fetch('assets/fonts/ocr-b.ttf', { cache: 'no-cache' }).then((r) => r.arrayBuffer())
 ]);
 const doc = await PDFDocument.create(); doc.registerFontkit(window.fontkit);
 const ocr = await doc.embedFont(font);
 const srcDoc = await PDFDocument.load(src);
 const total = srcDoc.getPageCount();
 const { L, sigs, leaves, sheets } = exportPlan(total, SZ, n, paperKey, sepCover);
 const k = 72 / 25.4, ink = rgb(0.067, 0.067, 0.067), T = 0.3, fs = 5.25;
 // Fold margin: each page moves `gutter` mm away from the fold, so nothing hides in it when the booklet is held.
 // The page keeps its size and its type: the strip that leaves the outer edge is outer margin (9.5 mm), and an
 // empty strip of the same width opens at the fold. A page on the left of a leaf moves left, on the right moves right.
 const half = []; leaves.forEach((lf) => ['front', 'back'].forEach((sd) => lf[sd].forEach((pi, h) => { if (pi !== null) half[pi] = h; })));
 const srcPages = srcDoc.getPages(), gk = gutter * k;
 const emb = await doc.embedPages(srcPages, srcPages.map((pg, i) => {
  const { width, height } = pg.getSize();
  return half[i] ? { left: 0, bottom: 0, right: width - gk, top: height } : { left: gk, bottom: 0, right: width, top: height };
 }));
 const pad = (v) => String(v).padStart(2, '0');
 const flip = L.land ? 'flip on the short edge' : 'flip on the long edge';
 doc.setTitle(`${D.VOLUME.title} · ${SZ.label} · signatures of ${n} sheets on ${PAPERS[paperKey].label}${gutter ? ` · fold margin ${gutter} mm` : ''}${sepCover ? ' · without the cover' : ''}`);
 doc.setAuthor('zuccarelli'); doc.setCreator('Composer Field Guide');
 for (let s = 0; s < sheets; s++) {
  for (const side of ['front', 'back']) {
   const page = doc.addPage([L.W * k, L.H * k]);
   const line = (x1, y1, x2, y2, dash) => page.drawLine({ start: { x: x1 * k, y: (L.H - y1) * k }, end: { x: x2 * k, y: (L.H - y2) * k }, thickness: T, color: ink, dashArray: dash ? [1.5, 1.5] : undefined });
   const text = (t, x, y, right) => page.drawText(t, { x: (right ? x - ocr.widthOfTextAtSize(t, fs) / k : x) * k, y: (L.H - y) * k, size: fs, font: ocr, color: ink });
   for (let slot = 0; slot < L.per; slot++) {
    const leaf = leaves[s * L.per + slot]; if (!leaf) continue;
    const row = Math.floor(slot / L.cols), c0 = slot % L.cols;
    const col = side === 'front' ? c0 : L.cols - 1 - c0; // the back is mirrored, so each leaf backs onto itself
    const x = L.gx + col * (L.lw + L.gx), y = L.gy + row * (L.lh + L.gy);
    leaf[side].forEach((pi, h) => pi !== null && page.drawPage(emb[pi], { x: (x + h * (SZ.w + gutter)) * k, y: (L.H - y - SZ.h) * k, width: (SZ.w - gutter) * k, height: SZ.h * k }));
    if (L.marks) {
     const R = x + L.lw, B = y + L.lh, F = x + SZ.w, g = 1.5, len = 4;
     for (const cx of [x, R]) for (const cy of [y, B]) {
      const dx = cx === x ? -1 : 1, dy = cy === y ? -1 : 1;
      line(cx + dx * g, cy, cx + dx * (g + len), cy); line(cx, cy + dy * g, cx, cy + dy * (g + len));
     }
     line(F, y - g, F, y - g - len, true); line(F, B + g, F, B + g + len, true);
     const sg = sigs[leaf.sig];
     text(`Sig. ${pad(leaf.sig + 1)}/${pad(sigs.length)} · sheet ${leaf.j + 1} of ${sg.sheets} · ${side}`, x + 7, y - 2);
     text(`pages ${leaf[side].map((pi) => pi === null ? 'blank' : pi + 1).join(' | ')}${gutter ? ` · fold margin ${gutter} mm` : ''}`, R - 7, y - 2, true);
    }
   }
   if (L.marks) text(side === 'front' ? `Sheet ${s + 1} of ${sheets}. Double-sided, ${flip}, 100 %.` : 'Cut at the corners. Nest each signature, sheet 1 outside. Fold at the dashes.', L.W - L.gx, L.H - L.gy / 2 + 1, true);
  }
 }
 const bytes = await doc.save();
 const name = `${X.slug}-${sizeKey === 'a6' ? 'a6' : 'passport'}-signatures-${n}-sheets-${paperKey}${gutter ? `-fold-${gutter}mm` : ''}${sepCover ? '-inside' : ''}.pdf`;
 return { bytes, name, sheets };
}

/* ---------- the cover on its own sheet, for thicker paper ----------
   Back cover | spine | front cover, side by side, printed on one side of the cover paper.
   The spine is as thick as the book: every sheet of paper in the interior (two pages) plus the cover itself.
   Paper thickness from its weight: about 1.25 µm per g/m² for uncoated paper (80 g ≈ 0.10 mm, 100 g ≈ 0.125 mm). */
const MM_PER_GSM = 0.00125;
const spineFor = (innerPages, gIn, gCover) => Math.round((innerPages / 2 * gIn + +gCover) * MM_PER_GSM * 10) / 10;

async function makeCoverPDF(D, sizeKey, paperKey, spine, gCover) {
 if (!window.PDFLib) await loadScript('assets/vendor/pdf-lib.min.js');
 if (!window.fontkit) await loadScript('assets/vendor/fontkit.umd.min.js');
 const { PDFDocument, rgb, degrees } = window.PDFLib, X = D.EXPORT, SZ = SIZES[sizeKey], V = D.VOLUME;
 const [src, font] = await Promise.all([
  fetch(`pdf/${X.slug}-${sizeKey === 'a6' ? 'a6' : 'passport'}.pdf?v=${X.v}`, { cache: 'no-cache' }).then((r) => r.arrayBuffer()),
  fetch('assets/fonts/ocr-b.ttf', { cache: 'no-cache' }).then((r) => r.arrayBuffer())
 ]);
 const doc = await PDFDocument.create(); doc.registerFontkit(window.fontkit);
 const ocr = await doc.embedFont(font), srcDoc = await PDFDocument.load(src), last = srcDoc.getPageCount() - 1;
 const [front, back] = await doc.embedPdf(srcDoc, [0, last]);
 const P = PAPERS[paperKey], cw = 2 * SZ.w + spine, ch = SZ.h;
 const land = !(cw <= P.w - 20 && ch <= P.h - 20); // portrait when it fits with room for marks
 const W = land ? P.h : P.w, H = land ? P.w : P.h, x0 = (W - cw) / 2, y0 = (H - ch) / 2;
 const k = 72 / 25.4, ink = rgb(0.067, 0.067, 0.067), T = 0.3, fs = 5.25;
 const page = doc.addPage([W * k, H * k]);
 const line = (x1, y1, x2, y2, dash) => page.drawLine({ start: { x: x1 * k, y: (H - y1) * k }, end: { x: x2 * k, y: (H - y2) * k }, thickness: T, color: ink, dashArray: dash ? [1.5, 1.5] : undefined });
 const text = (t, x, y, right) => page.drawText(t, { x: (right ? x - ocr.widthOfTextAtSize(t, fs) / k : x) * k, y: (H - y) * k, size: fs, font: ocr, color: ink });
 page.drawPage(back, { x: x0 * k, y: (H - y0 - ch) * k, width: SZ.w * k, height: ch * k });
 page.drawPage(front, { x: (x0 + SZ.w + spine) * k, y: (H - y0 - ch) * k, width: SZ.w * k, height: ch * k });
 // the spine: title read from the top down, as on a shelf, when there is room for it
 const st = `COMPOSER FIELD GUIDE · ${V.title.toUpperCase()} · VOL. ${V.number}`;
 const sz = Math.min(7, spine * k * 0.55);
 if (spine >= 3) page.drawText(st, { x: (x0 + SZ.w + spine / 2) * k - sz * 0.36, y: (H - y0 - 8) * k, size: sz, font: ocr, color: ink, rotate: degrees(-90) });
 // crop marks at the corners, fold marks (dashed) at both edges of the spine
 const R = x0 + cw, B = y0 + ch, g = 1.5, len = 4;
 for (const cx of [x0, R]) for (const cy of [y0, B]) {
  const dx = cx === x0 ? -1 : 1, dy = cy === y0 ? -1 : 1;
  line(cx + dx * g, cy, cx + dx * (g + len), cy); line(cx, cy + dy * g, cx, cy + dy * (g + len));
 }
 for (const fx of [x0 + SZ.w, x0 + SZ.w + spine]) { line(fx, y0 - g, fx, y0 - g - len, true); line(fx, B + g, fx, B + g + len, true); }
 text(`Cover · ${SZ.label} · spine ${spine} mm`, x0, y0 - 9);
 text('back | spine | front', R, y0 - 9, true);
 text(`One side only, on the cover paper (${gCover} g/m²), 100 %. Cut at the corners, fold at the dashes, wrap around the signatures.`, x0, B + 12);
 doc.setTitle(`${V.title} · ${SZ.label} · cover with a ${spine} mm spine`); doc.setAuthor('zuccarelli'); doc.setCreator('Composer Field Guide');
 const bytes = await doc.save();
 return { bytes, name: `${X.slug}-${sizeKey === 'a6' ? 'a6' : 'passport'}-cover-spine-${String(spine).replace('.', '_')}mm-${paperKey}.pdf` };
}

function exportPanel(D) {
 const X = D.EXPORT, st = { kind: 'plain', size: 'b7', sheets: 4, paper: 'a4', gutter: 3, cover: 'in', gIn: 100, gCover: 208, spine: null };
 const dlg = document.createElement('dialog'); dlg.className = 'xp'; dlg.id = 'export'; dlg.setAttribute('aria-labelledby', 'xp-t');
 const opt = (k, v, a, b) => `<button type="button" class="xo" data-k="${k}" data-v="${v}"><b>${a}</b><span class="meta">${b}</span></button>`;
 dlg.innerHTML = `<form method="dialog">
  <div class="xh"><span class="m meta">${esc(D.VOLUME.code)}</span><h2 id="xp-t">Export to PDF</h2><button class="btn xc" value="close" aria-label="Close">×</button></div>
  <div class="xr"><span class="k">PDF</span><div class="xg">${opt('kind', 'plain', 'Plain', 'One booklet page per PDF page.')}${opt('kind', 'sig', 'Signatures', 'Sheets to print, cut, fold and sew.')}</div></div>
  <div class="xr"><span class="k">Page</span><div class="xg">${opt('size', 'b7', 'Passport', '88 × 125 mm · B7')}${opt('size', 'a6', 'A6', '105 × 148 mm')}</div></div>
  <div class="xr xsig"><span class="k">Sheets</span><div class="xn"><button type="button" class="btn" data-step="-1" aria-label="Fewer sheets">−</button><output class="m" id="xp-n"></output><button type="button" class="btn" data-step="1" aria-label="More sheets">+</button><span class="meta" id="xp-nn"></span></div></div>
  <div class="xr xsig"><span class="k">Paper</span><div class="xg">${opt('paper', 'a4', 'A4', '210 × 297 mm')}${opt('paper', 'a3', 'A3', '297 × 420 mm')}</div></div>
  <div class="xr xsig"><span class="k">Fold</span><div class="xg x3">${opt('gutter', '0', 'None', 'Pages as printed.')}${opt('gutter', '3', '+3 mm', 'Clear of the fold.')}${opt('gutter', '5', '+5 mm', 'Thick signatures.')}</div></div>
  <div class="xr xsig"><span class="k">Cover</span><div class="xg">${opt('cover', 'in', 'In the booklet', 'Same paper as the pages.')}${opt('cover', 'sep', 'Separate sheet', 'Thicker paper, with a spine.')}</div></div>
  <div class="xr xcov"><span class="k">Spine</span><div class="xw">
   <label><span class="meta">Inside</span><input type="number" class="m" id="xp-gi" min="40" max="400" step="1"><span class="meta">g/m²</span></label>
   <label><span class="meta">Cover</span><input type="number" class="m" id="xp-gc" min="80" max="600" step="1"><span class="meta">g/m²</span></label>
   <label><span class="meta">Spine</span><input type="number" class="m" id="xp-sp" min="0" max="40" step="0.1"><span class="meta">mm</span></label>
   <p class="meta" id="xp-spn"></p></div></div>
  <div class="xr"><span class="k">You get</span><div class="xs" id="xp-s"></div></div>
  <div class="xa"><a class="btn on" id="xp-go" href="#">Export PDF</a><span class="meta" id="xp-msg" role="status"></span></div>
 </form>`;
 document.body.appendChild(dlg);
 const pages = () => X[st.size].pages;
 const upd = () => {
  dlg.querySelectorAll('.xo').forEach((b) => b.setAttribute('aria-pressed', String(String(st[b.dataset.k]) === b.dataset.v)));
  dlg.querySelectorAll('.xsig').forEach((r) => { r.hidden = st.kind !== 'sig'; });
  const sep = st.kind === 'sig' && st.cover === 'sep';
  dlg.querySelectorAll('.xcov').forEach((r) => { r.hidden = !sep; });
  const SZ = SIZES[st.size], N = pages(), go = $('#xp-go', dlg);
  $('#xp-n', dlg).textContent = st.sheets;
  $('#xp-nn', dlg).textContent = `sheets per signature, folded together: ${4 * st.sheets} pages`;
  $('#xp-msg', dlg).textContent = '';
  if (st.kind === 'plain') {
   go.href = `pdf/${X.slug}-${st.size === 'a6' ? 'a6' : 'passport'}.pdf?v=${X.v}`; go.setAttribute('download', '');
   $('#xp-s', dlg).innerHTML = `<p><span class="m">${N}</span> pages, ${SZ.w} × ${SZ.h} mm each. Read it on a phone, or print it on paper of that size at 100 %.</p>`;
   return;
  }
  go.href = '#'; go.removeAttribute('download');
  const { L, sigs, sheets, blanks, full, inner } = exportPlan(N, SZ, st.sheets, st.paper, sep);
  const P = PAPERS[st.paper].label;
  const auto = spineFor(full, st.gIn, st.gCover), spine = st.spine ?? auto;
  if (sep) {
   const set = (id, v) => { const el = $(id, dlg); if (document.activeElement !== el) el.value = v; };
   set('#xp-gi', st.gIn); set('#xp-gc', st.gCover); set('#xp-sp', spine);
   $('#xp-spn', dlg).textContent = `${full / 2} sheets of ${st.gIn} g/m² (≈ ${(st.gIn * MM_PER_GSM).toFixed(3)} mm each) plus the cover: ${auto} mm. ${st.spine !== null ? 'Your measure is used instead. ' : ''}Measure a stack of your paper and type the spine in mm for the exact figure.`;
  }
  $('#xp-s', dlg).innerHTML = `<p><span class="m">${inner}</span> pages${sep ? ` (the ${N} without the cover)` : ''} in <span class="m">${sigs.length}</span> signature${sigs.length > 1 ? 's' : ''} of ${st.sheets} sheet${st.sheets > 1 ? 's' : ''}${blanks ? `, with <span class="m">${blanks}</span> blank page${blanks > 1 ? 's' : ''} ${sep ? 'at the end' : 'before the back cover'} so the last signature is full too` : ''}. <span class="m">${L.per}</span> leaves on each ${P} side, so <span class="m">${sheets}</span> ${P} sheet${sheets > 1 ? 's' : ''}, printed on both sides.${+st.gutter ? ` Every page sits <span class="m">${st.gutter}</span> mm further from the fold, so no word disappears into it; the outer margin is that much narrower.` : ''}</p>
   <ol class="steps">
    <li><b>Print</b> double-sided, <em>${L.land ? 'flip on the short edge' : 'flip on the long edge'}</em>, at 100 % (actual size).</li>
    <li><b>Cut</b> ${L.marks ? 'on the corner marks' : `the sheet into ${L.per === 2 ? 'halves' : L.per === 4 ? 'quarters' : L.per + ' pieces'}`}. Each piece is one leaf, two pages wide.</li>
    <li><b>Nest</b> the leaves of each signature, one inside the other: the leaf with the first page outside, the leaf with the middle pages inside.</li>
    <li><b>Fold</b> the signature in half, all its sheets together. Stack the signatures in order and sew or staple along the folds.</li>
    ${sep ? `<li><b>Cover</b>: a second PDF, one ${P} sheet printed on one side of the cover paper. Back, a <span class="m">${spine}</span> mm spine and front. Fold at the two dashed marks and wrap it around the signatures.</li>` : ''}
   </ol>`;
 };
 dlg.addEventListener('click', async (e) => {
  const b = e.target.closest('.xo'), step = e.target.closest('[data-step]');
  if (b) { st[b.dataset.k] = b.dataset.v; upd(); return; }
  if (step) { st.sheets = Math.max(1, Math.min(8, st.sheets + +step.dataset.step)); upd(); return; }
  if (e.target.closest('#xp-go') && st.kind === 'sig') {
   e.preventDefault();
   const msg = $('#xp-msg', dlg); msg.textContent = 'Making the PDF…';
   try {
    const sep = st.cover === 'sep', out = [await makeSignaturePDF(D, st.size, st.sheets, st.paper, +st.gutter, sep)];
    if (sep) {
     const { full } = exportPlan(pages(), SIZES[st.size], st.sheets, st.paper, true);
     out.push(await makeCoverPDF(D, st.size, st.paper, st.spine ?? spineFor(full, st.gIn, st.gCover), st.gCover));
    }
    out.forEach(({ bytes, name }) => {
     const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
     const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
     setTimeout(() => URL.revokeObjectURL(url), 60000);
    });
    msg.textContent = 'Done: ' + out.map((o) => o.name).join(', ');
   } catch (err) { msg.textContent = 'Could not make the PDF. ' + err.message; }
   return;
  }
  if (e.target === dlg) dlg.close();
 });
 dlg.addEventListener('input', (e) => {
  const v = parseFloat(e.target.value);
  if (e.target.id === 'xp-sp') st.spine = Number.isFinite(v) ? v : null;
  else if (e.target.id === 'xp-gi' || e.target.id === 'xp-gc') { if (!(v > 0)) return; st[e.target.id === 'xp-gi' ? 'gIn' : 'gCover'] = v; st.spine = null; }
  else return;
  upd();
 });
 const open = () => { upd(); if (!dlg.open) dlg.showModal(); };
 document.querySelectorAll('[data-export]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); open(); }));
 dlg.addEventListener('close', () => { if (location.hash === '#export') history.replaceState(null, '', location.pathname + location.search); });
 if (location.hash === '#export') open();
 window.addEventListener('hashchange', () => { if (location.hash === '#export') open(); });
 C.exportPlan = exportPlan; C.spineFor = spineFor;
 C.makeSignaturePDF = (s, n, p, g, sep) => makeSignaturePDF(D, s, n, p, g, sep);
 C.makeCoverPDF = (s, p, sp, gc) => makeCoverPDF(D, s, p, sp, gc);
}

const SIZES = {
 b7: { w: 88, h: 125, m: 5, label: 'Passport', name: 'B7 passport, 88 × 125 mm' },
 a6: { w: 105, h: 148, m: 6, label: 'A6', name: 'A6, 105 × 148 mm' }
};
// Page layouts. ?layout=cols is the two-column grid under study; the default is the one the booklet has always used.
// Pages are mirrored: a verso (left page) has its inner margin on the right.
const LAYOUTS = {
 base: { name: 'Current', note: 'One column, the same margins on both sides, labels above the text.', mi: 36, mo: 36, mt: 48, mb: 48 },
 cols: { name: 'Two columns', note: 'Text block in the proportion of the page (20 × 28 modules), margins in the classic ratio inner 2 : top 3 : outer 4 : bottom 6. The staff starts with the text: clef 2 modules, bars 4½. Column A 10 modules, gutter 1, column B 9; the middle barline is column B\'s edge, the last the margin.', measure: 240, lines: 28, canon: true, bar: 135 }
};
// Marks: how a field is labelled and its points listed. ?marks= picks one.
const MARKS = {
 plain: { name: 'Plain', note: 'Label above, round bullets.' },
 dash: { name: 'Dash', note: 'Label above, an en dash hanging before each point.' },
 square: { name: 'Square', note: 'Label above, a small ink square hanging before each point.' },
 icon: { name: 'Pictogram + label', note: 'A pictogram before each label; points marked with a dash.' },
 iconly: { name: 'Pictogram only', note: 'No label: the pictogram hangs at the column edge like a bullet and the text starts beside it.' },
 runin: { name: 'Dictionary', note: 'Run in, as in a dictionary: the label in bold and the text starts beside it, in the same paragraph; points numbered 1, 2, 3.' },
 margin: { name: 'Dictionary, pictogram in the margin', note: 'The dictionary run-in, with the pictogram hanging outside the text: in the page margin beside the first column, in the gutter beside the second.' },
 dict: { name: 'Dictionary + pictogram', note: 'Run in, as in a dictionary: pictogram, label in bold, then the text in the same paragraph, points numbered 1, 2, 3.' }
};
// Pictograms for the fields: 12-unit line drawings, 1 unit of ink, square ends, drawn to sit on the 12 px line.
const PICTO = {
 recognise: '<path d="M1 6C3 2.6 9 2.6 11 6C9 9.4 3 9.4 1 6Z"/><circle cx="6" cy="6" r="1.6" class="f"/>',
 why: '<circle cx="6" cy="2.8" r="1.2" class="f"/><circle cx="2.8" cy="9" r="1.2" class="f"/><circle cx="9.2" cy="9" r="1.2" class="f"/>',
 yes: '<path d="M6 1.5V10.5M1.5 6H10.5"/>',
 no: '<path d="M1.5 6H10.5"/>',
 drums: '<ellipse cx="6" cy="4.5" rx="4.5" ry="1.6"/><path d="M1.5 4.5V8.5C1.5 10.6 10.5 10.6 10.5 8.5V4.5"/>',
 scales: '<path d="M1 10.5H4V7.5H7V4.5H10V1.5"/>',
 bass: '<path d="M2.5 4.5A3.5 3.5 0 1 1 3.5 10.5"/><circle cx="2.8" cy="4.6" r="1.1" class="f"/><circle cx="10.6" cy="3.6" r=".8" class="f"/><circle cx="10.6" cy="6.4" r=".8" class="f"/>',
 lead: '<path d="M1.8 3C1.8 1.2 10.2 1.2 10.2 3C10.2 6.2 7.4 9.8 6 11C4.6 9.8 1.8 6.2 1.8 3Z"/>',
 voice: '<path d="M4.5 1.5H7.5V7H4.5Z"/><path d="M2.5 5.5V6.5A3.5 3.5 0 0 0 9.5 6.5V5.5M6 10V11.5"/>',
 try: '<path d="M1 6H10M7 3L10 6L7 9"/>',
 alike: '<circle cx="4.3" cy="6" r="3.2"/><circle cx="7.7" cy="6" r="3.2"/>',
 habitat: '<circle cx="6" cy="6" r="4.8"/><circle cx="6" cy="6" r="1.2" class="f"/>',
 goes: '<path d="M1.5 1.5H5.5V5.5H1.5ZM6.5 6.5H10.5V10.5H6.5Z"/>',
 mine: '<path d="M1.8 10.2L2.4 7.6L8.4 1.6L10.4 3.6L4.4 9.6Z"/>'
};
const picto = (k, label) => PICTO[k] ? `<svg class="pic" viewBox="0 0 12 12" width="8" height="8" role="img" aria-label="${label}"><g fill="none" stroke="#111" stroke-width="1" stroke-linecap="square">${PICTO[k]}</g></svg>` : '';
C.PICTO = PICTO;
// Fills: how the words of a progression fill the two columns. ?fill= picks one.
const FILLS = {
 pairs: { name: 'Pairs', note: 'Fields side by side in fixed pairs; each pair is as tall as its longer field.' },
 balance: { name: 'Balanced', note: 'Fields in reading order down column A, then column B, split where the two columns come out most even; continues on the next page.' },
 shortest: { name: 'Shortest first', note: 'Each field goes to whichever column is shorter, as in a masonry grid; continues on the next page.' },
 span: { name: 'Long across', note: 'Long fields run across both columns; short ones sit side by side.' },
 flow: { name: 'Dictionary flow', note: 'One continuous text: it runs down the first column and carries on at the top of the second, as in a dictionary. Columns 9½ modules each.' }
};
// Separators for the dictionary flow: ?sep= picks one.
const SEPS = {
 line: { name: 'Blank line', note: 'A blank line between entries.' },
 tight: { name: 'Tight', note: 'No space between entries; the bold head starts each one.' },
 half: { name: 'Half line + rule', note: 'Half a line between entries, a hairline in the middle of it.' },
 rule: { name: 'Line + rule', note: 'A full line between entries, a hairline in the middle of it; stays on the baseline grid.' },
 col: { name: 'Column rule', note: 'Tight entries and a hairline down the middle of the gutter.' },
 both: { name: 'Rules both ways', note: 'Half line and hairline between entries, and a hairline down the gutter.' }
};
// Folios: what the margins carry besides the text. ?folio= picks one.
const FOLIOS = {
 rule: { name: 'Rule', note: 'A hairline over the footer: series, volume, code and revision; the page number at the outer edge.' },
 num: { name: 'Number', note: 'Only the page number, at the outer corner of the foot. Nothing else.' },
 centre: { name: 'Centred', note: 'Only the page number, centred under the text block. Nothing else.' },
 series: { name: 'Series', note: 'Page number and Composer Field Guide at the foot, no line.' },
 chapter: { name: 'Chapter', note: 'Page number and the chapter at the foot, no line.' },
 head: { name: 'Running head', note: 'The chapter at the top outer corner; the page number alone at the foot.' },
 book: { name: 'Book', note: 'As in a book: the volume on the left page, the chapter on the right, both at the top outer corner; the page number alone at the foot.' }
};
C.LAYOUTS = LAYOUTS;
function booklet(D, all, byId, asWritten, partner) {
 document.body.classList.add('booklet');
 const q = new URLSearchParams(location.search);
 const sizeKey = SIZES[q.get('booklet')] ? q.get('booklet') : 'b7';
 const SZ = SIZES[sizeKey];
 // the booklet: two columns, equal margins, the page number centred (chosen 2026-12-18). ?layout=base, ?folio=, ?margins= and ?marks= keep the studies
 const LK = LAYOUTS[q.get('layout')] ? q.get('layout') : 'cols', LY = { ...LAYOUTS[LK] };
 const FK = FOLIOS[q.get('folio')] ? q.get('folio') : 'centre';
 // chosen 2026-12-18: the words run as a dictionary flow, run-in heads, a blank line between entries
 const XK = MARKS[q.get('marks')] ? q.get('marks') : 'runin';
 const WK = FILLS[q.get('fill')] ? q.get('fill') : 'flow';
 const SK = SEPS[q.get('sep')] ? q.get('sep') : 'line';
 document.body.classList.add('L-' + LK, 'F-' + FK, 'X-' + XK, 'W-' + WK, 'S-' + SK);
 const showGrid = q.has('grid');
 document.body.style.setProperty('--pw', SZ.w + 'mm');
 document.body.style.setProperty('--ph', SZ.h + 'mm');
 // the page grid: a 12 px module, the line of pocket-body. The body is a whole number of lines between the top and bottom margins
 const pxmm = 96 / 25.4, PW = SZ.w * pxmm;
 // a layout with a fixed measure gives the rest of the width to the outer margin
 if (LY.measure) LY.mo = PW - LY.mi - LY.measure;
 // canon: a text block of whole modules, the rest of the page shared inner 2 : outer 4 and top 3 : bottom 6
 // ?margins=: canon (above); a1, the same sides with a taller text block and the bottom a little less than the top; eq, all four margins equal
 const MK = LY.canon ? (['a1', 'canon'].includes(q.get('margins')) ? q.get('margins') : 'eq') : '';
 if (LY.canon) {
  const PH = SZ.h * pxmm;
  if (MK === 'eq') { const e = (PW - LY.measure) / 2; LY.lines = Math.floor((PH - 2 * e) / 12); const v = (PH - LY.lines * 12) / 2; Object.assign(LY, { mi: e, mo: e, mt: v, mb: v }); }
  else if (MK === 'a1') { const sx = (PW - LY.measure) / 6; LY.lines = 30; const v = PH - LY.lines * 12; Object.assign(LY, { mi: 2 * sx, mo: 4 * sx, mt: v * 0.54, mb: v * 0.46 }); }
  else { const sx = (PW - LY.measure) / 6, sy = (PH - LY.lines * 12) / 9; Object.assign(LY, { mi: 2 * sx, mo: 4 * sx, mt: 3 * sy, mb: 6 * sy }); }
 }
 const lines = LY.lines || Math.floor((SZ.h * pxmm - LY.mt - LY.mb) / 12);
 document.body.style.setProperty('--pb', lines * 12 + 'px');
 document.body.style.setProperty('--mt', LY.mt + 'px');
 // the text block's width while paginating (pages are mirrored later, which keeps the width)
 document.body.style.setProperty('--ml', LY.mi + 'px'); document.body.style.setProperty('--mr', LY.mo + 'px');
 document.head.insertAdjacentHTML('beforeend', `<style>@page{size:${SZ.w}mm ${SZ.h}mm;margin:0}</style>`);
 const V = D.VOLUME, root = $('#print'); root.hidden = false;
 toolbar(D, sizeKey, LK, FK, XK);
 const items = []; // {html, brk (start new page), cls}
 const blk = (html, brk = false, cls = '') => ({ html, brk, cls });
 const B = (html, brk = false, cls = '') => items.push(blk(html, brk, cls));
 const bh = (n, t, sub) => `<div class="bh"><span class="n">${n}</span><span>${esc(t)}${sub ? `<i>${esc(sub)}</i>` : ''}</span></div>`;
 const row = (k, v) => `<div class="row"><span class="k">${k}</span><span>${v}</span></div>`;

 // front matter
 // the opening page names every band of the mood alike, in one list, alphabetical (2026-12-18)
 const bands = [...D.VOLUME.mood.replace(/\.$/, '').split(', '), ...(D.VOLUME.near || [])].sort((a, b) => a.localeCompare(b));
 const moodBlock = `<p>${bands.map((x) => `<span style="white-space:nowrap">${esc(x)}</span>`).join(', ')}.</p>`;
 B(`${moodBlock}<p style="margin-top:12px">Every progression on the staff, in letters with Roman numerals, and in solfège. Hear them all at <span class="m url">rhzuccarelli.github.io/ ComposerFieldGuide</span>.</p>`, true);
 B(bh('', 'Contents'), true);
 D.CHAPTERS.forEach((ch) => B(row(`<span class="m">${ch.n}</span>`, `<b>${esc(ch.name)}</b>`) + ch.species.map((s) => row(`<span class="m">${s.n}</span>`, esc(s.name))).join('')));
 B(bh('', 'How to read') + row('<span class="m">Am7</span>', 'Letters, as on a lead sheet.') + row('<span class="m">i7</span>', 'Roman: the degree in the key. Lower case is minor.') + row('<span class="m">La m7</span>', 'Solfège.') +
  `<div class="solf"><span class="k"></span>${'CDEFGAB'.split('').map((l) => `<span class="m">${l}</span>`).join('')}<span class="k"></span>${['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'].map((s) => `<span>${s}</span>`).join('')}</div>${row('', '♯ sostenido, ♭ bemol. Fa♯ = F♯.')}`);
 B(row('<span class="m">TAB</span>', 'Tablature for bass and guitar. A line is a string, lowest at the bottom; a number is a fret, 0 the open string. Four beats a bar. Stacked: together. Slash: slide. <span class="m">full</span>: bend a whole step.') + row('<span class="m">6</span>', 'Under a scale, the degree of each note. The boxed one is the colour note.'));
 if (['icon', 'iconly', 'dict', 'margin'].includes(XK)) B(bh('', 'Signs') + FIELDS.map(([k, l]) => row(picto(k, l), l)).join(''));
 B(bh('', 'The drums') + `<p>Tony Allen was the drummer and musical director of Fela Kuti's Africa '70 (1968–1979) and one of the founders of Afrobeat. His patterns are busy and loose at once, so the chords above them should be few and patient.</p>`);
 if (D.COMBINE) B(bh('', 'Verse to chorus') + `<p>${md(D.COMBINE.intro)}</p>`, true), D.COMBINE.moves.forEach(([k, v]) => B(`<p><b>${esc(k)}.</b> ${md(v)}</p>`));

 // a field: its label and its words, set the way the layout sets them
 const LABEL = Object.fromEntries(FIELDS);
 // run-in points for the dictionary: 1 … 2 … 3 …, numbers in OCR B
 const inline = (v) => Array.isArray(v) ? v.map((x, i) => `<span class="m">${i + 1}</span>&nbsp;${md(x)}`).join(' ') : md(v);
 const label = (k) => row('', XK === 'icon' ? `<b>${picto(k, LABEL[k])}${LABEL[k]}</b>` : `<b>${LABEL[k]}</b>`);
 const field = (k, v) => XK === 'dict' || XK === 'runin' || XK === 'margin' ? row('', `<p class="dict">${XK !== 'runin' ? picto(k, LABEL[k]) : ''}<b>${LABEL[k]}.</b> ${inline(v)}</p>`)
  : XK === 'iconly' ? `<div class="icr">${picto(k, LABEL[k])}<div>${list(v)}</div></div>`
  : label(k) + row('', list(v));
 const NO = LY.bar ? { pocket: true, bar: LY.bar } : { pocket: true }; // notation options: the bar width follows the grid
 const musicField = (s, k, l, out) => {
  const svgs = FIGS[k] ? FIGS[k].get(s, NO) : [];
  if (!svgs.length) return false;
  const pic = ['icon', 'iconly', 'dict', 'margin'].includes(XK) ? picto(k, l) : '';
  out.push(blk((LK === 'cols' ? `<p class="hk">${pic}${l}${k === 'goes' ? `<span class="pt">${esc(partner(s))}</span>` : ''}</p>` : label(k)) + svgs[0], false, 'mus'));
  svgs.slice(1).forEach((x) => out.push(blk(x, false, 'mus')));
  out.push(blk(XK === 'dict' || XK === 'runin' || XK === 'margin' ? row('', `<p class="dict">${inline(s[k])}</p>`) : XK === 'iconly' ? `<div class="icr"><span></span><div>${list(s[k])}</div></div>` : row('', list(s[k]))));
  return true;
 };
 const has = (s, k) => s[k] && s[k] !== '—';
 const head = (s) => `<div class="sp-h"><span class="n">${s.n}</span><div><p class="ct">${esc(s.name)}</p><i>${esc(s.latin)}</i></div></div><p class="fm">${esc(s.formula)} · ${esc(s.key)}</p>`;
 const progression = (s) => {
  const chunks = []; for (let i = 0; i < s.bars.length; i += 4) chunks.push(s.bars.slice(i, i + 4));
  const line = (c, i) => C.staff(c, { ...NO, perLine: 4 }).replace(/data-bar="(\d+)"/g, (m, d) => `data-bar="${+d + i * 4}"`);
  return chunks.map(line);
 };
 // height of some html in a body of the booklet's page, before the pages exist
 const measure = (html) => { const pg = document.createElement('div'); pg.className = 'pg'; pg.innerHTML = `<div class="pb"><div class="blk">${html}</div></div>`; root.appendChild(pg); const h = pg.querySelector('.blk').offsetHeight; pg.remove(); return h; };
 const WORDS = ['recognise', 'why', 'yes', 'no', 'drums', 'try', 'alike', 'habitat', 'mine'];

 D.CHAPTERS.forEach((ch) => {
  B(`<div class="chap"><span class="n">${ch.n}</span><p class="big">${esc(ch.name)}</p><p><em>${esc(ch.sub)}</em></p><p class="in">${md(ch.intro)}</p>${ch.species.map((s) => row(`<span class="m">${s.n}</span>`, esc(s.name))).join('')}</div>`, true);
  ch.species.forEach((s) => {
   const staves = progression(s);
   B(head(s) + staves[0], true);
   staves.slice(1).forEach((x) => B(x));
   if (LK === 'cols') {
    // words first, in pairs side by side; then the music, across the measure
    const ws = WORDS.filter((k) => has(s, k));
    const ents = ws.map((k) => `<div class="ent">${field(k, s[k])}</div>`);
    if (WK === 'pairs') for (let i = 0; i < ws.length; i += 2) B(`<div class="pair">${ws.slice(i, i + 2).map((k) => `<div>${field(k, s[k])}</div>`).join('')}</div>`);
    else if (WK === 'span') {
     // a field longer than six lines at column width runs across; the short ones pair up in order
     let held = null;
     ws.forEach((k, i) => {
      const long = measure(`<div class="pair"><div>${field(k, s[k])}</div><div></div></div>`) > 72;
      if (long) { if (held !== null) { B(`<div class="pair">${held}<div></div></div>`); held = null; } B(`<div class="ent wide">${field(k, s[k])}</div>`); return; }
      if (held === null) { held = ents[i]; return; }
      B(`<div class="pair">${held}${ents[i]}</div>`); held = null;
     });
     if (held !== null) B(`<div class="pair">${held}<div></div></div>`);
    } else items.push({ ents, cls: '' });
    ['scales', 'bass', 'lead', 'voice', 'goes'].forEach((k) => { if (has(s, k)) { const out = []; if (!musicField(s, k, LABEL[k], out)) out.push(blk(field(k, s[k]))); out.forEach((b) => items.push(b)); } });
    return;
   }
   // music first, then the words; each line of music is its own block, so pages break between lines
   FIELDS.forEach(([k, l]) => {
    if (!has(s, k)) return;
    const out = [];
    if (!musicField(s, k, l, out)) out.push(blk(field(k, s[k])));
    out.forEach((b) => items.push(b));
   });
  });
 });
 const n0 = +D.CHAPTERS[D.CHAPTERS.length - 1].n;
 // one block per entry, so a long list runs on to the next page instead of being cut
 const lis = D.LISTEN.map((l) => `<div class="lmr"><span class="m">${esc(l.y)}</span><div><b>${esc(l.what)}</b><br>${md(l.why)}</div></div>`);
 B(bh(String(n0 + 1).padStart(2, '0'), 'Same dust', 'Listening list') + lis[0], true); lis.slice(1).forEach((h) => B(h));
 const lms = D.LM.map((l) => `<div class="lmr"><span class="y">${esc(l.y)}</span><div><b>${md(l.what)}</b>. ${esc(l.who)}.</div></div>`);
 B(bh(String(n0 + 2).padStart(2, '0'), 'Landmarks') + lms[0], true); lms.slice(1).forEach((h) => B(h));
 B(bh(String(n0 + 3).padStart(2, '0'), 'Quick reference'), true);
 all.forEach((s) => B(row(`<span class="m">${s.n}</span>`, `${esc(s.name)}<br><span class="m">${esc(s.formula)}</span>`)));
 B(bh(String(n0 + 4).padStart(2, '0'), 'Sources'), true);
 Object.values(D.SOURCES).forEach(([t, , p]) => B(`<p>${esc(t)}. ${esc(p)}.</p>`));
 B(`<p class="meta">Mood artists are for listening, not chord claims. Voicings are suggestions. Composer Field Guide, Vol. ${V.number}. ${V.code} · Rev. ${V.rev}. Format ${SZ.name}. Layout ${LY.name}. Set in Schibsted Grotesk and OCR B; notation glyphs from Bravura.</p>`);

 // paginate. pages[0] is the cover, a recto; odd pages are versos (left), even pages rectos (right)
 const pages = [];
 const mkPage = (cls = '') => { const pg = document.createElement('div'); pg.className = 'pg ' + cls; pg.innerHTML = '<div class="ph"><span>&nbsp;</span></div><div class="pb"></div><div class="pf"><span>&nbsp;</span></div>'; root.appendChild(pg); return pg; };
 // blank staves at the book's staff size (a 4 px space), one every 3 modules, as many as the page holds
 const notesPage = () => {
  const pg = mkPage('notes'), pb = pg.querySelector('.pb'), n = Math.max(1, Math.floor((pb.clientHeight - 12) / 36));
  pb.innerHTML = '<p class="m meta">Notes</p>' + '<div class="bs"><i></i><i></i><i></i><i></i><i></i></div>'.repeat(n);
  return pg;
 };
 // two columns that fill a page: entries are placed until the space left on the page is used, the rest continues on the next page
 const used = (body) => { const l = body.lastElementChild; return l ? l.offsetTop + l.offsetHeight + 12 : 0; };
 // build the block for these entries inside body (attached, so it can be measured)
 const build = (body, ents) => {
  const el = document.createElement('div'); el.className = 'blk'; body.appendChild(el);
  if (WK === 'flow') { el.innerHTML = `<div class="flow">${ents.join('')}</div>`; return el; }
  if (WK === 'shortest') {
   el.innerHTML = '<div class="pair"><div></div><div></div></div>';
   const [A, Bc] = el.firstChild.children;
   ents.forEach((h) => (A.offsetHeight <= Bc.offsetHeight ? A : Bc).insertAdjacentHTML('beforeend', h));
   return el;
  }
  // balanced: in reading order, split where the taller column is shortest
  let best = null;
  for (let k = 0; k <= ents.length; k++) {
   el.innerHTML = `<div class="pair"><div>${ents.slice(0, k).join('')}</div><div>${ents.slice(k).join('')}</div></div>`;
   const h = el.offsetHeight; if (!best || h < best.h) best = { h, html: el.innerHTML };
  }
  el.innerHTML = best.html; return el;
 };
 const fillCols = (b, st, out) => {
  let rest = b.ents.slice();
  const fresh = () => { const pg = mkPage(); out.push(pg); st.body = pg.querySelector('.pb'); };
  if (!st.body) fresh();
  while (rest.length) {
   const avail = st.body.clientHeight - used(st.body);
   let n = 0;
   for (let i = 1; i <= rest.length; i++) { const e = build(st.body, rest.slice(0, i)); const ok = e.offsetHeight <= avail + 1; e.remove(); if (!ok) break; n = i; }
   if (!n) { if (st.body.children.length) { fresh(); continue; } n = 1; }
   let fin = build(st.body, rest.slice(0, n));
   // columns can balance differently once placed: if the block now runs past the page, give back an entry
   while (n > 1 && fin.offsetHeight > avail + 1) { fin.remove(); n--; fin = build(st.body, rest.slice(0, n)); }
   rest = rest.slice(n);
   if (rest.length) fresh();
  }
 };
 const flow = (list, st, out) => list.forEach((b) => {
  if (b.ents) return fillCols(b, st, out);
  const el = document.createElement('div'); el.className = 'blk ' + b.cls; el.innerHTML = b.html;
  const fresh = () => { const pg = mkPage(); out.push(pg); st.body = pg.querySelector('.pb'); };
  if (!st.body || (b.brk && st.body.children.length)) {
   // a chapter always opens on a right page (recto, even index); a notes page fills the left page before it
   if (b.html.includes('class="chap"') && (pages.length + out.length) % 2 === 1) out.push(notesPage());
   fresh();
  }
  st.body.appendChild(el);
  if (st.body.scrollHeight > st.body.clientHeight + 1 && st.body.children.length > 1) { st.body.removeChild(el); fresh(); st.body.appendChild(el); }
 });
 // cover
 const cover = mkPage('cover'); pages.push(cover);
 // the cover foot is left empty (chosen 2026-12-18)
 cover.querySelector('.pb').innerHTML = `<p class="series">Composer Field Guide</p><div><p class="m">Vol. ${V.number}</p><p class="vt">${esc(V.title)}</p><p><em>${esc(V.sub)}</em></p></div><p class="cf"></p>`;
 let st = { body: null };
 items.forEach((it) => {
  const out = []; flow([it], st, out); pages.push(...out);
 });
 while ((pages.length + 1) % 4) pages.push(notesPage());
 const back = mkPage('back'); pages.push(back);
 back.querySelector('.pb').innerHTML = `<span></span><div><p class="series">Composer Field Guide</p><p class="meta">${V.code} · Rev. ${V.rev}</p><p class="meta">rhzuccarelli.github.io/ComposerFieldGuide</p></div>`;
 pages.forEach((pg) => root.appendChild(pg)); // document order = page order
 const total = pages.length;
 // the section each page belongs to, for running heads: a chapter, or a back-matter part; none before the first chapter
 let sect = '';
 pages.forEach((pg) => { const ch = pg.querySelector('.chap'), bh = pg.querySelector('.bh'); if (ch) sect = [ch.querySelector('.n').textContent, ch.querySelector('.big').textContent]; else if (bh && sect) sect = [bh.querySelector('.n').textContent, bh.querySelector('span:last-child').firstChild.textContent]; pg.dataset.sect = sect ? sect.join('\t') : ''; pg.dataset.opens = ch || bh ? '1' : ''; });
 const m = (x) => `<span class="m">${x}</span>`;
 pages.forEach((pg, i) => {
  const verso = i % 2 === 1;
  pg.classList.add(verso ? 'verso' : 'recto');
  pg.style.setProperty('--ml', (verso ? LY.mo : LY.mi) + 'px');
  pg.style.setProperty('--mr', (verso ? LY.mi : LY.mo) + 'px');
  if (showGrid) pg.insertAdjacentHTML('afterbegin', gridOverlay(LK, LY, verso, PW, lines));
  if (pg.classList.contains('cover') || pg.classList.contains('back')) return;
  // the page number always sits at the outer edge of the foot; the folio decides what goes with it
  const [sn, st] = pg.dataset.sect.split('\t'), sec = st ? `${m(sn)}&ensp;${esc(st)}` : '', quiet = pg.classList.contains('notes') || pg.dataset.opens; // no running head over an opening page
  const foot = { rule: `Composer Field Guide · ${esc(V.title)} · ${m(V.code + ' · Rev. ' + V.rev)}`, series: 'Composer Field Guide', chapter: quiet ? '' : sec }[FK] || '';
  const top = FK === 'head' ? (quiet ? '' : sec) : FK === 'book' ? (quiet ? '' : verso ? esc(V.title) : sec) : '';
  pg.querySelector('.ph').innerHTML = top ? `<span>${top}</span>` : '';
  pg.querySelector('.pf').innerHTML = `<span>${foot}</span>${m(i + 1)}`;
 });
 document.body.dataset.pages = total;
 document.title = `${V.title} · ${SZ.label} · ${LY.name} · ${FOLIOS[FK].name}`;
}
// ?grid: margins and columns in red, the 12 px lines in blue
function gridOverlay(LK, LY, verso, PW, lines) {
 const l = verso ? LY.mo : LY.mi, r = PW - (verso ? LY.mi : LY.mo), meas = r - l;
 const xs = [l, r];
 if (LK === 'cols') xs.push(l + 24, l + 120, l + 132); // clef, column A, column B (= the middle barline)
 else xs.push(l + 36);
 const H = LY.mt + lines * 12;
 let s = '';
 for (let y = LY.mt; y <= H + 0.1; y += 12) s += `<i style="left:${l}px;width:${meas}px;top:${y}px;height:0;border-top:.5px solid rgba(40,90,200,.35)"></i>`;
 xs.forEach((x, k) => { s += `<i style="left:${x}px;top:0;bottom:0;width:0;border-left:.5px solid rgba(200,40,40,${k < 2 ? .7 : .4})"></i>`; });
 s += `<i style="left:${l}px;width:${meas}px;top:${LY.mt}px;height:${lines * 12}px;background:rgba(200,40,40,.04)"></i>`;
 return `<div class="gov">${s}</div>`;
}

function toolbar(D, sizeKey, LK, FK, XK) {
 const bar = document.createElement('div'); bar.className = 'pbar';
 const cur = (k) => k === sizeKey ? ' aria-current="page"' : '';
 const keep = (k, v) => { const p = new URLSearchParams(location.search); p.set(k, v); return '?' + p.toString(); };
 bar.innerHTML = `<a href="?">← ${esc(D.VOLUME.title)}</a>
  <span class="grp"><span class="meta">Page</span><a href="${keep('booklet', 'b7')}"${cur('b7')}>Passport</a><a href="${keep('booklet', 'a6')}"${cur('a6')}>A6</a></span>
  <span class="grp"><span class="meta">Grid</span>${Object.entries(LAYOUTS).map(([k, v]) => `<a href="${keep('layout', k)}"${k === LK ? ' aria-current="page"' : ''}>${v.name}</a>`).join('')}</span>
  <span class="grp"><span class="meta">Marks</span>${Object.entries(MARKS).map(([k, v]) => `<a href="${keep('marks', k)}"${k === XK ? ' aria-current="page"' : ''}>${v.name}</a>`).join('')}</span>
  <span class="grp"><span class="meta">Folio</span>${Object.entries(FOLIOS).map(([k, v]) => `<a href="${keep('folio', k)}"${k === FK ? ' aria-current="page"' : ''}>${v.name}</a>`).join('')}</span>
  <a class="btn on" href="?#export">Export to PDF</a>
  <button class="btn" onclick="window.print()">Print</button>
  <p class="meta how">${LAYOUTS[LK].note} ${FOLIOS[FK].note} ${MARKS[XK].note} Add <span class="m">&amp;grid</span> to the address to see the grid.</p>`;
 document.body.insertBefore(bar, document.body.firstChild);
}
})();
