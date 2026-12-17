'use client'

import { useEffect, useState } from 'react'
import WaButton, { WaIcon } from './WaButton'

// Móvil: barra fija abajo. Escritorio: burbuja flotante.
// Ambas aparecen solo cuando el botón del hero ya salió de la pantalla hacia arriba.
export default function StickyWhatsApp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = document.getElementById('hero-cta')
    if (!target) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 }
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const hidden = 'pointer-events-none translate-y-4 opacity-0 invisible'
  const shown = 'translate-y-0 opacity-100 visible'
  const base = 'transition-[transform,opacity,visibility] duration-300 motion-reduce:transition-none'

  return (
    <>
      <div
        aria-hidden={!visible}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-bone-line bg-white/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden ${base} ${visible ? shown : hidden}`}
      >
        <WaButton
          origin="barraMovil"
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-deep text-base font-semibold text-white active:bg-brand-darker"
        >
          <WaIcon />
          Escríbeme MARCA
        </WaButton>
      </div>
      <div
        aria-hidden={!visible}
        className={`fixed bottom-6 right-6 z-40 hidden md:block ${base} ${visible ? shown : hidden}`}
      >
        <WaButton
          origin="flotante"
          ariaLabel="Escríbeme por WhatsApp"
          className="btn-wa flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_12px_30px_-10px_rgba(11,26,47,0.6)] ring-2 ring-white/70 hover:bg-brand-deep"
        >
          <WaIcon className="h-6 w-6" />
        </WaButton>
      </div>
    </>
  )
}
