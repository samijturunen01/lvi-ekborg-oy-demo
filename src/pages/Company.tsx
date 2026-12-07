/**
 * Yritys – the entrepreneur, how the company works, verified company facts (YTJ, checked
 * 7.12.2026), the Google reviews and the closing CTA.
 */
import { Phone } from 'lucide-react'
import { ExternalLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { HeroNut, SectionHeading } from '../components/brand'
import { CallToAction, PageHero, Reviews } from '../components/blocks'
import { links, owner, ownerQuote } from '../data/content'

const facts: [string, string][] = [
  ['Virallinen nimi', site.business.legalName],
  ['Y-tunnus', site.business.businessId],
  ['Toimiala', 'Lämpö-, vesijohto- ja ilmastointiasennus'],
  ['Rekisteröity', 'Kaupparekisteriin 27.2.2017'],
  ['Verohallinnon rekisterit', 'Ennakkoperintärekisteri ja arvonlisäverovelvollisten rekisteri'],
  ['Kotipaikka', 'Outokumpu'],
  ['Toimialue', 'Lähes koko Pohjois-Karjala'],
]

export function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Yritys"
        title="Paikallinen LVI-yritys, jossa yrittäjä tekee itse"
        lead={
          <p>
            LVI-Ekborg Oy on LVI-töihin ja remontointiin keskittynyt yritys. Yrittäjänä toimii {owner}. Paikallisena toimijana teemme talotekniikkaan liittyvät huolto-,
            korjaus- ja rakennustyöt laadukkaasti ja luotettavasti.
          </p>
        }
      >
        <PhoneLink phone={site.business.phone} location="company_hero" className="btn btn-navy">
          <Phone aria-hidden="true" className="size-5" />
          <span>
            Soita Markolle <span className="nowrap">{site.business.phone}</span>
          </span>
        </PhoneLink>
      </PageHero>

      <section aria-labelledby="owner-title" className="py-16 lg:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <SectionHeading id="owner-title" eyebrow="Yrittäjä" title={`${owner} – työ, josta pitää`}>
              <p>
                Ekborgilta saat laajan palvelukattauksen: putkityöt, ilmanvaihtotyöt, lämmitysjärjestelmät sekä huoneistoremontit ammattilaisen tekemänä. Palvelemme
                laajaa asiakaskuntaa yksityisistä kotitalouksista yrityksiin.
              </p>
            </SectionHeading>
            <div className="prose-ek mt-6 max-w-2xl text-lg text-steel">
              <p>
                Työn laatu ja jälki ovat meille tärkeitä. Arvostamme korjausrakentamiseen liittyvää käsityöläisyyttä, ja erikoisosaamistamme voit hyödyntää vanhojen
                talojen saneerauksessa. Työt teemme sovittujen aikataulujen mukaan.
              </p>
              <p>
                Kun soitat numeroon <PhoneLink phone={site.business.phone} location="company_text" className="link nowrap" />, vastaa yrittäjä itse.
              </p>
            </div>
            <figure className="mt-10 border-l-4 border-red pl-5">
              <blockquote className="font-display text-xl leading-snug font-semibold text-navy">”{ownerQuote}”</blockquote>
              <figcaption className="mt-3 text-sm text-steel">{owner} vastauksessaan asiakkaan Google-arvosteluun</figcaption>
            </figure>
          </div>
          <div className="flex justify-center">
            <HeroNut className="w-[min(70vw,22rem)]" priority={false} />
          </div>
        </div>
      </section>

      <section aria-labelledby="facts-title" className="bg-white py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading id="facts-title" eyebrow="Yritystiedot" title="Tiedot tarkistettavissa">
            <p>
              Yrityksen tiedot löytyvät yritys- ja yhteisötietojärjestelmästä Y-tunnuksella {site.business.businessId}.{' '}
              <ExternalLink href={`https://tietopalvelu.ytj.fi/yritys/${site.business.businessId}`} className="link">
                Katso tiedot YTJ:stä
              </ExternalLink>
            </p>
          </SectionHeading>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-semibold text-navy">{k}</dt>
                <dd className="text-steel">{v}</dd>
              </div>
            ))}
            <div className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
              <dt className="font-semibold text-navy">Facebook</dt>
              <dd>
                <ExternalLink href={links.facebook} className="link">
                  LVI-Ekborg Oy Facebookissa
                </ExternalLink>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Reviews />
      <CallToAction />
    </>
  )
}
