import Reveal from './Reveal'
import WaButton, { WaIcon } from './WaButton'

const pasos = [
  {
    num: '1',
    title: 'Informe Marcario',
    lead: 'Saber antes de invertir.',
    desc: 'Busco marcas idénticas y parecidas, analizo el riesgo y te doy una recomendación clara. Entrega en 3 a 5 días hábiles, y se acredita si sigues con el registro.',
    origin: 'informeMarcario' as const,
    cta: 'Quiero el informe',
  },
  {
    num: '2',
    title: 'Registro de marca',
    lead: 'De la solicitud al título.',
    desc: 'Defino las clases, presento la solicitud y sigo el expediente hasta el final. Incluye la defensa ante oposiciones y el primer año de vigilancia.',
    origin: 'registro' as const,
    cta: 'Quiero registrar',
  },
]

export default function Empezamos() {
  return (
    <section id="como-empezamos" className="bg-white py-16 md:py-24" aria-labelledby="empezamos-titulo">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Reveal className="max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">Cómo empezamos</p>
          <h2 id="empezamos-titulo" className="font-display text-3xl font-bold leading-tight text-ink md:text-5xl">
            Dos pasos. Sin sorpresas.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-graphite">
            Cada caso se cotiza según su complejidad. Antes de empezar te envío una propuesta clara, con mis honorarios y las tasas del INAPI
            por separado.
          </p>
        </Reveal>

        <Reveal className="mt-10 grid gap-4 md:grid-cols-2">
          {pasos.map((p) => (
            <div key={p.num} className="card card-lift flex flex-col p-6 md:p-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-display text-lg font-bold text-white">
                {p.num}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink">{p.title}</h3>
              <p className="mt-1 font-semibold text-brand-deep">{p.lead}</p>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-graphite">{p.desc}</p>
              <WaButton
                origin={p.origin}
                className="btn-wa mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-brand-deep px-5 font-semibold text-brand-deep hover:bg-brand-deep hover:text-white"
              >
                {p.cta} →
              </WaButton>
            </div>
          ))}
        </Reveal>

        <p className="mt-5 text-[15px] text-graphite">
          Después del registro, puedes mantener la vigilancia de tu marca año a año.{' '}
          <WaButton origin="vigilanciaAnual" className="inline-flex min-h-12 items-center font-semibold text-brand-deep underline underline-offset-4">
            Pregúntame por la vigilancia anual
          </WaButton>
        </p>

        {/* Garantía: redacción aprobada por Alberto */}
        <Reveal className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-ink text-white shadow-[0_10px_28px_-18px_rgba(0,0,0,0.5)]">
          <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:p-10">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-brand/15 px-3 py-1 text-sm font-semibold text-brand-light">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                Garantía de segundo intento
              </p>
              <p className="mt-3 font-display text-2xl font-bold leading-snug md:text-3xl">
                Si el INAPI rechaza y volvemos a presentar, no pagas honorarios de nuevo.
              </p>
              <p className="mt-3 text-white/75">
                Las tasas del INAPI van aparte. Nadie puede garantizarte el registro: eso lo decide el INAPI. Lo que depende de mí, sí.
              </p>
            </div>
            <WaButton
              origin="garantia"
              className="btn-wa inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-semibold text-ink hover:bg-brand-light"
            >
              <WaIcon />
              Empecemos
            </WaButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
