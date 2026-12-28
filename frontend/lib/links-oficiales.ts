// Links de afiliado generados en Mercado Libre (generador oficial de Afiliados), copiados sin editar. Solo cuentan los
// links que sale del generador: los armados a mano con matt_word/matt_tool pueden no pagar comisión (Afiliados ML, 19/12/2026).
import datos from '@/data/links-oficiales.json'
import manuales from '@/data/links-manuales.json'
import { paginaML as paginaMLArmada } from '@/lib/afiliado'

const RE_OFICIAL = /^https:\/\/meli\.la\/[A-Za-z0-9]{4,20}$/
const RE_ID = /MLA[U]?\d{5,14}/

const MAPA: Record<string, string> = Object.fromEntries(
  [
    ...Object.entries((datos as { links: Record<string, string> }).links),
    // Los generados a mano (28/12) van últimos: pisan a cualquier link anterior del mismo producto.
    ...(manuales as { productos: { id: string; link: string }[] }).productos.map(p => [p.id, p.link] as [string, string]),
  ].filter(([id, l]) => /^MLA[U]?\d{5,14}$/.test(id) && RE_OFICIAL.test(l)),
)

/** Id de publicación (MLA… / MLAU…) dentro de una URL de Mercado Libre, o null. */
export function idDeUrlML(url: string): string | null {
  const m = RE_ID.exec(url)
  return m ? m[0] : null
}

/** Link oficial del generador para esa URL de producto, o null si todavía no hay. */
export function linkOficial(url: string): string | null {
  const id = idDeUrlML(url)
  return id ? MAPA[id] ?? null : null
}

/** Link de compra de un producto de ML: el del generador oficial si ya existe (etiqueta «web»), y si no el armado de siempre
 *  (paginaML con matt_word/matt_tool). Usar este en tarjetas de producto; paginaML pelado queda para promos y cupones. */
export function paginaProducto(url: string, etiqueta = 'web'): string {
  if (etiqueta === 'web') {
    const oficial = linkOficial(url)
    if (oficial) return oficial
  }
  return paginaMLArmada(url, etiqueta)
}

/** Para tarjetas que ya traen la URL armada: el link del generador si existe, y si no la URL tal cual. */
export function conOficial(url: string): string {
  return linkOficial(url) ?? url
}
