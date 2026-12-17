import LeadForm from './LeadForm'
import WaButton, { WaIcon } from './WaButton'

export default function CTAFinal() {
  return (
    <section id="contacto" className="grid-lines-dark bg-ink py-16 text-white md:py-24" aria-labelledby="cierre-titulo">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:px-8">
        <div className="md:pt-6">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-light">Hablemos</p>
          <h2 id="cierre-titulo" className="font-display text-4xl font-bold leading-[1.08] md:text-6xl">
            Escríbeme y te digo qué necesita tu marca.
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg text-white/75">
            La primera conversación es sin compromiso. Me cuentas tu caso y te digo, claro y directo, cuál es el siguiente paso.
          </p>
          <WaButton
            origin="cierre"
            className="btn-wa mt-8 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-lg bg-white px-8 text-lg font-semibold text-ink shadow-[0_16px_36px_-16px_rgba(255,255,255,0.45)] hover:bg-brand-light"
          >
            <WaIcon />
            Escríbeme MARCA
          </WaButton>
          <p className="mt-3 text-sm text-white/70">Respuesta dentro de 24 h hábiles.</p>
        </div>

        <div className="rounded-2xl bg-white p-6 text-ink shadow-xl md:p-8">
          <h3 className="font-display text-xl font-bold">¿No usas WhatsApp?</h3>
          <p className="mb-5 mt-1 text-[15px] text-graphite">Déjame tus datos y te escribo yo.</p>
          <LeadForm />
        </div>
      </div>
    </section>
  )
}
