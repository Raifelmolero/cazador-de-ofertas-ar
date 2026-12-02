// Rallies de diciembre 2026 en /regalos-navidad. Cada sección se muestra SOLO dentro de su ventana
// (hora argentina, ambos días inclusive); el sitio se rebuildea varias veces al día, así que se
// calcula con la fecha del build. Solo enlaza fichas /precio/ que ya existen y no muestra montos.
//
// Módulo puro (sin imports): lo prueba bot/tests/test_conv_rallies_0212.py con node.

export interface Rally {
  id: 'rally-loreal' | 'rally-nintendo'
  titulo: string
  desde: string
  hasta: string
  intro: string
  /** Texto corto del acceso directo (banner de Navidad). */
  chip: string
  /** Título del bloque «Más de …» en las fichas del rally. */
  masDe: string
  /** Guía SEO del rally (existe en lib/guias-diciembre-2026.ts). */
  guia: { slug: string; texto: string }
  fichas: { slug: string; nombre: string }[]
}

export const RALLIES: Rally[] = [
  {
    id: 'rally-loreal',
    titulo: 'Rally L’Oréal',
    desde: '2026-12-03',
    hasta: '2026-12-12',
    masDe: 'Más del grupo L’Oréal',
    chip: '💄 Rally L’Oréal: pelo, piel y maquillaje',
    guia: { slug: 'rally-loreal-que-comprar-en-diciembre-2026', texto: 'Guía: qué comprar en el rally L’Oréal' },
    intro: 'Cuidado del pelo, la piel y maquillaje del grupo L’Oréal. Entrá a la ficha para ver el historial y el precio de hoy.',
    fichas: [
      { slug: 'kit-loreal-absolut-repair-molecular-shampoo-mascara-serum-mla66686778', nombre: 'Kit Absolut Repair Molecular' },
      { slug: 'shampoo-l-oreal-x-1500-serie-expert-absolut-repair-p-secos-mla46498757', nombre: 'Shampoo Série Expert Absolut Repair' },
      { slug: 'crema-redensificante-de-dia-vichy-neovadiol-dia-para-piel-mla21459156', nombre: 'Vichy Neovadiol' },
      { slug: 'la-roche-posay-retinol-b3-serum-facial-antiarrugas-profundas-mla73447678', nombre: 'La Roche-Posay Retinol B3' },
      { slug: 'crema-hidratante-cerave-rostro-y-cuerpo-piel-seca-454g-mla19309318', nombre: 'CeraVe hidratante' },
      { slug: 'kerastase-aceite-antifrizz-elixir-ultime-75ml-mla73089380', nombre: 'Kérastase Elixir Ultime' },
      { slug: 'kit-descubrimiento-kerastase-genesis-anti-caida-mla43767552', nombre: 'Kérastase kit Genesis' },
      { slug: 'kerastase-genesis-bain-hydra-fortifiant-shampoo-250-ml-mla19147908', nombre: 'Kérastase Bain Hydra-Fortifiant' },
      { slug: 'maybelline-mascara-lash-sensational-sky-high-very-black-mla50186822', nombre: 'Maybelline Sky High' },
      { slug: 'maybelline-polvo-compacto-fit-me-matificante-poreless-mla28616808', nombre: 'Maybelline Fit Me' },
      { slug: 'maybelline-labial-liquido-super-stay-matte-ink-amazonian-mla23997357', nombre: 'Maybelline Super Stay Matte Ink' },
      { slug: 'kit-elvive-dream-liso-mla53514934', nombre: 'Elvive Dream Liso' },
      { slug: 'kit-elvive-reparacion-total-5-400ml-mla48937659', nombre: 'Elvive Reparación Total 5' },
    ],
  },
  {
    id: 'rally-nintendo',
    titulo: 'Rally Nintendo',
    desde: '2026-12-05',
    hasta: '2026-12-19',
    masDe: 'Más de Nintendo',
    chip: '🎮 Rally Nintendo: consolas y juegos',
    guia: { slug: 'rally-nintendo-que-consola-y-juegos-regalar-2026', texto: 'Guía: qué consola y juegos de Nintendo regalar' },
    intro: 'Consolas y juegos de Nintendo para regalar. Entrá a la ficha para ver el historial y el precio de hoy.',
    fichas: [
      { slug: 'consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025', nombre: 'Switch 2 + Mario Kart World' },
      { slug: 'consola-nintendo-switch-2-mla48921521', nombre: 'Consola Switch 2' },
      { slug: 'consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132', nombre: 'Switch OLED' },
      { slug: 'nintendo-switch-lite-32gb-azul-mla17974763', nombre: 'Switch Lite' },
      { slug: 'mario-kart-world-nintendo-switch-2-fisico-mla51929491', nombre: 'Mario Kart World' },
      { slug: 'mario-kart-8-deluxe-nintendo-switch-fisico-mla6407334', nombre: 'Mario Kart 8 Deluxe' },
      { slug: 'zelda-tears-of-the-kingdom-switch-2-edition-fisico-mla49823187', nombre: 'Zelda Tears of the Kingdom (Switch 2)' },
      { slug: 'pokemon-legends-z-a-nintendo-switch-mla53220256', nombre: 'Pokémon Legends: Z-A' },
      { slug: 'pokemon-pokopia-nintendo-switch-2-mla63980306', nombre: 'Pokémon Pokopia' },
      { slug: 'super-mario-party-jamboree-switch-2-fisico-mla51967025', nombre: 'Mario Party Jamboree (Switch 2)' },
      { slug: 'super-mario-party-jamboree-nintendo-switch-mla47224089', nombre: 'Mario Party Jamboree (Switch)' },
      { slug: 'mario-tennis-fever-nintendo-switch-2-mla63300779', nombre: 'Mario Tennis Fever' },
    ],
  },
]

const ms = (fecha: string, hora = '00:00:00') => new Date(`${fecha}T${hora}-03:00`).getTime()

/** Rallies cuya ventana incluye `ahora` (hora argentina, inicio y fin inclusive). */
export function ralliesVigentes(ahora = new Date()): Rally[] {
  const t = ahora.getTime()
  return RALLIES.filter(r => t >= ms(r.desde) && t <= ms(r.hasta, '23:59:59.999'))
}

/** Rallies que todavía no terminaron a `ahora` (vigentes o por empezar). La página los pone en el HTML y
 *  `components/VentanaRally.tsx` decide en el navegador, con la hora argentina real, cuáles se ven: así el
 *  rally aparece el día que arranca aunque el último deploy sea de antes (deploys cada 3 días). */
export function ralliesNoTerminados(ahora = new Date()): Rally[] {
  const t = ahora.getTime()
  return RALLIES.filter(r => t <= ms(r.hasta, '23:59:59.999'))
}

/** Inicio y fin (ms, hora argentina) de la ventana de un rally. */
export function ventanaRally(r: Pick<Rally, 'desde' | 'hasta'>): { inicio: number; fin: number } {
  return { inicio: ms(r.desde), fin: ms(r.hasta, '23:59:59.999') }
}

/** Rally al que pertenece una ficha /precio/ (por slug), o undefined. */
export function rallyDeFicha(slug: string): Rally | undefined {
  return RALLIES.find(r => r.fichas.some(f => f.slug === slug))
}
