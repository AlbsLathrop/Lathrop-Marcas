import type { ReactNode } from 'react'
import Reveal from './Reveal'
import RiskSegment from './RiskSegment'
import WaButton, { WaIcon } from './WaButton'

const noProtege = [
  'Tu razón social',
  'Tu inicio de actividades',
  'Tu dominio .cl',
  'Tu cuenta de Instagram',
  'Tus años vendiendo con ese nombre',
]

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)

// Textos aprobados por Alberto, acortados a su primera oración para caber en 2 líneas.
const generales: { title: string; description: string; icon: ReactNode }[] = [
  {
    title: 'Te pueden obligar a cambiar el nombre',
    description: 'Si otro lo registra antes, queda en la posición fuerte y puede exigirte que dejes de usarlo.',
    icon: icon(
      <>
        <path d="M4 7h13l-3-3" />
        <path d="M20 17H7l3 3" />
      </>
    ),
  },
  {
    title: 'Pierdes lo que invertiste',
    description: 'Cambiar de nombre es rehacer letrero, packaging, redes y anuncios.',
    icon: icon(
      <>
        <path d="M3 7l6 6 4-4 8 8" />
        <path d="M21 11v6h-6" />
      </>
    ),
  },
  {
    title: 'No puedes frenar a quien te copia',
    description: 'Sin registro, frenar a quien usa tu nombre o uno parecido es lento, caro y difícil de probar.',
    icon: icon(
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
        <path d="M4 4l16 16" />
      </>
    ),
  },
]

export default function Risk() {
  return (
    <section className="grid-lines-dark bg-ink py-16 text-white md:py-24" aria-labelledby="riesgo-titulo">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Reveal className="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-light">El riesgo</p>
            <h2 id="riesgo-titulo" className="font-display text-3xl font-bold leading-tight md:text-5xl">
              Esto <span className="text-brand">NO</span> protege tu marca
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/75">
              Quien ya usaba una marca puede oponerse a que otro la registre, pero tiene que probar ese uso y reclamar a tiempo. Es más
              caro, más lento e incierto que haber registrado primero.
            </p>
          </div>
          <ul className="space-y-3 self-center">
            {noProtege.map((item) => (
              <li key={item} className="card-dark flex items-center gap-3 px-4 py-3 text-base text-white/90">
                <svg viewBox="0 0 24 24" className="h-5 w-5 flex-shrink-0 text-[#F08A8A]" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14 md:mt-20">
          <h3 className="mb-6 font-display text-2xl font-bold md:text-3xl">Lo que te puede pasar</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {generales.map((r) => (
              <div key={r.title} className="card-dark card-lift p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/15 text-brand-light">{r.icon}</span>
                <h4 className="mt-4 font-display text-lg font-bold leading-snug">{r.title}</h4>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/75">{r.description}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <RiskSegment />
        </Reveal>

        <div className="mt-12 flex flex-col items-start gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-semibold">¿Usas un nombre que todavía no registras?</p>
          <WaButton
            origin="dolor"
            className="btn-wa inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-semibold text-ink hover:bg-brand-light"
          >
            <WaIcon />
            Escríbeme y lo revisamos
          </WaButton>
        </div>
      </div>
    </section>
  )
}
