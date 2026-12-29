'use client'

import { useState } from 'react'

// Pirámide de las historias destacadas de LM ("Por qué registrar · 2/9").
// La marca registrada es la base: si la pierdes, se cae todo lo que está encima.
const PISOS = ['MKT', 'Ads', 'Ventas', 'Posicionamiento', 'Inventario', 'Servicios y productos']
// Ancho de cada piso, de arriba hacia abajo (la base va al 100 %).
const ANCHOS = ['42%', '50%', '58%', '66%', '74%', '82%']

export default function Piramide() {
  const [sinBase, setSinBase] = useState(false)

  return (
    <figure className="mx-auto w-full max-w-[440px]">
      <ol className="flex flex-col items-center gap-2" aria-label="Lo que se apoya en tu marca registrada">
        {PISOS.map((piso, i) => (
          <li
            key={piso}
            style={{ width: ANCHOS[i], transitionDelay: sinBase ? `${(PISOS.length - i) * 50}ms` : '0ms' }}
            className={`piramide-piso rounded-lg border px-3 py-2.5 text-center text-sm font-semibold md:text-[15px] ${
              sinBase ? 'piramide-cae border-white/10 text-white/35' : 'border-white/25 bg-white/[0.04] text-white'
            }`}
          >
            {piso}
          </li>
        ))}
        <li
          className={`w-full rounded-lg px-3 py-3 text-center font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors md:text-sm ${
            sinBase ? 'border border-dashed border-white/30 bg-transparent text-white/50' : 'bg-brand text-white'
          }`}
        >
          {sinBase ? 'Marca sin registrar' : 'Tu marca registrada'}
        </li>
      </ol>
      <figcaption className="mt-6 text-center">
        <p className="font-display text-xl font-bold leading-snug md:text-2xl">
          Si pierdes la base,
          <br />
          <span className="text-brand-light">todo lo demás se cae.</span>
        </p>
        <button
          type="button"
          aria-pressed={sinBase}
          onClick={() => setSinBase((v) => !v)}
          className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-white/20 px-4 text-sm font-semibold text-white/80 transition-colors hover:border-brand-light hover:text-white"
        >
          {sinBase ? 'Volver a poner la base' : 'Ver qué pasa sin registro'}
        </button>
      </figcaption>
    </figure>
  )
}
