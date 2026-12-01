// Fichas /precio/[slug] de productos que el bot NO sigue solo (update_seguimiento solo suma
// los de ganancia esperada alta) pero que están confirmados para el sitio. Lote ctr-cta del
// 24/11/2026: las 2 herramientas confirmadas (martillo demoledor Lusqtoff y llave de impacto
// Pektra).
//
// Por qué acá y no en data/seguimiento.json: ese archivo lo reescribe el bot 3 veces por día
// en main; editarlo en una rama choca en el merge. Si el bot empieza a seguir uno de estos
// ids, manda su entrada (lib/seguimiento.ts no pisa las del bot).
//
// Cada dato sale del repo, nada inventado:
// - título, link de afiliado y foto: frontend/data/productos_rentables.json (corte 23/11)
// - serie, mínimo y fechas: bot/state/price_history.json (min/min_ts/first_ts/last/last_ts),
//   bot/state/ofertas_manuales.json (precio de carga y fecha `agregada`) y, para el martillo,
//   bot/state/precio_testigo_2026.json (99.999 el 03/10).
// Lote rallies 2/12: Switch 2, Switch OLED, kit L'Oréal y PS5 Slim (fuentes en verano-navidad-0112.json).
// Lote 2 del 1/12: 10 fichas más (auriculares, joystick y grupo L'Oréal) con id, precio y fecha de
// productos_rentables.json (corte 18-21/11, NO reconfirmados en ML vivo).
// Se dejan de mostrar a los 60 días de `ultimo_visto`, igual que las del bot.
import type { Seguido } from '@/lib/seguimiento'

export interface SeguidoManual extends Seguido {
  /** <title> y comienzo de la meta description (la página le suma el último precio visto de la serie). Sin «mínimo». */
  seoTitulo: string
  seoDescripcion: string
}

export const SEGUIDOS_MANUALES: SeguidoManual[] = [
  {
    id: 'MLA25570995',
    slug: 'martillo-demoledor-900w-8-5-joules-lusqtoff-maletin-color-mla25570995',
    titulo: 'Martillo Demoledor 900w 8,5 Joules Lusqtoff Maletin Color Naranja',
    url: 'https://www.mercadolibre.com.ar/martillo-demoledor-900w-85-joules-lusqtoff-maletin-color-naranja/p/MLA25570995?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_665272-MLU78713137057_082024-F.webp',
    precio_lista: 181999,
    ultimo_visto: '2026-11-24',
    relampago: false,
    min: 94108,
    min_ts: '2026-11-21',
    desde: '2026-10-03',
    serie: [
      ['2026-10-03', 99999],
      ['2026-11-21', 94108],
      ['2026-11-24', 94108],
    ],
    seoTitulo: 'Martillo demoledor Lusqtoff 900 W 8,5 J: precio hoy',
    seoDescripcion:
      'Martillo demoledor Lusqtoff 900 W, 8,5 J, con maletín: precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA42782167',
    slug: 'llave-impacto-inalambrica-20v-1-2-pulgadas-pektra-brushless-mla42782167',
    titulo: 'Llave Impacto Inalámbrica 20v 1/2 Pulgadas Pektra Brushless',
    url: 'https://www.mercadolibre.com.ar/llave-impacto-inalambrica-20v-12-pulgadas-pektra-brushless/p/MLA42782167?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_764441-MLA115250057830_082026-F.webp',
    precio_lista: 139999,
    ultimo_visto: '2026-11-24',
    relampago: false,
    min: 99999,
    min_ts: '2026-11-15',
    desde: '2026-11-15',
    serie: [
      ['2026-11-15', 99999],
      ['2026-11-21', 99999],
      ['2026-11-24', 99999],
    ],
    seoTitulo: 'Llave de impacto Pektra 20 V brushless 1/2": precio hoy',
    seoDescripcion:
      'Llave de impacto inalámbrica Pektra 20 V brushless de 1/2": precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA80242025',
    slug: 'consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025',
    titulo: 'Consola Nintendo Switch 2 + Juego Descargable Mario Kart World + Código De 3 Meses De Nintendo Switch Online',
    url: 'https://www.mercadolibre.com.ar/consola-nintendo-switch-2-juego-descargable-mario-kart-world-codigo-de-3-meses-de-nintendo-switch-online/p/MLA80242025?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_860675-MLA118776527077_102026-F.webp',
    precio_lista: 1859999,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 1599999,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [
      ['2026-12-01', 1599999],
    ],
    seoTitulo: "Nintendo Switch 2 + Mario Kart World: precio hoy",
    seoDescripcion:
      "Nintendo Switch 2 con Mario Kart World y 3 meses de Nintendo Switch Online: precio de hoy en Mercado Libre e historial.",
  },
  {
    id: 'MLA31000132',
    slug: 'consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132',
    titulo: 'Consola Nintendo Switch Oled + Juego Descargable Super Mario Bros. Wonder + Código De 3 Meses De Nintendo Switch Online',
    url: 'https://www.mercadolibre.com.ar/consola-nintendo-switch-oled-juego-descargable-super-mario-bros-wonder-codigo-de-3-meses-de-nintendo-switch-online/p/MLA31000132?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_813812-MLA118587329809_102026-F.webp',
    precio_lista: 1039999,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 799999,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [
      ['2026-12-01', 799999],
    ],
    seoTitulo: "Nintendo Switch OLED + Super Mario Bros. Wonder: precio hoy",
    seoDescripcion:
      "Nintendo Switch OLED con Super Mario Bros. Wonder y 3 meses de Nintendo Switch Online: precio de hoy en Mercado Libre e historial.",
  },
  {
    id: 'MLA66686778',
    slug: 'kit-loreal-absolut-repair-molecular-shampoo-mascara-serum-mla66686778',
    titulo: 'Kit Loreal Absolut Repair Molecular Shampoo Mascara Serum',
    url: 'https://www.mercadolibre.com.ar/kit-loreal-absolut-repair-molecular-shampoo-mascara-serum/p/MLA66686778?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_906409-MLA107996763566_032026-F.webp',
    precio_lista: 339300,
    ultimo_visto: '2026-11-11',
    relampago: false,
    min: 234117,
    min_ts: '2026-11-11',
    desde: '2026-11-11',
    serie: [
      ['2026-11-11', 234117],
    ],
    seoTitulo: "Kit L'Oréal Professionnel Absolut Repair Molecular: precio hoy",
    seoDescripcion:
      "Kit L'Oréal Professionnel Absolut Repair Molecular (shampoo, máscara y sérum): precio de hoy en Mercado Libre e historial.",
  },
  {
    id: 'MLA28616777',
    slug: 'sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777',
    titulo: 'Sony PlayStation 5 Slim 1TB Standard color blanco',
    url: 'https://www.mercadolibre.com.ar/sony-playstation-5-slim-1tb-standard-color-blanco/p/MLA28616777?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_870071-MLA99964558223_112025-F.webp',
    precio_lista: 2120999, // sin precio anterior: el campo es obligatorio, va el mismo precio (no es un descuento)
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 2120999,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [
      ['2026-12-01', 2120999],
    ],
    seoTitulo: "PlayStation 5 Slim 1 TB Standard: precio hoy",
    seoDescripcion:
      "Sony PlayStation 5 Slim 1 TB Standard blanca: precio de hoy en Mercado Libre e historial.",
  },
  {
    id: 'MLA39428903',
    slug: 'auriculares-inalambricos-jbl-live-beam-3-true-color-con-mla39428903',
    titulo: 'Auriculares Inalámbricos JBL Live Beam 3 True Color con Cancelación de Ruido',
    url: 'https://www.mercadolibre.com.ar/auriculares-inalambricos-jbl-live-beam-3-true-color-con-cancelacion-de-ruido/p/MLA39428903?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_710273-MLA100031212881_122025-F.webp',
    precio_lista: 214999, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-18',
    relampago: false,
    min: 214999,
    min_ts: '2026-11-18',
    desde: '2026-11-18',
    serie: [
      ['2026-11-18', 214999],
    ],
    seoTitulo: 'Auriculares JBL Live Beam 3 con ANC: precio hoy',
    seoDescripcion:
      'Auriculares JBL Live Beam 3 con cancelación de ruido: precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA48785783',
    slug: 'auriculares-inalambricos-bluetooth-sony-wf-c710n-azul-noise-mla48785783',
    titulo: 'Auriculares Inalámbricos Bluetooth Sony WF-C710N Azul Noise Cancelling',
    url: 'https://www.mercadolibre.com.ar/auriculares-inalambricos-bluetooth-sony-wf-c710n-azul-noise-cancelling/p/MLA48785783?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_740232-MLA88952192339_072025-F.webp',
    precio_lista: 139990, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-19',
    relampago: false,
    min: 139990,
    min_ts: '2026-11-19',
    desde: '2026-11-19',
    serie: [
      ['2026-11-19', 139990],
    ],
    seoTitulo: 'Auriculares Sony WF-C710N: precio hoy',
    seoDescripcion:
      'Auriculares Sony WF-C710N con Noise Cancelling: precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA63948159',
    slug: 'auriculares-inalambricos-bluetooth-negros-jbl-tune-730bt-mla63948159',
    titulo: 'Auriculares inalámbricos Bluetooth negros Jbl Tune 730bt',
    url: 'https://www.mercadolibre.com.ar/auriculares-inalambricos-bluetooth-negros-jbl-tune-730bt/p/MLA63948159?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_831080-MLA103471866760_012026-F.webp',
    precio_lista: 145999, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-21',
    relampago: false,
    min: 145999,
    min_ts: '2026-11-21',
    desde: '2026-11-21',
    serie: [
      ['2026-11-21', 145999],
    ],
    seoTitulo: 'Auriculares JBL Tune 730BT: precio hoy',
    seoDescripcion:
      'Auriculares Bluetooth JBL Tune 730BT negros: precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA33997846',
    slug: 'joystick-inalambrico-sony-dualsense-para-playstation-5-color-mla33997846',
    titulo: 'Joystick Inalámbrico Sony DualSense para PlayStation 5 Color Blanco CFI-ZCT1W',
    url: 'https://www.mercadolibre.com.ar/joystick-inalambrico-sony-dualsense-para-playstation-5-color-blanco-cfi-zct1w/p/MLA33997846?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_990187-MLU74649860109_022024-F.webp',
    precio_lista: 144999, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-18',
    relampago: false,
    min: 144999,
    min_ts: '2026-11-18',
    desde: '2026-11-18',
    serie: [
      ['2026-11-18', 144999],
    ],
    seoTitulo: 'Joystick DualSense para PS5 blanco: precio hoy',
    seoDescripcion:
      'Joystick Sony DualSense blanco para PlayStation 5: precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA45600512',
    slug: 'perfume-amaderado-floral-hombre-yves-saint-laurent-myslf-mla45600512',
    titulo: 'Perfume Amaderado Floral Hombre Yves Saint Laurent MYSLF 60ml',
    url: 'https://www.mercadolibre.com.ar/perfume-amaderado-floral-hombre-yves-saint-laurent-myslf-60ml/p/MLA45600512?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_638254-MLA86360027306_062025-F.webp',
    precio_lista: 179400, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-18',
    relampago: false,
    min: 179400,
    min_ts: '2026-11-18',
    desde: '2026-11-18',
    serie: [
      ['2026-11-18', 179400],
    ],
    seoTitulo: 'Perfume YSL MYSLF 60 ml: precio hoy',
    seoDescripcion:
      'Perfume Yves Saint Laurent MYSLF de 60 ml para hombre: precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA36428179',
    slug: 'giorgio-armani-code-eau-de-toilette-15ml-travel-size-para-mla36428179',
    titulo: 'Giorgio Armani Code Eau de Toilette 15ml Travel Size Para Hombre',
    url: 'https://www.mercadolibre.com.ar/giorgio-armani-code-eau-de-toilette-15ml-travel-size-para-hombre/p/MLA36428179?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_636423-MLU78803064683_082024-F.webp',
    precio_lista: 64995, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-18',
    relampago: false,
    min: 64995,
    min_ts: '2026-11-18',
    desde: '2026-11-18',
    serie: [
      ['2026-11-18', 64995],
    ],
    seoTitulo: 'Armani Code Eau de Toilette 15 ml: precio hoy',
    seoDescripcion:
      'Giorgio Armani Code Eau de Toilette de 15 ml para hombre: precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA46498757',
    slug: 'shampoo-l-oreal-x-1500-serie-expert-absolut-repair-p-secos-mla46498757',
    titulo: 'Shampoo L´Oréal X 1500 Série Expert Absolut Repair P/ Secos',
    url: 'https://www.mercadolibre.com.ar/shampoo-loreal-x-1500-serie-expert-absolut-repair-p-secos/p/MLA46498757?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_956648-MLA82762412939_022025-F.webp',
    precio_lista: 158501, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-21',
    relampago: false,
    min: 158501,
    min_ts: '2026-11-21',
    desde: '2026-11-21',
    serie: [
      ['2026-11-21', 158501],
    ],
    seoTitulo: "Shampoo L'Oréal Absolut Repair 1500: precio hoy",
    seoDescripcion:
      "Shampoo L'Oréal Série Expert Absolut Repair x 1500: precio de hoy en Mercado Libre e historial.",
  },
  {
    id: 'MLA21459156',
    slug: 'crema-redensificante-de-dia-vichy-neovadiol-dia-para-piel-mla21459156',
    titulo: 'Crema redensificante de día Vichy Neovadiol día para piel normal a mixta de 50mL',
    url: 'https://www.mercadolibre.com.ar/crema-redensificante-de-dia-vichy-neovadiol-dia-para-piel-normal-a-mixta-de-50ml/p/MLA21459156?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_835882-MLU72836405647_112023-F.webp',
    precio_lista: 112505, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-19',
    relampago: false,
    min: 112505,
    min_ts: '2026-11-19',
    desde: '2026-11-19',
    serie: [
      ['2026-11-19', 112505],
    ],
    seoTitulo: 'Vichy Neovadiol crema de día 50 ml: precio hoy',
    seoDescripcion:
      'Crema de día Vichy Neovadiol de 50 ml para piel normal a mixta: precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA73447678',
    slug: 'la-roche-posay-retinol-b3-serum-facial-antiarrugas-profundas-mla73447678',
    titulo: 'La Roche Posay Retinol B3 Serum Facial Antiarrugas Profundas Momento de aplicación Día Tipo de piel Acneica',
    url: 'https://www.mercadolibre.com.ar/la-roche-posay-retinol-b3-serum-facial-antiarrugas-profundas-momento-de-aplicacion-dia-tipo-de-piel-acneica/p/MLA73447678?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_639835-MLA113159738419_062026-F.webp',
    precio_lista: 79687, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-19',
    relampago: false,
    min: 79687,
    min_ts: '2026-11-19',
    desde: '2026-11-19',
    serie: [
      ['2026-11-19', 79687],
    ],
    seoTitulo: 'La Roche-Posay Retinol B3 sérum: precio hoy',
    seoDescripcion:
      'Sérum facial La Roche-Posay Retinol B3 antiarrugas: precio de hoy en Mercado Libre e historial.',
  },
  {
    id: 'MLA19309318',
    slug: 'crema-hidratante-cerave-rostro-y-cuerpo-piel-seca-454g-mla19309318',
    titulo: 'Crema Hidratante Cerave Rostro Y Cuerpo Piel Seca 454g',
    url: 'https://www.mercadolibre.com.ar/crema-hidratante-cerave-rostro-y-cuerpo-piel-seca-454g/p/MLA19309318?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_888092-MLA79465086133_092024-F.webp',
    precio_lista: 50889, // sin precio anterior confiable: va el mismo precio (no es un descuento)
    ultimo_visto: '2026-11-18',
    relampago: false,
    min: 50889,
    min_ts: '2026-11-18',
    desde: '2026-11-18',
    serie: [
      ['2026-11-18', 50889],
    ],
    seoTitulo: 'CeraVe crema hidratante 454 g: precio hoy',
    seoDescripcion:
      'Crema hidratante CeraVe para piel seca de 454 g: precio de hoy en Mercado Libre e historial.',
  },
]

/** Días que una ficha sigue viva sin volver a verse (SEGUIMIENTO_MAX_DIAS del bot). */
export const DIAS_VIGENCIA_MANUAL = 60

/** Las manuales que siguen vivas a la fecha `actualizado` ('AAAA-MM-DD') y que el bot no sigue ya. */
export function seguidosManualesVivos(actualizado: string, idsDelBot: Set<string>): Seguido[] {
  const ref = /^\d{4}-\d{2}-\d{2}/.test(actualizado) ? new Date(`${actualizado.slice(0, 10)}T00:00:00Z`) : new Date()
  const limite = new Date(ref.getTime() - DIAS_VIGENCIA_MANUAL * 86_400_000).toISOString().slice(0, 10)
  return SEGUIDOS_MANUALES.filter(s => !idsDelBot.has(s.id) && s.ultimo_visto >= limite).map(s => ({
    id: s.id,
    slug: s.slug,
    titulo: s.titulo,
    url: s.url,
    img: s.img,
    precio_lista: s.precio_lista,
    ultimo_visto: s.ultimo_visto,
    relampago: s.relampago,
    min: s.min,
    min_ts: s.min_ts,
    desde: s.desde,
    serie: s.serie,
  }))
}

export const seoManual = (id: string) => SEGUIDOS_MANUALES.find(s => s.id === id)
