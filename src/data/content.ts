/**
 * LVI-Ekborg Oy – verified content (sources and check dates: docs/CONTENT_SOURCES.md).
 * Pure data: also imported by src/routes.ts, so no React and no build constants here.
 *
 * Wording follows the company's own voice: "me" for the company, the customer addressed with
 * "sinä", and the phrases the company already uses ("laadukkaasti ja joustavasti", "laajoista
 * putkiremonteista aina pieniin hananvaihtoihin", "saman katon alta", "Soita ja kysy lisää").
 */

export type ServiceId = 'putkityot' | 'lammitys' | 'ilmanvaihto' | 'remontit'

export interface Service {
  id: ServiceId
  /** Route id in src/routes.ts */
  route: string
  path: string
  name: string
  /** Short label for tabs and menus */
  short: string
  /** One sentence: what it is and who it helps */
  summary: string
  /** What the customer can order (verified service lines) */
  includes: readonly string[]
  /** Image name in src/data/images.generated.json, or null = custom illustration */
  image: string | null
  imageAlt: string
  /** true = licensed stock photo, labelled "Kuvituskuva" */
  illustrative: boolean
}

export const services: readonly Service[] = [
  {
    id: 'putkityot',
    route: 'service-putkityot',
    path: '/palvelut/putkityot-ja-putkiremontit',
    name: 'Putkityöt ja putkiremontit',
    short: 'Putkityöt',
    summary:
      'Putkiasennukset, putkihuolto ja putkiremontit omakotitaloihin, asuntoihin ja yrityksille – laajoista putkiremonteista aina pieniin hananvaihtoihin.',
    includes: [
      'Omakotitalojen ja asuntojen putkiremontit',
      'Putkiasennukset uudisrakennuksiin ja saneerauskohteisiin',
      'Putkihuolto sekä LVI-korjaus- ja huoltotyöt',
      'Hananvaihdot ja muut pienet LVI-työt',
      'LVI-tarvikkeet asennuksen yhteydessä',
    ],
    image: 'vanha-putki',
    imageAlt: 'Ruostunut vanha vesijohto ja kuusiokulmainen liitosmutteri lähikuvassa',
    illustrative: true,
  },
  {
    id: 'lammitys',
    route: 'service-lammitys',
    path: '/palvelut/lammitysjarjestelmat',
    name: 'Lämmitysjärjestelmät',
    short: 'Lämmitys',
    summary: 'Erilaisten lämmitysjärjestelmien asennus ja huolto – kotiin, taloyhtiöön tai yrityksen kiinteistöön.',
    includes: [
      'Lämmitysjärjestelmien asennukset',
      'Lämmitysjärjestelmien huollot ja korjaukset',
      'Lämmityksen putkityöt saneerauskohteisiin ja uudisrakennuksiin',
    ],
    image: 'lattialammitys',
    imageAlt: 'Vesikiertoisen lattialämmityksen punaiset putkilenkit asennettuna lattiaan ennen valua',
    illustrative: true,
  },
  {
    id: 'ilmanvaihto',
    route: 'service-ilmanvaihto',
    path: '/palvelut/ilmanvaihto',
    name: 'Ilmanvaihtotyöt',
    short: 'Ilmanvaihto',
    summary: 'Ilmanvaihdon asennukset, mittaukset, säädöt ja huollot, jotta sisäilma vaihtuu niin kuin pitää.',
    includes: ['Ilmanvaihdon asennukset', 'Ilmanvaihdon mittaukset', 'Ilmanvaihdon säädöt', 'Ilmanvaihdon huollot'],
    image: null,
    imageAlt: 'Kaavio: raitis ilma tulee kotiin ja käytetty ilma poistuu ilmanvaihtokoneen kautta',
    illustrative: false,
  },
  {
    id: 'remontit',
    route: 'service-remontit',
    path: '/palvelut/kylpyhuone-ja-huoneistoremontit',
    name: 'Kylpyhuone- ja huoneistoremontit',
    short: 'Remontit',
    summary:
      'Kylpyhuoneremontit, laatoitukset, vesivahinkosaneeraukset ja muut kodin remontit kätevästi saman katon alta – putkityöt mukaan lukien.',
    includes: [
      'Kylpyhuoneremontit ja laatoitukset',
      'Vesivahinkosaneeraukset',
      'Huoneisto- ja keittiöremontit, maalaukset',
      'Talojen korjaus- ja saneeraustyöt',
    ],
    image: 'kylpyhuone',
    imageAlt: 'Valoisa, valkoiseksi laatoitettu kylpyhuone, jossa on vapaasti seisova kylpyamme',
    illustrative: true,
  },
]

export const serviceById = (id: ServiceId) => services.find((s) => s.id === id)!

/** Contact facts that are not in site.config.ts */
export const owner = 'Marko Ekborg'
export const homeTown = 'Outokumpu'
export const areaText = 'lähes koko Pohjois-Karjalan alueella'

export const links = {
  facebook: 'https://www.facebook.com/putki.asentaja',
  googleReviews: 'https://www.google.com/maps/place/LVI-Ekborg+Oy/data=!4m2!3m1!1s0x469bee88b57100f9:0x309064706ce5cd93?hl=fi',
  /** Click-to-load map of the service area (no address pin: the registered address is not a customer premises). */
  areaMapEmbed: 'https://maps.google.com/maps?q=Pohjois-Karjala&t=&z=7&ie=UTF8&iwloc=&output=embed',
  areaMap: 'https://www.google.com/maps/place/Pohjois-Karjala',
  veroHouseholdDeduction: 'https://www.vero.fi/henkiloasiakkaat/verokortti-ja-veroilmoitus/tulot-ja-vahennykset/kotitalousvahennys/',
} as const

/** Google Business Profile – checked 7.12.2026 (docs/CONTENT_SOURCES.md). Original wording, never edited. */
export const googleRating = { average: '4,2', count: 5, checked: '7.12.2026' }

export interface Review {
  author: string
  stars: 5 | 4
  when: string
  text: string
}

export const reviews: readonly Review[] = [
  { author: 'Jouni S.', stars: 5, when: '2024', text: 'Erinomainen ja luotettava palvelu. Kaikki työt tehtiin tarkasti ja aikataulun mukaan. Suosittelen!' },
  { author: 'JFK', stars: 5, when: '2020', text: 'Huolellinen ja laadukas putkiremontti, suosittelen' },
  { author: 'Marko L.', stars: 5, when: '2022', text: 'Markolta saa Pohjois-Karjalan parasta palvelua\nSuosittelen 10+👍\nJa homma hoituu💪' },
]

/** The owner's own reply to a review on Google (his own words). */
export const ownerQuote = 'Kiitos mukavasta palautteesta, ja mukava kuulla että olen onnistunut työssäni, josta pidän! Tällainen kannustaa taas eteen päin.'

export interface Faq {
  question: string
  answer: string
}

export const faqDeduction: Faq = {
  question: 'Saako LVI-töistä ja remonteista kotitalousvähennyksen?',
  answer:
    'Kyllä. Kotona tehdystä työstä voi saada kotitalousvähennyksen: vähennys lasketaan työn osuudesta, ei tarvikkeista. Tarkat ehdot ja vuosittaisen enimmäismäärän näet Verohallinnon sivuilta.',
}
export const faqPipeDuration: Faq = {
  question: 'Kuinka kauan omakotitalon putkiremontti kestää?',
  answer:
    'Omakotitalon putkiremontti sujuu yleensä noin viikossa ilman pitkiä ja häiritseviä vesikatkoksia. Tarkka aikataulu sovitaan aina kohteen mukaan, ja työt tehdään sovitun aikataulun mukaisesti.',
}
export const faqArea: Faq = {
  question: 'Millä alueella toimitte?',
  answer: 'Toimimme Outokummusta käsin lähes koko Pohjois-Karjalan alueella. Jos et ole varma, ulottuuko toimialue kohteeseesi, soita ja kysy.',
}
export const faqSmallJobs: Faq = {
  question: 'Teettekö myös pieniä töitä, kuten hanan vaihdon?',
  answer: 'Teemme. Työt vaihtelevat laajoista putkiremonteista aina pieniin hananvaihtoihin, joten pienikin työ kannattaa kysyä.',
}
export const faqWho: Faq = {
  question: 'Teettekö töitä myös taloyhtiöille ja yrityksille?',
  answer:
    'Teemme. Palvelemme yksityisiä kotitalouksia, taloyhtiöitä ja yrityksiä. Teemme putki- ja LVI-työt uudisrakennuksiin ja saneerauskohteisiin, ja LVI-työt onnistuvat myös aliurakointina.',
}
export const faqPrice: Faq = {
  question: 'Paljonko LVI-työ maksaa?',
  answer:
    'Hinta riippuu kohteesta: työn laajuudesta, tarvikkeista ja aikataulusta. Kerro tarjouspyynnössä, mitä pitäisi tehdä ja missä, niin saat tarjouksen juuri sinun kohteeseesi.',
}
export const faqUrgent: Faq = {
  question: 'Entä jos vesi vuotaa nyt?',
  answer:
    'Sulje ensin kiinteistön tai asunnon pääsulku ja soita numeroon 040 653 1855. Tarvittaessa teemme LVI-töitä myös päivystysluonteisesti.',
}
export const faqVentilation: Faq = {
  question: 'Miksi ilmanvaihto pitää mitata ja säätää?',
  answer:
    'Kun ilmamäärät mitataan ja säädetään, ilma vaihtuu jokaisessa huoneessa suunnitellusti. Säätö on tarpeen esimerkiksi remontin, laitteen vaihdon tai uuden asennuksen jälkeen, tai jos sisäilma tuntuu tunkkaiselta.',
}
