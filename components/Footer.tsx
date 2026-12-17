import Image from 'next/image'

const links = [
  { href: '#como-lo-resuelvo', label: 'Cómo lo resuelvo' },
  { href: '#como-empezamos', label: 'Cómo empezamos' },
  { href: '#faq', label: 'Preguntas' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink py-12 text-white max-md:pb-[calc(6rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
          <a href="/" className="flex items-center" aria-label="Lathrop Marcas, inicio">
            <Image src="/images/lathrop-logo-light.png" width={1183} height={264} className="h-8 w-auto" alt="Lathrop Marcas" />
          </a>
          <nav className="flex flex-wrap gap-x-6 gap-y-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-12 items-center text-sm text-white/70 transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="space-y-1 pt-8 text-sm text-white/60">
          <p>© 2026 Lathrop Marcas. Todos los derechos reservados.</p>
          <p>Alberto Lathrop · Abogado · Propiedad Industrial · Registro y gestión ante el INAPI · Chile</p>
          <a href="/privacidad" className="inline-flex min-h-12 items-center text-white/60 transition-colors hover:text-white">
            Política de Privacidad
          </a>
        </div>
      </div>
    </footer>
  )
}
