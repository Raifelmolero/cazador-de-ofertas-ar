// Productos de ticket alto con historial de precios propio (/precio/[slug]).
// Lo escribe el bot (update_seguimiento en bot/cazador_bot.py) y, a diferencia
// del catálogo del día, es persistente: la página sigue viva aunque el
// producto hoy no esté en oferta (hasta 60 días sin verlo).
import fs from 'fs'
import path from 'path'
import { CATEGORIAS, enCategoria, normalizar } from '@/lib/categorias'
import { seguidosManualesVivos } from '@/lib/seguidos-manuales'
import { conOficial } from '@/lib/links-oficiales'

export interface Seguido {
  id: string
  slug: string
  titulo: string
  url: string
  img: string | null
  precio_lista: number
  ultimo_visto: string
  relampago: boolean
  min: number
  min_ts: string
  desde: string
  serie: [string, number][]
  /** Ficha manual sin precio leído (serie vacía): no entra en listados ni cálculos, solo en /precio/[slug]. */
  sinPrecioRegistrado?: boolean
}

let cache: { items: Seguido[]; sinPrecio: Seguido[]; actualizado: string } | null = null

function leer() {
  if (cache) return cache
  let raw: { items: Record<string, Omit<Seguido, 'id'>>; actualizado?: string }
  try {
    // El bot escribe `matt_word=repo` en el JSON público; el sitio usa `web`.
    raw = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), 'data', 'seguimiento.json'), 'utf8').replaceAll('matt_word=repo', 'matt_word=web'),
    )
  } catch {
    raw = { items: {} }
  }
  const delBot = Object.entries(raw.items).map(([id, v]) => ({ id, ...v }))
  // Fichas confirmadas a mano que el bot no sigue (lib/seguidos-manuales.ts). Van primero para
  // que entren en las listas recortadas (p. ej. las 30 de «Historial de precios» de /categoria).
  const manuales = seguidosManualesVivos(raw.actualizado ?? '', new Set(delBot.map(s => s.id)))
  // Las sin precio quedan fuera de `items`: listados, feed, comparadores y relacionados asumen serie con datos.
  const oficial = (s: Seguido) => ({ ...s, url: conOficial(s.url) })
  const items = [...manuales.filter(s => !s.sinPrecioRegistrado), ...delBot].map(oficial)
  const sinPrecio = manuales.filter(s => s.sinPrecioRegistrado).map(oficial)
  cache = { items, sinPrecio, actualizado: raw.actualizado ?? '' }
  return cache
}

export const getSeguidos = () => leer().items
export const getSeguido = (slug: string) =>
  leer().items.find(s => s.slug === slug) ?? leer().sinPrecio.find(s => s.slug === slug)
/** Fichas manuales sin precio registrado (sitemap y prerender). */
export const getSeguidosSinPrecio = () => leer().sinPrecio

/**
 * Mercado Libre repite el mismo título en publicaciones de distintos vendedores
 * del mismo producto. Agrupamos por título normalizado y elegimos una página
 * principal (la de más historial; empate: menor mínimo, luego slug). Las demás
 * siguen existiendo pero apuntan su canonical a la principal y salen del
 * sitemap y de los listados/links internos.
 */
let principales: Map<string, Seguido> | null = null
function mapaPrincipal() {
  if (principales) return principales
  const grupos = new Map<string, Seguido[]>()
  for (const s of leer().items) {
    const k = normalizar(s.titulo).replace(/\s+/g, ' ').trim()
    grupos.set(k, [...(grupos.get(k) ?? []), s])
  }
  principales = new Map()
  for (const g of grupos.values()) {
    const p = [...g].sort(
      (a, b) => b.serie.length - a.serie.length || a.min - b.min || a.slug.localeCompare(b.slug),
    )[0]
    for (const s of g) principales.set(s.id, p)
  }
  return principales
}
/** Página principal (canónica) del producto; es el mismo seguido si no tiene duplicados. */
export const principalDe = (s: Seguido) => mapaPrincipal().get(s.id) ?? s
export const esPrincipal = (s: Seguido) => principalDe(s).id === s.id
/** Seguidos sin duplicados: para sitemap, listados y links internos. */
export const getSeguidosPrincipales = () => getSeguidos().filter(esPrincipal)
export const actualizadoSeguimiento = () => leer().actualizado

export function precioActual(s: Seguido) {
  // Sin serie no hay precio: 0 (nunca se muestra; la ficha mira `sinPrecioRegistrado`).
  return s.serie[s.serie.length - 1]?.[1] ?? 0
}

/** ¿Hoy está en oferta? (lo vimos en la última corrida del bot) */
// `>=`: fichas confirmadas a mano en ML vivo (seguidos-manuales / correcciones) pueden ser más nuevas que la última corrida del bot.
export const vigente = (s: Seguido) => s.ultimo_visto >= actualizadoSeguimiento()

/** Categoría del sitio a la que pertenece (misma regla de keywords que /categoria). */
export function categoriaDeSeguido(s: Seguido) {
  return CATEGORIAS.find(c => enCategoria(c, s.titulo))
}

export function seguidosDeCategoria(slug: string) {
  return getSeguidosPrincipales().filter(s => categoriaDeSeguido(s)?.slug === slug)
}

let porId: Map<string, Seguido> | null = null
/** Seguido por id_ml (serie y mínimo para el badge y el mini gráfico de las tarjetas). */
export function seguidoPorId(id: string): Seguido | undefined {
  porId ??= new Map(getSeguidos().map(s => [s.id, s]))
  return porId.get(id)
}

/** Todos los slugs de ficha que el sitio puede abrir (con precio y sin precio). */
export function slugsSeguidos(): Set<string> {
  return new Set([...getSeguidos(), ...getSeguidosSinPrecio()].map(s => s.slug))
}

/** Mapa id_ml → slug para enlazar desde tarjetas y tablas. */
export function slugPorId(): Record<string, string> {
  return Object.fromEntries(getSeguidos().map(s => [s.id, principalDe(s).slug]))
}
