import Reveal from './Reveal'
import WaButton, { WaIcon } from './WaButton'

const noProtege = [
  'Tu razón social',
  'Tu inicio de actividades',
  'Tu dominio .cl',
  'Tu cuenta de Instagram',
  'Tus años vendiendo con ese nombre',
]

type Riesgo = { title: string; description: string }

const generales: Riesgo[] = [
  {
    title: 'Te pueden obligar a cambiar el nombre',
    // [VERIFICAR] frase legal nueva
    description:
      'Si otro lo registra antes, queda en la posición fuerte y puede exigirte que dejes de usarlo. Defenderte por uso previo es posible, pero tienes que probarlo y actuar a tiempo.',
  },
  {
    title: 'Pierdes lo que invertiste',
    description:
      'Cambiar de nombre es rehacer letrero, packaging, redes y anuncios. Todo lo que gastaste apuntando a ese nombre se pierde.',
  },
  {
    title: 'No puedes frenar a quien te copia',
    // [VERIFICAR] frase legal nueva
    description: 'Sin registro no tienes con qué actuar contra quien usa tu nombre o uno parecido para colgarse de tu prestigio.',
  },
]

const servicios: Riesgo[] = [
  {
    title: 'Otro abre con tu mismo nombre',
    description: 'Y se cuelga de la reputación que te costó años construir. En servicios, el nombre es el activo.',
  },
  {
    title: 'Tu nombre está en todas partes',
    description: 'Señalética, uniformes, boletas, contratos, Instagram y web. Cambiarlo es empezar de nuevo.',
  },
]

const productos: Riesgo[] = [
  {
    title: 'Sin Tienda Oficial en Mercado Libre',
    description: 'Mercado Libre pide la marca para abrir Tienda Oficial. Sin ella, ese canal te queda cerrado.',
  },
  {
    title: 'Inventario y packaging en riesgo',
    description: 'Etiquetas, envases y stock con un nombre que no es tuyo. Si tienes que cambiarlo, las ventas lo sienten.',
  },
]

function Card({ r }: { r: Riesgo }) {
  return (
    <div className="card-lift h-full rounded-xl border border-white/10 bg-white/[0.04] p-6">
      <h3 className="font-display text-lg font-bold leading-snug text-white">{r.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-white/75">{r.description}</p>
    </div>
  )
}

function Grupo({ titulo, items }: { titulo: string; items: Riesgo[] }) {
  return (
    <div>
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-azure-light">{titulo}</p>
      <div className="grid gap-4">
        {items.map((r) => (
          <Card key={r.title} r={r} />
        ))}
      </div>
    </div>
  )
}

export default function Risk() {
  return (
    <section className="grid-lines-dark bg-ink py-16 text-white md:py-24" aria-labelledby="riesgo-titulo">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Reveal className="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-azure-light">El riesgo</p>
            <h2 id="riesgo-titulo" className="font-display text-3xl font-bold leading-tight md:text-5xl">
              Esto <span className="text-brass">NO</span> protege tu marca
            </h2>
            {/* [VERIFICAR] frase legal nueva */}
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/75">
              Desde la Ley 21.355, quien ya usaba una marca puede oponerse a que otro la registre. Pero tiene que probar ese uso y actuar a
              tiempo, y es más caro, más lento e incierto que haber registrado primero.
            </p>
          </div>
          <ul className="space-y-3 self-center">
            {noProtege.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-base text-white/90">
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
              <Card key={r.title} r={r} />
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10 grid gap-8 md:grid-cols-2">
          <Grupo titulo="Si ofreces servicios" items={servicios} />
          <Grupo titulo="Si vendes productos" items={productos} />
        </Reveal>

        <div className="mt-12 flex flex-col items-start gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-semibold">¿Usas un nombre que todavía no registras?</p>
          <WaButton
            origin="dolor"
            className="btn-wa inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-semibold text-ink hover:bg-azure-light"
          >
            <WaIcon />
            Escríbeme y lo revisamos
          </WaButton>
        </div>
      </div>
    </section>
  )
}
