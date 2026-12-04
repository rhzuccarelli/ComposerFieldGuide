# Composer Field Guide

How music is put together. With reasons.

A field guide identifies species in the wild. This one does the same with the parts of music: progressions, melodies, voicings and arrangements. Each part is a species, with the same fields every time, so any two can be compared line by line. Open `index.html` for the front page: the volumes, the parts and an A–Z index of terms.

A companion to the [Sound Field Guide](https://github.com/rhzuccarelli/SoundFieldGuide) and the [Object Field Guide](https://github.com/rhzuccarelli/ObjectFieldGuide). Like them, every volume is a single HTML file with no build step. Open it in a browser, or serve the folder with GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

## Volumes

| | Volume | File | Status |
|---|---|---|---|
| I | Dust & Groove | `dust-and-groove.html`, `pdf/dust-and-groove-*.pdf` | Rev. C |
| II | Radiohead mood | — | in preparation |
| III | Parcels mood | — | in preparation |

## Dust & Groove — `dust-and-groove.html`

Tommy Guerrero, Khruangbin and Hermanos Gutiérrez, over Tony Allen-style Afrobeat drums.

1. **How to read this volume.** The card, the notation, Roman numerals and solfège.
2. **Three questions.** An identification key that names the species.
3. **The band.** Tempo, key and drums for every Play button (Web Audio, no samples).
4. **Vamps:** one-chord vamp, Dorian shuttle, Aeolian shuttle, Mixolydian shuttle.
5. **Half steps:** Phrygian half step, Andalusian cadence, lament.
6. **Lines that move:** minor line cliché, major line cliché, Aeolian cadence.
7. **Borrowed light:** western cadence (♭VII – V7 – I), double plagal, Lydian shuttle.
8. **Minor soul:** minor blues, minor ii – V – i.
9. **Same dust** (listening list), **Landmarks**, **Quick reference**, **Print** (booklet PDFs and how to fold them), **Sources**.

## The species card

Every progression has the same fields: formula, key, notation, **Recognise**, **Why it works**, **Use when / Avoid when**, **Over the drums**, **Try**, **Look-alikes**, **Habitat** (songs where a cited source documents the device) and **In my work**.

Mood artists are listed for listening, not as chord claims. No transcriptions of copyrighted songs.

## The booklet

Every volume prints as a booklet. The **Export** button next to the volume title asks for a size (passport or A6) and a layout (reader or A4 signatures), then downloads the PDF or opens it in the browser to print. `dust-and-groove.html#export` opens it directly. The four PDFs in `pdf/`:

| File | What | Paper |
|---|---|---|
| `dust-and-groove-passport.pdf` | Reader, B7 passport, 88 × 125 mm | one page per sheet |
| `dust-and-groove-a6.pdf` | Reader, A6, 105 × 148 mm | one page per sheet |
| `dust-and-groove-a4-passport.pdf` | Passport pages imposed on A4, with cut and fold marks | A4, double-sided |
| `dust-and-groove-a4-a6.pdf` | A6 pages imposed on A4, four per side, no trimming | A4, double-sided |

**A4 signatures.** Each signature is one leaf folded once: four pages. A leaf is printed front `[4 | 1]`, back `[2 | 3]`, and each A4 sheet holds two leaves, one above the other, so one sheet makes eight pages. To make the booklet:

1. Print double-sided, flip on the long edge, at 100 % (actual size).
2. Cut each sheet into its two leaves: on the corner marks (passport), or in half across (A6).
3. Fold each leaf in half, page 1 outside. The label above each leaf gives its signature and pages.
4. Stack the signatures in order, Sig. 01 on top, and staple, sew or glue along the folds.

The same layouts open in the browser: `dust-and-groove.html?booklet=b7`, `?booklet=a6`, `?booklet=b7&impose=a4`, `?booklet=a6&impose=a4`, with a toolbar to switch and print. Pages are paginated in the browser and padded to a multiple of 4 with blank staves. To regenerate the PDFs (this also writes the page counts into the volume's `EXPORT` line):

```sh
npm install
npx playwright install chromium   # first time only
npm run booklet
```

## Files

- `assets/cfg.js`: the shared engine. Staff notation as SVG (glyphs from Bravura), transposition and solfège, the band (Web Audio), the booklet layout and the A4 imposition.
- `assets/cfg.css`: the zuccarelli design system frame, same as the Object Field Guide, plus the booklet.
- `tools/booklet.mjs`: prints the booklet PDFs.

## Design

Set in the zuccarelli design system: Schibsted Grotesk for words, OCR-B for anything a machine would read, a √2 type scale on a 14 px base, ink on paper, no accent colour. The booklet uses the design system's pocket scale, half steps of the same √2 scale: 28, 14, 8.5 and 7 px, never under 7 px on paper. The staff is drawn at 0.165 mm per unit, so it is 6.6 mm tall on every page size.

Licences: OCR-B, MIT (`assets/fonts/OCR-B-LICENSE.txt`). Schibsted Grotesk, SIL Open Font License, from Google Fonts. Notation glyphs from Bravura (Steinberg), SIL Open Font License 1.1.
