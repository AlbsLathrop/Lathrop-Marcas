import type { ReactNode } from 'react'

// Piezas compartidas por /privacidad y /terminos.

export function LegalPage({ title, version, children }: { title: string; version: ReactNode; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 md:px-8 md:py-28">
      <h1 className="font-display text-4xl font-bold text-ink md:text-5xl">{title}</h1>
      <p className="mt-4 text-sm text-graphite">{version}</p>
      <div className="mt-10 space-y-10 text-base leading-relaxed text-graphite">{children}</div>
    </div>
  )
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-3">
      <h2 className="font-display text-2xl font-bold text-ink">{title}</h2>
      {children}
    </section>
  )
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="ml-5 list-disc space-y-2">{children}</ul>
}

// Dato pendiente que Alberto debe completar antes de publicar. Se ve resaltado a propósito.
export function Completar({ children }: { children: ReactNode }) {
  return <mark className="rounded bg-amber-100 px-1 font-medium text-amber-900">[COMPLETAR: {children}]</mark>
}
