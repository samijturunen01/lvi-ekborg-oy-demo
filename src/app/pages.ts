/**
 * PROJECT WIRING: layout, 404 page and route id → page component (src/routes.ts).
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { CompanyPage } from '../pages/Company'
import { ContactPage } from '../pages/Contact'
import { HomePage } from '../pages/Home'
import { NotFound, PrivacyPage } from '../pages/Misc'
import { HeatingPage, PipePage, RenovationPage, VentilationPage } from '../pages/ServiceDetail'
import { ServicesPage } from '../pages/Services'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound

export const pages: Record<string, ComponentType> = {
  home: HomePage,
  services: ServicesPage,
  'service-putkityot': PipePage,
  'service-lammitys': HeatingPage,
  'service-ilmanvaihto': VentilationPage,
  'service-remontit': RenovationPage,
  company: CompanyPage,
  contact: ContactPage,
  privacy: PrivacyPage,
}
