/**
 * Shared page blocks: page heading, photo frame, FAQ, Google reviews and the closing call to
 * action. Copy comes from src/data/content.ts (verified facts only).
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ChevronDown, Phone, Star } from 'lucide-react'
import { ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { googleRating, links, reviews, type Faq } from '../data/content'
import { NutMark, PipeRule, SectionHeading } from './brand'

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  long = false,
}: {
  eyebrow: string
  title: string
  lead: ReactNode
  children?: ReactNode
  /** The title has a long compound word: a smaller phone size keeps the word on one line. */
  long?: boolean
}) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-white">
      <BackdropNut />
      <div className="wrap relative pt-12 pb-14 lg:pt-20 lg:pb-20">
        <p className="eyebrow flex items-center gap-2.5 text-red-ink">
          <NutMark className="size-4 text-white" />
          {eyebrow}
        </p>
        <h1 id="page-title" className={`display mt-4 max-w-4xl text-navy ${long ? 'text-[clamp(1.25rem,6.3vw,4.2rem)]' : 'text-[clamp(2.1rem,5.6vw,4.2rem)]'}`}>
          {title}
        </h1>
        <div className="lead mt-6 max-w-2xl text-steel">{lead}</div>
        {children ? <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div> : null}
      </div>
      <PipeRule className="absolute inset-x-0 bottom-0" />
    </section>
  )
}

/** A large outlined hexagon bleeding off the right edge: a background motif, cut on purpose. */
function BackdropNut() {
  return (
    <svg
      viewBox="0 0 86.6 100"
      aria-hidden="true"
      className="pointer-events-none absolute -top-16 -right-24 hidden h-[130%] w-auto text-mist md:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M43.3 0L86.6 25V75L43.3 100L0 75V25Z" />
      <path d="M0 25L43.3 50L86.6 25M43.3 50V100" />
      <circle cx="43.3" cy="50" r="21.85" />
    </svg>
  )
}

/** Photo in the chamfered frame; stock photos carry the "Kuvituskuva" label. */
export function PhotoFrame({
  name,
  alt,
  sizes,
  illustrative,
  aspect = 'aspect-[4/3]',
  className = '',
  note,
}: {
  name: string
  alt: string
  sizes: string
  illustrative?: boolean
  aspect?: string
  className?: string
  note?: string
}) {
  return (
    <figure className={`cut-frame settle ${aspect} ${className}`} data-reveal>
      <ResponsiveImage name={name as ImageName} alt={alt} sizes={sizes} fill imgClassName="h-full w-full object-cover" />
      {illustrative || note ? <figcaption className="photo-note">{note ?? 'Kuvituskuva'}</figcaption> : null}
    </figure>
  )
}

export function FaqList({ items, dark = false }: { items: readonly Faq[]; dark?: boolean }) {
  return (
    <div className={`divide-y border-y ${dark ? 'divide-white/20 border-white/20' : 'divide-line border-line'}`}>
      {items.map((f) => (
        <details key={f.question} className="group">
          <summary
            className={`flex min-h-16 list-none items-center justify-between gap-6 py-5 font-display text-[1.1rem] font-bold [&::-webkit-details-marker]:hidden ${
              dark ? 'text-white' : 'text-navy'
            }`}
          >
            {f.question}
            <ChevronDown aria-hidden="true" className={`size-6 flex-none transition-transform group-open:rotate-180 ${dark ? 'text-sky' : 'text-red-ink'}`} />
          </summary>
          <p className={`max-w-3xl pb-6 text-lg ${dark ? 'text-sky' : 'text-steel'}`}>{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function FaqSection({ items, title = 'Usein kysyttyä', id = 'faq-title' }: { items: readonly Faq[]; title?: string; id?: string }) {
  return (
    <section aria-labelledby={id} className="bg-white py-16 lg:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <SectionHeading id={id} eyebrow="Kysymykset" title={title}>
          <p>
            Etkö löytänyt vastausta? Soita{' '}
            <PhoneLink phone={site.business.phone} location="faq" className="link nowrap" /> – kysyminen ei maksa mitään.
          </p>
        </SectionHeading>
        <FaqList items={items} />
      </div>
    </section>
  )
}

function Stars({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} role="img" aria-label={`${n} / 5 tähteä`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden="true" className={`size-4 ${i < n ? 'fill-current' : 'opacity-30'}`} />
      ))}
    </span>
  )
}

/** Authentic Google reviews (word for word), with the true overall rating and its source. */
export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="bg-navy-deep py-16 text-white lg:py-24">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading id="reviews-title" eyebrow="Asiakkaiden sanoin" title="Työt tehtiin tarkasti ja aikataulun mukaan" dark />
          <div className="flex items-center gap-5 lg:justify-end">
            <p className="display text-6xl text-white">{googleRating.average}</p>
            <div className="text-sky">
              <Stars n={4} className="text-[#ffd400]" />
              <p className="mt-1 text-sm">
                Kaikkien {googleRating.count} Google-arvostelun keskiarvo, tarkistettu {googleRating.checked}.
              </p>
            </div>
          </div>
        </div>
        <PipeRule dark className="mt-10" />
        <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.author}>
              <figure className="flex h-full flex-col">
                <Stars n={r.stars} className="text-[#ffd400]" />
                <blockquote className="mt-4 flex-1 font-display text-[1.25rem] leading-snug font-semibold whitespace-pre-line text-white">”{r.text}”</blockquote>
                <figcaption className="mt-5 text-sm text-sky">
                  <span className="font-semibold text-white">{r.author}</span> · Google-arvostelu · {r.when}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/20 pt-6 text-sm text-sky md:flex-row md:items-center md:justify-between">
          <p>Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista. Näytämme vain osan arvosteluista; kaikki arvostelut näet Googlessa.</p>
          <ExternalLink href={links.googleReviews} className="link-dark flex-none font-semibold" onClick={ctaClick('reviews', 'google_reviews')}>
            Katso kaikki arvostelut Googlessa
          </ExternalLink>
        </div>
      </div>
    </section>
  )
}

/** Closing call to action – one clear next step plus the phone number. */
export function CallToAction({
  title = 'Kerro, mitä kotonasi pitäisi tehdä',
  text = 'Soita yrittäjä Marko Ekborgille tai jätä tarjouspyyntö. Pienikin työ kannattaa kysyä.',
  service,
}: {
  title?: string
  text?: string
  service?: string
}) {
  const to = service ? `/yhteystiedot?palvelu=${service}#lomake` : '/yhteystiedot#lomake'
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-navy text-white">
      <svg viewBox="0 0 86.6 100" aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-[150%] w-auto text-white/[0.06]">
        <path fill="currentColor" d="M43.3 0L86.6 25V75L43.3 100L0 75V25Z" />
      </svg>
      <div className="wrap relative grid gap-10 py-16 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-24">
        <div>
          <h2 id="cta-title" className="display text-[clamp(1.6rem,6.4vw,3.4rem)] text-white">
            {title}
          </h2>
          <p className="lead mt-5 max-w-xl text-sky">{text}</p>
        </div>
        <div className="grid gap-3 sm:max-w-md">
          <Link to={to} className="btn btn-red w-full" onClick={ctaClick('closing_cta', service ?? 'pyyda_tarjous')}>
            Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
          <PhoneLink phone={site.business.phone} location="closing_cta" className="btn btn-ghost-dark w-full">
            <Phone aria-hidden="true" className="size-5" />
            <span>
              Soita <span className="nowrap">{site.business.phone}</span>
            </span>
          </PhoneLink>
        </div>
      </div>
    </section>
  )
}
