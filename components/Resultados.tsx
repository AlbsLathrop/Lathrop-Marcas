import Image from 'next/image'
import Reveal from './Reveal'
import ReviewsCarousel from './ReviewsCarousel'
import VideoCards from './VideoCards'
import WaButton, { WaIcon } from './WaButton'

// Casos: solo los hechos que ya estaban en el sitio.
const casos = [
  {
    tag: 'Apelación ante el TDPI',
    name: 'Gonzalo Correa · Ruta Outdoor',
    logo: { file: 'rutaoutdoor.png', w: 319 },
    description:
      'El INAPI rechazó su marca por similitud con otra. Apelé ante el TDPI y se revirtió el rechazo.',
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

// Reseñas de Google: texto tal cual lo escribió cada cliente (sin corregir).
// […] marca dónde se quitó texto; no se agregó ni reescribió nada.
const resenas = [
  {
    text: 'Excelente servicio. El equipo demostró gran experiencia en propiedad intelectual, resolviendo mis dudas de manera clara y eficiente. Destaco su profesionalismo, rapidez y constante comunicación durante todo el proceso. Me sentí respaldado en cada etapa con Alberto. ¡Altamente recomendados!',
    name: 'Ignacio J.',
  },
  {
    text: 'Excelente asesoría legal. Fue clave la fijación en los pequeños detalles de mi situación por parte de Alberto que me permitieron tomar una decisión acertada y estratégica. Muchísimas gracias!',
    name: 'Pedro Pablo R.',
  },
  {
    text: 'Excelente trabajo confiable y transparente continuaron preocupado de principio a fin de mi caso , muy recomendable muy buen abogado y sincero agradecimiento por su trabajo y profesionalismo.',
    name: 'Diego D.',
  },
  {
    text: 'Tuve una excelente experiencia […] desde la comunicación clara y constante hasta la estrategia personalizada y efectiva. El equipo tuvo un excelente manejo en mi caso […] mostrando profesionalismo, conocimiento y dedicación, dando siempre además un trato personal y humano. Me orientaron y ayudaron en todo momento […] 100% recomendados.',
    name: 'Lester A.',
  },
  {
    text: '[…] lo que hay son emprendedores prestandoles servicios a otros emprendedores. Por lo tanto, entienden la realidad de uno, son muy cercanos y confiables cuando las cosas se ponen dificiles en tu proyecto. Los recomiendo totalmente.',
    name: 'Nicolas D.',
  },
  {
    text: 'Agradecer […] por la ayuda tan profesional que ha brindado a mi empresa de seguridad . Cabe destacar que ante cualquier duda o ignorancia empatiza y se toma el tiempo de explicar al detalle .',
    name: 'Pamela C.',
  },
  {
    text: 'Tremendos profesionales, en corto tiempo te dejan muy tranquilo con respecto a tu proyecto. Recomendado full!',
    name: 'Ricardo M.',
  },
  {
    text: 'Me ayudaron mucho con mi emprendimiento. Respondían siempre y la atención increíble! Los recomiendo!!',
    name: 'María José L.',
  },
  {
    text: 'Excelente servicio y disposición!',
    name: 'Catalina M.',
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
            <article key={c.name} className="card card-lift flex flex-col p-6">
              <div className="flex min-h-10 items-center justify-between gap-3">
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-deep">
                  {c.tag}
                </span>
                {c.logo && (
                  <Image
                    src={`/images/logos/${c.logo.file}`}
                    alt="Logo de Ruta Outdoor"
                    width={c.logo.w}
                    height={120}
                    sizes="100px"
                    className="h-8 w-auto opacity-70"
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

        <Reveal className="mt-16 grid grid-cols-1 items-center gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-12">
          <div>
            <h3 className="font-display text-2xl font-bold text-ink md:text-4xl">Lo cuentan ellos.</h3>
            <p className="mt-3 text-lg text-graphite">Dos clientes cuentan cómo protegieron su marca.</p>
          </div>
          <div className="min-w-0">
            <VideoCards />
          </div>
        </Reveal>

        <Reveal className="mt-16 min-w-0">
          <ReviewsCarousel resenas={resenas} />
        </Reveal>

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
