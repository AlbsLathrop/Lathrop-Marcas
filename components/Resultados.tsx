import Image from 'next/image'
import Reveal from './Reveal'
import VideoCards from './VideoCards'
import WaButton, { WaIcon } from './WaButton'

// Casos: solo los hechos que ya estaban en el sitio.
const casos = [
  {
    tag: 'Apelación ante el TDPI',
    name: 'Gonzalo Correa · Ruta Outdoor',
    logo: { file: 'rutaoutdoor.png', w: 319 },
    description:
      'Llegó después de que otra abogada le cobrara barato, lo dejara sin seguimiento a los tres meses y el INAPI rechazara su marca por similitud con otra. Tomé el caso, apelé ante el TDPI y di vuelta el fallo.',
    result: 'Su marca quedó registrada.',
  },
  {
    tag: 'Portafolio · multi-región',
    name: 'Grupo inmobiliario',
    logo: null,
    description:
      'Una inmobiliaria consolidada, con proyectos activos en distintas regiones de Chile, necesitaba blindar sus marcas antes de seguir creciendo. Nombre bajo reserva.',
    result: '5 proyectos protegidos en distintas regiones.',
  },
  {
    tag: 'Bloqueo de canal de venta',
    name: 'Ecommerce en Mercado Libre',
    logo: null,
    description:
      'Quiso abrir Tienda Oficial en Mercado Libre y la plataforma le pidió el título de marca. Sin eso, el canal quedaba bloqueado. Presenté la solicitud y se destrabó la operación.',
    result: 'Canal habilitado con la solicitud en trámite.',
  },
]

const resenas = [
  {
    text: 'Desde la comunicación clara y constante hasta la estrategia personalizada y efectiva. Me orientaron y ayudaron en todo momento. 100% recomendados.',
    name: 'Lester Acuña',
  },
  {
    text: 'Excelente asesoría legal. Fue clave la fijación en los pequeños detalles de mi situación por parte de Alberto, que me permitieron tomar una decisión acertada y estratégica.',
    name: 'Pedro Pablo Rojas Muñoz',
  },
  {
    text: 'El equipo demostró gran experiencia en propiedad intelectual, resolviendo mis dudas de manera clara y eficiente. Me sentí respaldado en cada etapa con Alberto.',
    name: 'Ignacio Jasen',
  },
]

export default function Resultados() {
  return (
    <section className="bg-bone py-16 md:py-24" aria-labelledby="resultados-titulo">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Reveal className="max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">Resultados reales</p>
          <h2 id="resultados-titulo" className="font-display text-3xl font-bold leading-tight text-ink md:text-5xl">
            Negocios que ya operaban y resolvieron su marca.
          </h2>
        </Reveal>

        <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
          {casos.map((c) => (
            <article key={c.name} className="card-lift flex flex-col rounded-xl border border-bone-line bg-white p-6">
              <div className="flex min-h-10 items-center justify-between gap-3">
                <span className="rounded border border-bone-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-deep">
                  {c.tag}
                </span>
                {c.logo && (
                  <Image
                    src={`/images/logos/${c.logo.file}`}
                    alt="Logo de Ruta Outdoor"
                    width={c.logo.w}
                    height={120}
                    sizes="100px"
                    className="logo-gray h-8 w-auto"
                  />
                )}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{c.name}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-graphite">{c.description}</p>
              <p className="mt-5 flex items-center gap-2.5 border-t border-bone-line pt-4 font-semibold text-ink">
                <span className="h-2 w-2 flex-shrink-0 rounded-full bg-brand" aria-hidden="true" />
                {c.result}
              </p>
            </article>
          ))}
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <Reveal className="min-w-0">
            <h3 className="mb-5 font-display text-xl font-bold text-ink md:text-2xl">Lo cuentan ellos</h3>
            <VideoCards />
          </Reveal>

          <Reveal className="min-w-0">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-ink md:text-2xl">Reseñas en Google</h3>
              <a
                href="https://maps.app.goo.gl/5JEzPc6exAVvHPUTA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-brand-deep underline-offset-4 hover:underline"
              >
                4.8/5 · 17 reseñas →
              </a>
            </div>
            <ul className="snap-row -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:overflow-visible md:px-0">
              {resenas.map((r) => (
                <li key={r.name} className="w-[85%] flex-shrink-0 snap-start rounded-xl border border-bone-line bg-white p-5 md:w-auto">
                  <p className="tracking-[0.12em] text-[#B7862F]" aria-label="5 de 5 estrellas">
                    ★★★★★
                  </p>
                  <blockquote className="mt-2 text-[15px] leading-relaxed text-ink">«{r.text}»</blockquote>
                  <p className="mt-3 text-sm font-semibold text-ink">{r.name}</p>
                  <p className="text-xs text-graphite">Reseña en Google</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-12 flex justify-center">
          <WaButton
            origin="resultados"
            className="btn-wa inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 font-semibold text-white hover:bg-brand-darker"
          >
            <WaIcon />
            Quiero revisar mi marca
          </WaButton>
        </div>
      </div>
    </section>
  )
}
