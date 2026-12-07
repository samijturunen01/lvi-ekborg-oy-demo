/**
 * Palvelut – the four service lines as alternating editorial rows (not a card grid), each with its
 * own quote CTA, then customers, FAQ and the closing CTA.
 */
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { PipeRule } from '../components/brand'
import { CallToAction, FaqSection, PageHero } from '../components/blocks'
import { VentilationMini } from '../components/VentilationMini'
import { services } from '../data/content'
import { servicesFaq } from '../routes'

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Palvelut"
        title="Putkityöt, lämmitys, ilmanvaihto ja remontit"
        lead={
          <p>
            Yrityksemme päätoimialaa ovat LVI-työt, ja muutkin talon remontit onnistuvat ammattitaitoisesti. Palvelemme yksityisiä kotitalouksia, taloyhtiöitä ja
            yrityksiä – laajoista putkiremonteista aina pieniin hananvaihtoihin.
          </p>
        }
      />

      <section aria-label="Palvelut" className="py-14 lg:py-20">
        <ol className="wrap grid gap-16 lg:gap-24">
          {services.map((s, i) => (
            <li key={s.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={`cut-frame settle relative aspect-[4/3] ${i % 2 ? 'lg:order-last' : ''}`} data-reveal>
                {s.image ? (
                  <>
                    <ResponsiveImage
                      name={s.image as ImageName}
                      alt={s.imageAlt}
                      sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)"
                      fill
                      imgClassName="h-full w-full object-cover"
                    />
                    {s.illustrative ? <span className="photo-note">Kuvituskuva</span> : null}
                  </>
                ) : (
                  <VentilationMini />
                )}
              </div>
              <div className="@container">
                <p className="display text-5xl text-red">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="display mt-3 text-[clamp(1.2rem,7cqi,2.6rem)] text-navy">{s.name}</h2>
                <p className="mt-4 text-lg text-steel">{s.summary}</p>
                <ul className="hex-list mt-5 grid gap-2 text-ink">
                  {s.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link to={s.path} className="btn btn-navy">
                    {s.short}: lue lisää <ArrowRight aria-hidden="true" className="size-5" />
                  </Link>
                  <Link to={`/yhteystiedot?palvelu=${s.id}#lomake`} className="link" onClick={ctaClick('services_list', s.id)}>
                    Pyydä tarjous
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="wrap mt-20">
          <PipeRule />
        </div>
      </section>

      <FaqSection items={servicesFaq} />
      <CallToAction />
    </>
  )
}
