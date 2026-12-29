import type { Metadata } from 'next'
import BuscadorMarcas from '@/components/BuscadorMarcas'

export const metadata: Metadata = {
  title: 'Buscador de marcas · Lathrop Marcas',
  description: 'Escribe tu marca y a qué te dedicas: en segundos ves si hay marcas parecidas en INAPI y el nivel de riesgo en las clases de tu rubro.',
  alternates: { canonical: '/buscador' },
  openGraph: {
    title: '¿Hay marcas parecidas a la tuya? · Lathrop Marcas',
    description: 'Revisa en segundos el nivel de riesgo de tu marca en la base de INAPI.',
    url: 'https://lathropmarcas.cl/buscador',
    type: 'website',
    locale: 'es_CL',
    images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: 'Lathrop Marcas' }],
  },
}

const PUNTOS = [
  'Revisa la base completa de marcas de INAPI.',
  'Elige las clases de tu rubro con inteligencia artificial.',
  'Te muestra el nivel de riesgo y cuántas marcas parecidas hay.',
]

export default function Buscador() {
  return (
    <section className="halo-azul relative overflow-hidden bg-bone">
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 pb-16 pt-8 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:px-8 md:pb-24 md:pt-16">
        <div className="font-sans">
          <p className="entrada entrada-1 mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">Buscador de marcas · INAPI</p>
          <h1 className="entrada entrada-1 text-[2rem] font-bold leading-[1.08] tracking-tight text-[#0E1329] md:text-5xl">
            ¿Hay marcas parecidas <span className="text-brand">a la tuya</span>?
          </h1>
          <p className="entrada entrada-2 mt-4 text-lg text-graphite">
            Escribe tu marca y a qué te dedicas. En segundos ves el nivel de riesgo en las clases de tu rubro.
          </p>
          <ul className="mt-6 space-y-2.5">
            {PUNTOS.map((p, i) => (
              <li key={p} className={`entrada entrada-${i + 3} flex items-start gap-2.5 text-[15px] text-[#0E1329]`}>
                <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
          <p className="entrada entrada-6 mt-6 text-sm text-graphite">
            Es una búsqueda automática y básica. Para saber con certeza si conviene registrar, qué marcas te pueden complicar y cómo
            evitarlas, está el Informe Marcario, que reviso yo, Alberto Lathrop, abogado especialista en marcas.
          </p>
        </div>
        <div className="entrada entrada-2">
          <BuscadorMarcas />
        </div>
      </div>
    </section>
  )
}
