/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * List every photo the site uses. Each entry produces responsive WebP files
 * (public/images/<name>-<width>.webp), one JPEG fallback and an entry in
 * src/data/images.generated.json (intrinsic size for width/height → no layout shift).
 * Render them with <ResponsiveImage name="…" alt="…" sizes="…" /> (src/core/media).
 *
 * Follow the Master Prompt image policy: authentic company photos first, licensed stock as a
 * documented fallback (docs/ASSET_PROVENANCE.md, docs/IMAGE_REPLACEMENT_LIST.md), never AI photos.
 *
 * Example:
 *   images: {
 *     hero: { file: 'source-assets/original/hero.jpg', widths: [480, 720, 960, 1280, 1600] },
 *     team: { file: 'source-assets/original/team.jpg', widths: [480, 800, 1200], crop: [0, 0, 1600, 1000] },
 *   }
 */
export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** WebP quality: authentic low-resolution photos often deserve a higher value (85+). */
  quality: 82,
  images: {
    // Authentic: technical room with heating and pipe installations (company's own photo, 960 × 960).
    lammonjakohuone: { file: 'source-assets/original/lammonjakohuone.jpg', widths: [360, 480, 640, 800, 960] },
    // Illustrations (licensed stock, labelled "Kuvituskuva" on the site).
    lattialammitys: { file: 'source-assets/stock/lattialammitys.jpg', widths: [480, 720, 960, 1280, 1600], crop: [300, 900, 4900, 2732] },
    kylpyhuone: { file: 'source-assets/stock/kylpyhuone-pixabay-1872193.jpg', widths: [480, 720, 960, 1280, 1600] },
    hana: { file: 'source-assets/stock/hana-pixabay-1937219.jpg', widths: [480, 720, 960, 1280, 1600] },
    'vanha-putki': { file: 'source-assets/stock/vanha-putki-pixabay-1845806.jpg', widths: [480, 720, 960, 1280, 1600] },
  },
}
