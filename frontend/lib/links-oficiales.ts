// Links de afiliado generados en Mercado Libre (generador oficial de Afiliados), copiados sin editar. Solo cuentan los
// links que sale del generador: los armados a mano con matt_word/matt_tool pueden no pagar comisión (Afiliados ML, 19/12/2026).
import datos from '@/data/links-oficiales.json'
import { esLinkGenerado, LINK_GENERICO } from '@/lib/afiliado'

const RE_OFICIAL = /^https:\/\/meli\.la\/[A-Za-z0-9]{4,20}$/
const RE_ID = /MLA[U]?-?\d{5,14}/

const MAPA: Record<string, string> = Object.fromEntries(
  Object.entries((datos as { links: Record<string, string> }).links).filter(([id, l]) => /^MLA[U]?\d{5,14}$/.test(id) && RE_OFICIAL.test(l)),
)

/** Productos que el generador rechaza (pausado, sin oferta, reacondicionado…): link oficial a la búsqueda de su nombre. */
const REEMPLAZOS: Record<string, string> = Object.fromEntries(
  Object.entries((datos as { reemplazos?: Record<string, string> }).reemplazos ?? {}).filter(([, l]) => RE_OFICIAL.test(l)),
)

/** Id de publicación (MLA… / MLAU…) dentro de una URL de Mercado Libre, o null. */
export function idDeUrlML(url: string): string | null {
  const m = RE_ID.exec(url)
  return m ? m[0].replace('-', '') : null
}

/** Link directo del generador para esa URL de producto, o null si no hay (un link ya generado vale tal cual). */
export function linkOficial(url: string): string | null {
  if (esLinkGenerado(url)) return url
  const id = idDeUrlML(url)
  return id ? MAPA[id] ?? null : null
}

/** Cualquier URL de Mercado Libre → link del generador: el del producto, su reemplazo o el genérico.
 *  Nunca devuelve un link armado a mano. Lo que no es de ML pasa igual. */
export function conOficial(url: string): string {
  if (!/^https?:\/\/(www|articulo|listado)\.mercadolibre\.com\.ar\//.test(url)) return url
  const id = idDeUrlML(url)
  return (id && (MAPA[id] ?? REEMPLAZOS[id])) || LINK_GENERICO
}

/** Devuelve una copia de los datos con toda URL de Mercado Libre cambiada por su link oficial. */
export function oficializar<T>(dato: T): T {
  if (typeof dato === 'string') return conOficial(dato) as T
  if (Array.isArray(dato)) return dato.map(oficializar) as T
  if (dato && typeof dato === 'object') return Object.fromEntries(Object.entries(dato).map(([k, v]) => [k, oficializar(v)])) as T
  return dato
}

/** Link de compra de un producto de ML (nombre usado por las tarjetas). */
export function paginaProducto(url: string, _etiqueta = 'web'): string {
  return conOficial(url)
}
