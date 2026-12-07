/**
 * Yhteystiedot – the quote form is the first content after the page heading; then the contact
 * channels, the service area (click-to-load map of North Karelia – the company has no
 * customer-facing premises, so no address pin), company details and FAQ.
 * Preselection from links: ?palvelu=<service>.
 */
import { useMemo } from 'react'
import { useLocation } from 'react-router'
import { ArrowDown, Mail, MapPin, Phone } from 'lucide-react'
import type { FormValues } from '../core/forms/types'
import { useIsClient } from '../core/hooks/useIsClient'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { SectionLink } from '../core/routing/links'
import { site } from '../core/runtime'
import { SectionHeading } from '../components/brand'
import { FaqSection, PageHero } from '../components/blocks'
import { InquiryForm } from '../components/InquiryForm'
import { links, owner } from '../data/content'
import { serviceOptions } from '../forms'
import { contactFaq } from '../routes'

/** Reads the preselection from the URL once hydrated (the prerendered HTML has none). */
function usePreset(): Partial<FormValues> | undefined {
  const isClient = useIsClient()
  const { search } = useLocation()
  return useMemo(() => {
    if (!isClient) return undefined
    const service = new URLSearchParams(search).get('palvelu') ?? ''
    return serviceOptions.some((o) => o.value === service) ? { service } : undefined
  }, [isClient, search])
}

const card = 'group flex h-full flex-col gap-2 bg-white p-6 shadow-[0_0_0_1px_var(--color-line)] transition-shadow hover:shadow-[0_0_0_2px_var(--color-navy)]'

export function ContactPage() {
  const preset = usePreset()
  return (
    <>
      <PageHero
        eyebrow="Yhteystiedot"
        title="Yhteystiedot ja tarjouspyyntö"
        lead={
          <p>
            Lähetä tarjouspyyntö lomakkeella tai soita numeroon <PhoneLink phone={site.business.phone} location="contact_lead" className="link nowrap" />. Puhelimeen
            vastaa yrittäjä {owner}.
          </p>
        }
      >
        <SectionLink to="/yhteystiedot#lomake" className="btn btn-red" onClick={ctaClick('contact_hero', 'lomake')}>
          Täytä tarjouspyyntö <ArrowDown aria-hidden="true" className="size-5" />
        </SectionLink>
      </PageHero>

      <section id="lomake" aria-labelledby="form-title" tabIndex={-1} className="py-14 focus:outline-none lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading id="form-title" eyebrow="Tarjouspyyntö" title="Kerro, mitä pitäisi tehdä">
            <p>Mitä tarkemmin kerrot kohteesta, sitä paremmin työ voidaan arvioida. Rakennusvuosi, mitat ja toivottu aikataulu auttavat.</p>
            <p className="mt-4">
              Haluatko mieluummin soittaa? <PhoneLink phone={site.business.phone} location="contact_form_side" className="link nowrap" />
            </p>
          </SectionHeading>
          <div className="bg-white p-6 shadow-[0_0_0_1px_var(--color-line)] sm:p-10">
            <InquiryForm key={preset ? JSON.stringify(preset) : 'empty'} initialValues={preset} />
          </div>
        </div>
      </section>

      <section aria-label="Yhteydenottotavat" className="pb-16">
        <ul className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <PhoneLink phone={site.business.phone} location="contact_card" className={card}>
              <Phone aria-hidden="true" className="size-6 text-red-ink" />
              <span className="eyebrow text-steel">Puhelin</span>
              <span className="display-sm nowrap text-[1.7rem] text-navy">{site.business.phone}</span>
              <span className="text-sm text-steel">Yrittäjä {owner}</span>
            </PhoneLink>
          </li>
          <li>
            <EmailLink email={site.business.email} location="contact_card" className={card}>
              <Mail aria-hidden="true" className="size-6 text-red-ink" />
              <span className="eyebrow text-steel">Sähköposti</span>
              <span className="display-sm text-[1.2rem] break-all text-navy">{site.business.email}</span>
              <span className="text-sm text-steel">Liitä mukaan kuvia kohteesta</span>
            </EmailLink>
          </li>
          <li>
            <ExternalLink href={links.facebook} className={card}>
              <span aria-hidden="true" className="font-display text-2xl font-extrabold text-red-ink">
                f
              </span>
              <span className="eyebrow text-steel">Facebook</span>
              <span className="display-sm text-[1.2rem] text-navy">LVI-Ekborg Oy</span>
              <span className="text-sm text-steel">Viestit ja ajankohtaiset</span>
            </ExternalLink>
          </li>
        </ul>
      </section>

      <section aria-labelledby="area-title" className="bg-white py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading id="area-title" eyebrow="Toimialue" title="Outokummusta lähes koko Pohjois-Karjalaan">
              <p>LVI-työt tehdään kohteessa – kotona, taloyhtiössä tai työmaalla. Toimimme lähes koko Pohjois-Karjalan alueella; kysy rohkeasti, jos kohteesi on toimialueen rajalla.</p>
            </SectionHeading>
            <dl className="mt-8 grid gap-4 text-lg">
              <div>
                <dt className="font-semibold text-navy">Yritys</dt>
                <dd className="text-steel">
                  {site.business.legalName}, Y-tunnus {site.business.businessId}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Kotipaikka</dt>
                <dd className="text-steel">Outokumpu</dd>
              </div>
            </dl>
          </div>
          <div>
            <ClickToLoadEmbed
              title="Kartta: Pohjois-Karjala, LVI-Ekborgin toimialue"
              src={links.areaMapEmbed}
              buttonLabel="Näytä kartta"
              className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-mist [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full"
              buttonClassName="btn btn-navy relative"
            >
              <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
                <MapPin className="size-24 text-grey/40" strokeWidth={1.2} />
              </div>
              <p className="absolute inset-x-6 bottom-6 text-center text-sm text-steel">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
            </ClickToLoadEmbed>
            <p className="mt-4">
              <ExternalLink href={links.areaMap} className="link">
                Avaa Pohjois-Karjala Google Mapsissa
              </ExternalLink>
            </p>
          </div>
        </div>
      </section>

      <FaqSection items={contactFaq} />
    </>
  )
}
