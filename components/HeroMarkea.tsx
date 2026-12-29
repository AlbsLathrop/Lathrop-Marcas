// Tarjeta chica de Markea en el hero. Vista ilustrativa con marcas inventadas.
// Sin animaciones (prefers-reduced-motion o sin CSS) se ve completa desde el primer frame. Con animaciones
// (animaciones.css) se escribe la búsqueda "LUMA", aparecen los resultados y se llenan las barras.
const RESULTADOS = [
  { marca: 'LUMEA', riesgo: 'Alto', pct: 82, tono: 'bg-[#E5675F]' },
  { marca: 'LUNA BELLA', riesgo: 'Medio', pct: 54, tono: 'bg-brand' },
  { marca: 'ALUMA STUDIO', riesgo: 'Bajo', pct: 28, tono: 'bg-[#8A94A3]' },
]

export default function HeroMarkea({ className = '' }: { className?: string }) {
  return (
    <div className={`card p-4 ${className}`} aria-label="Vista ilustrativa de Markea con marcas inventadas" role="img">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-ink"><span className="punto-vivo h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />Markea</span>
        <span className="text-[11px] text-graphite">Vista ilustrativa</span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-bone-line bg-bone px-3 py-2">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-graphite" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="font-mono text-sm text-ink"><span className="tipeo">LUMA</span><span className="cursor-tipeo" aria-hidden="true" /></span>
        <span className="ml-auto rounded bg-white px-1.5 py-0.5 text-[10px] text-graphite">Clase 25</span>
      </div>
      <div className="tras-tipeo">
      <p className="mt-3 text-xs font-semibold text-brand-deep">3 marcas parecidas</p>
      <ul className="mt-2 space-y-2">
        {RESULTADOS.map((r, i) => (
          <li key={r.marca}>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-ink">{r.marca}</span>
              <span className="text-graphite">Riesgo {r.riesgo}</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-bone-line">
              <div
                className={`risk-fill h-full rounded-full ${r.tono}`}
                style={{ width: `${r.pct}%`, animationDelay: `${100 + i * 80}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}
