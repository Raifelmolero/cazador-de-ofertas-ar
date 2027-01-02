// Guía «aire para ambientes grandes»: tabla de modelos de 4.500 frigorías o más, armada al construir el sitio.
// Ningún precio va escrito a mano: un monto solo sale si el catálogo lo leyó hoy o ayer.
import { diasDesde } from '@/lib/frescura'
import { paginaProducto } from '@/lib/links-oficiales'
import type { ProductoLeido } from '@/lib/aires-portatil-split-vivo'

export const SLUG_AIRES_GRANDES = 'aire-acondicionado-para-ambientes-grandes'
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

const ml = (resto: string) => `https://articulo.mercadolibre.com.ar/${resto}?matt_word=web&matt_tool=37267219`

const EQUIPOS: Equipo[] = [
  { id: 'MLA15316559', nombre: 'LG DualCool inverter', capacidad: '4500 frigorías', url: 'https://www.mercadolibre.com.ar/p/MLA15316559?matt_word=web&matt_tool=37267219' },
  { id: 'MLA109750485793', nombre: 'LG Artcool inverter wifi', capacidad: '4550 fg', url: ml('MLA-109750485793-aire-acondicionado-lg-split-artcool-4550fg-frio-calor-inverter-wifi-negro-s4-w18klrpa') },
  { id: 'MLA67586818', nombre: 'Philco inverter', capacidad: '4730 frigorías', url: 'https://www.mercadolibre.com.ar/p/MLA67586818?matt_word=web&matt_tool=37267219' },
  { id: 'MLA118354442118', nombre: 'Sansei SAIN55HA2AN inverter', capacidad: '4730 frigorías', url: ml('MLA-118354442118-aire-acondicionado-split-inverter-frio-calor-sansei-4730-frigorias-5500-w-sain55ha2an') },
  { id: 'MLA106374360110', nombre: 'RCA RT6400INV inverter', capacidad: '5500 frigorías', url: ml('MLA-106374360110-aire-acondicionado-split-inverter-frio-calor-rca-rt6400inv-5500-frigorias-6400w-r32-blanco') },
]

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const diaMes = (f: string) => `${Number(f.slice(8, 10))}/${Number(f.slice(5, 7))}`

export function airesGrandes(productos: ProductoLeido[], hoy?: string) {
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
    ? `Precio visto en Mercado Libre el ${diaMes(fecha)}: desde ${pesos(conPrecio[0]!.precio!)} (${conPrecio[0]!.nombre}, ${conPrecio[0]!.capacidad}).`
    : ''

  return {
    frase,
    tabla: {
      titulo: fecha ? `Aires inverter de 4500 frigorías o más: precios vistos el ${diaMes(fecha)}` : 'Aires inverter de 4500 frigorías o más para comparar',
      columnas: ['Equipo', 'Capacidad del título', 'Precio'],
      filas: filas.map(f => [f.nombre, f.capacidad, f.precio === null ? 'Ver en Mercado Libre' : pesos(f.precio)]),
      enlacesFila: Object.fromEntries(filas.map(f => [f.nombre, f.url])),
      nota: 'Podemos cobrar comisión por estos links: no cambia tu precio. La instalación no está incluida. Confirmá precio, stock y medidas en Mercado Libre antes de comprar.',
    },
  }
}
