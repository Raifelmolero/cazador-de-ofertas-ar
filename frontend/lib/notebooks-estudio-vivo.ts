// Guía «notebook para estudiar y trabajar»: tabla y frase de precios armadas con el catálogo al
// construir el sitio. Ningún precio va escrito a mano: solo entran los leídos hoy o ayer; con menos
// de dos equipos con precio reciente devuelve null y la guía se muestra sin montos.
import { diasDesde } from '@/lib/frescura'
import type { ProductoLeido } from '@/lib/aires-portatil-split-vivo'

export const SLUG_NOTEBOOK_ESTUDIO = 'mejor-notebook-calidad-precio-para-estudiar-y-trabajar'
/** Más viejo que esto (en días), el precio no se muestra. */
const DIAS_MAX = 1

const EQUIPOS = [
  { id: 'MLA65698623', nombre: 'HP 15-fc0265la', ficha: 'Ryzen 5, 8 GB, SSD 512 GB, 15,6"', uso: 'vas a usar apuntes, navegador y videollamadas' },
  { id: 'MLA63022460', nombre: 'Lenovo V14 G5', ficha: 'Core i7-13620H, 16 GB, SSD 1 TB, 14"', uso: 'la llevás todos los días o programás' },
  { id: 'MLA72201391', nombre: 'Lenovo V15 Gen 5', ficha: 'Core i5, 16 GB, SSD 512 GB, 15,6"', uso: 'querés pantalla más grande con 16 GB' },
]

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const diaMes = (f: string) => `${Number(f.slice(8, 10))}/${Number(f.slice(5, 7))}`

const link = (url: string) => `${url.split('?')[0]}?matt_word=web&matt_tool=37267219`

export function notebooksEstudio(productos: ProductoLeido[], hoy?: string) {
  const porId = new Map(productos.map(p => [p.id_ml, p]))
  const filas = EQUIPOS.flatMap(e => {
    const p = porId.get(e.id)
    const dias = diasDesde(p?.precio_visto, hoy)
    return p && p.precio_actual > 0 && dias !== null && dias <= DIAS_MAX
      ? [{ ...e, precio: p.precio_actual, visto: p.precio_visto!.slice(0, 10), url: link(p.url_producto) }]
      : []
  }).sort((a, b) => a.precio - b.precio)
  if (filas.length < 2) return null

  const fecha = filas.map(f => f.visto).sort()[0]!
  const frase = `Precios vistos en Mercado Libre el ${diaMes(fecha)}: ${filas.map(f => `${f.nombre} (${f.ficha}) a ${pesos(f.precio)}`).join('; ')}.`

  return {
    fecha,
    frase,
    tabla: {
      titulo: `Notebooks para estudiar: modelos y precios vistos el ${diaMes(fecha)}`,
      columnas: ['Modelo', 'Precio visto', 'Procesador, RAM, disco y pantalla', 'Conviene si…'],
      filas: filas.map(f => [f.nombre, pesos(f.precio), f.ficha, f.uso]),
      enlacesFila: Object.fromEntries(filas.map(f => [f.nombre, f.url])),
      nota: 'Podemos cobrar comisión por estos links: no cambia tu precio. El precio puede cambiar: confirmalo en Mercado Libre antes de comprar.',
    },
  }
}
