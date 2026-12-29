'use client'

import { useEffect, useRef, useState } from 'react'
import { getFirstTouch } from '@/lib/attribution'
import { WaIcon } from './WaButton'
import {
  buscar,
  similaresTexto,
  textoResultado,
  textoWa,
  waUrl,
  avisarClic,
  type ErrorBuscador,
  type Resultado,
  type Riesgo,
} from '@/lib/buscador'

type FbqWindow = Window & { fbq?: (...args: unknown[]) => void }
type Paso = 'marca' | 'datos' | 'cargando' | 'resultado' | 'error'

const NIVEL_BARRAS: Record<Riesgo, number> = { bajo: 1, medio: 2, alto: 3 }
const AVISO = 'Búsqueda automática en la base de INAPI. No es asesoría legal ni reemplaza el Informe Marcario.'

function Medidor({ riesgo, chico = false }: { riesgo: Riesgo; chico?: boolean }) {
  const n = NIVEL_BARRAS[riesgo]
  return (
    <span className={`inline-flex items-end gap-1 ${chico ? 'h-3' : 'h-6'}`} aria-hidden="true">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`medidor-barra ${chico ? 'w-1.5' : 'w-2.5'} rounded-sm ${i <= n ? 'bg-brand' : 'bg-bone-line'}`}
          style={{ height: `${(chico ? 5 : 9) + i * (chico ? 2 : 5)}px`, animationDelay: `${(chico ? 350 : 150) + i * 110}ms` }}
        />
      ))}
    </span>
  )
}

// Mientras busca: tres pasos que avanzan solos (la búsqueda real toma unos 3 a 5 segundos).
const PASOS_BUSQUEDA = ['Elegimos las clases de tu rubro', 'Revisamos la base de marcas de INAPI', 'Calculamos el nivel de riesgo']
function BusquedaEnCurso({ marca }: { marca: string }) {
  const [paso, setPaso] = useState(0)
  useEffect(() => {
    const t1 = setTimeout(() => setPaso(1), 1300)
    const t2 = setTimeout(() => setPaso(2), 2800)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])
  return (
    <div className="card escaneo p-6 md:p-8" role="status" aria-live="polite">
      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-deep">Buscando &quot;{marca}&quot;</p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-bone-line">
        <div className="barra-busqueda h-full w-full rounded-full bg-brand" />
      </div>
      <ul className="mt-5 space-y-3">
        {PASOS_BUSQUEDA.map((t, i) => (
          <li key={t} className={`paso-busqueda flex items-center gap-3 text-sm text-[#0E1329] ${i < paso ? 'listo' : i === paso ? 'activo' : ''}`}>
            {i < paso ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-brand" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            ) : i === paso ? (
              <span className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-bone-line border-t-brand motion-reduce:animate-none" aria-hidden="true" />
            ) : (
              <span className="h-5 w-5 shrink-0 rounded-full border-2 border-bone-line" aria-hidden="true" />
            )}
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs text-graphite">Toma unos segundos.</p>
    </div>
  )
}

const campo = 'w-full rounded-lg border bg-white px-4 py-3 min-h-12 text-base text-[#0E1329] placeholder-graphite/60 form-field'
const etiqueta = 'mb-1 block text-sm font-medium text-[#0E1329]'

export default function BuscadorMarcas() {
  const [paso, setPaso] = useState<Paso>('marca')
  const [f, setF] = useState({ marca: '', rubro: '', nombre: '', telefono: '', email: '', sitio_web: '' })
  const [consentimiento, setConsentimiento] = useState(false)
  const [errores, setErrores] = useState<Record<string, string>>({})
  const [resultado, setResultado] = useState<Resultado | null>(null)
  const [fallo, setFallo] = useState<ErrorBuscador | null>(null)
  const leadContado = useRef(false)
  const arriba = useRef<HTMLDivElement>(null)

  const cambiar = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setF((p) => ({ ...p, [name]: value }))
    if (errores[name]) setErrores((p) => ({ ...p, [name]: '' }))
  }
  const subir = () => arriba.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const continuar = (e: React.FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (f.marca.trim().length < 2) er.marca = 'Escribe el nombre de tu marca.'
    if (f.rubro.trim().length < 4) er.rubro = 'Cuéntanos en pocas palabras a qué se dedica.'
    setErrores(er)
    if (!Object.keys(er).length) { setPaso('datos'); subir() }
  }

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (f.nombre.trim().length < 2) er.nombre = 'Escribe tu nombre.'
    if (f.telefono.replace(/\D/g, '').length < 8) er.telefono = 'Escribe tu WhatsApp, por ejemplo +56 9 1234 5678.'
    if (!consentimiento) er.consentimiento = 'Necesitamos tu autorización para guardar tus datos y mostrarte el resultado.'
    setErrores(er)
    if (Object.keys(er).length) return
    setPaso('cargando'); subir()
    const r = await buscar({ ...f, consentimiento, ...getFirstTouch() })
    if (r.ok) {
      setResultado(r); setFallo(null); setPaso('resultado')
    } else if (r.codigo === 'datos' || r.codigo === 'rubro') {
      setErrores(r.errores || {})
      setPaso(r.errores && (r.errores.marca || r.errores.rubro) ? 'marca' : 'datos')
      if (!r.errores) setFallo(r)
    } else {
      setFallo(r); setPaso('error')
    }
    // El lead quedó guardado en Markea (resultado, o falla después del guardado): se cuenta una vez para Meta.
    const guardado = r.ok || ['ia', 'servicio', 'rubro'].includes(r.codigo)
    if (guardado && !leadContado.current) {
      leadContado.current = true
      const w = window as FbqWindow
      if (typeof w.fbq === 'function') w.fbq('track', 'Lead', { content_name: 'buscador' })
    }
    subir()
  }

  const otraBusqueda = () => {
    setF((p) => ({ ...p, marca: '', rubro: '' }))
    setResultado(null); setFallo(null); setErrores({}); setPaso('marca'); subir()
  }

  const Falla = ({ k }: { k: string }) => (errores[k] ? <p className="mt-1 text-xs text-red-700">{errores[k]}</p> : null)
  const borde = (k: string) => (errores[k] ? 'border-red-500' : 'border-slate-200')

  return (
    <div ref={arriba} className="scroll-mt-24">
      {/* Paso 1: la marca */}
      {paso === 'marca' && (
        <form onSubmit={continuar} className="card borde-vivo space-y-4 p-5 md:p-7" noValidate>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-deep">Paso 1 de 2 · Tu marca</p>
          <div>
            <label htmlFor="b-marca" className={etiqueta}>Nombre de tu marca</label>
            <input id="b-marca" name="marca" value={f.marca} onChange={cambiar} maxLength={60} autoComplete="off"
              placeholder="Ej: Luna Austral" className={`${campo} ${borde('marca')}`} />
            <Falla k="marca" />
          </div>
          <div>
            <label htmlFor="b-rubro" className={etiqueta}>¿A qué se dedica?</label>
            <textarea id="b-rubro" name="rubro" value={f.rubro} onChange={cambiar} maxLength={300} rows={3}
              placeholder="Ej: vendo ropa de niños por Instagram y en ferias" className={`${campo} ${borde('rubro')} resize-none`} />
            <Falla k="rubro" />
            <p className="mt-1 text-xs text-graphite">Con esto elegimos las clases de INAPI en las que hay que buscar.</p>
          </div>
          <button type="submit" className="w-full min-h-12 rounded-lg bg-brand-deep px-4 font-semibold text-white hover:bg-brand-darker">
            Continuar
          </button>
        </form>
      )}

      {/* Paso 2: los datos, antes del resultado */}
      {paso === 'datos' && (
        <form onSubmit={enviar} className="card borde-vivo space-y-4 p-5 md:p-7" noValidate>
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-deep">Paso 2 de 2 · Tus datos</p>
            <button type="button" onClick={() => setPaso('marca')} className="text-sm text-brand-deep underline underline-offset-2">Volver</button>
          </div>
          <p className="text-sm text-graphite">
            Buscaremos <b className="text-[#0E1329]">&quot;{f.marca.trim()}&quot;</b>. Déjanos tus datos para ver el resultado.
          </p>
          <div>
            <label htmlFor="b-nombre" className={etiqueta}>Tu nombre</label>
            <input id="b-nombre" name="nombre" value={f.nombre} onChange={cambiar} maxLength={80} autoComplete="given-name"
              placeholder="Tu nombre" className={`${campo} ${borde('nombre')}`} />
            <Falla k="nombre" />
          </div>
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex-1">
              <label htmlFor="b-tel" className={etiqueta}>WhatsApp</label>
              <input id="b-tel" name="telefono" type="tel" inputMode="tel" value={f.telefono} onChange={cambiar} maxLength={20}
                autoComplete="tel" placeholder="+56 9 1234 5678" className={`${campo} ${borde('telefono')}`} />
              <Falla k="telefono" />
            </div>
            <div className="flex-1">
              <label htmlFor="b-email" className={etiqueta}>Correo <span className="font-normal text-graphite">(opcional)</span></label>
              <input id="b-email" name="email" type="email" value={f.email} onChange={cambiar} maxLength={200} autoComplete="email"
                placeholder="tu@correo.cl" className={`${campo} ${borde('email')}`} />
              <Falla k="email" />
            </div>
          </div>
          {/* Trampa para bots: una persona no la ve ni la llena */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="b-web">Sitio web</label>
            <input id="b-web" name="sitio_web" tabIndex={-1} autoComplete="off" value={f.sitio_web} onChange={cambiar} />
          </div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-graphite">
            <input type="checkbox" checked={consentimiento} onChange={(e) => { setConsentimiento(e.target.checked); setErrores((p) => ({ ...p, consentimiento: '' })) }}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#1366D6]" />
            <span>
              Autorizo a Lathrop Marcas a guardar mis datos para mostrarme el resultado y escribirme por WhatsApp o correo sobre mi marca.
              Puedo pedir que no me escriban más cuando quiera. <a href="/privacidad" target="_blank" className="text-brand-deep underline underline-offset-2">Política de privacidad</a>.
            </span>
          </label>
          <Falla k="consentimiento" />
          {fallo && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{fallo.error}</p>}
          <button type="submit" className="w-full min-h-12 rounded-lg bg-brand-deep px-4 font-semibold text-white hover:bg-brand-darker">
            Ver mi resultado
          </button>
          <p className="text-xs text-graphite">Puedes hacer hasta 3 búsquedas con tu número. {AVISO}</p>
        </form>
      )}

      {paso === 'cargando' && (
        <BusquedaEnCurso marca={f.marca.trim()} />
      )}

      {paso === 'resultado' && resultado && <VistaResultado r={resultado} onOtra={otraBusqueda} />}

      {paso === 'error' && fallo && (
        <div className="card space-y-4 p-6 text-center md:p-8" role="alert">
          <p className="font-semibold text-[#0E1329]">{fallo.error}</p>
          <a href={waUrl(fallo.codigo === 'limite_numero' ? textoWa.otra(f.marca.trim()) : textoWa.error(f.marca.trim()))} target="_blank" rel="noopener noreferrer"
            className="btn-wa inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-deep px-5 font-semibold text-white hover:bg-brand-darker">
            <WaIcon className="h-5 w-5" /> Escribir por WhatsApp
          </a>
          {!['limite_numero', 'limite_ip', 'tope'].includes(fallo.codigo) && (
            <div><button type="button" onClick={() => setPaso('datos')} className="text-sm text-brand-deep underline underline-offset-2">Intentar de nuevo</button></div>
          )}
        </div>
      )}
    </div>
  )
}

function VistaResultado({ r, onOtra }: { r: Resultado; onOtra: () => void }) {
  const t = textoResultado(r)
  const informePrimero = r.riesgo !== 'bajo'
  const clic = (boton: 'informe' | 'registro') => {
    avisarClic(r.ref, boton)
  }
  const btnPrimario = 'btn-wa inline-flex w-full min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-deep px-4 font-semibold text-white hover:bg-brand-darker'
  const btnSecundario = 'btn-wa inline-flex w-full min-h-12 items-center justify-center gap-2 rounded-lg border border-brand-deep bg-white px-4 font-semibold text-brand-deep hover:bg-bone'
  const informe = (
    <div className="rounded-xl border border-bone-line bg-white p-5">
      <p className="font-semibold text-[#0E1329]">Informe Marcario</p>
      <p className="mt-1 text-sm text-graphite">Te digo con claridad si conviene registrar, qué marcas te pueden complicar y cómo ajustar el nombre o las clases.</p>
      <a href={waUrl(textoWa.informe(r.marca, r.riesgo))} target="_blank" rel="noopener noreferrer" onClick={() => clic('informe')} data-sin-lead className={`mt-4 ${informePrimero ? btnPrimario : btnSecundario}`}>
        <WaIcon className="h-5 w-5" /> Pedir mi Informe
      </a>
    </div>
  )
  const registro = (
    <div className="rounded-xl border border-bone-line bg-white p-5">
      <p className="font-semibold text-[#0E1329]">Registro de marca</p>
      <p className="mt-1 text-sm text-graphite">Si ya lo tienes claro, presento la solicitud ante INAPI y la sigo hasta que tu marca quede registrada.</p>
      <a href={waUrl(textoWa.registro(r.marca))} target="_blank" rel="noopener noreferrer" onClick={() => clic('registro')} data-sin-lead className={`mt-4 ${informePrimero ? btnSecundario : btnPrimario}`}>
        <WaIcon className="h-5 w-5" /> Iniciar el registro
      </a>
    </div>
  )
  return (
    <div className="space-y-5" aria-live="polite">
      <div className="card aparece p-6 md:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-deep">Resultado para &quot;{r.marca}&quot;</p>
        <div className="mt-3 flex items-center gap-3">
          <Medidor riesgo={r.riesgo} />
          <h2 className="text-2xl font-bold text-[#0E1329] md:text-3xl">{t.titulo}</h2>
        </div>
        <p className="mt-3 text-base text-[#0E1329]">{t.bajada}</p>
        <p className="mt-2 text-sm text-graphite">{t.detalle}</p>

        <ul className="mt-5 divide-y divide-bone-line border-y border-bone-line">
          {r.clases.map((c, i) => (
            <li key={c.clase} className="aparece flex items-start justify-between gap-4 py-3" style={{ animationDelay: `${250 + i * 120}ms` }}>
              <div>
                <p className="text-sm font-semibold text-[#0E1329]">Clase {c.clase} · {c.nombre}</p>
                {c.motivo && <p className="text-xs text-graphite">{c.motivo}</p>}
              </div>
              <div className="shrink-0 text-right">
                <p className="flex items-center justify-end gap-1.5 text-xs font-semibold capitalize text-[#0E1329]"><Medidor riesgo={c.nivel} chico /> {c.nivel}</p>
                <p className="text-xs text-graphite">{c.similares ? `${similaresTexto(c.similares)} parecida${c.similares === 1 ? '' : 's'}` : 'sin parecidas'}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-graphite">{AVISO} No muestra las marcas encontradas ni revisa logos: ese análisis va en el Informe.</p>
      </div>

      <div className="aparece" style={{ animationDelay: '600ms' }}>
        <p className="mb-3 font-semibold text-[#0E1329]">¿Qué sigue?</p>
        <div className="grid gap-4 md:grid-cols-2">
          {informePrimero ? <>{informe}{registro}</> : <>{registro}{informe}</>}
        </div>
      </div>

      <p className="text-center text-sm text-graphite">
        {r.restantes > 0 ? (
          <button type="button" onClick={onOtra} className="text-brand-deep underline underline-offset-2">
            Buscar otra marca (te queda{r.restantes === 1 ? '' : 'n'} {r.restantes})
          </button>
        ) : (
          'Ya usaste las 3 búsquedas de este número. Para revisar otra marca, escríbenos por WhatsApp.'
        )}
      </p>
    </div>
  )
}
