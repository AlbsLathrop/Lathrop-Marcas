import Reveal from './Reveal'
import Timeline from './Timeline'

export default function Process() {
  return (
    <section id="como-lo-resuelvo" className="scroll-mt-20 bg-bone py-16 md:py-24" aria-labelledby="proceso-titulo">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Reveal className="max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">Cómo lo resuelvo</p>
          <h2 id="proceso-titulo" className="font-display text-3xl font-bold leading-tight text-ink md:text-5xl">
            Yo me encargo de todo. Antes, durante y después.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-graphite">
            Mismo abogado de principio a fin. Te mantengo al día por WhatsApp en cada etapa, sin que tengas que preguntar.
          </p>
        </Reveal>

        <div className="card mt-12 p-6 md:p-10">
          <Timeline />
          <p className="mt-8 border-t border-bone-line pt-4 text-xs text-graphite">
            *Plazo referencial. Depende de los tiempos del INAPI y no se puede garantizar. Lo fijo es mi seguimiento durante todo el trámite.
          </p>
        </div>
      </div>
    </section>
  )
}
