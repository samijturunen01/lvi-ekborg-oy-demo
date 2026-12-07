/**
 * Etusivu – hero (H1, value proposition, quote CTA and phone in the first screen; the signature
 * nut moment), services, the pipe-renovation offer, ways of working, customer groups, Google
 * reviews, the first steps with the service area, FAQ and the closing call to action.
 */
import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Building2, Home as HomeIcon, Phone, Wrench } from 'lucide-react'
import { endIntro, hasIntro } from '../core/intro'
import { PhoneLink, ctaClick } from '../core/media/links'
import { site } from '../core/runtime'
import { HeroNut, NutMark, PipeRule, SectionHeading } from '../components/brand'
import { CallToAction, FaqSection, PhotoFrame, Reviews } from '../components/blocks'
import { ServiceSelector } from '../components/ServiceSelector'
import { areaText, homeTown, owner, ownerQuote } from '../data/content'
import { homeFaq } from '../routes'

function Hero() {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1600)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div className="hero-grid wrap pt-6 pb-9 sm:pt-12 sm:pb-12 lg:py-[min(5svh,3.5rem)]">
        <div className="[grid-area:text] min-w-0">
          <p className="eyebrow flex items-center gap-2.5 text-red-ink">
            <NutMark className="size-4 text-white" />
            LVI-urakoitsija · {homeTown}
          </p>
          <h1 id="hero-title" className="display mt-3 text-[clamp(2rem,min(5.4vw,8.4svh),4.5rem)] text-navy sm:mt-4">
            LVI-työt ja kodin remontit <span className="sm:whitespace-nowrap">Pohjois-Karjalassa</span>
          </h1>
          <p className="lead mt-4 max-w-[36rem] text-steel sm:mt-5">
            Laajoista putkiremonteista aina pieniin hananvaihtoihin. Putkityöt, lämmitys, ilmanvaihto ja kylpyhuoneremontit samalta tekijältä –{' '}
            <span className="font-semibold text-ink">laadukkaasti ja joustavasti.</span>
          </p>
        </div>
        <div className="[grid-area:actions] min-w-0 self-center lg:self-start">
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link to="/yhteystiedot#lomake" className="btn btn-red whitespace-nowrap max-sm:px-4" onClick={ctaClick('hero', 'pyyda_tarjous')}>
              Pyydä tarjous <ArrowRight aria-hidden="true" className="hidden size-5 min-[400px]:block" />
            </Link>
            <PhoneLink phone={site.business.phone} location="hero" className="btn btn-outline whitespace-nowrap max-sm:px-3">
              <Phone aria-hidden="true" className="size-5" />
              <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
          </div>
          <ul className="mt-8 hidden gap-x-6 gap-y-2 text-[0.97rem] text-steel sm:flex sm:flex-wrap">
            <li className="flex items-center gap-2">
              <NutMark className="size-3.5 text-white" /> Puhelimeen vastaa yrittäjä {owner}
            </li>
            <li className="flex items-center gap-2">
              <NutMark className="size-3.5 text-white" /> Toimimme lähes koko Pohjois-Karjalassa
            </li>
          </ul>
        </div>
        <div className="[grid-area:visual] flex justify-end self-center lg:justify-end">
          <HeroNut className="w-[6.9rem] min-[400px]:w-[8.25rem] sm:w-56 md:w-64 lg:w-[min(34vw,calc((100svh-12rem)*0.866),29rem)]" />
        </div>
      </div>
      <PipeRule className="absolute inset-x-0 bottom-0" />
    </section>
  )
}

const principles = [
  {
    title: 'Sovitussa aikataulussa',
    text: 'Työt tehdään sovittujen aikataulujen mukaan – myös putkiremontti, joka sujuu ilman pitkiä ja häiritseviä vesikatkoksia.',
  },
  {
    title: 'Työn laatu ja jälki',
    text: 'Arvostamme korjausrakentamisen käsityöläisyyttä. Erikoisosaamistamme voit hyödyntää myös vanhojen talojen saneerauksessa.',
  },
  {
    title: 'Saman katon alta',
    text: 'Meiltä saat kodin remonttipalvelut kätevästi saman katon alta: laatoitukset, maalaukset ja vaativatkin putkityöt.',
  },
]

const audiences = [
  {
    icon: HomeIcon,
    title: 'Kotitaloudet',
    text: 'Omakotitalon putkiremontti, kylpyhuoneen uudistus tai vuotava hana – kotitalousvähennyksen saat työn osuudesta.',
  },
  {
    icon: Building2,
    title: 'Taloyhtiöt',
    text: 'LVI-korjaus- ja huoltotyöt sekä saneerauskohteiden putki- ja LVI-työt asunto-osakeyhtiöille.',
  },
  {
    icon: Wrench,
    title: 'Yritykset ja rakennusliikkeet',
    text: 'Putki- ja LVI-työt uudisrakennuksiin ja saneerauskohteisiin – myös aliurakointina.',
  },
]

export function HomePage() {
  return (
    <>
      <Hero />

      <section aria-labelledby="services-title" className="py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="services-title" eyebrow="Palvelut" title="Mitä kotonasi pitäisi tehdä?">
            <p>Valitse palvelu, niin näet mitä siihen kuuluu. Paikallisena toimijana teemme talotekniikan huolto-, korjaus- ja rakennustyöt laadukkaasti ja luotettavasti.</p>
          </SectionHeading>
          <div className="mt-10 lg:mt-14">
            <ServiceSelector />
          </div>
          <p className="mt-8">
            <Link to="/palvelut" className="link inline-flex items-center gap-1.5">
              Kaikki palvelut <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="pipe-title" className="bg-white py-16 lg:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <PhotoFrame
            name="vanha-putki"
            alt="Ruostunut vanha vesijohto ja liitosmutteri lähikuvassa"
            sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)"
            illustrative
            className="order-last lg:order-first"
          />
          <div>
            <SectionHeading id="pipe-title" eyebrow="Putkiremontti" title="Omakotitalon putkiremontti noin viikossa">
              <p>Tilaa meiltä kotisi putkiremontti. Omakotitalon putkiremontti sujuu noin viikossa ilman pitkiä ja häiritseviä vesikatkoksia.</p>
            </SectionHeading>
            <ul className="hex-list mt-6 grid gap-3 text-lg text-ink">
              <li>Työt tehdään sovittujen aikataulujen mukaan.</li>
              <li>Kotitalousvähennyksen saat tehdyn työn osuudesta.</li>
              <li>Uusitut putket voivat laskea kotivakuutuksen hintaa – kysy omasta vakuutusyhtiöstäsi.</li>
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to="/yhteystiedot?palvelu=putkityot#lomake" className="btn btn-red" onClick={ctaClick('home_pipe', 'putkityot')}>
                Pyydä tarjous putkiremontista
              </Link>
              <Link to="/palvelut/putkityot-ja-putkiremontit" className="link">
                Lue lisää putkitöistä
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading id="how-title" eyebrow="Näin teemme töitä" title="Luota ammattilaiseen" />
            <figure className="mt-8 border-l-4 border-red pl-5">
              <blockquote className="font-display text-xl leading-snug font-semibold text-navy">”{ownerQuote}”</blockquote>
              <figcaption className="mt-3 text-sm text-steel">{owner}, yrittäjä – vastauksessaan asiakkaan Google-arvosteluun</figcaption>
            </figure>
          </div>
          <ol className="relative grid gap-10 pl-14">
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[1.05rem] w-[3px] bg-red" />
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[1.6rem] w-[3px] bg-navy" />
            {principles.map((p, i) => (
              <li key={p.title} className="relative">
                <span className="absolute top-0 -left-14 grid size-11 place-items-center bg-white font-display text-lg font-extrabold text-navy shadow-[0_0_0_2px_var(--color-navy)] hex-clip">
                  {i + 1}
                </span>
                <h3 className="display-sm text-2xl text-navy">{p.title}</h3>
                <p className="mt-2 max-w-xl text-lg text-steel">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="who-title" className="bg-white py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="who-title" eyebrow="Kenelle" title="Yksityisille, taloyhtiöille ja yrityksille">
            <p>Tarjoamme monipuolista osaamistamme yksityistalouksille, asunto-osakeyhtiöille ja yrityksille.</p>
          </SectionHeading>
          <ul className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-line">
            {audiences.map((a) => (
              <li key={a.title} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <a.icon aria-hidden="true" className="size-8 text-red-ink" strokeWidth={1.8} />
                <h3 className="display-sm mt-4 text-2xl text-navy">{a.title}</h3>
                <p className="mt-2 text-lg text-steel">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Reviews />

      <section aria-labelledby="start-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="start-title" eyebrow="Näin pääset alkuun" title="Soita ja kysy lisää">
              <p>Tarjouspyyntö ei sido mihinkään. Mitä tarkemmin kerrot kohteesta, sitä paremmin työ voidaan arvioida.</p>
            </SectionHeading>
            <ol className="mt-10 grid gap-6">
              {[
                ['Ota yhteyttä', `Soita numeroon ${site.business.phone} tai jätä tarjouspyyntö lomakkeella.`],
                ['Kerro kohteesta', 'Mitä pitäisi tehdä, missä ja milloin. Kuvat ja rakennusvuosi auttavat arvioimaan työn.'],
                ['Sovitaan työ ja aikataulu', 'Saat tarjouksen, ja työt tehdään sovitun aikataulun mukaan.'],
              ].map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[auto_1fr] gap-5">
                  <span className="display text-4xl text-red">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="display-sm text-xl text-navy">{title}</h3>
                    <p className="mt-1 text-steel">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="self-start bg-white p-8 shadow-[0_0_0_1px_var(--color-line)] sm:p-10">
            <p className="eyebrow text-red-ink">Toimialue</p>
            <p className="display mt-3 text-3xl text-navy">Lähes koko Pohjois-Karjala</p>
            <p className="mt-4 text-lg text-steel">
              Toimimme Outokummusta käsin {areaText}. Tarvittaessa teemme LVI-töitä myös päivystysluonteisesti – soita ja kysy.
            </p>
            <PipeRule className="mt-8" />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <PhoneLink phone={site.business.phone} location="home_area" className="btn btn-navy">
                <Phone aria-hidden="true" className="size-5" />
                <span className="nowrap">{site.business.phone}</span>
              </PhoneLink>
              <Link to="/yhteystiedot" className="btn btn-outline">
                Yhteystiedot
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={homeFaq} />

      <CallToAction />
    </>
  )
}
