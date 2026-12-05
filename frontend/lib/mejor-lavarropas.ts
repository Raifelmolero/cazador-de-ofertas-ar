// Datos de /mejor/lavarropas. Salen del feed del repo (productos_rentables.json) al armar el sitio:
// lavarropas y lavasecarropas con el precio visto en los últimos 7 días. Sin % de descuento: el «antes»
// tachado de ML suele estar inflado. Solo precio y fecha.
import { getProductos, type ProductWithMargins } from '@/lib/productos'
import { diasDesde, DIAS_PRECIO_VIEJO } from '@/lib/frescura'
import { MARCAS_EXCLUIDAS_CTA } from '@/lib/cta-destacados'

export interface LavarropasHoy {
  id: string
  titulo: string
  precio: number
  visto: string | null
  url: string
  kilos: number | null
  carga: string
  inverter: boolean
  secado: boolean
  minimoRegistrado: boolean
}

const kilosDe = (t: string): number | null => {
  const m = t.match(/(\d{1,2}(?:[.,]\d)?)\s*(?:kg|kgs|k\b)/i)
  if (!m) return null
  const n = Number(m[1].replace(',', '.'))
  return n >= 3 && n <= 20 ? n : null
}

const cargaDe = (t: string): string => {
  if (/semi ?auto/i.test(t)) return 'Semiautomático'
  if (/frontal/i.test(t)) return 'Carga frontal'
  if (/superior/i.test(t)) return 'Carga superior'
  return 'Automático'
}

const esLavarropas = (p: ProductWithMargins) =>
  /lavarropas|lavasecarropas/i.test(p.titulo) &&
  !/pastilla|balde|port[aá]til|pegable|limpi|repuesto|funda|tapa|manguera|soporte|mini\b|torre|combo/i.test(p.titulo) &&
  p.precio_actual >= 250000

export function getLavarropas(): LavarropasHoy[] {
  return getProductos()
    .filter(esLavarropas)
    .filter(p => !MARCAS_EXCLUIDAS_CTA.test(p.titulo))
    .filter(p => {
      const d = diasDesde(p.precio_visto)
      return d !== null && d <= DIAS_PRECIO_VIEJO
    })
    .map(p => ({
      id: p.id_ml,
      titulo: p.titulo,
      precio: p.precio_actual,
      visto: p.precio_visto ?? null,
      url: p.url_producto,
      kilos: kilosDe(p.titulo),
      carga: cargaDe(p.titulo),
      inverter: /inverter/i.test(p.titulo),
      secado: /lavasecarropas|lava ?y ?seca|secadora/i.test(p.titulo),
      minimoRegistrado: p.precio_minimo_registrado != null && p.precio_actual <= p.precio_minimo_registrado && !!p.seguimiento_desde,
    }))
    .sort((a, b) => a.precio - b.precio)
}
