# Asset provenance – LVI-Ekborg Oy

Checked 7.12.2026. The owner of this demo has confirmed permission to use the company's logo, branding and authorised company photographs (Prompt §8).

## Logo and brand

| File | Source | Notes |
|---|---|---|
| `public/brand/logo.svg` | Recreated from the authentic raster logo `cropped-LVI-EKBORG-logo-200x80px.png` (old website, via `web.archive.org/web/2022id_/http://ekborg.fi/wp-content/uploads/2017/05/cropped-LVI-EKBORG-logo-200x80px.png`) | `npm run brand:trace` was tried first; at 200 × 80 px the trace had wobbly edges. The mark was therefore rebuilt from its measured geometry (regular pointy-top hexagon split into grey/navy/red faces, round bore of 0.437 × the radius) and the letters set in Montserrat ExtraBold outlines fitted to the measured letter boxes (cap height and width of "LVI" and "EKBORG"). Overlay-checked against the original at 5×. Colours measured with `npm run brand:colors`: #0A0278, #FF0000, #979797. |
| `public/brand/mark.svg`, `public/favicon.svg` | The hexagon mark of the same SVG | – |
| `public/brand/logo-dark.svg` | Same artwork for the navy footer: "EKBORG" and the navy face in white, the grey face lightened | Variant for dark backgrounds; the original colours are unchanged elsewhere. |
| `public/og.jpg` | `npm run brand:assets` – logo + the authentic photo below | 1200 × 630 |
| Reference only (not published) | Site icon `cropped-LVI-EKBORG-kuvake-512x512px-270x270.png` (rounded hexagon) | Used to confirm the mark's colours and geometry |

## Authentic company photo

| Local file | Source | Description | Use | Rights |
|---|---|---|---|---|
| `source-assets/original/lammonjakohuone.jpg` → `lammonjakohuone` | Old website, `wp-content/uploads/2017/04/lvi-ekborg-tohmajarvi.jpg` (960 × 960), via the Wayback Machine | Technical room with heating and pipe installations (copper pipes, valves, expansion vessel, red boiler) | Home hero (in the hexagon), Lämmitys page, Yritys page, share image | Company's own photo, covered by the authorisation |

AI enlargement: tried 2× with Real-ESRGAN (realesrgan-x4plus) for the hero, 960 → 1920 px. **Rejected**: the small labels on the boiler and the control unit turned into invented squiggles, and the boiler's brand lettering warped. The original is used in a frame sized for its pixels (max. ≈ 460 px wide on desktop).

## Licensed stock photography (labelled "Kuvituskuva" on the site)

| Image name | Local file | Source | Licence | Use |
|---|---|---|---|---|
| `vanha-putki` | `source-assets/stock/vanha-putki-pixabay-1845806.jpg` | Pixabay image 1845806 (rusty pipe with a hex union), as used on the old website `wp-content/uploads/2017/04/blue-1845806_1920.jpg` | Pixabay Content License (commercial use, no attribution required) | Home pipe-renovation section, Putkityöt in the selector and the service list |
| `hana` | `source-assets/stock/hana-pixabay-1937219.jpg` | Pixabay image 1937219 (single-lever basin tap), old website `tap-1937219_1920.jpg` | Pixabay Content License | Putkityöt page |
| `kylpyhuone` | `source-assets/stock/kylpyhuone-pixabay-1872193.jpg` | Pixabay image 1872193 (white tiled bathroom), old website `bathroom-1872193_1920.jpg` | Pixabay Content License | Remontit |
| `lattialammitys` | `source-assets/stock/lattialammitys.jpg` | Wikimedia Commons, "Public domain image - underfloor heating installation.JPG" (`commons.wikimedia.org/w/index.php?curid=44068361`) | CC0 / public domain | Lämmitys (selector, service list, Lämmitys page) – cropped to the pipes |

`source-assets/stock/` is git-ignored (originals); the processed web images are in `public/images/`.

## Custom illustrations

- Ventilation diagram (`VentilationDiagram`, `VentilationMini` in `src/components`) – drawn for this site; no suitable licensed ventilation photo was found (candidates showed US construction crews or unrelated subjects).
- Hexagon motifs, pipe rules, hex bullets – derived from the logo.

## Not used

- Google Business Profile photos uploaded by the business (7 × 580 px, look like generic stock with unknown licence).
- Photos attached to Google reviews (belong to the reviewers).
- Facebook photos – not collected in this session (see CONTENT_SOURCES.md).
- MTA Capital Construction ventilation photos (CC BY 2.0) – rejected: show other companies' crews.
