// Guía «65 o 75 pulgadas»: tabla y frase de precios armadas con el catálogo al construir el sitio.
// Ningún precio va escrito a mano: solo entran los leídos hoy o ayer; si falta un 65" o un 75"
// con precio reciente devuelve null y la guía se muestra sin montos.
import { diasDesde } from '@/lib/frescura'
import type { ProductoLeido } from '@/lib/aires-portatil-split-vivo'

export const SLUG_TV_65_75 = 'smart-tv-65-o-75-pulgadas'
/** Más viejo que esto (en días), el precio no se muestra. */
const DIAS_MAX = 1

interface Tele {
  id: string
  nombre: string
  pulgadas: 65 | 75
  /** Panel tal como figura en el título de la publicación. */
  panel: string
}

const TELES: Tele[] = [
  { id: 'MLA66419677', nombre: 'Kanji KJ-65ST005', pulgadas: 65, panel: 'QLED 4K' },
  { id: 'MLA2092090031', nombre: 'Samsung QN70H', pulgadas: 65, panel: 'Neo QLED 4K' },
  { id: 'MLA53716233', nombre: 'LG 75UA8550PSA', pulgadas: 75, panel: 'UHD 4K' },
]

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const diaMes = (f: string) => `${Number(f.slice(8, 10))}/${Number(f.slice(5, 7))}`
const link = (url: string) => `${url.split('?')[0]}?matt_word=web&matt_tool=37267219`

export function tv65o75(productos: ProductoLeido[], hoy?: string) {
  const porId = new Map(productos.map(p => [p.id_ml, p]))
  const filas = TELES.flatMap(t => {
    const p = porId.get(t.id)
    const dias = diasDesde(p?.precio_visto, hoy)
    return p && p.precio_actual > 0 && dias !== null && dias <= DIAS_MAX
      ? [{ ...t, precio: p.precio_actual, visto: p.precio_visto!.slice(0, 10), url: link(p.url_producto) }]
      : []
  }).sort((a, b) => a.precio - b.precio)
  const chico = filas.find(f => f.pulgadas === 65)
  const grande = filas.find(f => f.pulgadas === 75)
  if (!chico || !grande) return null

  const fecha = filas.map(f => f.visto).sort()[0]!
  const frase = `Precios vistos en Mercado Libre el ${diaMes(fecha)}: 65" ${chico.nombre} (${chico.panel}) a ${pesos(chico.precio)} y 75" ${grande.nombre} (${grande.panel}) a ${pesos(grande.precio)}.`

  return {
    fecha,
    frase,
    tabla: {
      titulo: `65" vs 75": modelos y precios vistos el ${diaMes(fecha)}`,
      columnas: ['Televisor', 'Precio visto', 'Pulgadas', 'Panel según el título'],
      filas: filas.map(f => [f.nombre, pesos(f.precio), `${f.pulgadas}"`, f.panel]),
      enlacesFila: Object.fromEntries(filas.map(f => [f.nombre, f.url])),
      nota: 'Podemos cobrar comisión por estos links: no cambia tu precio. El precio y el envío pueden cambiar: confirmalos en Mercado Libre antes de comprar.',
    },
  }
}
