import Image from 'next/image'
import { CONTACT_EMAIL, INSTAGRAM_URL } from '@/lib/contact'
import WaButton, { WaIcon } from './WaButton'

const links = [
  { href: '/#como-lo-resuelvo', label: 'Cómo lo resuelvo' },
  { href: '/#como-empezamos', label: 'Cómo empezamos' },
  { href: '/#faq', label: 'Preguntas' },
]

const contacto = 'inline-flex min-h-12 items-center gap-2.5 text-sm text-white/80 transition-colors hover:text-white'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink py-12 text-white max-md:pb-[calc(6rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-[1fr_auto_auto] md:items-start md:gap-14">
          <div>
            <a href="/" className="inline-flex items-center" aria-label="Lathrop Marcas, inicio">
              <Image src="/images/lathrop-logo-light.png" width={1183} height={264} className="h-8 w-auto" alt="Lathrop Marcas" />
            </a>
            <p className="mt-4 max-w-[36ch] text-sm text-white/60">Abogado especialista en marcas. Registro y defensa ante el INAPI.</p>
          </div>

          <nav aria-label="Secciones" className="flex flex-col">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-12 items-center text-sm text-white/70 transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>

          <ul aria-label="Contacto" className="flex flex-col">
            <li>
              <WaButton origin="footer" className={contacto}>
                <WaIcon />
                WhatsApp
              </WaButton>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={contacto}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                {CONTACT_EMAIL}
              </a>
            </li>
            {INSTAGRAM_URL && (
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={contacto}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
        <div className="space-y-1 pt-8 text-sm text-white/60">
          <p>© 2026 Lathrop Marcas. Todos los derechos reservados.</p>
          <p>Alberto Lathrop · Abogado · Propiedad Industrial · Registro y gestión ante el INAPI · Chile</p>
          <div className="flex flex-wrap gap-x-6">
            <a href="/privacidad" className="inline-flex min-h-12 items-center text-white/60 transition-colors hover:text-white">
              Política de Privacidad
            </a>
            <a href="/terminos" className="inline-flex min-h-12 items-center text-white/60 transition-colors hover:text-white">
              Términos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
