// Bloque «Más elegidos para regalar» (deploy 2/12): solo enlaces internos a
// fichas /precio/ que ya existen. Sin precios escritos a mano, sin %, sin
// «mínimo histórico». No se agregan páginas nuevas.
// Juegos de Switch y Switch Lite: fichas sin precio registrado (lote Radar 2/12).
// Nintendo (rally 5–19/12): en el repo no hay MLA de juegos sueltos de Switch
// (Mario Kart / Zelda / Pokémon, etc.). Entran los dos bundles que sí tienen
// ficha: Switch 2 + Mario Kart World y Switch OLED + Super Mario Bros. Wonder.

export type ElegidoRegalo = {
  slug: string
  etiqueta: string
}

/** Fichas que ya están en el sitio (seguimiento.json o seguidos-manuales.ts). */
export const MAS_ELEGIDOS_REGALAR: ElegidoRegalo[] = [
  {
    slug: 'consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025',
    etiqueta: 'Nintendo Switch 2 + Mario Kart World',
  },
  {
    slug: 'consola-nintendo-switch-2-mla48921521',
    etiqueta: 'Consola Nintendo Switch 2',
  },
  {
    slug: 'consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132',
    etiqueta: 'Nintendo Switch OLED + Super Mario Bros. Wonder',
  },
  {
    slug: 'sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777',
    etiqueta: 'PlayStation 5 Slim 1 TB',
  },
  {
    slug: 'apple-iphone-17-pro-512-gb-azul-profundo-distribuidor-mla1055308802',
    etiqueta: 'iPhone 17 Pro 512 GB',
  },
  {
    slug: 'apple-2026-macbook-neo-de-13-pulgadas-chip-a18-mla1066172678',
    etiqueta: 'MacBook Neo 13"',
  },
  {
    slug: 'reloj-apple-watch-ultra-3-49mm-titanio-gps-cellular-mla2044328997',
    etiqueta: 'Apple Watch Ultra 3',
  },
  {
    slug: 'apple-airpods-pro-3-color-blanco-con-cancelacion-de-mla54106888',
    etiqueta: 'AirPods Pro 3',
  },
  {
    slug: 'joystick-inalambrico-sony-dualsense-para-playstation-5-color-mla33997846',
    etiqueta: 'Joystick DualSense para PS5',
  },
  {
    slug: 'auriculares-inalambricos-jbl-live-beam-3-true-color-con-mla39428903',
    etiqueta: 'Auriculares JBL Live Beam 3',
  },
  {
    slug: 'mario-kart-world-nintendo-switch-2-fisico-mla51929491',
    etiqueta: 'Mario Kart World (Switch 2)',
  },
  {
    slug: 'mario-kart-8-deluxe-nintendo-switch-fisico-mla6407334',
    etiqueta: 'Mario Kart 8 Deluxe (Switch)',
  },
  {
    slug: 'zelda-tears-of-the-kingdom-switch-2-edition-fisico-mla49823187',
    etiqueta: 'Zelda Tears of the Kingdom (Switch 2)',
  },
  {
    slug: 'pokemon-legends-z-a-nintendo-switch-mla53220256',
    etiqueta: 'Pokémon Legends Z-A (Switch)',
  },
  {
    slug: 'pokemon-pokopia-nintendo-switch-2-mla63980306',
    etiqueta: 'Pokémon Pokopia (Switch 2)',
  },
  {
    slug: 'super-mario-party-jamboree-switch-2-fisico-mla51967025',
    etiqueta: 'Super Mario Party Jamboree (Switch 2)',
  },
  {
    slug: 'super-mario-party-jamboree-nintendo-switch-mla47224089',
    etiqueta: 'Super Mario Party Jamboree (Switch)',
  },
  {
    slug: 'mario-tennis-fever-nintendo-switch-2-mla63300779',
    etiqueta: 'Mario Tennis Fever (Switch 2)',
  },
  {
    slug: 'nintendo-switch-lite-32gb-azul-mla17974763',
    etiqueta: 'Nintendo Switch Lite 32 GB azul',
  },
]

/** Slugs de fichas de consolas o regalos donde se muestra el bloque (sin herramientas). */
export const FICHAS_CONSOLA_O_REGALO = new Set([
  ...MAS_ELEGIDOS_REGALAR.map(e => e.slug),
  'kit-loreal-absolut-repair-molecular-shampoo-mascara-serum-mla66686778',
  'auriculares-inalambricos-bluetooth-sony-wf-c710n-azul-noise-mla48785783',
  'auriculares-inalambricos-bluetooth-negros-jbl-tune-730bt-mla63948159',
  'perfume-amaderado-floral-hombre-yves-saint-laurent-myslf-mla45600512',
  'giorgio-armani-code-eau-de-toilette-15ml-travel-size-para-mla36428179',
  'shampoo-l-oreal-x-1500-serie-expert-absolut-repair-p-secos-mla46498757',
  'crema-redensificante-de-dia-vichy-neovadiol-dia-para-piel-mla21459156',
  'la-roche-posay-retinol-b3-serum-facial-antiarrugas-profundas-mla73447678',
  'crema-hidratante-cerave-rostro-y-cuerpo-piel-seca-454g-mla19309318',
  'apple-iphone-17-pro-max-256-gb-color-plata-mla55308605',
])

export function masElegidosParaRegalar(exceptoSlug?: string): ElegidoRegalo[] {
  return MAS_ELEGIDOS_REGALAR.filter(e => e.slug !== exceptoSlug)
}

export function mostrarMasElegidosEnFicha(slug: string): boolean {
  return FICHAS_CONSOLA_O_REGALO.has(slug)
}
