import Image from 'next/image'
import WaButton, { WaIcon } from './WaButton'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-bone-line/70 bg-bone/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 md:px-8">
        <a href="/" className="flex items-center" aria-label="Lathrop Marcas, inicio">
          <Image
            src="/images/lathrop-logo.png"
            width={1183}
            height={264}
            priority
            className="h-7 w-auto md:h-8"
            alt="Lathrop Marcas"
          />
        </a>

        <WaButton
          origin="navbar"
          className="btn-wa inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-deep px-4 text-sm font-semibold text-white hover:bg-brand-darker md:px-5 md:text-base"
        >
          <WaIcon className="h-4 w-4" />
          Escríbeme MARCA
        </WaButton>
      </div>
    </nav>
  )
}
