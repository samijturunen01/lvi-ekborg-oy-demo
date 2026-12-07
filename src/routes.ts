/**
 * PROJECT ROUTE REGISTRY – LVI-Ekborg Oy (Apollo). Pure data: Playwright and Node load it too.
 * Information architecture and customer journeys: docs/CONVERSION_STRATEGY.md.
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import {
  faqArea,
  faqDeduction,
  faqPipeDuration,
  faqPrice,
  faqSmallJobs,
  faqUrgent,
  faqVentilation,
  faqWho,
  services,
  type Faq,
  type ServiceId,
} from './data/content'

const area = site.business.areaServed

export const homeFaq: Faq[] = [faqPrice, faqDeduction, faqPipeDuration, faqArea, faqWho]
export const servicesFaq: Faq[] = [faqSmallJobs, faqWho, faqDeduction, faqArea]
export const contactFaq: Faq[] = [faqPrice, faqArea, faqUrgent, faqDeduction]
export const serviceFaq: Record<ServiceId, Faq[]> = {
  putkityot: [faqPipeDuration, faqSmallJobs, faqDeduction, faqUrgent],
  lammitys: [faqPrice, faqWho, faqDeduction, faqArea],
  ilmanvaihto: [faqVentilation, faqPrice, faqDeduction, faqArea],
  remontit: [faqDeduction, faqPrice, faqSmallJobs, faqArea],
}

const meta: Record<ServiceId, { title: string; description: string; breadcrumb: string }> = {
  putkityot: {
    title: 'Putkityöt ja putkiremontit Pohjois-Karjalassa',
    breadcrumb: 'Putkityöt ja putkiremontit',
    description:
      'Omakotitalon putkiremontti noin viikossa ilman pitkiä vesikatkoksia. Putkiasennukset, putkihuolto ja hananvaihdot – LVI-Ekborg Oy, Outokumpu.',
  },
  lammitys: {
    title: 'Lämmitysjärjestelmien asennus ja huolto',
    breadcrumb: 'Lämmitysjärjestelmät',
    description:
      'Erilaisten lämmitysjärjestelmien asennukset, huollot ja korjaukset koteihin, taloyhtiöihin ja yrityksille lähes koko Pohjois-Karjalan alueella.',
  },
  ilmanvaihto: {
    title: 'Ilmanvaihdon asennus, mittaus, säätö ja huolto',
    breadcrumb: 'Ilmanvaihtotyöt',
    description: 'Ilmanvaihdon asennukset, mittaukset, säädöt ja huollot Pohjois-Karjalassa. Pyydä tarjous tai soita 040 653 1855.',
  },
  remontit: {
    title: 'Kylpyhuone- ja huoneistoremontit',
    breadcrumb: 'Kylpyhuone- ja huoneistoremontit',
    description:
      'Kylpyhuoneremontit, laatoitukset, vesivahinkosaneeraukset ja huoneistoremontit saman katon alta – putkityöt mukaan lukien. LVI-Ekborg Oy, Outokumpu.',
  },
}

const serviceRoutes: RouteDef[] = services.map((s) => ({
  id: s.route,
  path: s.path,
  title: meta[s.id].title,
  breadcrumbLabel: meta[s.id].breadcrumb,
  description: meta[s.id].description,
  jsonLd: ({ url, siteUrl }) => [
    serviceJsonLd({ name: s.name, description: meta[s.id].description, url, siteUrl, areaServed: area }),
    faqJsonLd(serviceFaq[s.id]),
  ],
}))

const routeList: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'LVI-työt ja kodin remontit Pohjois-Karjalassa',
    description:
      'Putkityöt, putkiremontit, lämmitys, ilmanvaihto ja kylpyhuoneremontit laadukkaasti ja joustavasti. LVI-Ekborg Oy, Outokumpu – soita 040 653 1855.',
    nav: { label: 'Etusivu', order: 0 },
    jsonLd: () => [faqJsonLd(homeFaq)],
  },
  {
    id: 'services',
    path: '/palvelut',
    title: 'Palvelut: putkityöt, lämmitys, ilmanvaihto ja remontit',
    description:
      'LVI-Ekborgin palvelut kotitalouksille, taloyhtiöille ja yrityksille: putkityöt ja putkiremontit, lämmitysjärjestelmät, ilmanvaihto sekä kylpyhuone- ja huoneistoremontit.',
    nav: { label: 'Palvelut', order: 10 },
    jsonLd: () => [faqJsonLd(servicesFaq)],
  },
  ...serviceRoutes,
  {
    id: 'company',
    path: '/yritys',
    title: 'Yritys ja yrittäjä Marko Ekborg',
    description:
      'LVI-Ekborg Oy on vuonna 2017 rekisteröity LVI-alan yritys, jota luotsaa yrittäjä Marko Ekborg. Toimimme Outokummusta käsin lähes koko Pohjois-Karjalassa.',
    nav: { label: 'Yritys', order: 20 },
  },
  {
    id: 'contact',
    path: '/yhteystiedot',
    title: 'Yhteystiedot ja tarjouspyyntö',
    description: 'Pyydä tarjous LVI-työstä tai remontista, tai soita yrittäjä Marko Ekborgille: 040 653 1855. LVI-Ekborg Oy, Outokumpu.',
    nav: { label: 'Yhteystiedot', order: 30 },
    sections: [{ id: 'lomake', label: 'Tarjouspyyntö' }],
    jsonLd: () => [faqJsonLd(contactFaq)],
  },
  {
    id: 'privacy',
    path: '/tietosuojaseloste',
    translationKey: 'privacy',
    title: 'Tietosuojaseloste',
    description: 'Miten LVI-Ekborg Oy:n verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, palveluntarjoajat ja oikeutesi.',
  },
  {
    id: 'notFound',
    path: '/404',
    kind: 'notFound',
    title: 'Sivua ei löytynyt',
    description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso palvelut tai soita 040 653 1855.',
  },
]

export const routes = defineRoutes(routeList, site)
