// Enlaces internos de Navidad: hub, rangos, guías y rubros. Los usan el hub, los rangos,
// las guías de regalos y los rubros regalables. Nada de precios: el precio vive en la ficha.

export const RANGOS_NAVIDAD = [
  { href: '/regalos-navidad/hasta-300000', texto: 'Hasta $300 mil' },
  { href: '/regalos-navidad/300000-a-700000', texto: '$300 a $700 mil' },
  { href: '/regalos-navidad/700000-a-1500000', texto: '$700 mil a $1,5 M' },
  { href: '/regalos-navidad/mas-de-1500000', texto: 'Más de $1,5 M' },
] as const

/** Por precio chico, por persona y último momento (lib/regalos-paginas.ts; el test fija que coincidan). */
export const PERSONAS_NAVIDAD = [
  { href: '/regalos-navidad/hasta-50000', texto: 'Hasta $50 mil' },
  { href: '/regalos-navidad/para-novio', texto: 'Para tu novio' },
  { href: '/regalos-navidad/para-novia', texto: 'Para tu novia' },
  { href: '/regalos-navidad/chicos-de-1-a-3-anos', texto: 'Chicos de 1 a 3' },
  { href: '/regalos-navidad/chicos-de-4-a-7-anos', texto: 'Chicos de 4 a 7' },
  { href: '/regalos-navidad/chicos-de-8-a-12-anos', texto: 'Chicos de 8 a 12' },
  { href: '/regalos-navidad/ultimo-momento', texto: 'Último momento' },
] as const

export const GUIAS_PUENTE_NAVIDAD = [
  { href: '/guias/regalos-de-navidad-por-presupuesto', texto: 'Por presupuesto' },
  { href: '/guias/mejores-regalos-tech-para-navidad-2026', texto: 'Regalos tech' },
  { href: '/guias/regalos-tecnologicos-para-hombre', texto: 'Tech para él' },
  { href: '/guias/regalos-tecnologicos-para-mujer', texto: 'Tech para ella' },
  { href: '/guias/regalos-tecnologicos-para-chicos', texto: 'Tech para chicos' },
  { href: '/guias/que-regalar-en-navidad-segun-presupuesto', texto: 'Qué regalar' },
  { href: '/guias/que-regalarle-a-un-chico-en-navidad', texto: 'Para un chico' },
] as const

export const RUBROS_PUENTE_NAVIDAD = [
  { href: '/categoria/notebooks', texto: 'Notebooks' },
  { href: '/categoria/celulares', texto: 'Celulares' },
  { href: '/categoria/smart-tv', texto: 'Smart TV' },
  { href: '/bebes-y-jugueteria', texto: 'Juguetes' },
  { href: '/gamer', texto: 'Gamer' },
  { href: '/categoria/perfumes', texto: 'Perfumes' },
  { href: '/verano', texto: 'Verano' },
] as const

/** Categorías /categoria/[slug] que en diciembre enlazan al hub de regalos. */
export const RUBROS_REGALO = new Set([
  'notebooks', 'celulares', 'smart-tv', 'gamer', 'monitores',
  'bebes-y-jugueteria', 'bicicletas', 'perfumes', 'piletas', 'ventiladores',
  'aire-acondicionado', 'electro-de-cocina', 'freidoras-de-aire',
  'herramientas-electricas', 'colchones', 'parrillas', 'heladeras', 'lavarropas', 'aspiradoras',
])

/** Nichos (NichoHub) que en diciembre enlazan al hub. */
export const NICHOS_REGALO = new Set([
  'herramientas', 'hogar', 'tecno', 'gamer', 'bebes-y-jugueteria', 'pequenos-electrodomesticos',
])

const GUIA_REGALO = /navidad|regalo|rally-/

/** Puentes que se suman al final de una guía de regalos, sin repetir la propia. */
export function puentesDeGuia(slug: string): { href: string; texto: string }[] {
  if (!GUIA_REGALO.test(slug)) return []
  const propia = `/guias/${slug}`
  return [
    { href: '/regalos-navidad', texto: 'Regalos de Navidad' },
    ...PERSONAS_NAVIDAD,
    ...RANGOS_NAVIDAD.slice(0, 2),
    ...GUIAS_PUENTE_NAVIDAD,
    ...RUBROS_PUENTE_NAVIDAD.slice(0, 4),
  ].filter(e => e.href !== propia)
}
