import Reveal from './Reveal'

// Sección "¿Es para ti?": el cliente se califica solo antes de ver la oferta.
// Textos aprobados por Alberto (21 dic 2026).
const si = [
  'Ya vendes con tu marca o tienes fecha para lanzar.',
  'Estás invirtiendo en tu nombre: web, packaging, publicidad o local.',
  'Prefieres que un abogado haga todo el trámite por ti.',
  'Quieres saber si tu marca se puede registrar antes de pagar el registro.',
  'Valoras que te digan cuando no vale la pena presentar.',
]

const no = ['Solo buscas el precio más bajo.', 'Todavía no tienes negocio ni fecha para lanzar.']

const Check = () => (
  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 flex-none text-brand-deep" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

const Cross = () => (
  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 flex-none text-graphite" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 7l10 10M17 7L7 17" />
  </svg>
)

export default function ParaTi() {
  return (
    <section id="es-para-ti" className="bg-white py-16 md:py-24" aria-labelledby="para-ti-titulo">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Reveal className="max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">Para quién es</p>
          <h2 id="para-ti-titulo" className="font-display text-3xl font-bold leading-tight text-ink md:text-5xl">
            ¿Es para ti?
          </h2>
        </Reveal>

        <Reveal className="mt-10 grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <div className="card p-6 md:p-8">
            <h3 className="font-display text-xl font-bold text-ink">Te va a gustar trabajar conmigo si…</h3>
            <ul className="mt-5 space-y-3">
              {si.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                  <Check />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6 md:p-8">
            <h3 className="font-display text-xl font-bold text-ink">Probablemente no soy para ti si…</h3>
            <ul className="mt-5 space-y-3">
              {no.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-graphite">
                  <Cross />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
