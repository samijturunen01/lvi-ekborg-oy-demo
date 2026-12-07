# PROJECT STATUS – LVI-Ekborg Oy

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | LVI-Ekborg Oy (Y-tunnus 2816991-6), LVI contractor, Outokumpu |
| Original website | `https://www.ekborg.fi/` – **offline** (DNS does not resolve, 7.12.2026); content read from the Wayback Machine (2022 captures) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | `samijturunen01/lvi-ekborg-oy-demo` |
| Live demo | `https://samijturunen01.github.io/lvi-ekborg-oy-demo/` |
| Starter | Hades Design Technical Starter v2.4.1, initialised 2026-12-07 |

## Project-specific requirements and user instructions

- Build the Apollo package from `C:\VERKKOSIVUT\Prompt.md` (no extra module).
- Research sources: Wayback Machine, YTJ (PRH open data), Google Business Profile, Facebook (partly, see Known issues).

## Conversion strategy

Primary goal: quote request (`/yhteystiedot#lomake`, service preselected from every service CTA). Secondary: phone call 040 653 1855 (header, hero, mobile call bar), e-mail, Google reviews. Segments: homeowners, housing companies, companies/builders (subcontracting). Details: `docs/CONVERSION_STRATEGY.md`.

## Brand kit

- **Logo colours** (measured with `npm run brand:colors` from `source-assets/wayback/cropped-LVI-EKBORG-logo-200x80px.png`, confirmed on the 270 px site icon): navy **#0A0278** (58 %), red **#FF0000** (28 %), grey **#979797** (13 %). Designed for a light background → light site base.
- **Colour tokens** (`src/styles/index.css`):
  - `navy` #0A0278 – logo; headings, primary dark buttons, navy sections
  - `navy-deep` #07024E – derived (darker navy) for the footer and reviews band
  - `navy-soft` #3A33A0 – derived, hover on navy
  - `red` #FF0000 – logo; graphics, pipe rules, large numerals
  - `red-ink` #D10000 – derived (text-safe red, 5.7:1 with white) for primary CTA buttons, eyebrows, small red text
  - `grey` #979797 – logo top face; frame edges, hover markers, decoration only (fails text contrast)
  - `steel` #57566E – derived from grey tinted to navy; muted text
  - `ink` #0D0B33, `paper` #F4F4F9, `mist` #E8E8F1, `line` #D6D6E3 – neutrals tinted toward the logo navy
  - `sky` #C9C8F2 – derived light navy for text on navy
- **Fonts:** Montserrat Variable (display, 750–800 weight) echoes the wordmark's wide, heavy, geometric uppercase letters (the rebuilt logo uses Montserrat ExtraBold outlines, matched to the original letter boxes); Figtree Variable for body text (friendly geometric sans that pairs with Montserrat, good Finnish characters).
- **Motif:** the logo's isometric hex nut – three faces (grey top, navy left, red right) around a round bore. Used as: the hero frame (photo inside the hexagon, edges in the three face colours), the eyebrow/bullet mark (`NutMark`, conic hex bullets), the 30° chamfer on primary buttons and photo frames, large outlined hexagons as background motifs. The logo's red and navy are read as **hot and cold water lines**: the twin "pipe rule" (red over navy) divides sections and draws itself on scroll.
- **Brand in the wild:** no vehicle, signage or workwear photos found (Facebook albums not read). The site icon is a rounded version of the same hexagon.
- **Voice:** company speaks as "me" ("Tarjoamme", "Teemme", "Toimimme"), the entrepreneur as "minä" in replies ("olen onnistunut työssäni, josta pidän"); customer addressed with "sinä" ("Tilaa meiltä kotisi putkiremontti", "Muistathan…"); relaxed and practical ("Soita ja kysy lisää", "Ja homma hoituu" in a review). Existing phrases kept: "laadukkaasti ja joustavasti", "LVI-työt ja kodin remontit", "laajoista putkiremonteista aina pieniin hananvaihtoihin", "saman katon alta", "Luota ammattilaiseen", "Paikallisena toimijana".

## Creative direction

Concept **"Kuuma ja kylmä linja"** (hot and cold line): the hex nut of the logo as the frame through which the work is seen, and the red/navy pair as the two water lines that run through the site.

- **Hero composition:**
  - Material inventory: 1 authentic photo (technical room with heating/pipe installations, 960 × 960, sharp); 3 Pixabay illustrations used by the old site; 7 business-uploaded Google photos rejected (580 px, generic stock, unknown licence).
  - Material in the hero: yes – the single authentic photo is the strongest proof of the company's technical work, but only in a frame its pixels can carry.
  - Strongest material: one showpiece (no volume of work photos exists).
  - Candidates: (A) full-bleed photo behind the text – lost: 960 px is far too small for full bleed, the 2× Real-ESRGAN enlargement failed the 100 % check (invented label text, warped boiler lettering), and the busy room has no calm area for text. (B) typography-led hero with the photo in the next section – lost: it would hide the only authentic photo and miss the chance to make the logo the first impression. (C) **chosen: the photo framed by the logo's shape** – text on the left, the photo inside the nut hexagon on the right (desktop); on phones the nut sits beside the CTA buttons so the H1, CTAs and the photo all fit the first screen.
  - Measured (browser test `tests/site/ekborg.spec.ts`): hero photo fully visible at 1366×768, 1280×720, 390×844, 360×740; the frame stays ≥ 12 px inside the hero and clear of the text at 1920×1080 … 360×740.
- **Signature hero moment (≈1.4 s, once per fresh home load):** the hexagon first appears as the logo's nut – grey, navy and red faces – with the photo visible only through the round bore; the bore widens to the whole hexagon (clip-path circle), then the face colours trace the frame edges. Purely decorative: H1, lead, CTAs and nav are final from the first paint; reduced motion and no-JS show the final state; `endIntro()` after 1.6 s.
- **Layout:** asymmetric editorial sections alternating paper/white/navy; service selector (tabs + panel) instead of a card grid; numbered pipe-line list for principles; alternating rows on the Palvelut page.
- **Motion:** pipe rules draw from the left, photos settle in their frames (scale 1.07 → 1); no vertical reveals.

## Current phase

Phase 14 – handed over (demo live). Open: Facebook research and customer confirmations.

## Completed

- Research (Wayback, YTJ, Google, Facebook partly), brand kit, logo SVG rebuild, favicon, share image.
- Pages: Etusivu, Palvelut, 4 service pages, Yritys, Yhteystiedot (form first, click-to-load area map), Tietosuojaseloste, 404.
- Quote form with service preselection (demo transport), Apps Script `Site.js` mirrored.
- Google reviews section with the true rating, source and link; no rating markup.
- Docs: CONTENT_SOURCES, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST, CONVERSION_STRATEGY, CONVERSION_MEASUREMENT, REDESIGN_IMPROVEMENTS (MD + PDF, visually inspected).
- `npm run validate` green.

## Remaining

- Facebook: read the contact tab, posts of the past two years and photo albums; collect the company's own work photos (Prompt §2) – could not be done in this session (browser permission step gave no verdict).
- Customer confirmations listed in `docs/CONTENT_SOURCES.md` (address, e-mail, päivystys, putkiremontti duration, heating system types, certifications).

## Design decisions

- Street address not shown anywhere (registered c/o address of the entrepreneur, not a customer premises); the map on the contact page shows the service area (Pohjois-Karjala), click-to-load, instead of an address pin.
- No opening hours / live open status (none verified).
- Ventilation is illustrated with a custom diagram (no suitable licensed photo).
- The 1★ Google review is not quoted (rule: 4–5★ only) but is included in the 4,2 average shown.
- Phone required, e-mail optional in the form (the company works by phone).

## Known issues

- Facebook research incomplete (see Remaining).
- Only one authentic photo; four labelled illustrations (`docs/IMAGE_REPLACEMENT_LIST.md`).

## Asset permissions

Company logo and photo: covered by the owner's authorisation (Prompt §8). Stock: Pixabay Content License ×3, CC0 ×1. Details: `docs/ASSET_PROVENANCE.md`.

## Testing status

`npm run validate` (7.12.2026): lint ✓, typecheck ✓, unit tests 141 passed / 1 skipped, build ✓, check-dist 0 errors 0 warnings, check:secrets ✓, Playwright 141 passed (desktop, mobile, production-preview), including the customer suite (first screen, hero frame, service selector hover/keyboard/height, form, reviews, map, reveals, word breaks at 320–1366 px).

## Deployment status

Deployed 7.12.2026: repository https://github.com/samijturunen01/lvi-ekborg-oy-demo (public), Pages source GitHub Actions, `DEPLOY_ENABLED=true`. Deploy and CI workflows green. Live https://samijturunen01.github.io/lvi-ekborg-oy-demo/ – home and subpages HTTP 200, unknown URL HTTP 404; `LIVE_URL=https://samijturunen01.github.io npx playwright test --project=desktop`: 73 passed.

## Next recommended action

Complete the Facebook photo collection, then replace illustrations with the company's own photos.
