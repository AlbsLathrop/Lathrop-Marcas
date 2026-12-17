import Reveal from './Reveal'
import WaButton, { WaIcon } from './WaButton'

// Maqueta ilustrativa de Markea: marcas inventadas. No enlaza ni incrusta el software real.
const resultados = [
  { marca: 'LUMEA', clase: '25', riesgo: 'Alto', pct: 82, tono: 'bg-[#E5675F]' },
  { marca: 'LUNA BELLA', clase: '25', riesgo: 'Medio', pct: 54, tono: 'bg-brand' },
  { marca: 'ALUMA STUDIO', clase: '35', riesgo: 'Bajo', pct: 31, tono: 'bg-[#8A94A3]' },
]

const puntos = [
  'Más de 820 mil solicitudes y registros de marca en Chile, con datos públicos del INAPI.',
  'Búsqueda de marcas idénticas y parecidas, clase por clase.',
  'Análisis de riesgo y jurisprudencia del INAPI y del TDPI.',
]

function Maqueta() {
  return (
    <figure className="relative">
      {/* Brillo azul sutil detrás de la maqueta */}
      <div aria-hidden="true" className="pointer-events-none absolute -inset-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(25,128,246,0.32),transparent)] blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0F2240] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 text-xs font-semibold text-white/70">Markea</span>
        </div>
        <div className="p-5">
          <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-white/60" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="font-mono text-sm text-white">LUMA</span>
            <span className="ml-auto rounded bg-white/10 px-2 py-0.5 text-[11px] text-white/75">Clase 25</span>
          </div>
          <p className="mt-4 text-xs font-semibold text-white/70">3 marcas parecidas</p>
          <ul className="mt-2 space-y-2">
            {resultados.map((r) => (
              <li key={r.marca} className="rounded-lg bg-white/[0.04] px-4 py-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-white">{r.marca}</span>
                  <span className="text-[11px] text-white/70">
                    Clase {r.clase} · Riesgo {r.riesgo}
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className={`h-full rounded-full ${r.tono}`} style={{ width: `${r.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-lg border border-white/10 px-4 py-3 text-sm text-white/75">
            <span className="text-xs font-semibold text-brand-light">Jurisprudencia</span>
            <p className="mt-1">3 resoluciones del INAPI y del TDPI con marcas similares en esta clase.</p>
          </div>
        </div>
      </div>
      <figcaption className="relative mt-3 text-center text-xs text-white/70">
        Vista ilustrativa · marcas inventadas
      </figcaption>
    </figure>
  )
}

export default function Tecnologia() {
  return (
    <section id="tecnologia" className="scroll-mt-20 overflow-hidden bg-ink py-16 text-white md:py-24" aria-labelledby="tecnologia-titulo">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2 md:gap-16 md:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-light">Tecnología</p>
          <h2 id="tecnologia-titulo" className="font-display text-3xl font-bold leading-tight md:text-5xl">
            Mi criterio, respaldado por mi propio software.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            Uso Markea, mi propio software, para revisar cada marca con datos y no a ojo. La decisión la tomo yo, como tu abogado.
          </p>
          <ul className="mt-6 space-y-3">
            {puntos.map((p) => (
              <li key={p} className="flex gap-3 text-base text-white/90">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <WaButton
            origin="markea"
            className="btn-wa mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-semibold text-ink hover:bg-brand-light"
          >
            <WaIcon />
            Revisa si hay marcas parecidas a la mía
          </WaButton>
        </Reveal>
        <Reveal>
          <Maqueta />
        </Reveal>
      </div>
    </section>
  )
}
