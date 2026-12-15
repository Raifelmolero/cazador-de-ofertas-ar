// Bloque «Regalo destacado» de arriba de la portada (/hoy), pedido de Raifel del 15/12: mucha gente entra a la portada
// y casi nadie llega a los productos caros. Toma el producto de data/lo-mas-vendido.json (foto, título, link, precio)
// y la configuración de data/destacado-portada.json (cuotas confirmadas por Raifel en la ficha y hasta cuándo va).
//
// Reglas del Cazador:
// - El precio se muestra solo si se leyó HOY (hora argentina) en la ficha viva. Si no, la tarjeta sale sin precio.
// - Las cuotas valen DIAS_CUOTAS días desde que se vieron. Si la relectura nocturna trae cuotas de una lectura más
//   nueva, mandan esas.
// - Sin rallies, concursos ni premios.
//
// Módulo puro (sin alias @/ ni imports de valores): lo prueba bot/tests/test_destacado_portada_1512.py con node.
import type { ProductoTop } from './lo-mas-vendido-lista'

const TZ = 'America/Argentina/Buenos_Aires'
/** Las cuotas confirmadas a mano se muestran hasta 3 días después de vistas (después hay que volver a mirarlas). */
export const DIAS_CUOTAS = 3
const RE_DIA = /^\d{4}-\d{2}-\d{2}$/
const RE_ID = /^MLA\d{6,12}$/

export interface ConfigDestacado {
  id: string
  kicker: string
  cuotas_sin_interes?: number
  /** YYYY-MM-DD en que se vieron las cuotas en la ficha. */
  cuotas_visto_en?: string
  /** YYYY-MM-DD: último día que se muestra el bloque. */
  hasta: string
}

export interface Destacado {
  p: ProductoTop
  kicker: string
  /** false: la tarjeta va sin precio (no se leyó hoy). */
  mostrarPrecio: boolean
  /** YYYY-MM-DD en que se vieron las cuotas que muestra la tarjeta. */
  cuotasVistoEn?: string
}

/** YYYY-MM-DD en hora argentina. */
export function diaAR(d: Date): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(d)
      .map(x => [x.type, x.value]),
  )
  return `${p.year}-${p.month}-${p.day}`
}

const diasEntre = (desde: string, hasta: string) =>
  Math.round((Date.parse(`${hasta}T00:00:00Z`) - Date.parse(`${desde}T00:00:00Z`)) / 86_400_000)

const cuotasOk = (n: unknown): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 2 && n <= 24

export function validarConfig(raw: unknown): ConfigDestacado | null {
  if (typeof raw !== 'object' || raw === null) return null
  const r = raw as Record<string, unknown>
  if (typeof r.id !== 'string' || !RE_ID.test(r.id)) return null
  if (typeof r.hasta !== 'string' || !RE_DIA.test(r.hasta)) return null
  const kicker = typeof r.kicker === 'string' && r.kicker.length > 0 && r.kicker.length <= 40 ? r.kicker : 'Regalo destacado'
  const c: ConfigDestacado = { id: r.id, kicker, hasta: r.hasta }
  if (cuotasOk(r.cuotas_sin_interes) && typeof r.cuotas_visto_en === 'string' && RE_DIA.test(r.cuotas_visto_en)) {
    c.cuotas_sin_interes = r.cuotas_sin_interes
    c.cuotas_visto_en = r.cuotas_visto_en
  }
  return c
}

/** Arma el destacado o null (vencido, config rota o producto fuera de la lista). */
export function armarDestacado(raw: unknown, productos: ProductoTop[], ahora: Date): Destacado | null {
  const c = validarConfig(raw)
  if (!c) return null
  const hoy = diaAR(ahora)
  if (hoy > c.hasta) return null
  const prod = productos.find(x => x.id === c.id)
  if (!prod) return null
  const leidoHoy = diaAR(new Date(prod.leido_en)) === hoy
  // Cuotas: las de la relectura si es más nueva que la confirmación a mano; si no, las confirmadas (si no vencieron).
  const p: ProductoTop = { ...prod }
  delete p.cuotas_sin_interes
  // Sin precio de hoy tampoco van el tachado (el % OFF sale de esa misma lectura) ni la nota de esa lectura (cuotas,
  // entrega), que pueden contradecir lo confirmado después.
  if (!leidoHoy) {
    delete p.precio_tachado
    delete p.nota
  }
  let cuotasVistoEn: string | undefined
  const diaLectura = diaAR(new Date(prod.leido_en))
  if (cuotasOk(prod.cuotas_sin_interes) && (!c.cuotas_visto_en || diaLectura > c.cuotas_visto_en)) {
    p.cuotas_sin_interes = prod.cuotas_sin_interes
    cuotasVistoEn = diaLectura
  } else if (c.cuotas_sin_interes && c.cuotas_visto_en && diasEntre(c.cuotas_visto_en, hoy) <= DIAS_CUOTAS) {
    p.cuotas_sin_interes = c.cuotas_sin_interes
    cuotasVistoEn = c.cuotas_visto_en
  }
  return { p, kicker: c.kicker, mostrarPrecio: leidoHoy, cuotasVistoEn }
}

/** Texto de precio para la barra fija de abajo cuando muestra el mismo producto: sin precio de hoy, las cuotas o
 *  «Ver precio de hoy». null: la barra usa su precio de siempre. */
export function precioBarraFija(d: Destacado | null, id: string): string | null {
  if (!d || d.p.id !== id || d.mostrarPrecio) return null
  return d.p.cuotas_sin_interes ? `${d.p.cuotas_sin_interes} cuotas sin interés` : 'Ver precio de hoy'
}
