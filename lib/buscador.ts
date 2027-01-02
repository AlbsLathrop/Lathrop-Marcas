// Buscador público (/buscador): textos, enlaces de WhatsApp y llamada al endpoint de Markea.
// El endpoint vive en Markea (https://markea-mauve.vercel.app/api/buscador): ahí están la base de INAPI, la IA y los límites.
import { WHATSAPP_NUMBER } from '@/lib/contact'

export const BUSCADOR_API = process.env.NEXT_PUBLIC_BUSCADOR_API || 'https://markea-mauve.vercel.app/api/buscador'

export type Riesgo = 'bajo' | 'medio' | 'alto'
export interface ClaseResultado { clase: number; nombre: string; motivo: string; similares: number; nivel: Riesgo }
export interface Resultado { ok: true; marca: string; riesgo: Riesgo; similares: number; clases: ClaseResultado[]; restantes: number; ref?: string | null }
export interface ErrorBuscador { ok: false; codigo: string; error: string; errores?: Record<string, string> }

// La marca va entre comillas: ALBS lee "MARCA <código>" (p. ej. MARCA V01) como código de anuncio, y una marca como "Vo2" lo confundiría.
// Estos textos son variables (llevan la marca), así que no son parte de los 17 textos fijos de lib/contact.ts.
// Etapa de la marca: pregunta opcional del resultado. Califica al lead y viaja en el mensaje de WhatsApp, que ALBS lee.
export type Etapa = 'vende' | 'pronto' | 'idea'
export const ETAPAS: { id: Etapa; texto: string; enMensaje: string }[] = [
  { id: 'vende', texto: 'Ya vendo con ella', enMensaje: 'Ya vendo con esta marca.' },
  { id: 'pronto', texto: 'La lanzo pronto', enMensaje: 'La voy a lanzar pronto.' },
  { id: 'idea', texto: 'Es una idea por ahora', enMensaje: 'Por ahora es una idea.' },
]
const frase = (etapa?: Etapa | null) => {
  const e = ETAPAS.find((x) => x.id === etapa)
  return e ? ` ${e.enMensaje}` : ''
}

export const textoWa = {
  informe: (marca: string, riesgo?: Riesgo, etapa?: Etapa | null) =>
    `Hola Alberto, usé el buscador con mi marca "${marca}"${riesgo ? ` y me salió riesgo ${riesgo}` : ''}.${frase(etapa)} Quiero pedir el Informe.`,
  registro: (marca: string, etapa?: Etapa | null) => `Hola Alberto, usé el buscador con mi marca "${marca}".${frase(etapa)} Quiero iniciar el registro.`,
  error: (marca: string) =>
    marca ? `Hola Alberto, quise usar el buscador con mi marca "${marca}" y no me funcionó. ¿Me ayudas a revisarla?` : 'Hola Alberto, quise usar el buscador de marcas y no me funcionó. ¿Me ayudas?',
  otra: (marca: string) => `Hola Alberto, ya usé el buscador y quiero revisar otra marca: "${marca}".`,
}
export const waUrl = (texto: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`

export const TOPE_MOSTRADO = 30
export const similaresTexto = (n: number) => (n >= TOPE_MOSTRADO ? `${TOPE_MOSTRADO} o más` : String(n))
const marcas = (n: number) => (n === 1 ? 'marca vigente parecida' : 'marcas vigentes parecidas')

// Textos del resultado. Nunca dicen "disponible" ni nombran las marcas parecidas: ese detalle es del Informe.
export function textoResultado(r: Resultado) {
  const n = r.similares
  if (r.riesgo === 'alto') {
    return {
      titulo: 'Riesgo alto',
      bajada: `La búsqueda encontró ${similaresTexto(n)} ${marcas(n)} a "${r.marca}" en las clases de tu rubro, y al menos una muy cercana.`,
      detalle: 'Así como está, registrarla podría terminar en una oposición o en un rechazo de INAPI.',
    }
  }
  if (r.riesgo === 'medio') {
    return {
      titulo: 'Riesgo medio',
      bajada: `La búsqueda encontró ${similaresTexto(n)} ${marcas(n)} a "${r.marca}" en las clases de tu rubro.`,
      detalle: 'No es un no, pero hay que mirarlas con cuidado antes de presentar: un parecido en el nombre o en el rubro puede bastar para que alguien se oponga.',
    }
  }
  return {
    titulo: 'Riesgo bajo',
    bajada: `En esta búsqueda automática no aparecieron marcas vigentes muy parecidas a "${r.marca}" en las clases revisadas.`,
    detalle: 'Es una buena señal, pero no es una garantía: la búsqueda no revisa logos, marcas en otras clases relacionadas ni el detalle de cada producto. Eso lo cubre el Informe.',
  }
}

// Qué conviene hacer, según el riesgo y (si la contestó) la etapa. Nunca promete resultado ni dice "disponible".
export function recomendacion(riesgo: Riesgo, etapa?: Etapa | null): string {
  if (riesgo === 'alto') {
    if (etapa === 'vende') return 'Si ya vendes con este nombre, lo urgente es saber si alguien te puede pedir que lo dejes de usar y qué opciones tienes. Empieza por el Informe.'
    if (etapa) return 'Es el mejor momento para revisarlo: antes de invertir en logo, envases y publicidad con un nombre que te pueden objetar. Empieza por el Informe.'
    return 'Con un riesgo alto, presentar la solicitud sin revisar puede costarte tasas y meses de trámite. Empieza por el Informe.'
  }
  if (riesgo === 'medio') {
    if (etapa === 'vende') return 'Si ya vendes con ella, conviene saber pronto si esas marcas te pueden complicar y cómo protegerte. Empieza por el Informe.'
    return 'Antes de presentar, el Informe te dice si conviene hacerlo así o ajustar el nombre o las clases.'
  }
  if (etapa === 'vende') return 'Si ya vendes con ella, registrarla pronto te protege de que otra persona la inscriba antes que tú.'
  return 'Puedes confirmar con el Informe antes de invertir, o pasar directo al registro si ya lo tienes claro.'
}

export async function buscar(datos: Record<string, unknown>): Promise<Resultado | ErrorBuscador> {
  let r: Response
  try {
    r = await fetch(BUSCADOR_API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) })
  } catch {
    return { ok: false, codigo: 'red', error: 'No pudimos conectarnos. Revisa tu internet o escríbenos por WhatsApp.' }
  }
  let j: unknown = null
  try { j = await r.json() } catch { j = null }
  const o = (j && typeof j === 'object' ? j : {}) as { ok?: boolean; riesgo?: string; codigo?: string; error?: string; errores?: Record<string, string> }
  if (r.ok && o.ok === true && o.riesgo) return o as unknown as Resultado
  return {
    ok: false,
    codigo: String(o.codigo || 'servicio'),
    error: String(o.error || 'No pudimos terminar la búsqueda. Escríbenos por WhatsApp y la vemos contigo.'),
    errores: o.errores,
  }
}

// Avisa a Markea qué botón apretó la persona (Informe o Registro). text/plain + keepalive: no pide permiso CORS
// y sigue aunque la pestaña se vaya a WhatsApp. Si falla, no pasa nada.
export function avisarClic(ref: string | null | undefined, boton: 'informe' | 'registro') {
  if (!ref) return
  try {
    fetch(BUSCADOR_API, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ accion: 'clic', ref, boton }) }).catch(() => {})
  } catch { /* nada */ }
}
