export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="size-9" aria-hidden="true">
        <path d="M10 54V24l12-10 12 10v30z" fill="#d99a1e" />
        <path d="M36 54V30l9-8 9 8v24z" fill="#eeb84a" />
        <rect x="6" y="54" width="52" height="4" fill={light ? '#fff' : '#161b20'} />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-2xl font-bold uppercase tracking-wider ${light ? 'text-white' : 'text-ink-900'}`}>
          Cedres
        </span>
        <span className={`block text-[0.65rem] font-medium uppercase tracking-[0.25em] ${light ? 'text-steel-200' : 'text-steel-500'}`}>
          Proyectos &amp; Obras
        </span>
      </span>
    </span>
  )
}
