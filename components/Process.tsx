import Reveal from './Reveal'

const etapas = [
  {
    num: '01',
    title: 'Antes de presentar',
    desc: 'Busco marcas idénticas y parecidas, analizo el riesgo y defino en qué clases va tu marca. Si hay un problema, lo sabes antes de invertir.',
  },
  {
    num: '02',
    title: 'Durante el trámite',
    desc: 'Presento la solicitud y sigo el expediente. Si el INAPI hace observaciones o alguien se opone, defiendo tu marca. Tú no persigues nada.',
  },
  {
    num: '03',
    title: 'Después del título',
    desc: 'Tu marca queda registrada por diez años renovables. Vigilo que nadie presente una parecida y te aviso si pasa.',
  },
]

export default function Process() {
  return (
    <section id="como-lo-resuelvo" className="bg-bone py-16 md:py-24" aria-labelledby="proceso-titulo">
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

        <Reveal className="mt-12">
          <ol className="grid gap-4 md:grid-cols-3">
            {etapas.map((e) => (
              <li key={e.num} className="card-lift relative rounded-xl border border-bone-line bg-white p-6 md:p-7">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">Etapa {e.num}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-ink">{e.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite">{e.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-6 grid items-center gap-4 rounded-xl border border-bone-line bg-white p-6 md:grid-cols-[auto_1fr] md:gap-10 md:p-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">Plazo del trámite</p>
            <p className="mt-1 font-display text-3xl font-bold text-brand md:text-4xl">
              6 a 8 meses<sup className="text-base text-graphite">*</sup>
            </p>
          </div>
          <p className="text-[15px] leading-relaxed text-graphite">
            Depende de la clase, de si alguien se opone y de las observaciones del INAPI. Lo fijo es mi seguimiento durante todo el
            trámite.
            <span className="mt-2 block text-xs text-graphite/90">
              *Plazo referencial. Depende de los tiempos del INAPI y no se puede garantizar.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
