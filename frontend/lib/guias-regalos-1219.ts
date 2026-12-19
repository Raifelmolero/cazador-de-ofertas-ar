// Guías «Regalos para él» y «Regalos para ella» (19/12/2026). El texto fijo no lleva precios: los productos salen de
// data/guias-regalos-1219.json de `main` (un commit `datos:` los refresca SIN deploy; la guía revalida cada hora), con respaldo en el
// JSON del build. Cada precio es el PÚBLICO de la ficha de Mercado Libre, con la fecha y la hora en que se leyó: nunca «Mejor precio»,
// cupones ni «Lo viste a…». Frescura (patrón de tendenciaVigente, más estricto): con más de 48 h el producto se oculta, con más de
// 24 h se muestra el precio con su fecha pero se quita la entrega, y si quedan menos de MIN_REGALOS_VIGENTES la guía queda noindex.
import incluido from '@/data/guias-regalos-1219.json'
import { validarProducto, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { linkOficial } from '@/lib/links-oficiales'
import type { Guia } from '@/lib/guias'

export const SLUG_REGALOS_EL = 'regalos-para-el-navidad-2026-tecnologia-gaming-celulares'
export const SLUG_REGALOS_ELLA = 'regalos-para-ella-navidad-2026-notebooks-celulares-tecnologia'
export const SLUGS_REGALOS_1219 = [SLUG_REGALOS_EL, SLUG_REGALOS_ELLA] as const

export const FUENTE_REGALOS_1219 = 'https://raw.githubusercontent.com/Raifelmolero/cazador-de-ofertas-ar/main/frontend/data/guias-regalos-1219.json'
export const REVALIDAR_REGALOS_1219 = 3600
/** Más viejo que esto: el producto se oculta. */
export const HORAS_OCULTAR = 48
/** Más viejo que esto: se muestra el precio con su fecha pero sin la leyenda de entrega. */
export const HORAS_ENTREGA = 24
/** Con menos productos vigentes la guía queda noindex (y fuera del sitemap). */
export const MIN_REGALOS_VIGENTES = 4

export interface ProductoRegalo extends ProductoTop {
  para: 'el' | 'ella'
  /** Uso que sirve de subtítulo («Para trabajar y estudiar»). */
  uso: string
  /** Cuotas tal cual las mostraba la ficha; la guía no agrega ninguna aclaración propia sobre intereses. */
  cuotas?: string
  vendedor?: string
  /** Leyenda de entrega de la ficha (solo si la lectura tiene menos de 24 h). */
  entrega?: string
  full: boolean
  /** Link oficial del generador (meli.la); sin él, el producto no se muestra. */
  link: string
  /** Horas desde la lectura. */
  horas: number
}

export interface BloqueRegalos {
  actualizado: string
  productos: ProductoRegalo[]
  /** ISO de la lectura más vieja de lo que se muestra. */
  lecturaMasVieja: string
  hayEntrega: boolean
}

const esObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
const txt = (x: unknown, max = 120): x is string => typeof x === 'string' && x.trim().length >= 2 && x.length <= max

/** Productos de UNA guía (el|ella) con la frescura aplicada. Puro: recibe el JSON y la fecha. */
export function regalosVigentes(raw: unknown, para: 'el' | 'ella', ahora: Date = new Date()): BloqueRegalos | null {
  if (!esObj(raw) || !Array.isArray(raw.productos)) return null
  const vistos = new Set<string>()
  const productos: ProductoRegalo[] = []
  for (const crudo of raw.productos) {
    if (!esObj(crudo) || crudo.para !== para) continue
    const base = validarProducto(crudo, ahora)
    if (!base || vistos.has(base.id)) continue
    const horas = (ahora.getTime() - new Date(base.leido_en).getTime()) / 3_600_000
    if (horas > HORAS_OCULTAR) continue
    const link = linkOficial(base.url)
    if (!link) continue
    vistos.add(base.id)
    productos.push({
      ...base,
      para,
      uso: txt(crudo.uso, 60) ? crudo.uso.trim() : 'Para regalar',
      cuotas: txt(crudo.cuotas, 80) && !/sin inter[eé]s/i.test(crudo.cuotas) ? crudo.cuotas.trim() : undefined,
      vendedor: txt(crudo.vendedor, 90) ? crudo.vendedor.trim() : undefined,
      entrega: horas <= HORAS_ENTREGA && txt(crudo.entrega, 80) ? crudo.entrega.trim() : undefined,
      full: crudo.full === true,
      link,
      horas,
    })
  }
  if (productos.length === 0) return null
  productos.sort((a, b) => a.orden - b.orden)
  const masVieja = productos.reduce((m, p) => (p.leido_en < m ? p.leido_en : m), productos[0].leido_en)
  return {
    actualizado: typeof raw.actualizado === 'string' ? raw.actualizado : productos[0].leido_en,
    productos,
    lecturaMasVieja: masVieja,
    hayEntrega: productos.some(p => p.entrega),
  }
}

export const esGuiaRegalos1219 = (slug: string) => (SLUGS_REGALOS_1219 as readonly string[]).includes(slug)

/** JSON de `main` con respaldo en el del build. null = sin productos vigentes. */
export async function cargarRegalos1219(slug: string, ahora: Date = new Date()): Promise<BloqueRegalos | null> {
  const para = slug === SLUG_REGALOS_EL ? 'el' : slug === SLUG_REGALOS_ELLA ? 'ella' : null
  if (!para) return null
  try {
    const r = await fetch(FUENTE_REGALOS_1219, { next: { revalidate: REVALIDAR_REGALOS_1219 }, signal: AbortSignal.timeout(8000) })
    if (r.ok) {
      const b = regalosVigentes(await r.json(), para, ahora)
      if (b) return b
    }
  } catch {
    /* sin red o JSON roto: queda el del build */
  }
  return regalosVigentes(incluido, para, ahora)
}

const FAQ_COMUN: { q: string; a: string }[] = [
  {
    q: '¿Los precios de esta guía son fijos?',
    a: 'No. Cada precio es el público de la publicación en Mercado Libre, con la fecha y la hora en que lo leímos. Puede subir o bajar: confirmalo en la ficha antes de pagar.',
  },
  {
    q: '¿Cómo sé si me llega antes del 24?',
    a: 'Abrí la publicación y mirá la fecha de entrega que muestra para tu código postal. Junto a cada producto ponemos lo que mostraba la ficha cuando la leímos; cambia con el día, el stock y el domicilio, así que la que vale es la de la ficha al pagar.',
  },
  {
    q: '¿Las cuotas tienen interés?',
    a: 'Depende de cada publicación. Ponemos las cuotas tal como las mostraba la ficha cuando la leímos; el detalle final y el costo total los ves en Mercado Libre antes de pagar.',
  },
]

const ENLACES_COMUNES = [
  { href: '/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia', texto: 'Regalos caros de Navidad 2026' },
  { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
  { href: '/hasta-cuando-comprar-para-navidad', texto: 'Hasta cuándo comprar para que llegue antes de Navidad' },
  { href: '/notebooks-para-regalar-segun-presupuesto', texto: 'Notebooks para regalar según presupuesto' },
  { href: '/celulares-para-regalar-segun-presupuesto', texto: 'Celulares para regalar según presupuesto' },
  { href: '/hoy', texto: 'Ofertas de hoy' },
]

export const GUIAS_REGALOS_1219: Guia[] = [
  {
    slug: SLUG_REGALOS_EL,
    titulo: 'Regalos para él en Navidad 2026: gaming, TV, celulares y notebooks con precio de hoy',
    seoTitulo: 'Regalos para él en Navidad 2026: tecnología con precio',
    seoDescripcion:
      'Notebooks gamer, PS5, TV, celulares y notebooks para regalarle en Navidad, con el precio público leído en Mercado Libre, su hora y la entrega de la ficha.',
    descripcion: 'Regalos de tecnología para él (gaming, TV, celulares y notebooks) con el precio público leído en Mercado Libre el 19/12, la hora de lectura y la entrega que mostraba cada ficha.',
    pregunta: '¿Qué regalar de tecnología a él en Navidad 2026?',
    respuestaCorta:
      'Si le gusta jugar, una notebook gamer o la PS5; si prefiere ver series y deporte, un Smart TV QLED de 65 pulgadas; y si usa mucho el celular, un Galaxy S26 Ultra o un iPhone 17. Cada producto lleva el precio público de la ficha en Mercado Libre, con la fecha y la hora en que lo leímos: puede cambiar, así que confirmá precio y entrega antes de pagar.',
    secciones: [
      {
        h: 'Cómo elegir un regalo de tecnología para él',
        p: [
          'Antes de mirar precios, pensá en qué hace con la tecnología todos los días: jugar, trabajar, mirar partidos o sacar fotos. Un regalo caro tiene que resolver algo concreto; si no, termina guardado en la caja.',
          'Más abajo ordenamos las ideas por uso. Son sugerencias nuestras según lo que dice cada publicación: no probamos los equipos. Si dudás entre dos, preguntale a alguien cercano qué usa hoy y qué le falta.',
        ],
      },
      {
        h: 'Gaming: notebooks gamer y consola',
        p: [
          'Una notebook con placa de video dedicada sirve para jugar, editar video y trabajar con programas pesados. Una consola, en cambio, es más simple: se enchufa al TV y listo. Mirá en cada ficha la placa de video, la memoria y el almacenamiento antes de decidir.',
        ],
      },
      {
        h: 'TV y celulares',
        p: [
          'Un TV de 65 pulgadas cambia las tardes de fútbol y series en casa; revisá que entre en el lugar y que tenga las aplicaciones que usa. Para el celular, compará la capacidad de almacenamiento: es lo que más pesa después de unos meses de fotos y videos.',
        ],
        link: { href: '/celulares-para-regalar-segun-presupuesto', texto: 'Celulares para regalar según presupuesto' },
      },
      {
        h: 'Si el regalo tiene que llegar antes del 24',
        p: [
          'La fecha que cuenta es la que muestra la publicación para tu código postal justo antes de pagar. Junto a cada producto dejamos la leyenda de entrega tal como la leímos, con su fecha y hora: sirve de referencia, no de garantía.',
        ],
        link: { href: '/hasta-cuando-comprar-para-navidad', texto: 'Hasta cuándo comprar para que llegue antes de Navidad' },
      },
    ],
    faq: [{ q: '¿Qué conviene regalarle si juega?', a: 'Una notebook gamer (mirá la placa de video y la memoria) o una consola como la PS5 si prefiere jugar en el TV. Son sugerencias nuestras según los datos de cada publicación.' }, ...FAQ_COMUN],
    enlaces: [{ href: `/guias/${SLUG_REGALOS_ELLA}`, texto: 'Regalos para ella en Navidad 2026' }, ...ENLACES_COMUNES],
    cta: { href: '/regalos-navidad', titulo: 'Más regalos de Navidad con el precio de hoy', boton: 'Ver regalos de Navidad 🎄' },
  },
  {
    slug: SLUG_REGALOS_ELLA,
    titulo: 'Regalos para ella en Navidad 2026: notebooks, celulares y tecnología con precio de hoy',
    seoTitulo: 'Regalos para ella en Navidad 2026: notebooks y celulares',
    seoDescripcion:
      'MacBook, notebooks y celulares para regalarle en Navidad, con el precio público leído en Mercado Libre, su hora y la entrega de cada ficha.',
    descripcion: 'Regalos de tecnología para ella (notebooks para trabajar y estudiar y celulares) con el precio público leído en Mercado Libre el 19/12, la hora de lectura y la entrega que mostraba cada ficha.',
    pregunta: '¿Qué regalar de tecnología a ella en Navidad 2026?',
    respuestaCorta:
      'Para trabajar, estudiar o crear, una MacBook o una notebook liviana; para el día a día, un celular de gama alta como el iPhone 17 o el Motorola Signature 27. Cada producto lleva el precio público de la ficha en Mercado Libre, con la fecha y la hora en que lo leímos: puede cambiar, así que confirmá precio y entrega antes de pagar.',
    secciones: [
      {
        h: 'Cómo elegir un regalo de tecnología para ella',
        p: [
          'Lo que más acierta es un regalo que resuelva algo que usa todos los días: la notebook del trabajo o la facultad, el celular que ya no da más. Si dudás, fijate qué usa hoy y qué es lo que más le molesta.',
          'Ordenamos las ideas por uso. Son sugerencias nuestras según lo que dice cada publicación: no probamos los equipos.',
        ],
      },
      {
        h: 'Notebooks para trabajar, estudiar y crear',
        p: [
          'Hay opciones desde las livianas para estudiar y trabajar hasta las MacBook para quien edita fotos o videos. Mirá en la ficha la memoria RAM y el almacenamiento: son los datos que más se notan con el uso y no se pueden ampliar en todos los modelos.',
        ],
        link: { href: '/notebooks-para-regalar-segun-presupuesto', texto: 'Notebooks para regalar según presupuesto' },
      },
      {
        h: 'Celulares',
        p: [
          'Un celular de gama alta es un regalo que se usa todos los días. Compará la cámara, el almacenamiento y el color disponible, y revisá en la publicación cuál es la variante exacta que se vende.',
        ],
        link: { href: '/celulares-para-regalar-segun-presupuesto', texto: 'Celulares para regalar según presupuesto' },
      },
      {
        h: 'Si el regalo tiene que llegar antes del 24',
        p: [
          'La fecha que cuenta es la que muestra la publicación para tu código postal justo antes de pagar. Junto a cada producto dejamos la leyenda de entrega tal como la leímos, con su fecha y hora: sirve de referencia, no de garantía.',
        ],
        link: { href: '/hasta-cuando-comprar-para-navidad', texto: 'Hasta cuándo comprar para que llegue antes de Navidad' },
      },
    ],
    faq: [{ q: '¿Qué notebook conviene regalar para trabajar o estudiar?', a: 'Una liviana con al menos 8 GB de memoria y un SSD. En la ficha de cada producto vas a ver los datos exactos; son sugerencias nuestras y no probamos los equipos.' }, ...FAQ_COMUN],
    enlaces: [{ href: `/guias/${SLUG_REGALOS_EL}`, texto: 'Regalos para él en Navidad 2026' }, ...ENLACES_COMUNES],
    cta: { href: '/regalos-navidad', titulo: 'Más regalos de Navidad con el precio de hoy', boton: 'Ver regalos de Navidad 🎄' },
  },
]

export const FECHAS_GUIAS_REGALOS_1219: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_REGALOS_1219.map(g => [g.slug, { publicada: '2026-12-19', modificada: '2026-12-19' }]),
)
