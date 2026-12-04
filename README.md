# Composer Field Guide

How music is put together. With reasons.

A field guide identifies species in the wild. This one does the same with the parts of music: progressions, melodies, voicings and arrangements. Each part is a species, with the same fields every time, so any two can be compared line by line. Open `index.html` for the front page: the volumes, the parts and an A–Z index of terms.

A companion to the [Sound Field Guide](https://github.com/rhzuccarelli/SoundFieldGuide) and the [Object Field Guide](https://github.com/rhzuccarelli/ObjectFieldGuide). Like them, every volume is a single HTML file with no build step. Open it in a browser, or serve the folder with GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

## Volumes

| | Volume | File | Status |
|---|---|---|---|
| I | Dust & Groove | `dust-and-groove.html`, `pdf/dust-and-groove.pdf` | Rev. B |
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
9. **Same dust** (listening list), **Landmarks**, **Quick reference**, **Sources**.

## The species card

Every progression has the same fields: formula, key, notation, **Recognise**, **Why it works**, **Use when / Avoid when**, **Over the drums**, **Try**, **Look-alikes**, **Habitat** (songs where a cited source documents the device) and **In my work**.

Mood artists are listed for listening, not as chord claims. No transcriptions of copyrighted songs.

## The booklet

Every volume has a booklet view: `dust-and-groove.html?booklet`, B7 passport size (88 × 125 mm), paginated in the browser and padded to a multiple of 4 with blank staves. The PDF in `pdf/` is printed from it:

```sh
npm install
npx playwright install chromium   # first time only
npm run booklet
```

## Files

- `assets/cfg.js`: the shared engine. Staff notation as SVG (glyphs from Bravura), transposition and solfège, the band (Web Audio) and the booklet layout.
- `assets/cfg.css`: the zuccarelli design system frame, same as the Object Field Guide, plus the booklet.
- `tools/booklet.mjs`: prints the booklet PDFs.

## Design

Set in the zuccarelli design system: Schibsted Grotesk for words, OCR-B for anything a machine would read, a √2 type scale on a 14 px base, ink on paper, no accent colour. The booklet uses a passport variant of the scale: 40, 20 and 10 px.

Licences: OCR-B, MIT (`assets/fonts/OCR-B-LICENSE.txt`). Schibsted Grotesk, SIL Open Font License, from Google Fonts. Notation glyphs from Bravura (Steinberg), SIL Open Font License 1.1.
