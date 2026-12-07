/**
 * LVI-Ekborg layout: white header with the authentic logo and the phone number, the navy footer
 * with the "Konseptidemo" notice, and a phone-width call bar for the two actions (call / quote).
 */
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { FileText, Menu, Phone, X } from 'lucide-react'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { Logo, PipeRule } from '../components/brand'
import { areaText, homeTown, links, owner, services } from '../data/content'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block px-2.5 py-2 font-display text-[0.98rem] font-bold transition-colors xl:px-3.5 after:absolute after:inset-x-2.5 xl:after:inset-x-3.5 after:-bottom-0.5 after:h-[3px] after:origin-left after:bg-red after:transition-transform ${
    isActive ? 'text-navy after:scale-x-100' : 'text-steel hover:text-navy after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-line py-3 font-display text-[1.6rem] font-extrabold ${isActive ? 'text-red-ink' : 'text-navy'}`

/** Marks [data-reveal] elements once they scroll into view (IntersectionObserver only). */
function useReveals() {
  const { pathname } = useLocation()
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')]
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.setAttribute('data-shown', ''))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  useReveals()

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SkipLink />
      <header ref={header} className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[5.25rem]">
          <HomeLink className="-ml-1 flex-none p-1" aria-label="LVI-Ekborg Oy – etusivulle">
            <Logo className="h-8 w-auto sm:h-9 lg:h-10" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <PhoneLink phone={site.business.phone} location="header" className="btn btn-navy hidden min-h-11 px-4 py-2 text-[0.98rem] sm:inline-flex">
              <Phone aria-hidden="true" className="size-4" strokeWidth={2.6} />
              <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
            <button
              {...menu.buttonProps}
              className="inline-flex min-h-11 items-center gap-2 px-3 py-2 font-display text-base font-bold text-navy lg:hidden"
            >
              {menu.open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
              <span className="max-[379px]:sr-only">{menu.open ? 'Sulje' : 'Valikko'}</span>
            </button>
          </div>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
        >
          <div className="wrap pt-2 pb-10">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink} />
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <PhoneLink phone={site.business.phone} location="mobile_menu" className="btn btn-navy w-full">
                <Phone aria-hidden="true" className="size-5" />
                <span>
                  Soita <span className="nowrap">{site.business.phone}</span>
                </span>
              </PhoneLink>
              <Link to="/yhteystiedot#lomake" className="btn btn-red w-full" onClick={ctaClick('mobile_menu', 'pyyda_tarjous')}>
                Pyydä tarjous
              </Link>
              <p className="text-steel">Puhelimeen vastaa yrittäjä {owner}.</p>
            </div>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <footer className="bg-navy-deep pb-24 text-sky md:pb-0">
        <div className="wrap grid gap-12 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo dark className="h-10 w-auto" />
            <p className="mt-6 max-w-xs">
              LVI-työt ja kodin remontit laadukkaasti ja joustavasti. {homeTown}, {areaText}.
            </p>
          </div>
          <div>
            <h2 className="eyebrow text-white">Yhteystiedot</h2>
            <ul className="mt-4 grid gap-2">
              <li>
                <PhoneLink phone={site.business.phone} location="footer" className="nowrap font-semibold text-white hover:underline" />
              </li>
              <li>
                <EmailLink email={site.business.email} location="footer" className="break-all text-white hover:underline" />
              </li>
              <li className="pt-2">
                {owner}, yrittäjä
                <br />
                {homeTown}
              </li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white">Palvelut</h2>
            <ul className="mt-4 grid gap-2">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="hover:text-white hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white">Sivut</h2>
            <ul className="mt-4 grid gap-2">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <ExternalLink href={links.facebook} className="link-dark">
                  Facebook
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap">
          <PipeRule dark />
        </div>
        <div className="wrap flex flex-col gap-3 pt-6 pb-10 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {site.business.legalName} · Y-tunnus {site.business.businessId}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PrivacyLink className="text-white underline underline-offset-4" />
            <DemoNotice className="text-sky">– Hades Designin ehdotus uudeksi verkkosivustoksi, ei yrityksen virallinen sivusto.</DemoNotice>
          </p>
        </div>
      </footer>

      {/* Phone-width call bar: the call and the quote request within one thumb's reach. */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_auto] gap-2 border-t border-line bg-white/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <PhoneLink phone={site.business.phone} location="mobile_bar" className="btn btn-navy min-h-12 w-full px-3">
          <Phone aria-hidden="true" className="size-5" />
          <span>
            Soita <span className="nowrap">{site.business.phone}</span>
          </span>
        </PhoneLink>
        <Link to="/yhteystiedot#lomake" className="btn btn-red min-h-12 px-4" onClick={ctaClick('mobile_bar', 'pyyda_tarjous')}>
          <FileText aria-hidden="true" className="size-5" />
          <span className="max-[379px]:sr-only">Tarjous</span>
        </Link>
      </div>
    </div>
  )
}
