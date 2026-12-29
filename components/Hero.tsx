import Image from 'next/image'
import { PHOTOS } from '@/lib/photos'
import HeroMarkea from './HeroMarkea'
import CountUp from './CountUp'
import WaButton, { WaIcon } from './WaButton'

const Stars = () => (
  <span className="tracking-[0.12em] text-[#B7862F]" aria-hidden="true">
    ★★★★★
  </span>
)

export default function Hero() {
  const foto = PHOTOS.hero
  return (
    <section className="halo-azul relative overflow-hidden bg-bone">
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-12 pt-6 md:grid-cols-[1.15fr_0.85fr] md:gap-14 lg:grid-cols-[1.3fr_0.7fr] md:px-8 md:pb-24 md:pt-16">
        <div>
          {/* Móvil: foto real pequeña junto al nombre */}
          <div className="mb-5 flex items-center gap-3 md:hidden">
            <Image
              src={foto.src}
              alt="Alberto Lathrop"
              width={96}
              height={96}
              sizes="48px"
              className="h-12 w-12 rounded-full object-cover ring-2 ring-white"
              style={{ objectPosition: foto.focus }}
            />
            <p className="text-sm leading-tight text-graphite">
              <b className="block font-semibold text-ink">Alberto Lathrop</b>
              Abogado especialista en marcas
            </p>
          </div>

          <p className="entrada entrada-1 mb-5 hidden font-mono text-xs uppercase tracking-[0.16em] text-brand-deep md:block">
            Abogado especialista en marcas · Chile
          </p>

          {/* Escritorio (lg+): 2 líneas parejas, "Otro puede registrar tu marca / y dejarte sin ella." El móvil no cambia. */}
          <h1 className="entrada entrada-1 font-display text-[2.35rem] font-bold leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[clamp(2.2rem,3.9vw,2.85rem)] lg:[text-wrap:balance]">
            Otro puede registrar tu marca <br className="hidden lg:block" />y{' '}
            <span className="relative inline-block whitespace-nowrap">
              dejarte sin ella
              <svg
                viewBox="0 0 220 10"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="underline-draw absolute -bottom-2 left-0 h-2.5 w-full"
              >
                <path d="M2 6 C 55 2, 165 2, 218 5" stroke="#1980F6" strokeWidth="3.5" fill="none" pathLength="1" strokeLinecap="round" />
              </svg>
              <span>.</span>
            </span>
          </h1>

          <p className="entrada entrada-2 mt-6 max-w-[34ch] text-lg leading-relaxed text-graphite md:text-xl">
            Yo reviso, presento y defiendo tu marca ante el INAPI. Tú sigues vendiendo.
          </p>

          <p className="entrada entrada-3 mt-4 text-base font-semibold text-brand-deep md:text-lg">Usarla no te hace dueño. Registrarla, sí.</p>

          <div className="entrada entrada-4 mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            {/* id usado por StickyWhatsApp para saber cuándo mostrar la barra/burbuja */}
            <div id="hero-cta" className="flex flex-col sm:block sm:shrink-0">
              <WaButton
                origin="hero"
                className="btn-wa inline-flex min-h-14 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-brand-deep px-7 text-lg font-semibold text-white shadow-[0_12px_28px_-12px_rgba(19,102,214,0.6)] hover:bg-brand-darker"
              >
                <WaIcon />
                Escríbeme MARCA
              </WaButton>
            </div>
            <p className="text-sm leading-snug text-graphite">
              Sin compromiso. Te digo qué necesita tu marca.
              <span className="block text-graphite/80">Respuesta dentro de 24 h hábiles.</span>
            </p>
          </div>

          {/* Prueba social, visible sin hacer scroll */}
          <ul className="entrada entrada-5 mt-8 grid grid-cols-[0.9fr_0.9fr_1.2fr] gap-3 border-t border-bone-line pt-5 text-sm text-graphite md:max-w-xl">
            <li>
              <a href="https://maps.app.goo.gl/5JEzPc6exAVvHPUTA" target="_blank" rel="noopener noreferrer" className="group block rounded-md">
                <span className="block font-display text-xl font-bold text-ink md:text-2xl">4.8/5</span>
                <Stars />
                <span className="block text-xs group-hover:text-ink">Google · 17 reseñas</span>
              </a>
            </li>
            <li>
              <span className="block font-display text-xl font-bold text-ink md:text-2xl">+<CountUp to={300} from={240} /></span>
              <span className="block text-xs leading-snug">marcas asesoradas</span>
            </li>
            <li>
              <a href="#tecnologia" className="group block rounded-md">
                <span className="block font-display text-lg font-bold leading-tight text-ink group-hover:text-brand-deep md:text-xl">
                  Software propio · <span className="whitespace-nowrap">Markea <span aria-hidden="true" className="text-brand">↓</span></span>
                </span>
                <span className="mt-0.5 block text-xs text-graphite group-hover:text-ink">Ver cómo funciona</span>
              </a>
            </li>
          </ul>

          {/* Móvil: la tarjeta de Markea va bajo los stats */}
          <HeroMarkea className="mx-auto mt-8 w-full max-w-[300px] md:hidden" />
        </div>

        {/* Escritorio: retrato + tarjeta de Markea encima */}
        <div className="entrada entrada-3 relative hidden md:block">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-2xl bg-ink shadow-[0_30px_60px_-30px_rgba(11,26,47,0.6)]">
            <Image
              src={foto.src}
              alt="Alberto Lathrop, abogado especialista en marcas"
              fill
              priority
              sizes="(min-width: 768px) 340px, 1px"
              className="object-cover"
              style={{ objectPosition: foto.focus }}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent px-6 pb-5 pt-16 text-right text-white">
              <p className="font-display text-lg font-bold">Alberto Lathrop</p>
              <p className="text-xs text-white/80">Abogado especialista en marcas</p>
            </div>
          </div>
          <HeroMarkea className="absolute -left-12 bottom-4 w-[200px] lg:-left-20 lg:w-[190px]" />
        </div>
      </div>
    </section>
  )
}
