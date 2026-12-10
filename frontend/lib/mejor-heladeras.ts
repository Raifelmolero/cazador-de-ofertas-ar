// Datos de /mejor/heladeras-no-frost-inverter. Salen del feed del repo (productos_rentables.json)
// al armar el sitio: heladeras No Frost + Inverter con el precio visto en los últimos 7 días.
// No se muestra el % de descuento: el «antes» tachado de ML suele estar inflado. Solo precio y fecha.
import { getProductos, type ProductWithMargins } from '@/lib/productos'
import { diasDesde, DIAS_PRECIO_VIEJO } from '@/lib/frescura'
import { MARCAS_EXCLUIDAS_CTA } from '@/lib/cta-destacados'

export interface HeladeraHoy {
  id: string
  titulo: string
  precio: number
  visto: string | null
  url: string
  litros: number | null
  tipo: string
  /** El precio de hoy bajó respecto de su precio habitual (solo si hubo seguimiento previo). */
  minimoRegistrado: boolean
}

const litrosDe = (t: string): number | null => {
  const m = t.match(/(\d{3})\s*(?:l\b|lt|lts|litros)/i) ?? t.match(/\b(\d{3})l\b/i)
  return m ? Number(m[1]) : null
}

const tipoDe = (t: string): string => {
  if (/side by side|sbs/i.test(t)) return 'Side by Side'
  if (/french/i.test(t)) return 'French Door'
  if (/multi ?door/i.test(t)) return 'Multi Door'
  if (/top mount/i.test(t)) return 'Top Mount'
  return 'Con freezer arriba'
}

const esHeladeraInverter = (p: ProductWithMargins) =>
  /heladera/i.test(p.titulo) &&
  /no.?frost/i.test(p.titulo) &&
  /inverter/i.test(p.titulo) &&
  !/frigobar|cava|vitrina|exhibidora/i.test(p.titulo)

export function getHeladerasInverter(): HeladeraHoy[] {
  return getProductos()
    .filter(esHeladeraInverter)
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
      litros: litrosDe(p.titulo),
      tipo: tipoDe(p.titulo),
      minimoRegistrado: p.precio_minimo_registrado != null && p.precio_actual <= p.precio_minimo_registrado && !!p.seguimiento_desde,
    }))
    .sort((a, b) => a.precio - b.precio)
}
