'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const svg = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)

const ETAPAS = [
  {
    title: 'Antes de presentar',
    desc: 'Busco marcas idénticas y parecidas, analizo el riesgo y defino las clases. Si hay un problema, lo sabes antes de invertir.',
    icon: svg(
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </>
    ),
  },
  {
    title: 'Durante el trámite',
    desc: 'Presento la solicitud y sigo el expediente. Si el INAPI observa algo o alguien se opone, defiendo tu marca.',
    icon: svg(
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    title: 'Después del título',
    desc: 'Tu marca queda registrada por diez años renovables. Vigilo que nadie presente una parecida y te aviso si pasa.',
    icon: svg(
      <>
        <circle cx="12" cy="9" r="5" />
        <path d="M9 13.5L8 21l4-2 4 2-1-7.5" />
      </>
    ),
  },
]

export default function Timeline() {
  const ref = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      setProgress(Math.max(0, Math.min(1, (vh * 0.8 - r.top) / (r.height + vh * 0.2))))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const nodos = ETAPAS.length + 1 // 3 etapas + plazo al final
  const activo = (i: number) => progress >= i / (nodos - 1) - 0.02

  const nodo = (i: number, content: ReactNode) => (
    <span
      className={`relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
        activo(i) ? 'border-brand bg-brand text-white' : 'border-bone-line bg-white text-graphite'
      }`}
    >
      {content}
    </span>
  )

  return (
    <ol ref={ref} className="relative grid gap-8 md:grid-cols-4 md:gap-6">
      {/* Línea: vertical en móvil, horizontal en escritorio */}
      <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 bg-bone-line md:hidden">
        <span className="block h-full w-full origin-top bg-brand" style={{ transform: `scaleY(${progress})` }} />
      </span>
      <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 -translate-y-1/2 bg-bone-line md:block">
        <span className="block h-full w-full origin-left bg-brand" style={{ transform: `scaleX(${progress})` }} />
      </span>

      {ETAPAS.map((e, i) => (
        <li key={e.title} className="relative flex gap-5 md:flex-col md:items-center md:gap-4 md:text-center">
          {nodo(i, e.icon)}
          <div>
            <p className="text-sm font-semibold text-brand-deep">Etapa {i + 1}</p>
            <h3 className="mt-1 font-display text-xl font-bold text-ink">{e.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-graphite">{e.desc}</p>
          </div>
        </li>
      ))}

      <li className="relative flex gap-5 md:flex-col md:items-center md:gap-4 md:text-center">
        {nodo(
          ETAPAS.length,
          svg(
            <>
              <path d="M5 21V4" />
              <path d="M5 4h11l-2 4 2 4H5" />
            </>
          )
        )}
        <div>
          <p className="text-sm font-semibold text-brand-deep">Plazo del trámite</p>
          <p className="mt-1 font-display text-3xl font-bold text-brand">
            6 a 8 meses<sup className="text-base text-graphite">*</sup>
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-graphite">Según la clase, oposiciones y observaciones del INAPI.</p>
        </div>
      </li>
    </ol>
  )
}
