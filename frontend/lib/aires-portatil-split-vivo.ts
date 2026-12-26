// Guía «aire portátil o split»: tabla y frase de precios armadas con el catálogo al construir el sitio.
// Ningún precio va escrito a mano: solo entran los leídos hoy o ayer; si falta un portátil o un split
// con precio reciente devuelve null y la guía se muestra sin montos.
import { diasDesde } from '@/lib/frescura'

export const SLUG_PORTATIL_SPLIT = 'aire-acondicionado-portatil-o-split'
/** Más viejo que esto (en días), el precio no se muestra. */
const DIAS_MAX = 1

interface Equipo {
  id: string
  nombre: string
  tipo: 'Portátil' | 'Split'
  /** Capacidad tal como figura en el título de la publicación. */
  capacidad: string
}

const EQUIPOS: Equipo[] = [
  { id: 'MLA88778448', nombre: 'Broksonic Sky1R-1C frío/calor', tipo: 'Portátil', capacidad: 'No figura en el título' },
  { id: 'MLA87377690', nombre: 'Sansei SAP35HC3BN frío/calor', tipo: 'Portátil', capacidad: '3010 frigorías' },
  { id: 'MLA88724755', nombre: 'Philco PHP35HC3BN frío/calor', tipo: 'Portátil', capacidad: '3500 W' },
  { id: 'MLA64253165', nombre: 'Alaska AS26WCDW on/off', tipo: 'Split', capacidad: '2800 W' },
  { id: 'MLAU5715581672', nombre: 'Midea MSZIC-12H-N81F inverter', tipo: 'Split', capacidad: '3600 W' },
]

export interface ProductoLeido {
  id_ml: string
  precio_actual: number
  precio_visto?: string | null
  url_producto: string
}

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const diaMes = (f: string) => `${Number(f.slice(8, 10))}/${Number(f.slice(5, 7))}`

const link = (url: string) => `${url.split('?')[0]}?matt_word=web&matt_tool=37267219`

export function airesPortatilSplit(productos: ProductoLeido[], hoy?: string) {
  const porId = new Map(productos.map(p => [p.id_ml, p]))
  const filas = EQUIPOS.flatMap(e => {
    const p = porId.get(e.id)
    const dias = diasDesde(p?.precio_visto, hoy)
    return p && p.precio_actual > 0 && dias !== null && dias <= DIAS_MAX
      ? [{ ...e, precio: p.precio_actual, visto: p.precio_visto!.slice(0, 10), url: link(p.url_producto) }]
      : []
  }).sort((a, b) => a.precio - b.precio)
  const portatil = filas.find(f => f.tipo === 'Portátil')
  const split = filas.find(f => f.tipo === 'Split')
  if (!portatil || !split) return null

  const fecha = filas.map(f => f.visto).sort()[0]!
  const resta = split.precio - portatil.precio
  const comparacion =
    resta > 0
      ? `El split sale ${pesos(resta)} más, sin contar la instalación.`
      : `El split sale ${pesos(-resta)} menos, pero hay que sumar la instalación.`
  const frase = `Precios vistos en Mercado Libre el ${diaMes(fecha)}: portátil desde ${pesos(portatil.precio)} (${portatil.nombre}) y split desde ${pesos(split.precio)} (${split.nombre}). ${comparacion}`

  return {
    fecha,
    frase,
    tabla: {
      titulo: `Portátil vs split: modelos y precios vistos el ${diaMes(fecha)}`,
      columnas: ['Equipo', 'Precio visto', 'Tipo', 'Capacidad del título'],
      filas: filas.map(f => [f.nombre, pesos(f.precio), f.tipo, f.capacidad]),
      enlacesFila: Object.fromEntries(filas.map(f => [f.nombre, f.url])),
      nota: 'Podemos cobrar comisión por estos links: no cambia tu precio. El split no incluye la instalación. El precio puede cambiar: confirmalo en Mercado Libre antes de comprar.',
    },
  }
}
