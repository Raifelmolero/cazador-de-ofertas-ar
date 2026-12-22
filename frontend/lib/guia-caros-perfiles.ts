// Bloque «vivo» de la guía de regalos caros de Navidad: los regalos de ticket alto (notebooks, celulares, consolas, TV) ordenados
// por presupuesto y por perfil de quien recibe, con una tabla de hasta 10 productos y la entrega que mostraba cada ficha.
// Modelo, precio, hora de lectura, vendedor y entrega salen de los JSON de `main` (lo-mas-vendido, notebooks-regalo,
// celulares-regalo; la `nota` de cada producto trae vendedor y entrega de la ficha): un commit `datos:` los refresca sin deploy.
// Lo único editorial de este archivo es QUÉ producto va en QUÉ perfil (por id) y los topes de presupuesto. No compara
// rendimiento ni inventa especificaciones; un id que ya no tiene precio reciente simplemente no aparece.
import { diaHora, pesos, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { nombreCorto } from '@/lib/nombrecorto'
import { AVISO_PRECIOS, elegirPara, fraseProducto, quienConviene, type PreguntaFaq } from '@/lib/respuesta-directa'

/** Categorías de los JSON que entran en la guía (las herramientas y la casa van fijas en la guía, con su propia lectura). */
const CATEGORIAS = ['notebooks', 'celulares', 'consolas', 'televisores']
/** Ticket alto: de este precio para arriba (los auriculares y accesorios de /lo-mas-vendido quedan afuera). */
export const PRECIO_MINIMO = 1_000_000
export const esRegaloCaro = (p: ProductoTop): boolean => CATEGORIAS.includes(p.categoria.toLowerCase()) && p.precio >= PRECIO_MINIMO

/** Topes de presupuesto (pesos). Los títulos de cada franja se arman con estos números. */
export const TOPE_FRANJA_1 = 2_000_000
export const TOPE_FRANJA_2 = 3_000_000

export interface Franja {
  id: string
  titulo: string
  items: ProductoTop[]
}

const porPrecio = (a: ProductoTop, b: ProductoTop) => a.precio - b.precio

/** Franjas por presupuesto (de menor a mayor); las que quedan sin productos no se muestran. */
export function franjasPresupuesto(ps: ProductoTop[]): Franja[] {
  const v = ps.filter(esRegaloCaro).sort(porPrecio)
  const franjas: Franja[] = [
    { id: 'hasta-tope-1', titulo: `Hasta ${pesos(TOPE_FRANJA_1)}`, items: v.filter(p => p.precio <= TOPE_FRANJA_1) },
    { id: 'tope-1-a-tope-2', titulo: `De ${pesos(TOPE_FRANJA_1 + 1)} a ${pesos(TOPE_FRANJA_2)}`, items: v.filter(p => p.precio > TOPE_FRANJA_1 && p.precio <= TOPE_FRANJA_2) },
    { id: 'mas-de-tope-2', titulo: `Más de ${pesos(TOPE_FRANJA_2)}`, items: v.filter(p => p.precio > TOPE_FRANJA_2) },
  ]
  return franjas.filter(f => f.items.length > 0)
}

export interface Perfil {
  id: string
  titulo: string
  intro: string
  /** Ids de publicación, en el orden en que se muestran. */
  ids: string[]
}

/** Qué producto va en qué perfil: sugerencia nuestra según lo que dice cada publicación (no probamos los equipos). */
export const PERFILES: Perfil[] = [
  {
    id: 'estudiar-o-trabajar',
    titulo: 'Para estudiar o trabajar',
    intro: 'Notebooks para el uso de todos los días: una con 16 GB de RAM y 512 GB de SSD y las MacBook de Apple.',
    ids: ['MLA69124900', 'MLA1066172678', 'MLA1066172675', 'MLA1066159867'],
  },
  {
    id: 'jugar-o-editar',
    titulo: 'Para jugar o editar',
    intro: 'Notebooks con placa de video dedicada (la Gigabyte es la de más memoria y almacenamiento de la lista) y consolas.',
    ids: ['MLA78830231', 'MLA80705739', 'MLA52362391', 'MLA63094251', 'MLA80242025', 'MLA49200061'],
  },
  {
    id: 'para-sacar-fotos',
    titulo: 'Para sacar fotos y video',
    intro: 'Celulares de gama alta de 256 y 512 GB. No comparamos cámaras ni probamos los equipos: lo que trae cada uno está en la ficha.',
    ids: ['MLA3968836670', 'MLA45515203', 'MLA1055308917', 'MLA81055912'],
  },
  {
    id: 'para-la-familia',
    titulo: 'Para toda la familia',
    intro: 'La tele del living y consolas con juego incluido. Mirá la entrega del TV en la sección de abajo.',
    ids: ['MLA70269412', 'MLA80242025', 'MLA63094251'],
  },
]

export interface PerfilConItems extends Perfil {
  items: ProductoTop[]
}

export function perfilesConItems(ps: ProductoTop[]): PerfilConItems[] {
  const porId = new Map(ps.map(p => [p.id, p]))
  return PERFILES.map(pf => ({ ...pf, items: pf.ids.map(id => porId.get(id)).filter((p): p is ProductoTop => Boolean(p)) })).filter(pf => pf.items.length > 0)
}

/** Productos de la tabla: primero estos ids (si siguen vigentes), después se completa con los demás hasta el máximo. */
export const IDS_TABLA = [
  'MLA70269412', 'MLA80242025', 'MLA69124900', 'MLA1066172675', 'MLA63094251',
  'MLA1055308917', 'MLA45515203', 'MLA78830231', 'MLA80705739', 'MLA81055912',
]
export const MAX_TABLA = 10

export function productosTabla(ps: ProductoTop[], max = MAX_TABLA): ProductoTop[] {
  return elegirPara(ps.filter(esRegaloCaro), IDS_TABLA, max).sort(porPrecio)
}

/** Vendedor tal cual lo anotó la lectura de la ficha (primera oración de la nota), sin el rótulo «Vendedor:». */
export function vendedorDeNota(p: ProductoTop): string {
  const m = p.nota?.match(/^Vendedor[^.]*/)
  if (!m) return ''
  const t = m[0].replace(/^Vendedor:\s*/, '').trim()
  return t.charAt(0).toUpperCase() + t.slice(1)
}

export type ClaseEntrega = 'pronto' | 'despues' | 'otra'
export interface Entrega {
  /** Leyenda de la ficha, sin «según la publicación», p. ej. «Llegaba gratis hoy». */
  texto: string
  clase: ClaseEntrega
}

/** Entrega que mostraba la ficha al leer el precio (de la `nota` del JSON); null si la nota no la trae: no se inventa. */
export function entregaDe(p: ProductoTop): Entrega | null {
  const m = p.nota?.match(/Llega(?:ba|da)\b[^.;]*/)
  if (!m) return null
  const despues = /despu[eé]s de Navidad/i.test(m[0])
  const texto = m[0].replace(/\s+seg[uú]n la (publicaci[oó]n|ficha)/i, '').replace(/\s*\(despu[eé]s de Navidad\)/i, '').trim()
  const clase: ClaseEntrega = despues ? 'despues' : /\bhoy\b|ma[ñn]ana/i.test(texto) ? 'pronto' : 'otra'
  return { texto, clase }
}

const unir = (xs: string[]): string => (xs.length <= 1 ? (xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`)

export interface EntregaAgrupada {
  /** «Nintendo Switch 2 con Mario Kart (gratis hoy)», uno por producto. */
  pronto: string[]
  otra: string[]
  despues: string[]
  /** Cuándo se leyeron las fichas: «el 18/12 entre las 07:59 y las 08:07» (sale de `leido_en`); '' si no hay productos. */
  lectura: string
}

const DIA_HORA = /^(\d\d\/\d\d) a las (\d\d:\d\d)$/

/** «el 18/12 entre las 07:59 y las 08:07», o con los dos días si las lecturas son de días distintos. */
export function textoLectura(ps: ProductoTop[]): string {
  const xs = ps.map(p => p.leido_en).sort()
  if (!xs.length) return ''
  const [d0, h0] = (diaHora(xs[0]).match(DIA_HORA) ?? []).slice(1)
  const [d1, h1] = (diaHora(xs.at(-1)!).match(DIA_HORA) ?? []).slice(1)
  if (!d0 || !d1) return ''
  if (xs.length === 1 || (d0 === d1 && h0 === h1)) return `el ${d0} a las ${h0}`
  return d0 === d1 ? `el ${d0} entre las ${h0} y las ${h1}` : `entre el ${d0} a las ${h0} y el ${d1} a las ${h1}`
}

export function entregasAgrupadas(ps: ProductoTop[]): EntregaAgrupada {
  const out: EntregaAgrupada = { pronto: [], otra: [], despues: [], lectura: '' }
  const usados: ProductoTop[] = []
  for (const p of ps) {
    const e = entregaDe(p)
    if (!e) continue
    usados.push(p)
    out[e.clase].push(`${nombreCorto(p.titulo, 56)} (${e.texto.replace(/^Llega(?:ba|da)\s+/i, '')})`)
  }
  out.lectura = textoLectura(usados)
  return out
}

export interface BloqueCaros {
  franjas: Franja[]
  perfiles: PerfilConItems[]
  tabla: ProductoTop[]
  entregas: EntregaAgrupada
  faq: PreguntaFaq[]
}

const sinAviso = (xs: ProductoTop[], max: number): string => xs.slice(0, max).map(p => {
  const q = quienConviene(p.id)
  return `${fraseProducto(p)}${q ? `: conviene para ${q}` : ''}`
}).join('; ')

/** Preguntas en voz de persona, armadas con los mismos productos que la lista de arriba. */
export function faqsCaros(franjas: Franja[], perfiles: PerfilConItems[], todos: ProductoTop[]): PreguntaFaq[] {
  const faq: PreguntaFaq[] = []
  const primera = franjas.find(f => f.id === 'hasta-tope-1')
  if (primera) {
    faq.push({
      q: `¿Qué regalo caro conviene si no quiero pasar de ${pesos(TOPE_FRANJA_1)}?`,
      a: `Con ese presupuesto, lo que leímos: ${sinAviso(primera.items, 3)}. ${AVISO_PRECIOS}`,
    })
  }
  const juega = perfiles.find(p => p.id === 'jugar-o-editar')
  if (juega) {
    const consola = juega.items.find(p => p.categoria.toLowerCase() === 'consolas')
    const nb = juega.items.find(p => p.categoria.toLowerCase() === 'notebooks')
    const sel = [consola, nb].filter((p): p is ProductoTop => Boolean(p))
    if (sel.length) faq.push({ q: '¿Qué le regalo a alguien que juega?', a: `Depende de si prefiere consola o notebook. Lo que leímos: ${sinAviso(sel, 2)}. ${AVISO_PRECIOS}` })
  }
  const foto = perfiles.find(p => p.id === 'para-sacar-fotos')
  if (foto) {
    faq.push({
      q: '¿Y si quiero regalar un celular para sacar fotos?',
      a: `Estos son los celulares de gama alta que leímos: ${sinAviso(foto.items, 3)}. No comparamos cámaras ni probamos los equipos: mirá las características de cada uno en la publicación. ${AVISO_PRECIOS}`,
    })
  }
  const g = entregasAgrupadas(todos)
  const partes: string[] = []
  if (g.pronto.length) partes.push(`Entrega hoy o mañana: ${unir(g.pronto)}`)
  if (g.otra.length) partes.push(`Otra fecha: ${unir(g.otra)}`)
  if (g.despues.length) partes.push(`Después de Navidad: ${unir(g.despues)}`)
  if (partes.length) {
    faq.push({
      q: '¿Llega antes del 24?',
      a: `Mercado Libre no publica una fecha de corte: depende del producto, del vendedor y de tu código postal. Lo que decían las fichas ${g.lectura}, con un domicilio de la Ciudad de Buenos Aires: ${partes.join('. ')}. La fecha que cuenta es la que muestra la publicación para tu código postal justo antes de pagar; si dudás, conviene comprar cuanto antes.`,
    })
  }
  return faq
}

/** Arma todo el bloque; null si hay menos de 4 regalos caros con precio reciente (la guía queda con su texto fijo). */
export function armarBloqueCaros(todos: ProductoTop[]): BloqueCaros | null {
  const v = todos.filter(esRegaloCaro)
  if (v.length < 4) return null
  const franjas = franjasPresupuesto(v)
  const perfiles = perfilesConItems(v)
  const tabla = productosTabla(v)
  return { franjas, perfiles, tabla, entregas: entregasAgrupadas(v), faq: faqsCaros(franjas, perfiles, v) }
}
