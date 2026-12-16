import Image from 'next/image'

// Los 19 logos de clientes. Todos visibles en cada vista (grilla, sin carrusel).
const logos = [
  { name: 'D Joyas', file: 'djoyas.png', w: 415 },
  { name: 'StartHunt', file: 'starthunt.png', w: 120 },
  { name: 'Mac Golf', file: 'macgolf.png', w: 285 },
  { name: 'PKI', file: 'pki.png', w: 280 },
  { name: 'Cherry Boom', file: 'cherryboom.png', w: 132 },
  { name: 'La Raya', file: 'laraya.png', w: 109 },
  { name: 'Tierras de San Clemente', file: 'tierrasdesanclemente.png', w: 569 },
  { name: 'Tutum', file: 'tutum.png', w: 72 },
  { name: 'Casa Torreón', file: 'casatorreon.png', w: 240 },
  { name: 'Ruta Outdoor', file: 'rutaoutdoor.png', w: 319 },
  { name: 'BAGZ', file: 'bagz.png', w: 386 },
  { name: '572', file: '572.png', w: 217 },
  { name: 'Rocas del Tabo', file: 'rocasdeltabo.png', w: 278 },
  { name: 'Mirador del Tabo', file: 'miradordeltabo.png', w: 208 },
  { name: 'Pre Senior', file: 'presenior.png', w: 307 },
  { name: 'Identiglass', file: 'identiglass.png', w: 275 },
  { name: 'Sour and Soul', file: 'sourandsoul.png', w: 685 },
  { name: 'Tierra Magna', file: 'tierramagna.png', w: 120 },
  { name: 'Time 2 Clean', file: 'time2clean.png', w: 156 },
]

export default function ClientLogos() {
  return (
    <section className="border-y border-bone-line bg-white py-10 md:py-14" aria-labelledby="logos-titulo">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <p id="logos-titulo" className="mb-7 text-center font-mono text-xs uppercase tracking-[0.16em] text-azure-deep">
          Marcas que ya protegieron su nombre conmigo
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5 md:gap-x-10 md:gap-y-7">
          {logos.map((logo) => (
            <li key={logo.file} className="flex h-9 items-center md:h-11">
              <Image
                src={`/images/logos/${logo.file}`}
                alt={logo.name}
                width={logo.w}
                height={120}
                sizes="160px"
                className="logo-gray h-full w-auto max-w-[120px] object-contain md:max-w-[150px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
