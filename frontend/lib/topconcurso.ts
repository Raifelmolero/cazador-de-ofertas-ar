import type { OfertaLight } from '@/components/OfertaCard'
import datos from '@/data/top-concurso.json'
import { MARCAS_EXCLUIDAS_CTA } from '@/lib/cta-destacados'
import { getOfertas } from '@/lib/productos'
import { conOficial } from '@/lib/links-oficiales'
import { claveModelo, esExcluidaDeDestacados } from '@/lib/prioridades'
import { DIAS_PRECIO_RECIENTE, diasDesde } from '@/lib/frescura'

// El JSON (concurso 21-23/11) ya no es fuente del bloque: solo corrige el tachado de esos ids.
// Links: solo los del generador de Afiliados (igual que lib/productos).
const TOP: OfertaLight[] = (datos.items as OfertaLight[]).map(o => ({
  ...o,
  url_producto: conOficial(o.url_producto),
}))
const POR_ID = new Map(TOP.map(o => [o.id_ml, o]))
const RETIRADOS = new Set<string>(datos.retirados)

export const MIN_TOP = 3
export const MAX_TOP = 6

/**
 * «Top de la semana» (1/12; antes, el top congelado del concurso 21-23/11): ofertas del catálogo con
 * precio visto hace DIAS_PRECIO_RECIENTE días o menos, en el orden de prioridad de getOfertas, sin
 * marcas excluidas y un modelo por tarjeta. Sin % (el del catálogo es el tachado de ML). Si no hay
 * MIN_TOP frescas, [] y el bloque no se muestra.
 */
export function topConcurso(ofertas: OfertaLight[] = getOfertas()): OfertaLight[] {
  const modelos = new Set<string>()
  const top: OfertaLight[] = []
  for (const o of ofertas) {
    if (top.length >= MAX_TOP) break
    const dias = diasDesde(o.precio_visto)
    if (dias === null || dias > DIAS_PRECIO_RECIENTE || RETIRADOS.has(o.id_ml) || esExcluidaDeDestacados(o) || MARCAS_EXCLUIDAS_CTA.test(o.titulo)) continue
    const m = claveModelo(o.titulo)
    if (modelos.has(m)) continue
    modelos.add(m)
    const { id_ml, titulo, precio_actual, url_producto, url_imagen, precio_visto } = o
    top.push({ id_ml, titulo, precio_actual, url_producto, url_imagen, precio_visto })
  }
  return top.length >= MIN_TOP ? corregirConcurso(top) : []
}

interface Corregible {
  id_ml: string
  precio_actual: number
  precio_anterior?: number
  descuento_pct?: number
  minimo_historico?: boolean
  precio_visto?: string
}

/**
 * Los productos del top se repiten en otros bloques de /hoy y /black-friday, y el catálogo trae
 * el tachado de ML como si fuera descuento (corrección 21/11). Acá toman el precio releído, sin
 * tachado ni sello de mínimo, y con % solo si está en el JSON. Si el catálogo tiene una lectura
 * más nueva, vale ese precio, pero sigue sin %.
 */
export function corregirConcurso<T extends Corregible>(lista: T[]): T[] {
  return lista
    .filter(o => !RETIRADOS.has(o.id_ml))
    .map(o => {
      const top = POR_ID.get(o.id_ml)
      if (!top) return o
      const masNuevo = (o.precio_visto ?? '') > (top.precio_visto ?? '')
      return {
        ...o,
        precio_actual: masNuevo ? o.precio_actual : top.precio_actual,
        precio_visto: masNuevo ? o.precio_visto : top.precio_visto,
        descuento_pct: masNuevo ? undefined : top.descuento_pct,
        precio_anterior: undefined,
        minimo_historico: false,
      }
    })
}
