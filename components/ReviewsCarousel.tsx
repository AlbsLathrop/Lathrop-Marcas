'use client'

import { useRef } from 'react'

type Resena = { text: string; name: string }

const iniciales = (name: string) => {
  const partes = name.split(' ').filter(Boolean)
  return `${partes[0]?.[0] ?? ''}${partes.length > 1 ? partes[partes.length - 1][0] : ''}`.toUpperCase()
}

const GoogleG = () => (
  <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
    <path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
  </svg>
)

export default function ReviewsCarousel({ resenas }: { resenas: Resena[] }) {
  const row = useRef<HTMLUListElement>(null)
  const mover = (dir: 1 | -1) => {
    const el = row.current
    if (!el) return
    const card = el.querySelector('li')
    const paso = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * paso, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  const flecha = (dir: 1 | -1, label: string) => (
    <button
      type="button"
      onClick={() => mover(dir)}
      aria-label={label}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-bone-line bg-white text-ink transition-colors hover:border-brand hover:text-brand-deep"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d={dir === 1 ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6'} />
      </svg>
    </button>
  )

  return (
    <div className="min-w-0">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <GoogleG />
          <h3 className="font-display text-xl font-bold text-ink md:text-2xl">Reseñas en Google</h3>
          <a
            href="https://maps.app.goo.gl/5JEzPc6exAVvHPUTA"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm font-semibold text-brand-deep underline-offset-4 hover:underline sm:inline"
          >
            4.8/5 · 17 reseñas
          </a>
        </div>
        <div className="flex gap-2">
          {flecha(-1, 'Reseña anterior')}
          {flecha(1, 'Reseña siguiente')}
        </div>
      </div>
      <ul ref={row} className="snap-row flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2" aria-label="Reseñas de clientes en Google">
        {resenas.map((r) => (
          <li key={r.name} className="card flex w-[85%] flex-shrink-0 snap-start flex-col p-6 sm:w-[60%] lg:w-[calc((100%-2rem)/2.4)]">
            <div className="flex items-center justify-between">
              <p className="tracking-[0.12em] text-[#B7862F]" aria-label="5 de 5 estrellas">
                ★★★★★
              </p>
              <GoogleG />
            </div>
            <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink">«{r.text}»</blockquote>
            <div className="mt-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand-deep" aria-hidden="true">
                {iniciales(r.name)}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">{r.name}</span>
                <span className="block text-xs text-graphite">Reseña en Google</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
      <a
        href="https://maps.app.goo.gl/5JEzPc6exAVvHPUTA"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-12 items-center text-sm font-semibold text-brand-deep sm:hidden"
      >
        4.8/5 · 17 reseñas en Google →
      </a>
    </div>
  )
}
