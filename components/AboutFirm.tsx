import Image from 'next/image'
import { PHOTOS } from '@/lib/photos'
import Reveal from './Reveal'
import WaButton, { WaIcon } from './WaButton'

export default function AboutFirm() {
  return (
    <section className="bg-bone py-16 md:py-24" aria-labelledby="sobre-mi-titulo">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8">
        <div className="relative mx-auto w-full max-w-[340px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#E2E3E4] shadow-[0_30px_60px_-30px_rgba(11,26,47,0.45)]">
            <Image
              src={PHOTOS.sobreMi.src}
              alt="Alberto Lathrop, abogado especialista en marcas"
              fill
              sizes="(min-width: 768px) 340px, 90vw"
              className="object-cover"
              style={{ objectPosition: PHOTOS.sobreMi.focus }}
            />
          </div>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">Sobre mí</p>
          <h2 id="sobre-mi-titulo" className="font-display text-3xl font-bold leading-tight text-ink md:text-5xl">
            Tu caso lo llevo yo, de principio a fin.
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-graphite">
            <p>
              Soy Alberto Lathrop, abogado especialista en marcas. Asesoro marcas desde 2022 y llevo cada caso personalmente: lo analizo, lo
              presento y lo defiendo.
            </p>
            <p>
              Los estudios grandes te asignan a un junior. Los trámites masivos le dedican poco tiempo a tu caso. Yo hago esto para que una
              pyme tenga el mismo cuidado con su marca que una empresa grande.
            </p>
          </div>
          <blockquote className="mt-6 border-l-2 border-brand pl-5">
            <p className="text-lg italic text-ink">«Registrar una marca sin estrategia de clases es como firmar un contrato sin leerlo.»</p>
          </blockquote>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-bone-line pt-6">
            <div>
              <dt className="text-xs text-graphite">Asesorando marcas</dt>
              <dd className="font-display text-xl font-bold text-ink">desde 2022</dd>
            </div>
            <div>
              <dt className="text-xs text-graphite">Marcas asesoradas</dt>
              <dd className="font-display text-xl font-bold text-ink">+300</dd>
            </div>
            <div>
              <dt className="text-xs text-graphite">Google · 17 reseñas</dt>
              <dd className="font-display text-xl font-bold text-ink">4.8/5</dd>
            </div>
          </dl>
          <WaButton
            origin="sobreMi"
            className="btn-wa mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 font-semibold text-white hover:bg-brand-darker"
          >
            <WaIcon />
            Escríbeme
          </WaButton>
        </div>
      </Reveal>
    </section>
  )
}
