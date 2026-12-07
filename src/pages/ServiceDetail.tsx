/**
 * Service pages: heading with the service's own lead, what the customer can order, a section that
 * answers the service's main purchasing question, the other services, FAQ and a quote CTA that
 * preselects the service in the form.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ChevronRight, Phone } from 'lucide-react'
import { ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { site } from '../core/runtime'
import { PipeRule, SectionHeading, VentilationDiagram } from '../components/brand'
import { CallToAction, FaqSection, PageHero, PhotoFrame } from '../components/blocks'
import { links, serviceById, services, type ServiceId } from '../data/content'
import { serviceFaq } from '../routes'

interface Detail {
  title: string
  long?: boolean
  lead: ReactNode
  /** Main photo or illustration next to the "what's included" list */
  visual: ReactNode
  focus: { eyebrow: string; title: string; body: ReactNode; aside?: ReactNode }
  cta: { title: string; text: string }
}

const sizes = '(min-width: 1024px) 40vw, calc(100vw - 2.5rem)'

const details: Record<ServiceId, Detail> = {
  putkityot: {
    title: 'Putkityöt ja putkiremontit',
    lead: (
      <p>
        Laajoista putkiremonteista aina pieniin hananvaihtoihin. Teemme putki- ja LVI-työt uudisrakennuksiin sekä saneerauskohteisiin vahvalla ammattitaidolla –
        omakotitaloihin, asuntoihin, taloyhtiöille ja yrityksille.
      </p>
    ),
    visual: <PhotoFrame name="hana" alt="Kromattu yksiotteinen pesuallashana lähikuvassa" sizes={sizes} illustrative />,
    focus: {
      eyebrow: 'Omakotitalon putkiremontti',
      title: 'Noin viikossa, ilman pitkiä vesikatkoksia',
      body: (
        <>
          <p>
            Omakotitalon putkiremontti sujuu noin viikossa ilman pitkiä ja häiritseviä vesikatkoksia. Työt teemme sovittujen aikataulujen mukaan.
          </p>
          <p>
            Työn laatu ja jälki ovat meille tärkeitä. Arvostamme korjausrakentamiseen liittyvää käsityöläisyyttä, ja erikoisosaamistamme voit hyödyntää myös vanhojen
            talojen saneerauksessa.
          </p>
        </>
      ),
      aside: (
        <>
          <p className="eyebrow text-red-ink">Muistathan</p>
          <ul className="hex-list mt-4 grid gap-3 text-ink">
            <li>Tehdystä työstä saat kotitalousvähennyksen.</li>
            <li>Uusitut putket voivat laskea kotivakuutuksen hintaa – kysy omasta vakuutusyhtiöstäsi.</li>
          </ul>
          <ExternalLink href={links.veroHouseholdDeduction} className="link mt-5 inline-block text-sm">
            Kotitalousvähennys Verohallinnon sivuilla
          </ExternalLink>
        </>
      ),
    },
    cta: { title: 'Putkiremontti tai pienempi putkityö?', text: 'Kerro kohteesta, niin saat tarjouksen. Pienikin työ kannattaa kysyä.' },
  },
  lammitys: {
    title: 'Lämmitysjärjestelmien asennus ja huolto',
    long: true,
    lead: <p>Asennamme ja huollamme erilaisia lämmitysjärjestelmiä – omakotitaloihin, taloyhtiöihin ja yritysten kiinteistöihin, uudiskohteisiin ja saneerauksiin.</p>,
    visual: (
      <PhotoFrame
        name="lammonjakohuone"
        alt="Lämmitys- ja putkiasennuksia teknisessä tilassa: kupariputkia, venttiileitä, paisunta-astia ja punainen lämmityskattila"
        sizes={sizes}
        aspect="aspect-square"
      />
    ),
    focus: {
      eyebrow: 'Tarjouspyyntöä varten',
      title: 'Kerro, millainen lämmitys kohteessa on',
      body: (
        <>
          <p>Lämmitysjärjestelmiä on monenlaisia, ja jokainen kohde on omansa. Tarjous on helppo laatia, kun kerrot heti alussa muutaman perusasian.</p>
          <ul className="hex-list mt-5 grid gap-3 text-ink">
            <li>Mikä lämmitysjärjestelmä kohteessa on nyt, ja kuinka vanha se on</li>
            <li>Mitä pitäisi tehdä: uusi asennus, huolto vai korjaus</li>
            <li>Rakennuksen tyyppi, koko ja paikkakunta</li>
            <li>Toivottu aikataulu – ja onko vika kiireellinen</li>
          </ul>
        </>
      ),
      aside: (
        <PhotoFrame
          name="lattialammitys"
          alt="Vesikiertoisen lattialämmityksen punaiset putkilenkit lattiassa ennen valua"
          sizes="(min-width: 1024px) 30vw, calc(100vw - 2.5rem)"
          illustrative
          aspect="aspect-[3/2]"
        />
      ),
    },
    cta: { title: 'Lämmitys asennettavana tai huollettavana?', text: 'Kerro järjestelmästä ja tarpeesta, niin saat tarjouksen.' },
  },
  ilmanvaihto: {
    title: 'Ilmanvaihdon asennus, mittaus, säätö ja huolto',
    lead: <p>Teemme kattavat ilmanvaihtotyöt: asennukset, mittaukset, säädöt ja huollot. Hyvin toimiva ilmanvaihto pitää sisäilman raikkaana ja rakenteet kuivina.</p>,
    visual: <VentilationDiagram />,
    focus: {
      eyebrow: 'Mittaus ja säätö',
      title: 'Ilmanvaihto toimii vasta, kun se on säädetty',
      body: (
        <>
          <p>
            Ilmanvaihtokone voi olla uusi ja kanavat kunnossa, mutta jos ilmamääriä ei ole mitattu ja säädetty, ilma ei vaihdu huoneissa niin kuin on suunniteltu.
            Siksi mittaus ja säätö kuuluvat asennuksen jälkeen – ja aina, kun järjestelmään on tehty muutoksia.
          </p>
          <p>Säätöä kannattaa kysyä esimerkiksi remontin tai laitteen vaihdon jälkeen, tai jos sisäilma tuntuu tunkkaiselta.</p>
        </>
      ),
      aside: (
        <>
          <p className="eyebrow text-red-ink">Ilmanvaihtotyöt</p>
          <ul className="hex-list mt-4 grid gap-3 text-ink">
            {serviceById('ilmanvaihto').includes.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </>
      ),
    },
    cta: { title: 'Ilmanvaihto asennettavana tai säädettävänä?', text: 'Kerro kohteesta ja nykyisestä järjestelmästä, niin saat tarjouksen.' },
  },
  remontit: {
    title: 'Kylpyhuone- ja huoneistoremontit',
    long: true,
    lead: (
      <p>
        Haaveiletko täysin uudistetusta keittiöstä tai tyylikkäästä kylpyhuoneesta? Meiltä saat kodin remonttipalvelut kätevästi saman katon alta: laatoitukset,
        maalaukset ja vaativatkin putkityöt.
      </p>
    ),
    visual: <PhotoFrame name="kylpyhuone" alt="Valoisa, valkoiseksi laatoitettu kylpyhuone, jossa on vapaasti seisova kylpyamme" sizes={sizes} illustrative />,
    focus: {
      eyebrow: 'Märkätilat',
      title: 'Kylpyhuone, jossa putket ja pinnat ovat samoissa käsissä',
      body: (
        <>
          <p>
            Kylpyhuoneremontissa putkityöt, vedeneristys ja laatoitus seuraavat toisiaan. Kun LVI-työt ja pinnat tilataan samalta tekijältä, sinun ei tarvitse
            sovitella aikatauluja usean urakoitsijan välillä.
          </p>
          <p>Teemme myös vesivahinkosaneerauksia sekä talojen kaikenlaisia korjaus- ja saneeraustöitä. Kerro meille toiveistasi, niin aloitetaan suunnittelu!</p>
        </>
      ),
      aside: (
        <>
          <p className="eyebrow text-red-ink">Remonttipalvelut</p>
          <ul className="hex-list mt-4 grid gap-3 text-ink">
            {serviceById('remontit').includes.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </>
      ),
    },
    cta: { title: 'Kylpyhuone tai koko koti uusiksi?', text: 'Kerro toiveistasi, niin aloitetaan suunnittelu. Tarjouspyyntö ei sido mihinkään.' },
  },
}

function ServiceDetail({ id }: { id: ServiceId }) {
  const service = serviceById(id)
  const d = details[id]
  return (
    <>
      <PageHero eyebrow="Palvelut" title={d.title} lead={d.lead} long={d.long}>
        <Link to={`/yhteystiedot?palvelu=${id}#lomake`} className="btn btn-red" onClick={ctaClick('service_hero', id)}>
          Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
        </Link>
        <PhoneLink phone={site.business.phone} location="service_hero" className="btn btn-outline">
          <Phone aria-hidden="true" className="size-5" />
          <span className="nowrap">{site.business.phone}</span>
        </PhoneLink>
      </PageHero>

      <nav aria-label="Murupolku" className="wrap pt-6 text-sm text-steel">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link to="/" className="hover:text-navy hover:underline">
              Etusivu
            </Link>
          </li>
          <ChevronRight aria-hidden="true" className="size-4" />
          <li>
            <Link to="/palvelut" className="hover:text-navy hover:underline">
              Palvelut
            </Link>
          </li>
          <ChevronRight aria-hidden="true" className="size-4" />
          <li aria-current="page" className="font-semibold text-navy">
            {service.name}
          </li>
        </ol>
      </nav>

      <section aria-labelledby="includes-title" className="py-14 lg:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="includes-title" eyebrow="Mitä tilata" title="Näissä töissä autamme">
              <p>{service.summary}</p>
            </SectionHeading>
            <ul className="hex-list mt-6 grid gap-3 text-lg text-ink">
              {service.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div>{d.visual}</div>
        </div>
      </section>

      <section aria-labelledby="focus-title" className="bg-white py-14 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <SectionHeading id="focus-title" eyebrow={d.focus.eyebrow} title={d.focus.title} />
            <div className="prose-ek mt-6 max-w-2xl text-lg text-steel">{d.focus.body}</div>
          </div>
          {d.focus.aside ? <div className="self-center border-l-4 border-navy bg-paper p-7 sm:p-9">{d.focus.aside}</div> : null}
        </div>
      </section>

      <section aria-labelledby="other-title" className="py-14 lg:py-20">
        <div className="wrap">
          <h2 id="other-title" className="display-sm text-2xl text-navy">
            Muut palvelut
          </h2>
          <PipeRule className="mt-5" />
          <ul className="mt-2 grid sm:grid-cols-3">
            {services
              .filter((s) => s.id !== id)
              .map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="group flex min-h-16 items-center justify-between gap-4 border-b border-line py-4 font-display text-lg font-bold text-navy sm:mr-6">
                    {s.name}
                    <ArrowRight aria-hidden="true" className="size-5 flex-none text-red-ink transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <FaqSection items={serviceFaq[id]} />
      <CallToAction title={d.cta.title} text={d.cta.text} service={id} />
    </>
  )
}

export const PipePage = () => <ServiceDetail id="putkityot" />
export const HeatingPage = () => <ServiceDetail id="lammitys" />
export const VentilationPage = () => <ServiceDetail id="ilmanvaihto" />
export const RenovationPage = () => <ServiceDetail id="remontit" />
