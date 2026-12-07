/** Compact ventilation graphic for the service selector: fresh air in (navy), used air out (red). */
export function VentilationMini() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Kaavio: raitis ilma sisään ja käytetty ilma ulos ilmanvaihtokoneen kautta" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="var(--color-mist)" />
      <path d="M60 140 L200 60 L340 140 V270 H60 Z" fill="#fff" stroke="var(--color-navy)" strokeWidth="5" strokeLinejoin="round" />
      <rect x="160" y="112" width="80" height="44" rx="5" fill="var(--color-navy)" />
      <circle cx="184" cy="134" r="10" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="216" cy="134" r="10" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M0 90 H120 V128 H160" fill="none" stroke="var(--color-navy)" strokeWidth="8" strokeLinecap="round" />
      <path d="M150 116 l12 12 l-12 12" fill="none" stroke="var(--color-navy)" strokeWidth="5" strokeLinejoin="round" />
      <path d="M240 128 H290 V70 H400" fill="none" stroke="var(--color-red)" strokeWidth="8" strokeLinecap="round" />
      <path d="M384 58 l14 12 l-14 12" fill="none" stroke="var(--color-red)" strokeWidth="5" strokeLinejoin="round" />
      <path d="M130 156 V215" stroke="var(--color-navy)" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
      <path d="M270 215 V156" stroke="var(--color-red)" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
      <circle cx="130" cy="228" r="8" fill="#fff" stroke="var(--color-ink)" strokeWidth="3" />
      <circle cx="270" cy="228" r="8" fill="#fff" stroke="var(--color-ink)" strokeWidth="3" />
    </svg>
  )
}
