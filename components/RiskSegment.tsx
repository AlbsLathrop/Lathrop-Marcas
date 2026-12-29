'use client'

import { useState } from 'react'

type Item = { title: string; description: string }

const SEGMENTOS: Record<'productos' | 'servicios', { label: string; items: Item[] }> = {
  productos: {
    label: 'Vendo productos',
    items: [
      { title: 'Sin Tienda Oficial en Mercado Libre', description: 'Mercado Libre puede pedirte el registro de la marca para abrir Tienda Oficial. Sin él, ese canal se te cierra.' },
      { title: 'Inventario y packaging en riesgo', description: 'Etiquetas, envases y stock con un nombre que todavía no tienes protegido.' },
    ],
  },
  servicios: {
    label: 'Ofrezco servicios',
    items: [
      { title: 'Otro abre con tu mismo nombre', description: 'Y se cuelga de la reputación que te costó años construir.' },
      { title: 'Tu nombre está en todas partes', description: 'Letrero, uniformes, boletas, contratos y redes. Cambiarlo es rehacer todo eso.' },
    ],
  },
}

type Clave = keyof typeof SEGMENTOS

export default function RiskSegment() {
  const [activo, setActivo] = useState<Clave>('productos')

  return (
    <div>
      <div role="group" aria-label="Elige tu tipo de negocio" className="inline-flex rounded-xl border border-white/15 bg-white/[0.04] p-1">
        {(Object.keys(SEGMENTOS) as Clave[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={activo === k}
            onClick={() => setActivo(k)}
            className={`min-h-12 rounded-lg px-4 text-sm font-semibold transition-colors md:px-6 md:text-base ${
              activo === k ? 'bg-white text-ink' : 'text-white/75 hover:text-white'
            }`}
          >
            {SEGMENTOS[k].label}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2" aria-live="polite">
        {SEGMENTOS[activo].items.map((r) => (
          <div key={r.title} className="card-dark card-lift p-6">
            <h4 className="font-display text-lg font-bold leading-snug text-white">{r.title}</h4>
            <p className="mt-1.5 text-[15px] leading-relaxed text-white/75">{r.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
