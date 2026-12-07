/**
 * LVI-Ekborg brand pieces. The logo mark is an isometric hex nut: three faces (grey top, navy
 * left, red right) around a round bore. Its 30° edges, the bore and the red/navy pair (hot and
 * cold water lines) are the recurring motifs of the site.
 */
import type { ReactNode } from 'react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { asset } from '../core/runtime'

/** Logo as an <img> of the SVG (cached once on every page). */
export function Logo({ className = 'h-9 w-auto', dark = false }: { className?: string; dark?: boolean }) {
  return <img src={asset(dark ? 'brand/logo-dark.svg' : 'brand/logo.svg')} alt="LVI-Ekborg Oy" width={175} height={43} className={className} />
}

// Hexagon geometry in a 86.6 × 100 box (pointy top), centre (43.3, 50), bore radius as in the logo.
const T = '43.3 0'
const UR = '86.6 25'
const LR = '86.6 75'
const B = '43.3 100'
const LL = '0 75'
const UL = '0 25'
const C = '43.3 50'
const BORE = 21.85

/**
 * The hero's signature moment. Final state: the authentic work photo inside the hexagon, framed
 * by the logo's three face colours. On a fresh home load (html.intro) the photo first shows only
 * through the nut's bore, the bore widens to the whole hexagon, and the face colours trace the
 * frame (≈ 1.4 s, once). Decorative only; reduced motion and no-JS show the final state.
 */
export function HeroNut({ className = '', priority = true }: { className?: string; priority?: boolean }) {
  return (
    <div className={`hero-hex ${className}`} data-hero-frame>
      <div className="clip hex-clip">
        <svg className="faces" viewBox="0 0 86.6 100" aria-hidden="true" preserveAspectRatio="none">
          <path fill="var(--color-grey)" d={`M${T}L${UR}L${C}L${UL}Z`} />
          <path fill="var(--color-navy)" d={`M${UL}L${C}L${B}L${LL}Z`} />
          <path fill="var(--color-red)" d={`M${C}L${UR}L${LR}L${B}Z`} />
          <circle cx="43.3" cy="50" r={BORE} fill="var(--color-paper)" />
        </svg>
        <div className="photo">
          <ResponsiveImage
            name="lammonjakohuone"
            alt="Lämmitys- ja putkiasennuksia teknisessä tilassa: kupariputkia, venttiileitä, paisunta-astia ja punainen lämmityskattila"
            sizes="(min-width: 1024px) min(34vw, 29rem), (min-width: 640px) 16rem, 8rem"
            priority={priority}
            fill
            className="absolute inset-0"
            imgClassName="h-full w-full object-cover object-[55%_50%]"
          />
        </div>
      </div>
      <svg className="frame overflow-visible" viewBox="0 0 86.6 100" aria-hidden="true" fill="none" strokeLinejoin="round" strokeWidth="2.4">
        <path stroke="var(--color-grey)" pathLength={1} d={`M${UL}L${T}L${UR}`} />
        <path stroke="var(--color-red)" pathLength={1} d={`M${UR}L${LR}L${B}`} />
        <path stroke="var(--color-navy)" pathLength={1} d={`M${B}L${LL}L${UL}`} />
      </svg>
    </div>
  )
}

/** Small logo mark (inline, decorative). */
export function NutMark({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 86.6 100" className={className} aria-hidden="true">
      <path fill="var(--color-grey)" d={`M${T}L${UR}L${C}L${UL}Z`} />
      <path fill="var(--color-navy)" d={`M${UL}L${C}L${B}L${LL}Z`} />
      <path fill="var(--color-red)" d={`M${C}L${UR}L${LR}L${B}Z`} />
      <circle cx="43.3" cy="50" r={BORE} fill="currentColor" />
    </svg>
  )
}

/** The hot and cold line – a section divider that draws itself when it scrolls into view. */
export function PipeRule({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  return <div className={`pipe-rule ${dark ? 'on-dark' : ''} ${className}`} data-reveal aria-hidden="true" />
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  dark = false,
  className = '',
}: {
  id: string
  eyebrow: string
  title: ReactNode
  children?: ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <p className={`eyebrow flex items-center gap-2.5 ${dark ? 'text-sky' : 'text-red-ink'}`}>
        <NutMark className={`size-4 ${dark ? 'text-navy-deep' : 'text-paper'}`} />
        {eyebrow}
      </p>
      <h2 id={id} className={`display mt-4 text-[clamp(1.85rem,4.2vw,3.1rem)] ${dark ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {children ? <div className={`mt-5 max-w-2xl text-lg ${dark ? 'text-sky' : 'text-steel'}`}>{children}</div> : null}
    </div>
  )
}

/**
 * Ventilation diagram (custom illustration instead of a stock photo): fresh air in (cold, navy),
 * used air out (warm, red), through the ventilation unit, with the measuring points.
 */
export function VentilationDiagram({ className = '' }: { className?: string }) {
  return (
    <figure className={className}>
      <svg viewBox="0 0 640 420" role="img" aria-labelledby="iv-title iv-desc" className="h-auto w-full">
        <title id="iv-title">Ilmanvaihdon periaate</title>
        <desc id="iv-desc">
          Raitis ilma tulee ilmanvaihtokoneen kautta oleskeluhuoneisiin, ja käytetty ilma poistuu märkätiloista ja keittiöstä koneen kautta ulos. Ilmamäärät
          mitataan venttiileiltä ja säädetään.
        </desc>
        <rect width="640" height="420" fill="var(--color-mist)" />
        {/* House outline with the 30° roof of the hexagon */}
        <path d="M80 190 L320 52 L560 190 V380 H80 Z" fill="#fff" stroke="var(--color-navy)" strokeWidth="4" strokeLinejoin="round" />
        <path d="M80 270 H560" stroke="var(--color-line)" strokeWidth="3" />
        <path d="M300 270 V380" stroke="var(--color-line)" strokeWidth="3" />
        {/* Ventilation unit in the attic */}
        <rect x="270" y="150" width="100" height="56" rx="6" fill="var(--color-navy)" />
        <circle cx="300" cy="178" r="13" fill="none" stroke="#fff" strokeWidth="3" />
        <circle cx="340" cy="178" r="13" fill="none" stroke="#fff" strokeWidth="3" />
        {/* Fresh air in (navy) */}
        <path d="M20 120 H200 V178 H270" fill="none" stroke="var(--color-navy)" strokeWidth="8" strokeLinecap="round" />
        <path d="M270 190 H180 V246" fill="none" stroke="var(--color-navy)" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 12" />
        <path d="M170 236 l10 14 l10 -14" fill="none" stroke="var(--color-navy)" strokeWidth="4" strokeLinejoin="round" />
        {/* Used air out (red) */}
        <path d="M430 246 V190 H370" fill="none" stroke="var(--color-red)" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 12" />
        <path d="M370 166 H460 V96 H620" fill="none" stroke="var(--color-red)" strokeWidth="8" strokeLinecap="round" />
        <path d="M604 84 l16 12 l-16 12" fill="none" stroke="var(--color-red)" strokeWidth="5" strokeLinejoin="round" />
        {/* Measuring points */}
        <g fill="#fff" stroke="var(--color-ink)" strokeWidth="3">
          <circle cx="180" cy="262" r="9" />
          <circle cx="430" cy="262" r="9" />
        </g>
        <g fontFamily="Figtree Variable, Figtree, sans-serif" fontSize="17" fontWeight="600" fill="var(--color-ink)">
          <text x="24" y="108">Raitis ilma</text>
          <text x="500" y="84">Poistoilma</text>
          <text x="262" y="232">Ilmanvaihtokone</text>
          <text x="108" y="302">Tuloilma</text>
          <text x="400" y="302">Poisto</text>
          <text x="112" y="352" fontSize="15" fill="var(--color-steel)">
            olohuone, makuuhuoneet
          </text>
          <text x="352" y="352" fontSize="15" fill="var(--color-steel)">
            kylpyhuone, keittiö
          </text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-steel">Periaatekuva: ilmamäärät mitataan venttiileiltä (valkoiset pisteet) ja säädetään suunnitelman mukaisiksi.</figcaption>
    </figure>
  )
}
