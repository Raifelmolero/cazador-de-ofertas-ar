// Ficha /precio sin link propio: qué mostrar en lugar del botón (Clarity 29/12-2/1: 28 de 34 personas que tocaron
// la foto, el nombre o el precio de un producto sin link no llegaron a Mercado Libre).
// Solo productos con link generado a mano. Primero los de su categoría con precio parecido; si no alcanzan,
// los que empiezan con la misma palabra (bicicleta, tablet, monopatín); si tampoco, las ofertas de precio más cercano.
import { SIN_LINK } from '@/lib/afiliado'
import { conOficial } from '@/lib/links-oficiales'
import { normalizar } from '@/lib/categorias'
import type { ProductWithMargins as Producto } from '@/lib/productos'

const MIN_TARJETAS = 2
const MAX_TARJETAS = 4
const GENERICAS = new Set(['combo', 'set', 'kit', 'juego', 'portatil', 'nuevo', 'nueva', 'equipo', 'pack'])
/** Primera palabra que dice qué es: «Bicicleta Fija…» → bicicleta, «Set X2 Mesas…» → mesas. */
const queEs = (titulo: string) => normalizar(titulo).split(/[^a-z]+/).find(w => w.length >= 4 && !GENERICAS.has(w)) ?? ''

export interface Alternativas {
  items: Producto[]
  /** true: son de su categoría o el mismo tipo de producto (se pueden llamar «parecidos»). */
  parecidos: boolean
}

export function alternativasConLink(id: string, titulo: string, hoy: number, deCategoria: Producto[], todas: Producto[]): Alternativas {
  const sirve = (o: Producto) => o.id_ml !== id && o.precio_actual > 0 && conOficial(o.url_producto) !== SIN_LINK
  const cerca = (a: Producto, b: Producto) => Math.abs(a.precio_actual - hoy) - Math.abs(b.precio_actual - hoy)
  const rubro = deCategoria.filter(sirve).sort(cerca)
  const parecidas = rubro.filter(o => o.precio_actual >= hoy / 2 && o.precio_actual <= hoy * 2)
  if (parecidas.length >= MIN_TARJETAS) return { items: parecidas.slice(0, MAX_TARJETAS), parecidos: true }
  if (rubro.length >= MIN_TARJETAS) return { items: rubro.slice(0, MAX_TARJETAS), parecidos: true }
  const tipo = queEs(titulo)
  const mismoTipo = tipo ? todas.filter(o => sirve(o) && queEs(o.titulo) === tipo).sort(cerca) : []
  if (mismoTipo.length >= MIN_TARJETAS) return { items: mismoTipo.slice(0, MAX_TARJETAS), parecidos: true }
  const primeros = [...new Set([...rubro, ...mismoTipo])]
  const ids = new Set(primeros.map(o => o.id_ml))
  const resto = todas.filter(o => sirve(o) && !ids.has(o.id_ml)).sort(cerca)
  return { items: [...primeros, ...resto].slice(0, MAX_TARJETAS), parecidos: false }
}
