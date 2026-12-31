// Guía «smart TV de 55 pulgadas»: tabla y frase armadas con el catálogo al construir el sitio.
// Ningún precio va escrito a mano: un monto solo sale si se leyó hoy o ayer.
import { diasDesde } from '@/lib/frescura'
import { paginaProducto } from '@/lib/links-oficiales'

interface ProductoLeido {
  id_ml: string
  precio_actual: number
  precio_visto?: string | null
}

export const SLUG_TV_55 = 'smart-tv-55-pulgadas-cual-comprar'
/** Más viejo que esto (en días), el precio no se muestra. */
const DIAS_MAX = 1

interface Tele {
  id: string
  nombre: string
  /** Panel tal como figura en el título de la publicación. */
  panel: string
  conviene: string
  /** Publicación de la que sale el link de compra. */
  url: string
}

const TELES: Tele[] = [
  { id: 'MLA3946701316', nombre: 'TCL 55P7L', panel: 'QLED 4K', conviene: 'querés QLED sin irte a la gama alta', url: 'https://articulo.mercadolibre.com.ar/MLA-3946701316-_JM?matt_word=web&matt_tool=37267219' },
  { id: 'MLA2265481277', nombre: 'Samsung Q65C', panel: 'QLED 4K', conviene: 'preferís Samsung', url: 'https://articulo.mercadolibre.com.ar/MLA-2265481277-_JM?matt_word=web&matt_tool=37267219' },
  { id: 'MLA74743728', nombre: 'LG 55QNED82', panel: 'QNED 4K', conviene: 'ya usás LG y querés seguir con LG', url: 'https://www.mercadolibre.com.ar/p/MLA74743728?matt_word=web&matt_tool=37267219' },
  { id: 'MLA54630072', nombre: 'Hisense 55U6QV', panel: 'Mini LED QLED 4K', conviene: 'jugás o querés que el HDR se note', url: 'https://www.mercadolibre.com.ar/p/MLA54630072?matt_word=web&matt_tool=37267219' },
  { id: 'MLA45533689', nombre: 'Samsung S90D', panel: 'OLED 4K', conviene: 'mirás películas con poca luz', url: 'https://www.mercadolibre.com.ar/p/MLA45533689?matt_word=web&matt_tool=37267219' },
]

// Sin descuento en la ficha el 30/12: quedan en la comparación, sin link de compra.
const SIN_OFERTA = new Set(['MLA54630072', 'MLA45533689'])

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const diaMes = (f: string) => `${Number(f.slice(8, 10))}/${Number(f.slice(5, 7))}`

export function tv55(productos: ProductoLeido[], hoy?: string) {
  const porId = new Map(productos.map(p => [p.id_ml, p]))
  const filas = TELES.map(t => {
    const p = porId.get(t.id)
    const dias = diasDesde(p?.precio_visto, hoy)
    const fresco = p && p.precio_actual > 0 && dias !== null && dias <= DIAS_MAX
    return {
      ...t,
      precio: fresco ? p.precio_actual : null,
      visto: fresco ? p.precio_visto!.slice(0, 10) : null,
      url: paginaProducto(t.url),
    }
  })
  const conPrecio = filas.filter(f => f.precio !== null && !SIN_OFERTA.has(f.id)).sort((a, b) => a.precio! - b.precio!)
  const fecha = conPrecio.map(f => f.visto!).sort()[0]
  const frase = fecha
    ? `Precio visto en Mercado Libre el ${diaMes(fecha)}: ${conPrecio.map(f => `${f.nombre} (${f.panel}) a ${pesos(f.precio!)}`).join('; ')}.`
    : ''

  return {
    frase,
    tabla: {
      titulo: fecha ? `Smart TV de 55": modelos y precios vistos el ${diaMes(fecha)}` : 'Smart TV de 55" para comparar',
      columnas: ['Modelo', 'Panel según el título', 'Precio', 'Conviene si…'],
      filas: filas.map(f => [f.nombre, f.panel, SIN_OFERTA.has(f.id) ? 'Sin oferta hoy' : f.precio === null ? 'Ver en Mercado Libre' : pesos(f.precio), f.conviene]),
      enlacesFila: Object.fromEntries(filas.filter(f => !SIN_OFERTA.has(f.id)).map(f => [f.nombre, f.url])),
      nota: 'Podemos cobrar comisión por estos links: no cambia tu precio. Confirmá precio, stock y envío en Mercado Libre antes de comprar.',
    },
  }
}
