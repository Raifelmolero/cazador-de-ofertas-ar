import { normalizar } from '@/lib/categorias'
import fs from 'fs'
import path from 'path'
import { CARGO_REFERENCIA, costoFijo, netoML } from '@/lib/costosml'
import { precioVencido } from '@/lib/frescura'
import { conOficial, linkOficial } from '@/lib/links-oficiales'

export interface ProductWithMargins {
  id_ml: string
  titulo: string
  categoria_principal: string
  precio_actual: number
  precio_anterior?: number
  descuento_pct?: number
  minimo_historico?: boolean
  relampago?: boolean
  prioridad?: number
  precio_minimo_registrado?: number | null
  seguimiento_desde?: string | null
  /** fecha (YYYY-MM-DD) en que se vio el precio; solo ofertas cargadas a mano */
  precio_visto?: string
  /** vendedor = tienda oficial de la marca (solo TV verificadas; undefined = sin dato) */
  tienda_oficial?: boolean
  moneda: string
  ventas_estimadas: number | string | null
  url_producto: string
  url_imagen: string | null
  comision_clasica_pct: number
  comision_premium_pct: number
  retencion_iibb_pct: number
  costo_envio_base_ars: number
  margen_neto_clasico_ars: number
  margen_neto_premium_ars: number
}

function leerData(nombre: string) {
  // El bot escribe `matt_word=repo` en el JSON público; el sitio usa `web`.
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data', nombre), 'utf8').replaceAll('matt_word=repo', 'matt_word=web'))
}

/** Lote de catálogo cargado aparte (verano/Navidad, 1/12): se mezcla con el del bot sin reescribirlo. */
const LOTES_EXTRA = ['verano-navidad-0112.json', 'precios-1112.json']

function leerCatalogo() {
  const base = leerData('productos_rentables.json')
  const lotes = LOTES_EXTRA.filter(n => fs.existsSync(path.join(process.cwd(), 'data', n)))
  if (!lotes.length) return base
  const items: ProductWithMargins[] = [...base.items]
  const pos = new Map(items.map((p, i) => [p.id_ml, i]))
  for (const n of lotes) {
    for (const p of leerData(n).items as ProductWithMargins[]) {
      const i = pos.get(p.id_ml)
      // Mismo id en los dos: gana el precio visto más nuevo (empate: el lote, que es el reconfirmado).
      if (i === undefined) pos.set(p.id_ml, items.push(p) - 1)
      else if ((p.precio_visto ?? '') >= (items[i].precio_visto ?? '')) items[i] = p
    }
  }
  return { ...base, items }
}

/** El catálogo con cada link de compra ya pasado al link a mano (o sin botón). */
function readJson() {
  const c = leerCatalogo()
  return { ...c, items: (c.items as ProductWithMargins[]).map(p => ({ ...p, url_producto: conOficial(p.url_producto) })) }
}

// Los márgenes se recalculan acá con los costos oficiales de ML (lib/costosml)
// en vez de confiar en los que escribió el bot: así el sitio no depende de que
// haya corrido una versión nueva del bot. "Margen" = lo que deposita ML (sin
// restar el costo del producto, que cada vendedor pone en la calculadora).
// costo_envio_base_ars pasa a ser el costo fijo por unidad (< $33.000).
function conCostosML(p: ProductWithMargins): ProductWithMargins {
  const fijo = costoFijo(p.precio_actual)
  return {
    ...p,
    comision_clasica_pct: CARGO_REFERENCIA / 100,
    comision_premium_pct: (CARGO_REFERENCIA + 13.4) / 100,
    retencion_iibb_pct: 0,
    costo_envio_base_ars: fijo,
    margen_neto_clasico_ars: netoML(p.precio_actual),
    margen_neto_premium_ars: netoML(p.precio_actual, CARGO_REFERENCIA + 13.4),
  }
}

/** Solo los campos que usan ProductsGrid/ProductCard (la home de calculadoraml
 *  mandaba los ~420 productos completos al cliente: 1,3 MB de HTML). */
export type ProductoLight = Pick<
  ProductWithMargins,
  'id_ml' | 'titulo' | 'precio_actual' | 'margen_neto_clasico_ars' | 'minimo_historico' | 'relampago' | 'url_imagen' | 'url_producto'
>

export const aLight = (p: ProductWithMargins): ProductoLight => ({
  id_ml: p.id_ml,
  titulo: p.titulo,
  precio_actual: p.precio_actual,
  margen_neto_clasico_ars: p.margen_neto_clasico_ars,
  minimo_historico: p.minimo_historico,
  relampago: p.relampago,
  url_imagen: p.url_imagen,
  url_producto: p.url_producto,
})

// Cache por proceso: el build arma miles de páginas y cada una leía, parseaba y
// ordenaba de nuevo el JSON entero (~8.000 productos). Los datos no cambian
// dentro de un deploy.
let cache: ProductWithMargins[] | null = null
let porId: Map<string, ProductWithMargins> | null = null

export function getProductos(): ProductWithMargins[] {
  if (!cache) {
    const items = (readJson().items as ProductWithMargins[]).map(conCostosML)
    cache = items.sort((a, b) => b.margen_neto_clasico_ars - a.margen_neto_clasico_ars)
  }
  return cache
}

/**
 * Fichas de /calculadora/[id]: solo las 200 de más margen, prerenderizadas.
 * 18/11/2026: las ~8.000 que se armaban a pedido (casi todo bots) eran el 71 %
 * de las escrituras ISR de Vercel y la calculadora vende $0. Los links internos
 * (home, índice, «precio parecido») salen solo de esta lista: ninguno da 404.
 */
export const FICHAS_CALC = 200
export function getProductosCalc(): ProductWithMargins[] {
  return getProductos().slice(0, FICHAS_CALC)
}

export function getProductoById(id: string): ProductWithMargins | undefined {
  porId ??= new Map(getProductos().map(p => [p.id_ml, p]))
  return porId.get(id)
}

// Ofertas para compradores (/hoy): primero las de mayor ganancia esperada
// (ticket × comisión, calculada por el bot), después por % OFF.
// Sin las ofertas vencidas: más de DIAS_VIGENCIA días desde que se vio el precio (lib/frescura).
// El bot ya las poda al escribir el JSON, pero entre corridas y el deploy agrupado el sitio puede
// quedar con precios más viejos que eso: una oferta vencida no se muestra en ninguna página.
export function getOfertas(): ProductWithMargins[] {
  const items = (readJson().items as ProductWithMargins[]).filter(o => !precioVencido(o.precio_visto))
  return items.sort(
    (a, b) =>
      conBoton(b) - conBoton(a) ||
      (b.prioridad ?? 0) - (a.prioridad ?? 0) ||
      Number(b.minimo_historico ?? false) - Number(a.minimo_historico ?? false) ||
      (b.descuento_pct ?? 0) - (a.descuento_pct ?? 0)
  )
}

/** 1 si tiene link de compra propio: sin link la tarjeta no lleva botón, así que va después (1/1/2027). */
const conBoton = (o: ProductWithMargins) => Number(linkOficial(o.url_producto) !== null)

/**
 * Solo las ofertas vencidas (más de DIAS_VIGENCIA días desde que se vio el precio), más recientes primero.
 * Único uso: completar /mejor/[slug] hasta 3 equipos con el último precio conocido (decisión 16/11).
 * Ninguna otra página las muestra.
 */
export function getOfertasVencidas(): ProductWithMargins[] {
  return (readJson().items as ProductWithMargins[])
    .filter(o => precioVencido(o.precio_visto))
    .sort((a, b) => String(b.precio_visto).localeCompare(String(a.precio_visto)))
}

export function getScrapedAt(): Date {
  return new Date(readJson().metadata.scraped_at)
}

/**
 * Mismo título de ML en varias publicaciones (distintos vendedores): la ficha
 * principal es la más barata (empate: id). Las demás ponen su canonical ahí y
 * no reciben links de vecinas.
 */
let principalPorId: Map<string, ProductWithMargins> | null = null
export function fichaPrincipal(p: ProductWithMargins): ProductWithMargins {
  if (!principalPorId) {
    const clave = (x: ProductWithMargins) => normalizar(x.titulo).replace(/\s+/g, ' ').trim()
    const mejor = new Map<string, ProductWithMargins>()
    const todos = getProductosCalc()
    for (const x of todos) {
      const m = mejor.get(clave(x))
      if (!m || x.precio_actual < m.precio_actual || (x.precio_actual === m.precio_actual && x.id_ml < m.id_ml)) mejor.set(clave(x), x)
    }
    principalPorId = new Map(todos.map(x => [x.id_ml, mejor.get(clave(x))!]))
  }
  return principalPorId.get(p.id_ml) ?? p
}

/** Fichas de /calculadora ordenadas por precio (orden estable: precio, id), sin duplicados. */
export function getFichasPorPrecio(): ProductWithMargins[] {
  return getProductosCalc().filter(p => fichaPrincipal(p).id_ml === p.id_ml).sort((a, b) => a.precio_actual - b.precio_actual || a.id_ml.localeCompare(b.id_ml))
}

/** Vecinos fijos en el orden por precio (circular): n/2 más baratos y n/2 más
 *  caros. Así cada ficha recibe links de sus vecinas y ninguna queda huérfana. */
export function fichasParecidas(id: string, n = 6): ProductWithMargins[] {
  const lista = getFichasPorPrecio()
  const i = lista.findIndex(p => p.id_ml === id)
  if (i < 0 || lista.length < 2) return []
  const out: ProductWithMargins[] = []
  for (let k = 1; out.length < Math.min(n, lista.length - 1); k++) {
    out.push(lista[(i - k + lista.length) % lista.length])
    if (out.length < Math.min(n, lista.length - 1)) out.push(lista[(i + k) % lista.length])
  }
  return out.sort((a, b) => a.precio_actual - b.precio_actual)
}
