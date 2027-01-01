// Guía «qué aire portátil comprar»: tabla y frase armadas con el catálogo al construir el sitio.
// Ningún precio va escrito a mano: un monto solo sale si se leyó hoy o ayer. Capacidad y modo salen del título.
import { diasDesde } from '@/lib/frescura'
import { paginaProducto } from '@/lib/links-oficiales'
import type { ProductoLeido } from '@/lib/aires-portatil-split-vivo'

export const SLUG_AIRE_PORTATIL = 'que-aire-portatil-comprar'
/** Más viejo que esto (en días), el precio no se muestra. */
const DIAS_MAX = 1

interface Equipo {
  id: string
  nombre: string
  capacidad: string
  modo: 'Frío/calor' | 'Solo frío'
  url: string
}

const EQUIPOS: Equipo[] = [
  { id: 'MLAU6105187943', nombre: 'Portátil 2600 W frío/calor', capacidad: '2600 W (9000 BTU)', modo: 'Frío/calor', url: 'https://www.mercadolibre.com.ar/aire-acondicionado-portatil-frio-y-calor-2600w-9000-btuh-ep/up/MLAU6105187943?matt_word=web&matt_tool=37267219' },
  { id: 'MLA85123936', nombre: 'Philco PHP26HC6AN', capacidad: '2650 W', modo: 'Frío/calor', url: 'https://www.mercadolibre.com.ar/p/MLA85123936?matt_word=web&matt_tool=37267219' },
  { id: 'MLA60367248', nombre: 'Gadnic 9000 BTU', capacidad: '9000 BTU', modo: 'Solo frío', url: 'https://www.mercadolibre.com.ar/p/MLA60367248?matt_word=web&matt_tool=37267219' },
  { id: 'MLA88724755', nombre: 'Philco PHP35HC3BN', capacidad: '3500 W', modo: 'Frío/calor', url: 'https://www.mercadolibre.com.ar/p/MLA88724755?matt_word=web&matt_tool=37267219' },
  { id: 'MLA87377690', nombre: 'Sansei SAP35HC3BN', capacidad: '3500 W (3010 frigorías)', modo: 'Frío/calor', url: 'https://www.mercadolibre.com.ar/p/MLA87377690?matt_word=web&matt_tool=37267219' },
  { id: 'MLA81151648', nombre: 'Ranser Polare 4 en 1', capacidad: '3000 frigorías', modo: 'Frío/calor', url: 'https://www.mercadolibre.com.ar/p/MLA81151648?matt_word=web&matt_tool=37267219' },
  { id: 'MLA82663197', nombre: 'BGH 3000F', capacidad: '3000 frigorías', modo: 'Solo frío', url: 'https://www.mercadolibre.com.ar/p/MLA82663197?matt_word=web&matt_tool=37267219' },
]

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const diaMes = (f: string) => `${Number(f.slice(8, 10))}/${Number(f.slice(5, 7))}`

export function airesPortatiles(productos: ProductoLeido[], hoy?: string) {
  const porId = new Map(productos.map(p => [p.id_ml, p]))
  const filas = EQUIPOS.map(e => {
    const p = porId.get(e.id)
    const dias = diasDesde(p?.precio_visto, hoy)
    const fresco = p && p.precio_actual > 0 && dias !== null && dias <= DIAS_MAX
    return {
      ...e,
      precio: fresco ? p.precio_actual : null,
      visto: fresco ? p.precio_visto!.slice(0, 10) : null,
      url: paginaProducto(e.url),
    }
  })
  const conPrecio = filas.filter(f => f.precio !== null).sort((a, b) => a.precio! - b.precio!)
  const fecha = conPrecio.map(f => f.visto!).sort()[0]
  const barato = conPrecio[0]
  const frase = barato
    ? `Precio visto en Mercado Libre el ${diaMes(fecha!)}: el más barato de la tabla es ${barato.nombre} (${barato.capacidad}, ${barato.modo.toLowerCase()}) a ${pesos(barato.precio!)}.`
    : ''

  return {
    frase,
    tabla: {
      titulo: fecha ? `Aires portátiles: modelos y precios vistos el ${diaMes(fecha)}` : 'Aires portátiles para comparar',
      columnas: ['Modelo', 'Capacidad del título', 'Modo', 'Precio'],
      filas: filas.map(f => [f.nombre, f.capacidad, f.modo, f.precio === null ? 'Ver en Mercado Libre' : pesos(f.precio)]),
      enlacesFila: Object.fromEntries(filas.map(f => [f.nombre, f.url])),
      nota: 'Podemos cobrar comisión por estos links: no cambia tu precio. Confirmá precio, stock y envío en Mercado Libre antes de comprar.',
    },
  }
}
