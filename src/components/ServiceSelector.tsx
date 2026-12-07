/**
 * Service list as a tab-style selector (home page). Selecting by click, tap or keyboard changes
 * the selected service; a mouse hover previews a service without selecting it (≈100 ms intent
 * delay, mouse only). The preview stays while the pointer moves into the content and returns to
 * the selected service when the pointer leaves the whole selector.
 *
 * All panels share one grid cell and only the shown one is visible, so the area always has the
 * height of the tallest panel: switching or previewing never moves the page. The panel's actions
 * sit at the bottom, in the same place for every service.
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Droplets, Flame, Hammer, Wind } from 'lucide-react'
import { track } from '../core/analytics'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { services, type ServiceId } from '../data/content'
import { VentilationMini } from './VentilationMini'

const icons: Record<ServiceId, typeof Droplets> = { putkityot: Droplets, lammitys: Flame, ilmanvaihto: Wind, remontit: Hammer }

export function ServiceSelector() {
  const base = useId()
  const [selected, setSelected] = useState<ServiceId>('putkityot')
  const [preview, setPreview] = useState<ServiceId | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({})
  const shown = preview ?? selected

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const tabId = (id: ServiceId) => `${base}-tab-${id}`
  const panelId = (id: ServiceId) => `${base}-panel-${id}`

  const select = (id: ServiceId, focus = false) => {
    window.clearTimeout(timer.current)
    setPreview(null)
    setSelected(id)
    track('service_interest', { location: 'home_service_selector', label: id })
    if (focus) tabs.current[id]?.focus()
  }

  const onPointerEnter = (e: PointerEvent, id: ServiceId) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPreview(id === selected ? null : id), 100)
  }

  const onLeaveSelector = () => {
    window.clearTimeout(timer.current)
    setPreview(null)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = services.length - 1
    const to = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: last }[e.key]
    if (to === undefined) return
    e.preventDefault()
    select(services[(to + services.length) % services.length].id, true)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-12" data-selector="services" onPointerLeave={onLeaveSelector}>
      <div role="tablist" aria-label="Palvelut" aria-orientation="vertical" className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:content-start lg:gap-0">
        {services.map((s, i) => {
          const Icon = icons[s.id]
          const isSelected = s.id === selected
          const isPreview = s.id === preview
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[s.id] = el
              }}
              id={tabId(s.id)}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId(s.id)}
              tabIndex={isSelected ? 0 : -1}
              data-preview={isPreview || undefined}
              onClick={() => select(s.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              onPointerEnter={(e) => onPointerEnter(e, s.id)}
              className={`group relative flex min-h-16 items-center gap-3 px-3 py-3 min-[400px]:px-4 text-left font-display text-[1.02rem] leading-tight font-bold transition-colors sm:text-[1.1rem] lg:min-h-[4.6rem] lg:border-b lg:border-line lg:px-5 ${
                isSelected
                  ? 'bg-navy text-white'
                  : isPreview
                    ? 'bg-mist text-navy'
                    : 'bg-white text-navy hover:bg-mist lg:bg-transparent'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-1 transition-colors ${isSelected ? 'bg-red' : isPreview ? 'bg-grey' : 'bg-transparent'}`}
              />
              <Icon aria-hidden="true" className={`size-5 flex-none max-[399px]:hidden ${isSelected ? 'text-[#ff8a8a]' : 'text-red-ink'}`} />
              <span className="min-w-0">{s.short}</span>
              <ArrowRight
                aria-hidden="true"
                className={`ml-auto hidden size-5 flex-none transition-transform lg:block ${isSelected ? 'text-white' : 'text-grey group-hover:translate-x-1'}`}
              />
            </button>
          )
        })}
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] bg-white shadow-[0_0_0_1px_var(--color-line)]">
        {services.map((s) => {
          const isShown = s.id === shown
          return (
            <div
              key={s.id}
              id={panelId(s.id)}
              role="tabpanel"
              aria-labelledby={tabId(s.id)}
              aria-hidden={!isShown || undefined}
              inert={!isShown}
              tabIndex={isShown ? 0 : -1}
              className={`grid [grid-area:1/1] md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] ${isShown ? '' : 'invisible'}`}
            >
              <div className="@container flex flex-col p-6 sm:p-9">
                <h3 className="display-sm text-[clamp(1.05rem,7cqi,2rem)] text-navy">{s.name}</h3>
                <p className="mt-3 text-lg text-steel">{s.summary}</p>
                <ul className="hex-list mt-5 grid gap-2 text-ink">
                  {s.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                  <Link to={`/yhteystiedot?palvelu=${s.id}#lomake`} className="btn btn-red" onClick={ctaClick('home_service_selector', s.id)}>
                    Pyydä tarjous
                  </Link>
                  <Link to={s.path} className="link inline-flex items-center gap-1.5 whitespace-normal">
                    Lue lisää: {s.short.toLowerCase()} <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
              <div className="relative min-h-56 overflow-hidden bg-mist md:min-h-0">
                {s.image ? (
                  <>
                    <ResponsiveImage
                      name={s.image as ImageName}
                      alt={s.imageAlt}
                      sizes="(min-width: 1280px) 28rem, (min-width: 768px) 40vw, calc(100vw - 2.5rem)"
                      fill
                      imgClassName="h-full w-full object-cover"
                    />
                    {s.illustrative ? <span className="photo-note">Kuvituskuva</span> : null}
                  </>
                ) : (
                  <VentilationMini />
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
