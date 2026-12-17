import type { CSSProperties } from 'react'
import { clientLogos } from '@/lib/client-logos'

// Los 19 logos de clientes, sin sacar ni cambiar ninguno.
// Se dibujan como máscara (logos/mono/) para que todos tengan el mismo gris y peso visual; al hover pasan al azul de marca.
type Logo = (typeof clientLogos)[number]

const filas: Logo[][] = [clientLogos.slice(0, 10), clientLogos.slice(10)]

function LogoMark({ logo, hidden = false }: { logo: Logo; hidden?: boolean }) {
  const style = {
    '--w': logo.w,
    '--h': logo.h,
    '--src': `url(/images/logos/mono/${logo.file})`,
  } as CSSProperties
  return (
    <span
      role={hidden ? undefined : 'img'}
      aria-label={hidden ? undefined : logo.name}
      aria-hidden={hidden || undefined}
      title={hidden ? undefined : logo.name}
      className="logo-mask"
      style={style}
    />
  )
}

export default function ClientLogos() {
  return (
    <section className="border-y border-bone-line bg-white py-10 md:py-14" aria-labelledby="logos-titulo">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <p id="logos-titulo" className="mb-8 text-center font-mono text-xs uppercase tracking-[0.16em] text-brand-deep">
          Marcas que ya protegieron su nombre conmigo
        </p>
      </div>

      {/* Cinta continua: 2 filas en sentidos opuestos, se pausa al hover */}
      <div className="marquee space-y-6 motion-reduce:hidden md:space-y-8">
        {filas.map((fila, i) => (
          <div key={i} className="overflow-hidden">
            <ul className={`marquee-track ${i === 1 ? 'reverse' : ''}`} style={{ '--dur': i === 0 ? '52s' : '46s' } as CSSProperties}>
              {[...fila, ...fila].map((logo, j) => (
                <li key={`${logo.file}-${j}`} className="flex h-16 shrink-0 items-center px-6 md:px-9">
                  <LogoMark logo={logo} hidden={j >= fila.length} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Sin animación: grilla estática con los 19 */}
      <ul className="mx-auto hidden max-w-6xl grid-cols-3 place-items-center gap-x-6 gap-y-6 px-4 motion-reduce:grid sm:grid-cols-4 md:grid-cols-5 md:px-8 lg:grid-cols-7">
        {clientLogos.map((logo) => (
          <li key={logo.file} className="flex h-16 items-center">
            <LogoMark logo={logo} />
          </li>
        ))}
      </ul>
    </section>
  )
}
