'use client'

import { useEffect, useRef, useState } from 'react'

// Tarjeta chica de Markea en el hero. Vista ilustrativa con marcas inventadas.
// Se anima una sola vez cuando entra en pantalla; con prefers-reduced-motion aparece completa.
const QUERY = 'LUMA'
const RESULTADOS = [
  { marca: 'LUMEA', riesgo: 'Alto', pct: 82, tono: 'bg-[#E5675F]' },
  { marca: 'LUNA BELLA', riesgo: 'Medio', pct: 54, tono: 'bg-brand' },
  { marca: 'ALUMA STUDIO', riesgo: 'Bajo', pct: 28, tono: 'bg-[#8A94A3]' },
]

export default function HeroMarkea({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [typed, setTyped] = useState(QUERY.length)
  const [done, setDone] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setTyped(0)
    setDone(false)
    const timers: ReturnType<typeof setTimeout>[] = []
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        for (let i = 1; i <= QUERY.length; i++) timers.push(setTimeout(() => setTyped(i), 500 + i * 170))
        timers.push(setTimeout(() => setDone(true), 500 + QUERY.length * 170 + 350))
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <div ref={ref} className={`card p-4 ${className}`} aria-label="Vista ilustrativa de Markea con marcas inventadas" role="img">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">Markea</span>
        <span className="text-[11px] text-graphite">Vista ilustrativa</span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-bone-line bg-bone px-3 py-2">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-graphite" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="font-mono text-sm text-ink">
          {QUERY.slice(0, typed)}
          {!done && <span className="caret" />}
        </span>
        <span className="ml-auto rounded bg-white px-1.5 py-0.5 text-[10px] text-graphite">Clase 25</span>
      </div>
      <p className={`mt-3 text-xs font-semibold text-brand-deep transition-opacity duration-300 ${done ? 'opacity-100' : 'opacity-0'}`}>
        3 marcas parecidas
      </p>
      <ul className="mt-2 space-y-2">
        {RESULTADOS.map((r, i) => (
          <li key={r.marca}>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-ink">{r.marca}</span>
              <span className="text-graphite">Riesgo {r.riesgo}</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-bone-line">
              <div
                className={`risk-bar h-full rounded-full ${r.tono}`}
                style={{ width: done ? `${r.pct}%` : '0%', transitionDelay: `${i * 120}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
