import CountUp from './CountUp'
import Reveal from './Reveal'

// Cifras verificadas por Alberto: solicitudes de marca presentadas (no por clase).
const ANIOS = [
  { anio: '2024', total: 43578 },
  { anio: '2025', total: 49242 },
]
const MAX = Math.max(...ANIOS.map((a) => a.total))
const VARIACION = Math.round(((ANIOS[1].total - ANIOS[0].total) / ANIOS[0].total) * 100)
const fmt = (n: number) => n.toLocaleString('es-CL')

export default function Cifra() {
  return (
    <section className="bg-white py-16 md:py-20" aria-labelledby="cifra-titulo">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[1fr_auto] md:gap-16 md:px-8">
        <div>
          <p className="font-display text-6xl font-bold leading-none tracking-tight text-brand md:text-8xl">
            +<CountUp to={49} /> mil
          </p>
          <h2 id="cifra-titulo" className="mt-5 font-display text-2xl font-bold leading-snug text-ink md:text-3xl">
            Más de 49 mil solicitudes de marca en Chile en 2025.
          </h2>
          <p className="mt-3 text-lg text-graphite">Basta con que una se parezca a la tuya para que el problema empiece.</p>
          <p className="mt-5 font-mono text-xs leading-relaxed text-graphite">
            Datos públicos del INAPI procesados en Markea. Corte: 14 de diciembre de 2026.
          </p>
        </div>

        <figure className="card w-full p-6 md:w-[320px]">
          <figcaption className="flex items-baseline justify-between">
            <span className="text-sm font-semibold text-ink">Solicitudes por año</span>
            <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand-deep">+{VARIACION}%</span>
          </figcaption>
          <div className="mt-8 flex h-40 gap-6 px-2" role="img" aria-label={`2024: ${fmt(ANIOS[0].total)} solicitudes. 2025: ${fmt(ANIOS[1].total)} solicitudes. Variación: más ${VARIACION}%.`}>
            {ANIOS.map((a, i) => (
              <div key={a.anio} className="relative flex-1">
                <div className="absolute inset-x-0 bottom-0" style={{ height: `${(a.total / MAX) * 100}%` }}>
                  <span className="absolute inset-x-0 -top-6 text-center text-sm font-semibold tabular-nums text-ink">{fmt(a.total)}</span>
                  <div className={`grow-y h-full rounded-t-lg ${i === 1 ? 'bg-brand' : 'bg-[#C9D4E3]'}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-6 border-t border-bone-line px-2 pt-2">
            {ANIOS.map((a) => (
              <span key={a.anio} className="flex-1 text-center text-xs text-graphite">
                {a.anio}
              </span>
            ))}
          </div>
        </figure>
      </Reveal>
    </section>
  )
}
