# Composer Field Guide

A field guide to composing. Chord progressions first, then melody, harmony and arrangement. Published as small printable booklets: B7, 88 × 125 mm, passport size.

Site: https://rhzuccarelli.github.io/ComposerFieldGuide/

## Volumes

| Vol. | Title | Mood | Status |
|---|---|---|---|
| 01 | Dust & Groove | Tommy Guerrero, Khruangbin, Hermanos Gutiérrez. Over Tony Allen-style Afrobeat drums. | Rev. A |
| 02 | [por definir] | Radiohead. | In preparation |
| 03 | [por definir] | Parcels. | In preparation |

## How it works

- `content/volumes/NN.json`: one file per volume. Progressions, voicings (VexFlow keys such as `"f#/4"`), Roman numerals, solfège, notes and example songs.
- `content/site.json`: home page text and the volume list.
- `scripts/build.mjs`: builds the site into `docs/` and prints each booklet to PDF with headless Chromium.
- `scripts/notation.mjs`: renders staff notation to SVG with VexFlow.
- `site/assets/`: styles and fonts, copied into `docs/`.

```sh
npm install
npx playwright install chromium   # first time only
npm run build                     # site + PDFs into docs/
npm run serve                     # http://localhost:8000
```

`docs/` is committed, so GitHub Pages serves it directly: Settings → Pages → Deploy from a branch → `main` / `docs`.

## Adding a volume

Copy `content/volumes/01.json` to `02.json`, change `number`, `slug`, `code` and the progressions, add it to `content/site.json`, run `npm run build`. Pages are padded with blank staves to a multiple of 4.

## Content rules

- Every song in "Heard in" uses the device as documented in a source we can cite. Sources go in the volume's legend.
- Artist mood lists are for listening, not chord claims. No transcriptions of copyrighted songs.
- Chords always in three forms: letters, Roman numerals, solfège (Do Re Mi).

## Design

Zuccarelli design system v2: Schibsted Grotesk for words, OCR B for what a machine would read, √2 type scale, paper `#f2f2f0`, ink `#111111`, numbered sections, no brand colour. The booklet uses a passport variant of the scale: 40, 20 and 10 px.

Fonts: Schibsted Grotesk (SIL Open Font License, Google Fonts). OCR B (MIT, see `site/assets/fonts/OCR-B-LICENSE.txt`). Notation: [VexFlow](https://www.vexflow.com/) (MIT).
