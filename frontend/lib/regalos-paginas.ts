// Páginas de regalo por precio chico, por persona y de último momento (/regalos-navidad/[presupuesto], 10/12).
// Productos y precios salen del catálogo del día: acá solo se dice qué títulos entran (sin tildes, en minúscula).
// `grupos`: un patrón por tipo de regalo; la página toma uno de cada grupo por vuelta, para que no salgan
// 24 perfumes seguidos.
import { normalizar } from '@/lib/categorias'
import { getOfertas, type ProductWithMargins } from '@/lib/productos'
import { esAccesorioNoDestacar, esMarcaExcluida } from '@/lib/prioridades'

export interface PaginaRegalo {
  slug: string
  /** Texto corto para chips y migas. */
  corto: string
  /** H1. */
  titulo: string
  /** <title> y description. */
  seo: string
  descripcion: string
  min: number
  max: number
  grupos: RegExp[]
  /** Párrafo bajo el H1: cómo elegir. */
  intro: string
  faqs: { q: string; a: string }[]
}

const REGALABLES = [
  /^perfume|^eau de|^colonia/,
  /^auricular/,
  /^(juego de mesa|juguete|bloques|lego|muneca|muneco|peluche|rompecabezas)/,
  /^parlante/,
  /^(termo|mate|set matero|equipo de mate|vaso termico)\b/,
  /^(smartwatch|reloj)/,
  /^mochila/,
  /^(set|kit) .*(maquillaje|brochas|herramientas|parrill|asado|cuchillos)/,
  /^(lampara|velador|luces)/,
  /^(joystick|mouse|teclado)/,
]

export const PAGINAS_REGALO: PaginaRegalo[] = [
  {
    slug: 'hasta-50000',
    corto: 'Hasta $50.000',
    titulo: 'Regalos de Navidad y Reyes por menos de $50.000',
    seo: 'Regalos de Navidad por menos de $50.000 (2026)',
    descripcion: 'Regalos para Navidad y Reyes por menos de $50.000: perfumes, auriculares, juguetes, parlantes y mochilas, con el precio de hoy en Mercado Libre.',
    min: 0,
    max: 50000,
    grupos: REGALABLES,
    intro: 'Con este tope entran perfumes, auriculares, parlantes chicos y juguetes. Elegí por cómo es la persona, no por el tamaño de la caja.',
    faqs: [
      { q: '¿Qué regalo de menos de $50.000 le gusta a casi todos?', a: 'Auriculares, un parlante chico, un perfume que ya use o un juego de mesa para la sobremesa.' },
      { q: '¿Sirve para el amigo invisible?', a: 'Sí. Acordá el tope con el grupo y contá el envío dentro del presupuesto.' },
    ],
  },
  {
    slug: 'para-novio',
    corto: 'Para tu novio',
    titulo: 'Qué regalarle a tu novio en Navidad',
    seo: 'Regalos para novio en Navidad 2026: ideas y precios',
    descripcion: 'Ideas de regalo para tu novio en Navidad: perfumes, auriculares, smartwatch, joystick, parlante y más, con el precio de hoy en Mercado Libre.',
    min: 20000,
    max: 600000,
    grupos: [
      /^perfume.*\b(hombre|men|masculino)\b/,
      /^auricular/,
      /^(smartwatch|reloj inteligente)/,
      /^joystick|^volante/,
      /^parlante/,
      /^(afeitadora|cortadora de pelo|cortabarba)/,
      /^zapatillas.*\bhombre\b/,
      /^mochila/,
    ],
    intro: 'Pensá en qué usa todos los días: perfume, auriculares, reloj o algo para jugar. En perfumes y zapatillas, fijate antes cuál usa y qué talle.',
    faqs: [
      { q: '¿Qué le regalo a mi novio si ya tiene de todo?', a: 'Algo que se gasta o se renueva (un perfume, un corte de barba) o una mejora de algo que usa mucho, como los auriculares.' },
      { q: '¿Qué reviso antes de regalar un reloj inteligente o un joystick?', a: 'Que sea compatible con su celular o su consola. Está en la ficha de la publicación.' },
    ],
  },
  {
    slug: 'para-novia',
    corto: 'Para tu novia',
    titulo: 'Qué regalarle a tu novia en Navidad',
    seo: 'Regalos para novia en Navidad 2026: ideas y precios',
    descripcion: 'Ideas de regalo para tu novia en Navidad: perfumes, planchita, secador, auriculares, smartwatch y más, con el precio de hoy en Mercado Libre.',
    min: 20000,
    max: 600000,
    grupos: [
      /^perfume.*\b(mujer|femenino|her)\b/,
      /^(planchita|plancha de pelo|alisador)/,
      /^auricular/,
      /^(secador de pelo|cepillo secador|rizador|bucleador|modelador)/,
      /^(smartwatch|reloj inteligente)/,
      /^(cartera|mochila.*mujer|bolso)/,
      /^zapatillas.*\bmujer\b/,
      /^(set|kit) .*maquillaje|^kindle|^e-?reader/,
    ],
    intro: 'Funciona mejor lo que ella ya usa en versión mejorada: su perfume, algo para el pelo o auriculares. En zapatillas confirmá el talle.',
    faqs: [
      { q: '¿Qué le regalo a mi novia en Navidad?', a: 'Un perfume que ya le guste, una planchita o secador, auriculares o un reloj inteligente. Elegí según su rutina.' },
      { q: '¿Y si el talle o el color no van?', a: 'Revisá en la publicación la política de cambios y devoluciones antes de comprar.' },
    ],
  },
  {
    slug: 'chicos-de-1-a-3-anos',
    corto: 'Chicos de 1 a 3',
    titulo: 'Regalos para chicos de 1 a 3 años (Navidad y Reyes)',
    seo: 'Regalos para chicos de 1 a 3 años: Navidad y Reyes',
    descripcion: 'Juguetes para chicos de 1 a 3 años para Navidad y Reyes: didácticos, andadores, gimnasios y bloques grandes, con el precio de hoy.',
    min: 0,
    max: 400000,
    grupos: [
      /^(juguete|juego)\b(?!.*(magnet|imantad)).*(didactico|bebe|apilable|encastre)/,
      /^andador/,
      /^gimnasio.*bebe/,
      /^(triciclo|andarin|pata ?pata|buggy)(?!.*(electric|drift|motor))/,
      /^peluche.*bebe/,
    ],
    intro: 'A esta edad importa que las piezas sean grandes y el material resistente. Confirmá la edad recomendada en la publicación.',
    faqs: [
      { q: '¿Qué juguete le regalo a un nene o nena de 1 año?', a: 'Encastres, apilables, un andador o un gimnasio de actividades, siempre sin piezas chicas.' },
      { q: '¿Qué tengo que revisar?', a: 'La edad recomendada, que no tenga piezas que se puedan tragar y si lleva pilas.' },
    ],
  },
  {
    slug: 'chicos-de-4-a-7-anos',
    corto: 'Chicos de 4 a 7',
    titulo: 'Regalos para chicos de 4 a 7 años (Navidad y Reyes)',
    seo: 'Regalos para chicos de 4 a 7 años: Navidad y Reyes',
    descripcion: 'Juguetes para chicos de 4 a 7 años para Navidad y Reyes: bloques, muñecas, pistas, cocinitas, masas y bicicletas, con el precio de hoy.',
    min: 0,
    max: 500000,
    grupos: [
      /^(lego|bloques)(?!.*(\+9|norbert|venator|cuadro|diorama|decorativo))/,
      /^(muneca|muneco)(?!.*taza)/,
      /^(pista|set pista|auto a control|auto control)/,
      /^(cocinita|cocina de juguete|cocina infantil|supermercado)/,
      /^(masas?\b|set de masas|play-?doh)/,
      /^bicicleta(?!.*(rodado 2|r2\d)).*(rodado 1[246]|r1[246]\b|infantil|nene|nena)/,
      /^(auto|moto|cuatriciclo).*(bateria).*(nin|chico|infantil)/,
      /^(juego de mesa)/,
    ],
    intro: 'Entran el juego en grupo y el juego de roles: bloques, muñecas, cocinitas, pistas y la primera bici. Para la bicicleta, medí la altura antes de elegir rodado.',
    faqs: [
      { q: '¿Qué le regalo a un chico de 5 años?', a: 'Bloques para armar, una pista, una cocinita, masas o una bicicleta de rodado chico.' },
      { q: '¿Qué rodado de bicicleta corresponde?', a: 'Como referencia, rodado 12 a 14 para los más chicos y 16 desde los 5 años aproximadamente. Lo que manda es la altura: está en la ficha.' },
    ],
  },
  {
    slug: 'chicos-de-8-a-12-anos',
    corto: 'Chicos de 8 a 12',
    titulo: 'Regalos para chicos de 8 a 12 años (Navidad y Reyes)',
    seo: 'Regalos para chicos de 8 a 12 años: Navidad y Reyes',
    descripcion: 'Regalos para chicos de 8 a 12 años en Navidad y Reyes: Lego, juegos de mesa, monopatines, bicicletas, consolas y auriculares, con el precio de hoy.',
    min: 20000,
    max: 900000,
    grupos: [
      /^lego/,
      /^(juego de mesa)/,
      /^(monopatin|skate|patineta|rollers|patines)(?!.*(adulto|electric|bebe|3-8|43-46))/,
      /^bicicleta.*(rodado 2[04]|r2[04]\b)/,
      /^consola(?!.*(mixer|grabacion))/,
      /^auricular(?!.*\bmono\b).*gamer/,
      /^(drone|microscopio|telescopio)/,
      /^pelota/,
    ],
    intro: 'A esta edad piden cosas más puntuales: preguntá antes. En consolas revisá qué juegos trae y la garantía.',
    faqs: [
      { q: '¿Qué le regalo a un chico de 10 años?', a: 'Un set de Lego, un juego de mesa, un monopatín, una bicicleta rodado 20 o 24, o una consola si entra en el presupuesto.' },
      { q: '¿Cómo acierto con la consola o el juego?', a: 'Preguntá qué consola tiene y revisá que el juego sea de esa plataforma.' },
    ],
  },
  {
    slug: 'ultimo-momento',
    corto: 'Último momento',
    titulo: 'Regalos de Navidad de último momento: qué revisar antes de pagar',
    seo: 'Regalos de Navidad de último momento 2026',
    descripcion: 'Regalos de último momento: cómo ver en Mercado Libre la fecha de entrega para tu zona antes de pagar, e ideas fáciles de acertar con su precio de hoy.',
    min: 20000,
    max: 300000,
    grupos: REGALABLES,
    intro: 'La fecha de entrega depende de tu dirección: abrí la publicación, cargá tu código postal y pagá solo si la fecha te sirve. Estas ideas no necesitan talle.',
    faqs: [
      { q: '¿Cómo sé si el regalo llega antes del 24?', a: 'En la publicación de Mercado Libre, cargá tu código postal y mirá la fecha de entrega antes de pagar. Cambia según la zona y el vendedor.' },
      { q: '¿Y si no llega a tiempo?', a: 'Elegí otra publicación con fecha anterior, o una con retiro en un punto de entrega si la ofrece. Para Reyes tenés hasta el 6 de enero.' },
    ],
  },
]

export const paginaRegalo = (slug: string) => PAGINAS_REGALO.find(p => p.slug === slug)

// Repuestos, accesorios y cosas que matchean un patrón pero no son un regalo.
const NO_REGALO = /repuesto|reemplazo|funda|protector|cargador|soporte|almohadilla|\bmalla\b|correa|estuche|adaptador|usado|reacondicionado|portabebe|reborn|adorno|cascanueces|%/

/** Productos de una página: dentro del precio, uno de cada grupo por vuelta. */
export function productosRegalo(r: Pick<PaginaRegalo, 'min' | 'max' | 'grupos'>): ProductWithMargins[] {
  const vistos = new Set<string>()
  const pool = getOfertas().filter(p => {
    const t = normalizar(p.titulo)
    return p.precio_actual >= r.min && p.precio_actual < r.max && p.url_imagen && !NO_REGALO.test(t) && !esMarcaExcluida(p.titulo) && !esAccesorioNoDestacar(p.titulo)
  })
  const colas = r.grupos.map(g =>
    pool.filter(p => {
      const t = normalizar(p.titulo)
      if (!g.test(t)) return false
      // Mismo producto en dos publicaciones o colores: queda el primero.
      const clave = t.split(/\s+/).slice(0, 4).join(' ')
      if (vistos.has(clave)) return false
      vistos.add(clave)
      return true
    }),
  )
  const out: ProductWithMargins[] = []
  for (let i = 0; colas.some(c => c[i]); i++) for (const c of colas) if (c[i]) out.push(c[i])
  return out
}
