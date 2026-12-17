import { faqData } from '@/lib/faq-data'
import Reveal from './Reveal'
import WaButton, { WaIcon } from './WaButton'

export default function FAQ() {
  return (
    <section id="faq" className="bg-white py-16 md:py-24" aria-labelledby="faq-titulo">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8">
        <Reveal className="md:sticky md:top-28 md:self-start">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">Preguntas frecuentes</p>
          <h2 id="faq-titulo" className="font-display text-3xl font-bold leading-tight text-ink md:text-5xl">
            Lo que me preguntan antes de escribirme.
          </h2>
          <p className="mt-5 text-lg text-graphite">¿Tu duda no está acá? Escríbeme y te respondo yo.</p>
          <WaButton
            origin="faq"
            className="btn-wa mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 font-semibold text-white hover:bg-brand-darker"
          >
            <WaIcon />
            Tengo una duda
          </WaButton>
        </Reveal>

        <div className="divide-y divide-bone-line border-y border-bone-line">
          {faqData.map((faq) => (
            <details key={faq.question} className="faq-item group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left">
                <span className="text-base font-semibold text-ink md:text-lg">{faq.question}</span>
                <span className="faq-plus flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-bone-line text-xl leading-none text-brand-deep group-open:border-brand">
                  +
                </span>
              </summary>
              <p className="pb-5 pr-10 text-[15px] leading-relaxed text-graphite md:text-base">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
