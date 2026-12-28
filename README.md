# Composer Field Guide

How music is put together. With reasons.

A field guide identifies species in the wild. This one does the same with the parts of music: progressions, melodies, voicings and arrangements. Each part is a species, with the same fields every time, so any two can be compared line by line. Open `index.html` for the front page: the volumes, the parts and an A–Z index of terms.

A companion to the [Sound Field Guide](https://github.com/rhzuccarelli/SoundFieldGuide) and the [Object Field Guide](https://github.com/rhzuccarelli/ObjectFieldGuide). Like them, every volume is a single HTML file with no build step. Open it in a browser, or serve the folder with GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

## Volumes

| | Volume | File | Status |
|---|---|---|---|
| I | Dust & Groove | `dust-and-groove.html`, `pdf/dust-and-groove-*.pdf` | Rev. F |
| II | Radiohead mood | — | in preparation |
| III | Parcels mood | — | in preparation |

## Dust & Groove — `dust-and-groove.html`

Tommy Guerrero, Khruangbin and Hermanos Gutiérrez, over Tony Allen-style Afrobeat drums.

1. **How to read this volume.** The card, the notation, Roman numerals and solfège.
2. **Three questions.** An identification key that names the species.
3. **The band.** Tempo, key and drums for every Play button (Web Audio, no samples). Then **Verse to chorus**: how to put two progressions together.
4. **Vamps:** one-chord vamp, Dorian shuttle, Aeolian shuttle, Mixolydian shuttle, Minor shuttle.
5. **Half steps:** Phrygian half step, Andalusian cadence, lament.
6. **Lines that move:** minor line cliché, major line cliché, Aeolian cadence.
7. **Borrowed light:** western cadence (♭VII – V7 – I), double plagal, Lydian shuttle.
8. **Minor soul:** minor blues, minor ii – V – i.
9. **Same dust** (listening list), **Landmarks**, **Quick reference**, **Print** (booklet PDFs and how to fold them), **Sources**.

## The species card

Every progression has the same fields: formula, key, notation, **Recognise**, **Why it works**, **Use when / Avoid when**, **Over the drums**, **Scales**, **Bass**, **Guitar or lead**, **Voice**, **Try**, **Goes with**, **Look-alikes**, **Habitat** (songs where a cited source documents the device) and **In my work**.

The four playing fields come with music, not only words. **Scales** are on the staff, from the root, with the degree under each note and the colour note boxed (`scaleStaff: ['A Dorian|A4 B4 C5 D5 E5 F#5* G5 A5']`, `*` marks the colour note). **Bass** and **Guitar or lead** are tablature, one bar per chord, four beats a bar (`bassTab: 'Am7: A0 A3 D0 D2 | …'`: string letter and fret; `leadTab: 'Am7: 1:5 . 2:8 2:5 | …'`: string number, 1 = high e, and fret; `.` is a rest, `+` stacks notes, a trailing `/` slides into the next note, a trailing `b` bends a whole step). **Voice** is a line of pitches on the staff with their solfège (`voiceLine: 'Am7: A4 C5 E5 . | …'`). The engine draws them in `assets/cfg.js` (`CFG.scaleStaff`, `CFG.tab`, `CFG.voiceLine`) on the same 12 px grid as the booklet.

**Goes with** names a partner from the same volume, so a verse has a chorus to go to: `goesWith: { to: 'aeolian-cadence', as: 'Chorus', bars: [...] }` is the partner on the staff, in the key of the card, with numerals counted from the card's home chord; `goes: [...]` is how to get there and back. `as` is `Chorus`, `Verse` or `Bridge`; with `Verse` the partner comes first. On screen, **Play both** runs one into the other. The general advice is the volume's `COMBINE` list, the section **Verse to chorus**.

Mood artists are listed for listening, not as chord claims. No transcriptions of copyrighted songs.

## The booklet

Every volume prints as a booklet. The **Export to PDF** button next to the volume title opens a pop-up (`dust-and-groove.html#export` opens it directly):

- **Plain**: one booklet page per PDF page, passport (B7, 88 × 125 mm) or A6 (105 × 148 mm). These are the files in `pdf/`.
- **Signatures**: a signature is N sheets folded together, so 4N pages (4 sheets = 16 pages). You choose the page size, the sheets per signature (1 to 8, default 4), the paper (A4 or A3) and a **fold margin** (none, +3 mm or +5 mm; default +3 mm). Every signature is full: when the page count is not a multiple of 4N, blank pages are added just before the back cover, so the last signature has N sheets like the others and the cover stays outside. The PDF is made in the browser from the plain PDF with [pdf-lib](https://pdf-lib.js.org), vendored in `assets/vendor/` and loaded only when needed.

**Imposition.** Each folded sheet is a leaf, two booklet pages wide. In a signature of N leaves starting at page `o` (0-based), with `P = 4N` pages, leaf `j` counted from the outside has front `[o+P−1−2j | o+2j]` and back `[o+2j+1 | o+P−2−2j]`. As many leaves as fit go on each side of the paper, in whichever orientation fits more (passport: 2 on A4, 4 on A3; A6: 2 on A4, 4 on A3). The back mirrors the columns, so each leaf backs onto itself. **Separate cover.** With *Cover: Separate sheet*, Export makes two PDFs: the interior signatures without the cover and the back cover (padded at the end instead), and a cover sheet to print on one side of thicker paper: back cover, spine and front cover side by side, with crop marks, fold marks at both edges of the spine and the title on the spine (read from the top down) when it is 3 mm or wider. The spine is the interior's sheets of paper (pages ÷ 2) times the thickness of one sheet, plus the cover. Thickness comes from the weight, about 1.25 µm per g/m² for uncoated paper (100 g ≈ 0.125 mm); defaults are 100 g/m² inside and 208 g/m² for the cover, so the passport gets a 5.3 mm spine. A measured spine in mm overrides the estimate.

**Fold margin.** Held open, a sewn booklet swallows a few millimetres at the fold. With a fold margin, every page moves that far away from the fold: a page on the left of its leaf moves left, on the right moves right. Pages keep their size and their type; the strip that leaves the outer edge is outer margin (9.5 mm, so 6.5 or 4.5 mm remain), and an empty strip of the same width opens on each side of the fold. Done in the imposition with pdf-lib, by cropping each embedded page on its outer side.

Where there is room, crop marks, fold marks and a label above each leaf ("Sig. 01/03 · sheet 1 of 4 · front", and its pages) are drawn in OCR-B. To make the booklet:

1. Print double-sided at 100 % (actual size). Portrait paper: flip on the long edge. Landscape (A3): flip on the short edge.
2. Cut each sheet into leaves, on the corner marks (A6 pages fill the sheet: cut it in halves or quarters).
3. Nest the leaves of each signature, one inside the other, sheet 1 outside.
4. Fold each signature in half, all its sheets together. Stack the signatures in order and sew, staple or glue along the folds.

The plain layouts also open in the browser, `dust-and-groove.html?booklet=b7` and `?booklet=a6`, with a toolbar to print. Pages are paginated in the browser and padded to a multiple of 4 with blank staves. To regenerate the plain PDFs (this also writes the page counts and a version stamp into the volume's `EXPORT` line, and stamps `assets/cfg.js?v=…` and `assets/cfg.css?v=…` into every page, so browsers fetch new files instead of cached ones):

```sh
npm install
npx playwright install chromium   # first time only
npm run booklet
```

## Files

- `assets/cfg.js`: the shared engine. Staff notation as SVG (glyphs from Bravura), transposition and solfège, the band (Web Audio), the booklet layout, and the Export pop-up with the signature imposition.
- `assets/cfg.css`: the zuccarelli design system frame, same as the Object Field Guide, plus the booklet.
- `tools/booklet.mjs`: prints the plain booklet PDFs.
- `assets/vendor/`: pdf-lib 1.17.1 and @pdf-lib/fontkit 1.1.1 (MIT), for the signature PDFs. `assets/fonts/ocr-b.ttf` is the same OCR-B as the woff2, for embedding in PDFs.

## Design

Set in the zuccarelli design system: Schibsted Grotesk for words, OCR-B for anything a machine would read, a √2 type scale on a 14 px base, ink on paper, no accent colour. The booklet uses the design system's pocket scale, half steps of the same √2 scale: 28, 14, 8.5 and 7 px, never under 7 px on paper. It sits on the pocket grid: one 12 px module, the line of the text. Side margins are 3 modules, top and bottom 4, the label column 3, and every vertical space is a whole module, so every line of text falls on the same baseline. The staff space is a third of a module (4 px). A staff system takes 6 lines (chord symbol, three of staff, Roman numeral, solfège), each bar is 4 modules wide, and the staff starts at the text column. Add `&grid` to a booklet URL to see the grid.

![The pocket grid](docs/pocket-grid.png)

Licences: OCR-B, MIT (`assets/fonts/OCR-B-LICENSE.txt`). Schibsted Grotesk, SIL Open Font License, from Google Fonts. Notation glyphs from Bravura (Steinberg), SIL Open Font License 1.1.
