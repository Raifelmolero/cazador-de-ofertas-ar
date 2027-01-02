// Guía «side by side o freezer arriba»: tabla armada al construir el sitio con el catálogo.
// Ningún precio va escrito a mano: un monto solo sale si se leyó hoy o ayer.
import { diasDesde } from '@/lib/frescura'
import { paginaProducto } from '@/lib/links-oficiales'
import type { ProductoLeido } from '@/lib/aires-portatil-split-vivo'

export const SLUG_HELADERA_SBS = 'heladera-side-by-side-o-con-freezer-arriba'
/** Más viejo que esto (en días), el precio no se muestra. */
const DIAS_MAX = 1

interface Equipo {
  id: string
  nombre: string
  /** Capacidad tal como figura en el título de la publicación. */
  capacidad: string
  /** Publicación de respaldo si el catálogo del día no la trae. */
  url: string
}

const EQUIPOS: Equipo[] = [
  { id: 'MLA80727546', nombre: 'Philco side by side inverter NPHSB560XI', capacidad: '495 L', url: 'https://www.mercadolibre.com.ar/p/MLA80727546?matt_word=web&matt_tool=37267219' },
  { id: 'MLA79787261', nombre: 'Samsung side by side RS40H53XBTBG', capacidad: '518 L', url: 'https://www.mercadolibre.com.ar/p/MLA79787261?matt_word=web&matt_tool=37267219' },
  { id: 'MLA85909600', nombre: 'Philco side by side inverter con dispenser NPHSB613XDI', capacidad: '610 L', url: 'https://www.mercadolibre.com.ar/p/MLA85909600?matt_word=web&matt_tool=37267219' },
]

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const diaMes = (f: string) => `${Number(f.slice(8, 10))}/${Number(f.slice(5, 7))}`

export function heladerasSideBySide(productos: ProductoLeido[], hoy?: string) {
  const porId = new Map(productos.map(p => [p.id_ml, p]))
  const filas = EQUIPOS.map(e => {
    const p = porId.get(e.id)
    const dias = diasDesde(p?.precio_visto, hoy)
    const fresco = p && p.precio_actual > 0 && dias !== null && dias <= DIAS_MAX
    return {
      ...e,
      precio: fresco ? p.precio_actual : null,
      visto: fresco ? p.precio_visto!.slice(0, 10) : null,
      url: paginaProducto((p?.url_producto ?? e.url).split('?')[0]!),
    }
  })
  const conPrecio = filas.filter(f => f.precio !== null).sort((a, b) => a.precio! - b.precio!)
  const fecha = conPrecio.map(f => f.visto!).sort()[0]
  const frase = fecha
    ? `Precio visto en Mercado Libre el ${diaMes(fecha)}: side by side desde ${pesos(conPrecio[0]!.precio!)} (${conPrecio[0]!.nombre}, ${conPrecio[0]!.capacidad}).`
    : ''

  return {
    frase,
    tabla: {
      titulo: fecha ? `Heladeras side by side: precios vistos el ${diaMes(fecha)}` : 'Heladeras side by side para comparar',
      columnas: ['Equipo', 'Capacidad del título', 'Precio'],
      filas: filas.map(f => [f.nombre, f.capacidad, f.precio === null ? 'Ver en Mercado Libre' : pesos(f.precio)]),
      enlacesFila: Object.fromEntries(filas.map(f => [f.nombre, f.url])),
      nota: 'Podemos cobrar comisión por estos links: no cambia tu precio. Confirmá precio, stock, medidas y envío en Mercado Libre antes de comprar.',
    },
  }
}
