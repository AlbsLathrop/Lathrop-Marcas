import CountUp from './CountUp'
import Reveal from './Reveal'

// Cifra verificada por Alberto: 49.242 solicitudes presentadas en 2025 (no por clase).
export default function Cifra() {
  return (
    <section className="bg-white py-16 md:py-20" aria-labelledby="cifra-titulo">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-[auto_1fr] md:gap-16 md:px-8">
        <p className="font-display text-6xl font-bold leading-none tracking-tight text-brand md:text-8xl">
          +<CountUp to={49} /> mil
        </p>
        <div>
          <h2 id="cifra-titulo" className="font-display text-2xl font-bold leading-snug text-ink md:text-3xl">
            Más de 49 mil solicitudes de marca en Chile en 2025.
          </h2>
          <p className="mt-3 text-lg text-graphite">Basta con que una se parezca a la tuya para que el problema empiece.</p>
          <p className="mt-5 font-mono text-xs leading-relaxed text-graphite">
            Datos públicos del INAPI procesados en Markea. Corte: 14 de diciembre de 2026.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
