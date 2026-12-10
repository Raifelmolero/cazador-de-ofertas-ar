// Regalos caros de Navidad (pedido del 27/11/2026): bloques destacados de notebooks, celulares y TV
// en /regalos-navidad y /regalos-navidad/[presupuesto]. Solo ofertas que ya están en los datos del
// repo (getOfertas vía ofertasDeCategoria: precio visto hace DIAS_VIGENCIA días o menos); nada
// inventado. Ticket alto = desde TICKET_ALTO_DESDE, el mismo umbral que usa el resto del sitio.
// 30/11: sin marcas excluidas (esMarcaExcluida) y con las marcas que más dejan primero (PREFERIDAS).
import { getCategoria, normalizar, ofertasDeCategoria } from '@/lib/categorias'
import { esMarcaExcluida } from '@/lib/prioridades'
import type { ProductWithMargins } from '@/lib/productos'
import { TICKET_ALTO_DESDE } from '@/lib/ticketalto'
import { MARCAS_EXCLUIDAS_CTA } from '@/lib/cta-destacados'

/** Notebooks de regalo: hasta acá van primero; desde NOTEBOOK_CARA_DESDE van al final de la lista. */
export const NOTEBOOK_REGALO_HASTA = 3_000_000
export const NOTEBOOK_CARA_DESDE = 9_000_000

export interface BloqueTicketAlto {
  id: string
  titulo: string
  emoji: string
  /** página del rubro que sigue viva todo el año */
  href: string
  total: number
  productos: ProductWithMargins[]
}

/** `preferidas`: marcas que más plata dejan (pedido 30/11). Van primero si hay alguna vigente; si no,
 *  el bloque sigue con lo que haya (nunca se fabrica un producto). Vivobook ya cae en esMarcaExcluida. */
export const RUBROS_TICKET_ALTO = [
  { id: 'notebooks', categoria: 'notebooks', titulo: 'Notebooks', emoji: '💻', href: '/categoria/notebooks', preferidas: /\b(gigabyte|aorus|acer|lenovo|asus)\b/ },
  { id: 'celulares', categoria: 'celulares', titulo: 'Celulares', emoji: '📱', href: '/categoria/celulares', preferidas: /\biphone\b|\bgalaxy (s\d{2}|z ?(fold|flip))/ },
  { id: 'smart-tv', categoria: 'smart-tv', titulo: 'Smart TV', emoji: '📺', href: '/categoria/smart-tv', preferidas: /\bnoblex\b/ },
] as const

/** Bloques de ticket alto en el rango [min, max) de precio: marcas preferidas primero y, dentro de
 *  cada grupo, de mayor a menor precio. Sin marcas excluidas. Un producto no se repite entre bloques.
 *  Los bloques sin productos se devuelven con total 0. */
export function bloquesTicketAlto(por = 4, min = 0, max = Infinity): BloqueTicketAlto[] {
  const vistos = new Set<string>()
  const desde = Math.max(min, TICKET_ALTO_DESDE)
  return RUBROS_TICKET_ALTO.map(r => {
    const c = getCategoria(r.categoria)
    // El mismo modelo publicado por varios vendedores (mismo título): una sola tarjeta, la más barata.
    const porTitulo = new Map<string, ProductWithMargins>()
    for (const p of c ? ofertasDeCategoria(c) : []) {
      if (p.precio_actual < desde || p.precio_actual >= max || vistos.has(p.id_ml) || esMarcaExcluida(p.titulo) || MARCAS_EXCLUIDAS_CTA.test(p.titulo)) continue
      const t = p.titulo.trim().toLowerCase()
      const otro = porTitulo.get(t)
      if (!otro || p.precio_actual < otro.precio_actual) porTitulo.set(t, p)
    }
    const pref = (p: ProductWithMargins) => (r.preferidas.test(normalizar(p.titulo)) ? 0 : 1)
    // 9/12: en notebooks, las de menos de 3 millones (regalo que se vende) van arriba de las de 9 millones o más.
    const tramo = (p: ProductWithMargins) => (r.id !== 'notebooks' ? 0 : p.precio_actual < NOTEBOOK_REGALO_HASTA ? 0 : p.precio_actual < NOTEBOOK_CARA_DESDE ? 1 : 2)
    const todos = [...porTitulo.values()].sort((a, b) => tramo(a) - tramo(b) || pref(a) - pref(b) || b.precio_actual - a.precio_actual)
    for (const p of todos) vistos.add(p.id_ml)
    return { id: r.id, titulo: r.titulo, emoji: r.emoji, href: r.href, total: todos.length, productos: todos.slice(0, por) }
  })
}
