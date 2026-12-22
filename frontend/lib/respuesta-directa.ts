// Piezas del bloque «Respuesta directa» y de las preguntas frecuentes de las páginas de regalos caros
// (/regalos-papa-noel, notebooks, celulares, consolas, /lo-mas-vendido y la guía de regalos caros).
// Todo sale de los mismos datos que ya usa cada página (data/*.json de `main` + lib/hasta-cuando-navidad.ts):
// modelo, precio y fecha/hora de lectura no se escriben a mano acá. Lo único editorial es lib/para-quien-regalo.ts.
// Texto visible y JSON-LD usan el mismo arreglo de preguntas, así que no pueden diferir.
import { LECTURA, LEYENDAS } from '@/lib/hasta-cuando-navidad'
import { diaHora, pesos, textoVisto, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { nombreCorto } from '@/lib/nombrecorto'
import { PARA_QUIEN } from '@/lib/para-quien-regalo'

export interface PreguntaFaq {
  q: string
  a: string
}

export const AVISO_PRECIOS = 'Los precios pueden cambiar: confirmalos en la publicación antes de pagar.'

export const quienConviene = (id: string): string | undefined => PARA_QUIEN[id]

/** Primero los ids preferidos que sigan vigentes (en ese orden); si faltan, completa con los demás de la lista. */
export function elegirPara(productos: ProductoTop[], preferidos: string[], max = 3): ProductoTop[] {
  const porId = new Map(productos.map(p => [p.id, p]))
  const elegidos = preferidos.map(id => porId.get(id)).filter((p): p is ProductoTop => Boolean(p))
  for (const p of productos) {
    if (elegidos.length >= max) break
    if (!elegidos.includes(p)) elegidos.push(p)
  }
  return elegidos.slice(0, max)
}

/** La lectura más reciente de un conjunto de productos (ISO), o '' si no hay. */
export const ultimaLectura = (ps: ProductoTop[]): string => ps.map(p => p.leido_en).sort().at(-1) ?? ''

/** «Lenovo IdeaPad Slim 3 15 Ryzen 5 a $1.462.759 (visto el 14/12 a las 07:35 en Mercado Libre)». */
export const fraseProducto = (p: ProductoTop, largo = 44): string => `${nombreCorto(p.titulo, largo)} a ${pesos(p.precio)} (${textoVisto(p.leido_en)})`

const unir = (xs: string[]): string => (xs.length <= 1 ? (xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`)

/** Respuesta de una pregunta «¿qué conviene regalar?»: hasta 3 modelos con precio, fecha y para quién conviene. */
export function respuestaConviene(productos: ProductoTop[], max = 3): string {
  const items = productos.slice(0, max).map(p => {
    const quien = quienConviene(p.id)
    return `${fraseProducto(p)}${quien ? `: conviene para ${quien}` : ''}`
  })
  return `Depende del presupuesto y del uso. Lo que leímos: ${items.join('; ')}. ${AVISO_PRECIOS}`
}

export const idDeUrl = (url: string): string => url.match(/MLAU?\d+/)?.[0] ?? ''

/** «¿Hasta cuándo conviene comprar … para que llegue antes del 24?» con las leyendas de entrega literales (lib/hasta-cuando-navidad). */
export function faqHastaCuando(ids: Iterable<string>, rubro: string): PreguntaFaq {
  const vigentes = new Set(ids)
  const ley = LEYENDAS.filter(l => vigentes.has(idDeUrl(l.url)))
  const antes = ley.filter(l => /antes de navidad/i.test(l.leyenda)).map(l => l.producto)
  const despues = ley.filter(l => /26 de diciembre/i.test(l.leyenda)).map(l => l.producto)
  const partes: string[] = []
  if (antes.length) partes.push(`${unir(antes)} mostraba${antes.length > 1 ? 'n' : ''} «Llega antes de Navidad»`)
  if (despues.length) partes.push(`${unir(despues)} mostraba${despues.length > 1 ? 'n' : ''} entrega el sábado 26 de diciembre, después de Navidad`)
  const leido = partes.length ? ` El ${LECTURA.dia} a las ${LECTURA.hora}, con un domicilio de la Ciudad de Buenos Aires: ${partes.join('; ')}.` : ''
  return {
    q: `¿Hasta cuándo conviene comprar ${rubro} para que llegue antes del 24?`,
    a: `Mercado Libre no publica una fecha de corte: depende del producto, del vendedor y de tu código postal.${leido} La fecha que cuenta es la que muestra la publicación para tu código postal justo antes de pagar; si dudás, conviene comprar cuanto antes.`,
  }
}

/** Para la guía de regalos caros: el párrafo de «respuesta corta» armado con los precios leídos hoy; null si hay pocos. */
export const IDS_GUIA_CAROS = ['MLA1066172675', 'MLA45515203', 'MLA63094251']
/** Publicaciones de la guía cuya leyenda de entrega se cita en «¿hasta cuándo conviene comprar?». */
export const IDS_GUIA_ENTREGA = ['MLA1066172675', 'MLA80705739', 'MLA45515203', 'MLA63094251', 'MLA70269412', 'MLA63160585']

export function respuestaGuiaCaros(productos: ProductoTop[]): { texto: string; fecha: string } | null {
  const porId = new Map(productos.map(p => [p.id, p]))
  const items = IDS_GUIA_CAROS.map(id => porId.get(id)).filter((p): p is ProductoTop => Boolean(p))
  if (items.length < 2) return null
  const fecha = ultimaLectura(items)
  const frases = items.map(p => {
    const quien = quienConviene(p.id)
    return `${fraseProducto(p)}${quien ? `, conviene para ${quien}` : ''}`
  })
  return {
    texto: `Entre los regalos grandes que relevamos en Mercado Libre: ${frases.join('; ')}. Última lectura: ${diaHora(fecha)}. Los precios pueden cambiar: confirmá el precio y la entrega de cada publicación antes de pagar.`,
    fecha,
  }
}
