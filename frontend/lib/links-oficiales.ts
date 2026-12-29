// Solo los links que Raifel genera A MANO (data/links-manuales.json). data/links-oficiales.json (hechos por script)
// ya no se usa en la web (28/12/2026).
import manuales from '@/data/links-manuales.json'
import { esLinkGenerado, SIN_LINK } from '@/lib/afiliado'

const MAPA: Record<string, string> = Object.fromEntries(
  (manuales as { productos: { id: string; link: string }[] }).productos
    .filter(p => /^MLA[U]?\d{5,14}$/.test(p.id) && esLinkGenerado(p.link))
    .map(p => [p.id, p.link]),
)

/** Id de publicación (MLA… / MLAU…) dentro de una URL de Mercado Libre, o null. */
export function idDeUrlML(url: string): string | null {
  const m = /MLA[U]?-?\d{5,14}/.exec(url)
  return m ? m[0].replace('-', '') : null
}

/** Link a mano para esa URL de producto, o null si no hay. */
export function linkOficial(url: string): string | null {
  if (esLinkGenerado(url)) return url
  const id = idDeUrlML(url)
  return id ? MAPA[id] ?? null : null
}

/** URL de Mercado Libre → link a mano, o SIN_LINK (sin botón). Lo que no es de ML pasa igual. */
export function conOficial(url: string): string {
  if (!/^https?:\/\/([a-z]+\.)?mercadolibre\.com(\.ar)?\//.test(url)) return url
  return linkOficial(url) ?? SIN_LINK
}

/** Link de compra de un producto de ML (nombre usado por las tarjetas). */
export function paginaProducto(url: string, _etiqueta = 'web'): string {
  return conOficial(url)
}

/** Primero los que tienen link de compra (mismo orden entre sí); sin link la tarjeta no se puede tocar. */
export function conLinkPrimero<T extends { url_producto: string }>(lista: T[]): T[] {
  const con = lista.filter(o => linkOficial(o.url_producto))
  return [...con, ...lista.filter(o => !linkOficial(o.url_producto))]
}
