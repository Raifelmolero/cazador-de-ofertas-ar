// Guía «qué celular comprar según el presupuesto»: tabla, frase y preguntas armadas con el catálogo al
// construir el sitio. Ningún precio va escrito a mano: solo entran los leídos hoy o ayer; con menos de
// tres equipos con precio reciente devuelve null y la guía se muestra sin montos.
import { diasDesde } from '@/lib/frescura'
import type { ProductoLeido } from '@/lib/aires-portatil-split-vivo'

export const SLUG_CELULARES_PRESUPUESTO = 'que-celular-comprar-segun-presupuesto-diciembre-2026'
/** Más viejo que esto (en días), el precio no se muestra. */
const DIAS_MAX = 1

interface Celu {
  id: string
  nombre: string
  iphone?: boolean
  /** Memoria y red tal como figuran en el título de la publicación. */
  dato: string
}

const CELUS: Celu[] = [
  { id: 'MLA66345012', nombre: 'Samsung Galaxy A16', dato: '128 GB, 4 GB de RAM' },
  { id: 'MLA65282745', nombre: 'Motorola Moto G67', dato: 'ver memoria en la publicación' },
  { id: 'MLA65277675', nombre: 'Motorola Moto G77 5G', dato: '256 GB, 8 GB de RAM, 5G' },
  { id: 'MLA68213245', nombre: 'Samsung Galaxy A37 5G', dato: '256 GB, 8 GB de RAM, 5G' },
  { id: 'MLA75505937', nombre: 'Samsung Galaxy S25 FE', dato: '256 GB, 8 GB de RAM' },
  { id: 'MLA69323682', nombre: 'Motorola Edge 70 Pro', dato: 'ver memoria en la publicación' },
  { id: 'MLA79649589', nombre: 'Samsung Galaxy S26 FE', dato: '256 GB' },
  { id: 'MLA1040287808', nombre: 'Apple iPhone 16', iphone: true, dato: '128 GB, distribuidor autorizado' },
]

/** Topes de presupuesto que la gente pregunta; solo sale la pregunta si hay un equipo que entre. */
const TOPES = [400_000, 800_000, 1_500_000]

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const diaMes = (f: string) => `${Number(f.slice(8, 10))}/${Number(f.slice(5, 7))}`
const link = (url: string) => `${url.split('?')[0]}?matt_word=web&matt_tool=37267219`

export function celularesPresupuesto(productos: ProductoLeido[], hoy?: string) {
  const porId = new Map(productos.map(p => [p.id_ml, p]))
  const filas = CELUS.flatMap(c => {
    const p = porId.get(c.id)
    const dias = diasDesde(p?.precio_visto, hoy)
    return p && p.precio_actual > 0 && dias !== null && dias <= DIAS_MAX
      ? [{ ...c, precio: p.precio_actual, visto: p.precio_visto!.slice(0, 10), url: link(p.url_producto) }]
      : []
  }).sort((a, b) => a.precio - b.precio)
  if (filas.length < 3) return null

  const fecha = filas.map(f => f.visto).sort()[0]!
  const barato = filas[0]!
  const cincoG = filas.find(f => f.dato.includes('5G'))
  const iphone = filas.find(f => f.iphone)
  const partes = [`el más barato de nuestra tabla por presupuesto es el ${barato.nombre} a ${pesos(barato.precio)}`]
  if (cincoG && cincoG !== barato) partes.push(`con 5G y 256 GB arranca en el ${cincoG.nombre} a ${pesos(cincoG.precio)}`)
  if (iphone) partes.push(`el ${iphone.nombre} de 128 GB está a ${pesos(iphone.precio)}`)
  const frase = `Precios vistos en Mercado Libre el ${diaMes(fecha)}: ${partes.join('; ')}.`

  const faq = TOPES.flatMap(tope => {
    const entran = filas.filter(f => f.precio <= tope)
    const mejor = entran[entran.length - 1]
    return mejor
      ? [{ q: `¿Qué celular comprar hasta ${pesos(tope)}?`, a: `De esta lista, el ${mejor.nombre} (${mejor.dato}) a ${pesos(mejor.precio)}, precio visto el ${diaMes(mejor.visto)} en Mercado Libre. Confirmalo antes de pagar.` }]
      : []
  })
  if (iphone) faq.push({ q: '¿Cuánto cuesta un iPhone hoy en Argentina?', a: `El ${iphone.nombre} de 128 GB con distribuidor autorizado estaba a ${pesos(iphone.precio)} el ${diaMes(iphone.visto)} en Mercado Libre. El precio cambia seguido: confirmalo en la publicación.` })

  return {
    fecha,
    frase,
    faq,
    tabla: {
      titulo: `Qué celular entra en cada presupuesto: precios vistos el ${diaMes(fecha)}`,
      columnas: ['Celular', 'Precio visto', 'Entra con un presupuesto de', 'Memoria y red'],
      filas: filas.map(f => [f.nombre, pesos(f.precio), `hasta ${pesos(Math.ceil(f.precio / 100_000) * 100_000)}`, f.dato]),
      enlacesFila: Object.fromEntries(filas.map(f => [f.nombre, f.url])),
      nota: 'Podemos cobrar comisión por estos links: no cambia tu precio. Los datos de cada equipo salen del título de la publicación. El precio puede cambiar: confirmalo en Mercado Libre antes de comprar.',
    },
  }
}
