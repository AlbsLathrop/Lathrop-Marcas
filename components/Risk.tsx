import type { ReactNode } from 'react'
import Reveal from './Reveal'
import RiskSegment from './RiskSegment'
import Piramide from './Piramide'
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

// Textos aprobados por Alberto, con ajustes de precisión legal (dic 2026): el registro protege en su rubro,
// y sin registro sí se puede frenar a un copión, pero es más lento, caro e incierto.
const generales: { title: string; description: string; icon: ReactNode }[] = [
  {
    title: 'Te pueden obligar a cambiar el nombre',
    description: 'Si otro lo registra primero en tu rubro, queda en la posición fuerte y puede exigirte que dejes de usarlo.',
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
    title: 'Frenar a quien te copia es cuesta arriba',
    description: 'Sin registro, tienes que probar que usabas el nombre primero. Es más lento, más caro y más incierto.',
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
                <svg viewBox="0 0 24 24" className="h-5 w-5 flex-shrink-0 text-white/40" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* En móvil: título, pirámide y consecuencias. En escritorio: pirámide a la izquierda. */}
        <Reveal className="mt-14 grid gap-8 md:mt-20 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-x-14 md:gap-y-6">
          <div className="md:col-start-2 md:row-start-1 md:self-end">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-light">Por qué registrar</p>
            <h3 className="font-display text-2xl font-bold leading-tight md:text-4xl">
              Tu marca es <span className="text-brand">la base de tu empresa</span>
            </h3>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-white/75">
              Tus ventas, tus anuncios y tu inventario se apoyan en el nombre. Si otro lo registra antes, esto es lo que te puede pasar:
            </p>
          </div>
          <div className="md:col-start-1 md:row-span-2 md:row-start-1 md:self-center">
            <Piramide />
          </div>
          <ul className="space-y-3 md:col-start-2 md:row-start-2">
            {generales.map((r) => (
              <li key={r.title} className="card-dark card-lift flex gap-4 p-5">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand-light">{r.icon}</span>
                <div>
                  <h4 className="font-display text-lg font-bold leading-snug">{r.title}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/75">{r.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14 md:mt-16">
          <p className="mb-4 text-lg font-semibold text-white/90">¿Y en tu caso?</p>
          <RiskSegment />
        </Reveal>

        <div className="mt-12 flex flex-col items-start gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold">¿Usas un nombre que todavía no registras?</p>
            <p className="mt-1 text-[15px] text-white/70">
              Mira primero el riesgo en el{' '}
              <a href="/buscador" className="font-semibold text-brand-light underline underline-offset-4 hover:text-white">
                buscador de marcas
              </a>
              , o escríbeme y te explico cómo registrarlo.
            </p>
          </div>
          <WaButton
            origin="dolor"
            className="btn-wa inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-semibold text-ink hover:bg-brand-light"
          >
            <WaIcon />
            Escríbeme por WhatsApp
          </WaButton>
        </div>
      </div>
    </section>
  )
}
