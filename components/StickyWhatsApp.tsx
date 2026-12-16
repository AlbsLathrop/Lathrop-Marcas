import WaButton, { WaIcon } from './WaButton'

// Móvil: barra fija abajo. Escritorio: botón flotante discreto.
export default function StickyWhatsApp() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-bone-line bg-white/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
        <WaButton
          origin="barraMovil"
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-ink text-base font-semibold text-white active:bg-azure-deep"
        >
          <WaIcon />
          Escríbeme MARCA
        </WaButton>
      </div>
      <WaButton
        origin="flotante"
        ariaLabel="Escríbeme por WhatsApp"
        className="btn-wa fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-azure-deep text-white shadow-[0_12px_30px_-10px_rgba(11,26,47,0.6)] ring-2 ring-white/70 hover:bg-ink md:flex"
      >
        <WaIcon className="h-6 w-6" />
      </WaButton>
    </>
  )
}
