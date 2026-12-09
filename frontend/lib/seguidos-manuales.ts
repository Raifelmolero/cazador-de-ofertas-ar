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
  /** Ficha top (lib/seo esFichaTop): la meta va tal cual, sin la plantilla de precio (≤ 155, datos verificados a mano). */
  metaPropia?: boolean
  /** Sin precio leído: la ficha manda a «Ver precio en Mercado Libre» y no muestra montos ni mínimo. `serie` va vacía. */
  sinPrecioRegistrado?: boolean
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
    id: 'MLA80242009',
    slug: 'consola-nintendo-switch-2-juego-descargable-ea-sports-fc-27-mla80242009',
    titulo: 'Consola Nintendo Switch 2 + Juego Descargable EA Sports FC 27',
    url: 'https://www.mercadolibre.com.ar/p/MLA80242009?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_891780-MLA118776556471_102026-F.webp',
    precio_lista: 1869999,
    ultimo_visto: '2026-12-08',
    relampago: false,
    min: 1599999,
    min_ts: '2026-12-08',
    desde: '2026-12-08',
    serie: [
      ['2026-12-08', 1599999],
    ],
    // SEO 5/12: precio y cuotas confirmados por el dueño el 4/12.
    // SEO 4/12: el nombre antes de «:» arma «… : precio hoy en Argentina» (60 justos).
    seoTitulo: "Nintendo Switch 2 + EA Sports FC 27: precio hoy",
    seoDescripcion:
      "Switch 2 + FC 27 en la Tienda oficial Nintendo: $1.599.999 en 12 cuotas sin interés con Mastercard, Cabal, Argencard o Diners. Mirá precio y cuotas hoy.",
    metaPropia: true,
  },
  {
    id: 'MLA80242025',
    slug: 'consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025',
    titulo: 'Consola Nintendo Switch 2 + Juego Descargable Mario Kart World + Código De 3 Meses De Nintendo Switch Online',
    url: 'https://www.mercadolibre.com.ar/consola-nintendo-switch-2-juego-descargable-mario-kart-world-codigo-de-3-meses-de-nintendo-switch-online/p/MLA80242025?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_860675-MLA118776527077_102026-F.webp',
    precio_lista: 1859999,
    ultimo_visto: '2026-12-08',
    relampago: false,
    min: 1536267,
    min_ts: '2026-12-04',
    desde: '2026-12-01',
    serie: [
      ['2026-12-01', 1599999],
      ['2026-12-04', 1536267],
      ['2026-12-08', 1599999],
    ],
    seoTitulo: "Nintendo Switch 2 + Mario Kart: precio hoy",
    seoDescripcion:
      "Nintendo Switch 2 con Mario Kart World y 3 meses de Nintendo Switch Online: $1.599.999 en Mercado Libre el 8/12. Mirá precio y cuotas hoy.",
    metaPropia: true,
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
    // Lo de antes de «:» es el nombre de la plantilla top (lib/seo tituloPrecioHoy): corto para que entre «Argentina» en 60.
    seoTitulo: "Nintendo Switch OLED + Mario Wonder: precio hoy",
    seoDescripcion:
      "Nintendo Switch OLED con Super Mario Bros. Wonder y 3 meses de Nintendo Switch Online: un regalo seguro para Navidad. Mirá precio y cuotas hoy.",
    metaPropia: true,
  },
  {
    id: 'MLA66686778',
    slug: 'kit-loreal-absolut-repair-molecular-shampoo-mascara-serum-mla66686778',
    titulo: 'Kit Loreal Absolut Repair Molecular Shampoo Mascara Serum',
    url: 'https://www.mercadolibre.com.ar/kit-loreal-absolut-repair-molecular-shampoo-mascara-serum/p/MLA66686778?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_906409-MLA107996763566_032026-F.webp',
    precio_lista: 339300,
    ultimo_visto: '2026-12-04',
    relampago: false,
    min: 234117,
    min_ts: '2026-11-11',
    desde: '2026-11-11',
    serie: [
      ['2026-11-11', 234117],
      ['2026-12-04', 292345],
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
    ultimo_visto: '2026-12-08',
    relampago: false,
    min: 2120999,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [
      ['2026-12-01', 2120999],
      ['2026-12-08', 2200999],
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
  // Lote Radar 2/12: ids de catálogo SIN precio registrado (sinPrecioRegistrado). Fuente: regalos-faltantes-0112.md.
  // precio_lista/min/serie son relleno: la ficha no los muestra. ultimo_visto solo evita que caduque.
  {
    id: 'MLA51929491',
    slug: 'mario-kart-world-nintendo-switch-2-fisico-mla51929491',
    titulo: 'Mario Kart World Nintendo Switch 2 Físico',
    url: 'https://www.mercadolibre.com.ar/p/MLA51929491?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Mario Kart World para Switch 2 (físico): ver precio',
    seoDescripcion:
      'Mario Kart World físico para Nintendo Switch 2: ver precio en Mercado Libre y entrar a la publicación.',
  },
  {
    id: 'MLA6407334',
    slug: 'mario-kart-8-deluxe-nintendo-switch-fisico-mla6407334',
    titulo: 'Mario Kart 8 Deluxe Deluxe Edition Nintendo Switch (Físico)',
    url: 'https://www.mercadolibre.com.ar/p/MLA6407334?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Mario Kart 8 Deluxe para Switch (físico): ver precio',
    seoDescripcion:
      'Mario Kart 8 Deluxe físico para Nintendo Switch: ver precio en Mercado Libre y entrar a la publicación.',
  },
  {
    id: 'MLA49823187',
    slug: 'zelda-tears-of-the-kingdom-switch-2-edition-fisico-mla49823187',
    titulo: 'The Legend of Zelda Tears of the Kingdom Nintendo Switch 2 Edition Físico',
    url: 'https://www.mercadolibre.com.ar/p/MLA49823187?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Zelda Tears of the Kingdom Switch 2: ver precio',
    seoDescripcion:
      'Zelda Tears of the Kingdom, Nintendo Switch 2 Edition, en físico: ver precio en Mercado Libre.',
  },
  {
    id: 'MLA53220256',
    slug: 'pokemon-legends-z-a-nintendo-switch-mla53220256',
    titulo: 'Pokemon Legends: Z-A Nintendo Switch',
    url: 'https://www.mercadolibre.com.ar/p/MLA53220256?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Pokémon Legends Z-A para Nintendo Switch: ver precio',
    seoDescripcion:
      'Pokémon Legends: Z-A para Nintendo Switch: ver precio en Mercado Libre y entrar a la publicación.',
  },
  {
    id: 'MLA63980306',
    slug: 'pokemon-pokopia-nintendo-switch-2-mla63980306',
    titulo: 'Pokémon Pokopia Nintendo Switch 2',
    url: 'https://www.mercadolibre.com.ar/p/MLA63980306?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Pokémon Pokopia para Switch 2: ver precio',
    seoDescripcion:
      'Pokémon Pokopia para Nintendo Switch 2: ver precio en Mercado Libre y entrar a la publicación.',
  },
  {
    id: 'MLA51967025',
    slug: 'super-mario-party-jamboree-switch-2-fisico-mla51967025',
    titulo: 'Super Mario Party Jamboree para Nintendo Switch 2 Físico',
    url: 'https://www.mercadolibre.com.ar/p/MLA51967025?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Super Mario Party Jamboree Switch 2 (físico): ver precio',
    seoDescripcion:
      'Super Mario Party Jamboree físico para Nintendo Switch 2: ver precio en Mercado Libre.',
  },
  {
    id: 'MLA47224089',
    slug: 'super-mario-party-jamboree-nintendo-switch-mla47224089',
    titulo: 'Super Mario Party Jamboree Nintendo Switch',
    url: 'https://www.mercadolibre.com.ar/p/MLA47224089?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Super Mario Party Jamboree para Switch: ver precio',
    seoDescripcion:
      'Super Mario Party Jamboree para Nintendo Switch: ver precio en Mercado Libre y entrar a la publicación.',
  },
  {
    id: 'MLA63300779',
    slug: 'mario-tennis-fever-nintendo-switch-2-mla63300779',
    titulo: 'Mario Tennis Fever Nintendo Switch 2',
    url: 'https://www.mercadolibre.com.ar/p/MLA63300779?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Mario Tennis Fever para Nintendo Switch 2: ver precio',
    seoDescripcion:
      'Mario Tennis Fever para Nintendo Switch 2: ver precio en Mercado Libre y entrar a la publicación.',
  },
  {
    id: 'MLA17974763',
    slug: 'nintendo-switch-lite-32gb-azul-mla17974763',
    titulo: 'Nintendo Switch Lite 32GB Color Azul',
    url: 'https://www.mercadolibre.com.ar/p/MLA17974763?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Nintendo Switch Lite 32 GB azul: ver precio',
    seoDescripcion:
      'Consola Nintendo Switch Lite de 32 GB, color azul: ver precio en Mercado Libre y entrar a la publicación.',
  },
  {
    id: 'MLA73089380',
    slug: 'kerastase-aceite-antifrizz-elixir-ultime-75ml-mla73089380',
    titulo: 'kerastase Aceite Antifrizz Recargable 75ml Elixir Ultime',
    url: 'https://www.mercadolibre.com.ar/p/MLA73089380?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Kérastase Elixir Ultime aceite antifrizz 75 ml: ver precio',
    seoDescripcion:
      'Aceite antifrizz recargable Kérastase Elixir Ultime de 75 ml: ver precio en Mercado Libre.',
  },
  {
    id: 'MLA43767552',
    slug: 'kit-descubrimiento-kerastase-genesis-anti-caida-mla43767552',
    titulo: 'Kit De Descubrimiento Kerastase Genesis Anti-Caida Shampoo Acondicionador y Protector 200ML',
    url: 'https://www.mercadolibre.com.ar/p/MLA43767552?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Kit Kérastase Génesis anti-caída: ver precio',
    seoDescripcion:
      'Kit de descubrimiento Kérastase Génesis anti-caída con shampoo, acondicionador y protector: ver precio en Mercado Libre.',
  },
  {
    id: 'MLA19147908',
    slug: 'kerastase-genesis-bain-hydra-fortifiant-shampoo-250-ml-mla19147908',
    titulo: 'Kérastase Génesis Bain Hydra-fortifiant Shampoo 250 Ml',
    url: 'https://www.mercadolibre.com.ar/kerastase-genesis-bain-hydra-fortifiant-shampoo-250-ml-/p/MLA19147908?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Kérastase Génesis shampoo Hydra-fortifiant: ver precio',
    seoDescripcion:
      'Shampoo Kérastase Génesis Bain Hydra-fortifiant de 250 ml: ver precio en Mercado Libre.',
  },
  {
    id: 'MLA50186822',
    slug: 'maybelline-mascara-lash-sensational-sky-high-very-black-mla50186822',
    titulo: 'Mascara De Pestañas Lash Sensational Sky High Very Black 7.2ml Maybelline',
    url: 'https://www.mercadolibre.com.ar/p/MLA50186822?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Maybelline Sky High máscara de pestañas: ver precio',
    seoDescripcion:
      'Máscara de pestañas Maybelline Lash Sensational Sky High, Very Black, de 7,2 ml: ver precio en Mercado Libre.',
  },
  {
    id: 'MLA28616808',
    slug: 'maybelline-polvo-compacto-fit-me-matificante-poreless-mla28616808',
    titulo: 'Polvo Compacto Fit Me Matificante Poreless 12g Maybelline',
    url: 'https://www.mercadolibre.com.ar/p/MLA28616808?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Maybelline Fit Me polvo compacto matificante: ver precio',
    seoDescripcion:
      'Polvo compacto matificante Maybelline Fit Me Poreless de 12 g: ver precio en Mercado Libre.',
  },
  {
    id: 'MLA23997357',
    slug: 'maybelline-labial-liquido-super-stay-matte-ink-amazonian-mla23997357',
    titulo: 'Labial Líquido Maybelline Super Stay Matte Ink Amazonian',
    url: 'https://www.mercadolibre.com.ar/p/MLA23997357?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Maybelline Super Stay Matte Ink labial: ver precio',
    seoDescripcion:
      'Labial líquido Maybelline Super Stay Matte Ink, tono Amazonian: ver precio en Mercado Libre.',
  },
  {
    id: 'MLA53514934',
    slug: 'kit-elvive-dream-liso-mla53514934',
    titulo: 'Kit Elvive Dream Liso: Shampoo, Acondicionador, CPP y Serum',
    url: 'https://www.mercadolibre.com.ar/p/MLA53514934?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Kit Elvive Dream Liso: ver precio en Mercado Libre',
    seoDescripcion:
      'Kit L\'Oréal Elvive Dream Liso con shampoo, acondicionador, CPP y sérum: ver precio en Mercado Libre.',
  },
  {
    id: 'MLA48937659',
    slug: 'kit-elvive-reparacion-total-5-400ml-mla48937659',
    titulo: 'Kit Elvive Reparación Total 5 400ml: Shampoo Acondicionador',
    url: 'https://www.mercadolibre.com.ar/kit-elvive-reparacion-total-5-400ml-shampoo-acondicionador/p/MLA48937659?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-01',
    relampago: false,
    min: 0,
    min_ts: '2026-12-01',
    desde: '2026-12-01',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Kit Elvive Reparación Total 5: ver precio',
    seoDescripcion:
      'Kit L\'Oréal Elvive Reparación Total 5 de 400 ml, shampoo y acondicionador: ver precio en Mercado Libre.',
  },
  // Lote 5/12 (2/12): Switch 2 sola. Dos MLA de catálogo llevan el mismo nombre (MLA48921521 y MLA49200061);
  // se usa MLA48921521 porque el bot ya lo siguió como «Nintendo Switch 2 consola» (precio_testigo_2026.json).
  // Sin precio registrado: la ficha no muestra montos y manda a ML. Reconfirmar en ML vivo antes de publicar.
  {
    id: 'MLA48921521',
    slug: 'consola-nintendo-switch-2-mla48921521',
    titulo: 'Consola Nintendo Switch 2',
    url: 'https://www.mercadolibre.com.ar/p/MLA48921521?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-02',
    relampago: false,
    min: 0,
    min_ts: '2026-12-02',
    desde: '2026-12-02',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Consola Nintendo Switch 2: ver precio en Mercado Libre',
    seoDescripcion:
      'Consola Nintendo Switch 2: ver precio en Mercado Libre y entrar a la publicación. Fijate la edición y la tienda oficial.',
  },
  // Lote aires/pileta. Precio reconfirmado en ML vivo el 5/12 11:15 (tienda oficial Otero): $1.367.998 (el 4/12 era $1.367.998,86; se guarda entero, como el kit L'Oréal).
  // Un solo punto: la ficha no dice «bajó respecto de su precio habitual» (ver precio/[slug]).
  {
    id: 'MLA22099002',
    slug: 'pileta-estructural-pelopincho-pxlrc16-16000-litros-mla22099002',
    titulo: 'Pileta estructural Pelopincho PXLRC16 de 16.000 litros',
    url: 'https://www.mercadolibre.com.ar/p/MLA22099002?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 1367998,
    ultimo_visto: '2026-12-05',
    relampago: false,
    min: 1367998,
    min_ts: '2026-12-05',
    desde: '2026-12-04',
    serie: [
      ['2026-12-05', 1367998],
    ],
    seoTitulo: 'Pileta Pelopincho PXLRC16 16.000 L: precio hoy',
    seoDescripcion:
      'Pileta estructural Pelopincho PXLRC16 de 16.000 litros: ver precio en Mercado Libre y entrar a la publicación.',
  },
  // Precio confirmado en ML vivo el 4/12: $1.099.999. Un solo punto: la ficha no dice «bajó respecto de su precio habitual».
  {
    id: 'MLA15236640',
    slug: 'aire-acondicionado-philco-ventana-5130w-mla15236640',
    titulo: 'Aire acondicionado Philco ventana 5130W',
    url: 'https://www.mercadolibre.com.ar/p/MLA15236640?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 1099999,
    ultimo_visto: '2026-12-04',
    relampago: false,
    min: 1099999,
    min_ts: '2026-12-04',
    desde: '2026-12-04',
    serie: [
      ['2026-12-04', 1099999],
    ],
    seoTitulo: 'Aire acondicionado Philco ventana 5130W: precio hoy',
    seoDescripcion:
      'Aire acondicionado Philco de ventana 5130W: ver precio en Mercado Libre y entrar a la publicación.',
  },
  // Lote 2/12: Noblex portátil 2650W NXP26HC9BN. Precio visto hoy en ML vivo ($549.999 a las 17:40),
  // pero con un solo punto la ficha mostraría «Precio de referencia»; va sin precio hasta que haya serie.
  {
    id: 'MLA80800299',
    slug: 'aire-acondicionado-portatil-noblex-2650w-nxp26hc9bn-mla80800299',
    titulo: 'Aire acondicionado portátil Noblex 2650W frío/calor NXP26HC9BN',
    url: 'https://www.mercadolibre.com.ar/p/MLA80800299?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 0,
    ultimo_visto: '2026-12-02',
    relampago: false,
    min: 0,
    min_ts: '2026-12-02',
    desde: '2026-12-02',
    serie: [],
    sinPrecioRegistrado: true,
    seoTitulo: 'Aire portátil Noblex 2650W: ver precio en Mercado Libre',
    seoDescripcion:
      'Aire acondicionado portátil Noblex 2650W frío/calor NXP26HC9BN: ver precio en Mercado Libre y entrar a la publicación.',
  },
  // SEO 5/12 (más clics de Google 4/11-4/12): el bot ya las sigue, así que la ficha usa sus datos
  // y de acá solo salen title y meta. Datos copiados de data/seguimiento.json del 3/12.
  // La página le suma «Último precio visto: …» (~45 caracteres): la meta queda en ~150.
  {
    id: 'MLA57654117',
    slug: 'freezer-vertical-bajo-mesada-origen-europeo-a-hemingway-frushuaia-mla57654117',
    titulo: 'Freezer Vertical Bajo Mesada origen Europeo A+ Hemingway Frushuaia 103l Silver',
    url: 'https://www.mercadolibre.com.ar/p/MLA57654117?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_944685-MLA107477114976_032026-F.webp',
    precio_lista: 800000,
    ultimo_visto: '2026-12-03',
    relampago: false,
    min: 558720,
    min_ts: '2026-11-24',
    desde: '2026-11-24',
    serie: [['2026-12-03', 558720]],
    seoTitulo: 'Freezer Hemingway bajo mesada 103 L A+: precio hoy',
    seoDescripcion:
      'Freezer Hemingway Frushuaia bajo mesada, 103 litros y A+, ideal si te falta espacio. Mirá precio y cuotas hoy.',
  },
  {
    id: 'MLA69428505',
    slug: 'aspiradora-inalambrica-kenmed-gt-804-pro-485ml-negro-blanco-mla69428505',
    titulo: 'Aspiradora Inalámbrica KENMED GT-804 PRO 485ml. Negro/Blanco',
    url: 'https://www.mercadolibre.com.ar/p/MLA69428505?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_845979-MLA111498586137_052026-F.webp',
    precio_lista: 345260,
    ultimo_visto: '2026-12-03',
    relampago: false,
    min: 241479,
    min_ts: '2026-11-26',
    desde: '2026-11-26',
    serie: [['2026-12-03', 241479]],
    seoTitulo: 'Aspiradora inalámbrica Kenmed GT-804 Pro: precio hoy',
    seoDescripcion:
      'Aspiradora inalámbrica Kenmed GT-804 Pro: tanque de 485 ml y cero cables. Mirá precio y cuotas hoy.',
  },
  // Colchón Norden: el bot lo siguió hasta el 21/11 (data/seguimiento.json de main); acá no está.
  // Serie: los cambios de precio de esa misma serie, sin inventar puntos.
  {
    id: 'MLA80068342',
    slug: 'colchon-norden-signia-pillow-top-2-plazas-hibrido-resortes-mla80068342',
    titulo: 'Colchón Norden Signia Pillow Top 2 Plazas Híbrido Resortes En Caja 140 x 190 x 25cm Altura Espuma de Alta Densidad Premium 28D Blanco',
    url: 'https://www.mercadolibre.com.ar/p/MLA80068342?matt_word=web&matt_tool=37267219',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_945039-MLA118458437013_092026-F.webp',
    precio_lista: 749999,
    ultimo_visto: '2026-11-21',
    relampago: false,
    min: 377768,
    min_ts: '2026-10-31',
    desde: '2026-10-02',
    serie: [
      ['2026-10-04', 419850],
      ['2026-10-12', 398857],
      ['2026-10-15', 389452],
      ['2026-10-20', 389999],
      ['2026-10-25', 381037],
      ['2026-10-31', 377768],
      ['2026-11-06', 382499],
      ['2026-11-21', 382499],
    ],
    seoTitulo: 'Colchón Norden Signia Pillow Top 2 plazas: precio hoy',
    seoDescripcion:
      'Colchón Norden Signia híbrido de resortes, pillow top, 2 plazas, viene en caja. Mirá precio y cuotas hoy.',
  },
  // Lote 8/12. Precios confirmados en ML vivo (fecha_precio = ultimo_visto). Un solo punto por ficha:
  // la página no dice «bajó respecto de su precio habitual» (ver precio/[slug]). Sin foto: no hay imagen verificada en el repo.
  // Bici MTB Overtech: precio $710.000 confirmado el 5/12.
  {
    id: 'MLA47685739',
    slug: 'bicicleta-mtb-overtech-peregrine-gt-r29-mla47685739',
    titulo: 'Bicicleta MTB Overtech Peregrine GT R29',
    url: 'https://www.mercadolibre.com.ar/p/MLA47685739?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 710000,
    ultimo_visto: '2026-12-05',
    relampago: false,
    min: 710000,
    min_ts: '2026-12-05',
    desde: '2026-12-05',
    serie: [
      ['2026-12-05', 710000],
    ],
    seoTitulo: 'Bicicleta MTB Overtech Peregrine GT R29: precio hoy',
    seoDescripcion:
      'Bicicleta MTB Overtech Peregrine GT R29: ver precio en Mercado Libre y entrar a la publicación.',
  },
  // Accesorios Nintendo Switch 2: precios confirmados en ML vivo el 4/12 20:04 (vlogs-accesorios/plan.md).
  {
    id: 'MLA64827192',
    slug: 'joy-con-2-par-l-r-para-nintendo-switch-2-mla64827192',
    titulo: 'Joy-Con 2 (par L/R) para Nintendo Switch 2',
    url: 'https://www.mercadolibre.com.ar/joy-con-2-lr-light-purplelight-green-control-inalambrico-para-nintendo-switch-2/p/MLA64827192?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 239999,
    ultimo_visto: '2026-12-04',
    relampago: false,
    min: 239999,
    min_ts: '2026-12-04',
    desde: '2026-12-04',
    serie: [
      ['2026-12-04', 239999],
    ],
    seoTitulo: 'Joy-Con 2 para Nintendo Switch 2: precio hoy',
    seoDescripcion:
      'Joy-Con 2 (par L/R) para Nintendo Switch 2: ver precio en Mercado Libre y entrar a la publicación.',
  },
  {
    id: 'MLA48924402',
    slug: 'pro-controller-2-control-inalambrico-nintendo-switch-2-mla48924402',
    titulo: 'Pro Controller 2, control inalámbrico para Nintendo Switch 2',
    url: 'https://www.mercadolibre.com.ar/pro-controller-2-control-inalambrico-para-nintendo-switch-2/p/MLA48924402?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 229999,
    ultimo_visto: '2026-12-04',
    relampago: false,
    min: 229999,
    min_ts: '2026-12-04',
    desde: '2026-12-04',
    serie: [
      ['2026-12-04', 229999],
    ],
    seoTitulo: 'Pro Controller 2 para Nintendo Switch 2: precio hoy',
    seoDescripcion:
      'Pro Controller 2 para Nintendo Switch 2: ver precio en Mercado Libre y entrar a la publicación.',
  },
  {
    id: 'MLAU6036011376',
    slug: 'memoria-microsd-express-sandisk-256gb-nintendo-switch-2-mlau6036011376',
    titulo: 'Memoria microSD Express SanDisk 256 GB para Nintendo Switch 2',
    url: 'https://www.mercadolibre.com.ar/memoria-nintendo-switch-2-sandisk-microsd-express-256gb/up/MLAU6036011376?matt_word=web&matt_tool=37267219',
    img: null,
    precio_lista: 183800,
    ultimo_visto: '2026-12-04',
    relampago: false,
    min: 183800,
    min_ts: '2026-12-04',
    desde: '2026-12-04',
    serie: [
      ['2026-12-04', 183800],
    ],
    seoTitulo: 'microSD Express SanDisk 256 GB Switch 2: precio hoy',
    seoDescripcion:
      'microSD Express SanDisk de 256 GB para Nintendo Switch 2: ver precio en Mercado Libre y entrar a la publicación.',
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
    ...(s.sinPrecioRegistrado ? { sinPrecioRegistrado: true } : {}),
  }))
}

export const seoManual = (id: string) => SEGUIDOS_MANUALES.find(s => s.id === id)
