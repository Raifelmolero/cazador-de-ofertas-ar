// Guías de compra de ticket alto (11/12/2026): notebook, TV y consola. Sin montos ni specs de
// modelos en el texto: los productos y precios salen de los datos del día (equipos / producto).
import type { Guia } from './guias'
import { MARCAS_EXCLUIDAS_CTA } from './cta-destacados'

const FECHA = '2026-12-11'

export const GUIAS_TECNO_CAROS: Guia[] = [
  {
    slug: 'mejor-notebook-calidad-precio-para-estudiar-y-trabajar',
    titulo: 'Mejor notebook calidad-precio para estudiar y trabajar (2026)',
    seoTitulo: 'Mejor notebook calidad-precio para estudiar y trabajar',
    seoDescripcion:
      'Qué notebook comprar para estudiar o trabajar en Argentina: tabla por uso, procesador, RAM y SSD, y modelos con su precio visto en Mercado Libre.',
    descripcion: 'Qué notebook comprar para estudiar o trabajar: tabla por uso y modelos con su precio visto en Mercado Libre.',
    pregunta: '¿Cuál es la mejor notebook calidad-precio para estudiar y trabajar?',
    respuestaCorta:
      'La que trae procesador Ryzen 5 o Core i5, 16 GB de RAM (8 GB como mínimo) y disco SSD de 512 GB. Por debajo de eso se siente lenta antes; por encima se paga de más si no editás video ni jugás.',
    categoria: { slug: 'notebooks', nombre: 'notebooks' },
    equipos: {
      comparador: 'notebooks',
      titulo: 'Notebooks con 8 GB o más y SSD de 512 GB o más',
      minimos: { ram: 8, disco: 512 },
      desde: 600_000,
      hasta: 2_000_000,
      excluye: MARCAS_EXCLUIDAS_CTA,
    },
    tabla: {
      titulo: 'Qué notebook según el uso',
      columnas: ['Para qué', 'Procesador', 'RAM', 'Disco'],
      filas: [
        ['Facultad y oficina', 'Ryzen 5 o Core i5', '8 a 16 GB', 'SSD 512 GB'],
        ['Programar', 'Ryzen 5 / i5 o superior', '16 GB', 'SSD 512 GB'],
        ['Diseño y video', 'Ryzen 7 o Core i7', '16 GB o más', 'SSD 512 GB a 1 TB'],
        ['Jugar', 'Ryzen 7 o Core i7 con placa de video dedicada', '16 GB', 'SSD 1 TB'],
      ],
    },
    secciones: [
      {
        h: 'Lo que conviene mirar antes de pagar',
        p: [
          'Que el disco sea SSD (no eMMC) y que la RAM se pueda ampliar. Si la vas a llevar todos los días, 14 pulgadas pesa menos que 15,6.',
          'Fijate si trae Windows instalado: algunas publicaciones vienen sin sistema o con Linux y eso cambia la cuenta final.',
        ],
        link: { href: '/mejor/notebook-hasta-1-5-millones', texto: 'Notebooks hasta $1,5 millones' },
      },
      {
        h: 'Cuándo vale pagar más',
        p: ['Si editás video, usás programas de diseño o jugás, sumá procesador y placa de video. Para documentos, navegador y videollamadas, no hace falta.'],
      },
    ],
    faq: [
      { q: '¿Alcanzan 8 GB de RAM para estudiar?', a: 'Sí para documentos, navegador y videollamadas. Si programás o dejás muchas pestañas abiertas, conviene 16 GB.' },
      { q: '¿Qué conviene para trabajar desde casa?', a: 'Ryzen 5 o Core i5, 16 GB de RAM y SSD de 512 GB, con cámara y Wi-Fi que figuren en la publicación.' },
      { q: '¿Sirve una notebook con Celeron o 4 GB?', a: 'Solo para navegar y tareas livianas. Para estudiar toda una carrera queda corta enseguida.' },
    ],
    enlaces: [
      { href: '/guias/notebook-para-la-facultad', texto: 'Notebook para la facultad según la carrera' },
      { href: '/comparador/notebooks', texto: 'Comparador de notebooks' },
      { href: '/regalos-navidad', texto: 'Regalos de Navidad' },
    ],
  },
  {
    slug: 'que-televisor-comprar-50-55-o-65-pulgadas',
    titulo: '¿Qué televisor comprar: 50, 55 o 65 pulgadas?',
    seoTitulo: 'Qué televisor comprar: 50, 55 o 65 pulgadas (2026)',
    seoDescripcion:
      'Tabla corta para elegir entre un televisor de 50, 55 o 65 pulgadas según la distancia al sillón, con modelos y precios vistos en Mercado Libre.',
    descripcion: 'Cómo elegir entre 50, 55 y 65 pulgadas según la distancia al sillón, con modelos y precios vistos en Mercado Libre.',
    pregunta: '¿Conviene un televisor de 50, 55 o 65 pulgadas?',
    respuestaCorta:
      'Depende de la distancia al sillón: hasta 2 metros, 50 pulgadas; entre 2 y 2,5 metros, 55; de 2,5 a 3 metros o más, 65. En los tres tamaños conviene que sea 4K.',
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Televisores 4K de 50, 55 y 65 pulgadas',
      incluye: /\b(50|55|65)\b/,
      excluye: MARCAS_EXCLUIDAS_CTA,
      desde: 500_000,
      hasta: 3_000_000,
      orden: 'precio-desc',
    },
    tabla: {
      titulo: '50, 55 o 65 pulgadas',
      columnas: ['Tamaño', 'Distancia al sillón', 'Va bien en', 'Para quién'],
      filas: [
        ['50 pulgadas', '1,5 a 2 m', 'Dormitorio o living chico', 'Series y streaming'],
        ['55 pulgadas', '2 a 2,5 m', 'Living mediano', 'El tamaño más equilibrado'],
        ['65 pulgadas', '2,5 a 3 m o más', 'Living grande', 'Fútbol, cine y consola'],
      ],
    },
    secciones: [
      {
        h: 'Antes de elegir el tamaño',
        p: ['Medí la distancia del sillón a la pared y el ancho del mueble. Si la vas a colgar, revisá que la pared aguante y que el soporte sirva para esa medida.'],
        link: { href: '/guias/smart-tv-65-pulgadas-cual-comprar', texto: 'Qué televisor de 65 pulgadas comprar' },
      },
      {
        h: 'Qué cambia entre los paneles',
        p: ['LED 4K cumple para series y fútbol. QLED suma color y brillo para ambientes con luz. Mini LED y OLED dan más contraste y son los más caros.'],
      },
    ],
    faq: [
      { q: '¿A qué distancia se mira un televisor de 55 pulgadas?', a: 'Con una pantalla 4K, entre 2 y 2,5 metros es una distancia cómoda.' },
      { q: '¿Es demasiado grande un televisor de 65 pulgadas?', a: 'No si estás a 2,5 metros o más del sillón. Más cerca, conviene 55.' },
      { q: '¿Hace falta que sea 4K?', a: 'En 50 pulgadas o más, sí: la diferencia con Full HD se nota.' },
    ],
    enlaces: [
      { href: '/guias/smart-tv-50-pulgadas-cual-comprar', texto: 'Smart TV de 50 pulgadas' },
      { href: '/guias/smart-tv-55-pulgadas-cual-comprar', texto: 'Smart TV de 55 pulgadas' },
      { href: '/guias/smart-tv-65-pulgadas-cual-comprar', texto: 'Smart TV de 65 pulgadas' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
  },
  {
    slug: 'smart-tv-65-pulgadas-cual-comprar',
    titulo: 'Smart TV de 65 pulgadas: cuál comprar (2026)',
    seoTitulo: 'Smart TV de 65 pulgadas: cuál comprar en 2026',
    seoDescripcion:
      'Qué televisor de 65 pulgadas comprar: distancia, panel LED, QLED, Mini LED u OLED, envío y modelos con su precio visto en Mercado Libre.',
    descripcion: 'Qué mirar en un televisor de 65 pulgadas y modelos con su precio visto en Mercado Libre.',
    pregunta: '¿Qué smart TV de 65 pulgadas conviene comprar?',
    respuestaCorta:
      'Uno 4K con HDR. Para series y fútbol alcanza un LED o QLED; si jugás con consola o querés más contraste, Mini LED u OLED. Es un tamaño para mirar desde 2,5 metros o más.',
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Televisores de 65 pulgadas',
      incluye: /\b65\b/,
      excluye: MARCAS_EXCLUIDAS_CTA,
      desde: 600_000,
      orden: 'precio-desc',
    },
    tabla: {
      titulo: 'Qué panel elegir en 65 pulgadas',
      columnas: ['Panel', 'Qué suma', 'Conviene si'],
      filas: [
        ['LED 4K', 'Imagen 4K correcta', 'mirás series y TV'],
        ['QLED', 'Más color y brillo', 'el living tiene mucha luz'],
        ['Mini LED', 'Más contraste', 'jugás o mirás cine'],
        ['OLED', 'Negros perfectos', 'mirás con poca luz y buscás lo mejor'],
      ],
    },
    secciones: [
      {
        h: 'Envío y lugar',
        p: ['Es un paquete grande: revisá que entre por la puerta o el ascensor, quién lo entrega y la fecha de llegada que muestra la publicación. Al recibirlo, encendelo antes de colgarlo.'],
      },
    ],
    faq: [
      { q: '¿Desde qué distancia se ve bien un televisor de 65 pulgadas?', a: 'Desde 2,5 metros aproximadamente, con contenido 4K.' },
      { q: '¿Conviene un 65 para jugar?', a: 'Sí, si estás a buena distancia. Para consola conviene que la publicación indique HDMI 2.1 y 120 Hz.' },
    ],
    enlaces: [
      { href: '/guias/que-televisor-comprar-50-55-o-65-pulgadas', texto: '50, 55 o 65 pulgadas' },
      { href: '/guias/de-cuantas-pulgadas-comprar-el-smart-tv', texto: 'Pulgadas según la distancia' },
      { href: '/guias/smart-tv-para-ps5', texto: 'Smart TV para PS5' },
    ],
  },
  {
    slug: 'ps5-o-nintendo-switch-2-cual-regalar',
    titulo: 'PS5 o Nintendo Switch 2: cuál regalar, con el precio del 14/12',
    seoTitulo: 'PS5 o Nintendo Switch 2: cuál regalar y precios del 14/12',
    seoDescripcion:
      'PS5 Slim con Astro Bot y GT7 a $2.099.999 o Switch 2 con Mario Kart World a $1.599.999: precios vistos el 14/12 en Mercado Libre, con cuotas y entrega.',
    descripcion: 'PlayStation 5 Slim con Astro Bot y GT7 o Nintendo Switch 2 con Mario Kart World: precio visto el 14/12, cuotas y entrega según cada publicación.',
    pregunta: '¿Conviene regalar una PS5 o una Nintendo Switch 2?',
    respuestaCorta:
      'El 14/12 la PS5 Slim con Astro Bot y GT7 figuraba a $2.099.999 (visto a las 07:35) y la Switch 2 con Mario Kart World y 3 meses de Switch Online a $1.599.999 (visto a las 09:16), ambas en Mercado Libre; los precios pueden cambiar. Switch 2 si quiere jugar en la tele y también como portátil, o jugar en familia. PS5 si juega en el living y busca los juegos grandes de PlayStation.',
    producto: { nombre: 'consola ps5 nintendo switch 2', patron: /^(consola nintendo switch 2|sony playstation 5)\b/ },
    tabla: {
      titulo: 'PS5 y Switch 2: precios vistos el 14/12/2026',
      columnas: ['Consola', 'Precio visto el 14/12', 'Lo que mostraba la publicación'],
      filas: [
        ['PlayStation 5 Slim Standard con Astro Bot y Gran Turismo 7', '$2.099.999 (visto a las 07:35)', 'Precio anterior tachado $2.219.999; 6 cuotas de $349.999; llega gratis hoy'],
        ['Nintendo Switch 2 256 GB con Mario Kart World y 3 meses de Switch Online', '$1.599.999 (visto a las 09:16)', 'Precio anterior tachado $1.889.999; 9 cuotas de $249.175,31 con Mercado Crédito, y la publicación indica hasta 12 cuotas en Medios de pago; llega gratis hoy'],
        ['Nintendo Switch 2 256 GB sola', '$2.352.999 (visto a las 09:10)', 'Mismo precio en hasta 18 cuotas, según la publicación; llega gratis hoy'],
        ['Nintendo Switch 2 con Switch Sports Resort y 3 meses de Switch Online', '$1.599.999 (visto a las 09:15)', 'Precio anterior tachado $1.889.999; hasta 12 cuotas'],
        ['Nintendo Switch 2 con EA Sports FC 27', '$1.599.999 (visto a las 09:15)', 'Precio anterior tachado $1.889.999; hasta 12 cuotas'],
      ],
      nota: 'Precios de cada publicación en Mercado Libre (la Switch 2, de la tienda oficial de Nintendo) vistos el 14/12/2026 a la hora indicada; pueden haber cambiado. Cuotas y entrega: lo que mostraba la publicación en ese momento.',
    },
    secciones: [
      {
        h: 'PlayStation 5 Slim con Astro Bot y Gran Turismo 7',
        p: [
          'Consola Slim Standard con lectora de discos. La publicación incluye los juegos Astro Bot y Gran Turismo 7. Precio visto el 14/12 a las 07:35 en Mercado Libre: $2.099.999, con $2.219.999 tachado como precio anterior. Mostraba 6 cuotas de $349.999 y la leyenda «Llega gratis hoy» comprando dentro de un plazo en horas. Puede cambiar.',
        ],
        link: { href: '/precio/sony-playstation-5-consola-slim-standard-juego-astro-bot-mla63094251', texto: 'Ver ficha y precio' },
      },
      {
        h: 'Nintendo Switch 2 con Mario Kart World',
        p: [
          'Consola de 256 GB con Mario Kart World descargable y 3 meses de Switch Online, vendida por la tienda oficial de Nintendo. Precio visto el 14/12 a las 09:16 en Mercado Libre: $1.599.999, con $1.889.999 tachado. La ficha mostraba 9 cuotas de $249.175,31 con Mercado Crédito, y en Medios de pago, hasta 12 cuotas. Llegaba gratis hoy comprando dentro de las horas que indicaba la publicación. Puede cambiar.',
        ],
        link: { href: '/lo-mas-vendido', texto: 'Ver en Lo más vendido' },
      },
      {
        h: 'Antes de comprar',
        p: [
          'Leé qué trae cada combo: los juegos son descargables o vienen con código, y la suscripción dura unos meses.',
          'Revisá en la publicación la garantía, quién vende y la fecha de entrega para tu código postal antes del 24 de diciembre.',
        ],
      },
    ],
    faq: [
      { q: '¿Cuál conviene para chicos?', a: 'Switch 2 suele ser la opción más simple para jugar en familia, en la tele o en la mano.' },
      { q: '¿La PS5 Standard usa juegos en disco?', a: 'Sí, la versión Standard tiene lectora, así que se pueden regalar y prestar juegos físicos.' },
      { q: '¿Los precios son fijos?', a: 'No. Son los que mostraban las publicaciones el 14/12/2026 a la hora indicada y pueden subir o bajar: confirmalos en Mercado Libre antes de pagar.' },
    ],
    enlaces: [
      { href: '/consolas-para-regalar-en-navidad', texto: 'Consolas para regalar en Navidad con precio de hoy' },
      { href: '/lo-mas-vendido', texto: 'Lo más vendido y regalos top con precio de hoy' },
      { href: '/guias/guia-compatibilidad-nintendo-switch-2', texto: 'Qué es compatible con Switch 2' },
      { href: '/guias/ps5-digital-standard-o-pro', texto: 'PS5 Digital, Standard o Pro' },
      { href: '/guias/regalos-tecnologicos-grandes-navidad', texto: 'Más regalos tecnológicos grandes' },
    ],
  },
]

export const FECHAS_GUIAS_TECNO_CAROS = Object.fromEntries(
  GUIAS_TECNO_CAROS.map(g => [g.slug, { publicada: FECHA, modificada: g.slug === 'ps5-o-nintendo-switch-2-cual-regalar' ? '2026-12-14' : FECHA }]),
)
