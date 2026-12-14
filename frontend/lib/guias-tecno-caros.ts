// Guías de compra de ticket alto (11/12/2026): notebook, TV y consola. Sin montos ni specs de
// modelos en el texto: los productos y precios salen de los datos del día (equipos / producto).
import type { Guia } from './guias'
import { MARCAS_EXCLUIDAS_CTA } from './cta-destacados'

const FECHA = '2026-12-11'
const FECHA_65 = '2026-12-13'
const FECHA_NB = '2026-12-14'

export const GUIAS_TECNO_CAROS: Guia[] = [
  {
    slug: 'mejor-notebook-calidad-precio-para-estudiar-y-trabajar',
    titulo: 'Mejor notebook calidad-precio para estudiar y trabajar (diciembre 2026, con precios)',
    seoTitulo: 'Mejor notebook calidad-precio para estudiar y trabajar (precios 12/2026)',
    seoDescripcion:
      'Qué notebook comprar para estudiar o trabajar en Argentina: Lenovo IdeaPad Slim 3 Ryzen 5 desde $889.049, Acer Aspire Go 15 Ryzen 7 $1.413.600 y Lenovo V15 i5 $1.699.299, con fecha de lectura.',
    descripcion: 'Qué notebook comprar para estudiar o trabajar en diciembre de 2026: modelos, RAM, SSD y precios vistos en Mercado Libre con su fecha.',
    pregunta: '¿Cuál es la mejor notebook calidad-precio para estudiar y trabajar?',
    respuestaCorta:
      'Una con Ryzen 5 o Core i5, 16 GB de RAM (8 GB como mínimo) y SSD de 512 GB. Por precio, la Lenovo IdeaPad Slim 3 con Ryzen 5, 8 GB y 512 GB: $889.049, vista en Mercado Libre el 11/12/2026. Con 16 GB, la Acer Aspire Go 15 con Ryzen 7 7730U y 512 GB estaba $1.413.600 (11/12) y la Lenovo V15 Gen 5 con Core i5 y 16 GB, $1.699.299 (11/12). Los precios cambian a diario: confirmalos antes de pagar.',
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
      titulo: 'Notebooks para estudiar y trabajar: modelos y precios vistos (diciembre 2026)',
      columnas: ['Modelo', 'Procesador, RAM y disco', 'Precio visto', 'Conviene si…'],
      filas: [
        ['Lenovo IdeaPad Slim 3 15,6" FHD', 'Ryzen 5, 8 GB, SSD 512 GB', '$889.049 (11/12)', 'buscás lo más barato con procesador y disco como la gente'],
        ['Asus Vivobook Go 15', 'Ryzen 5, 8 GB DDR5, SSD 512 GB', '$1.209.999 (11/12)', 'querés marca conocida para facultad y oficina'],
        ['Acer Aspire Go 15', 'Ryzen 7 7730U, 16 GB, SSD 512 GB', '$1.413.600 (11/12)', 'abrís muchas pestañas o programás un poco'],
        ['Asus Vivobook 15 M1502NAQ', 'Ryzen 5, 16 GB DDR5, SSD 512 GB', '$1.678.099 (10/12)', 'querés 16 GB desde el día uno con Ryzen 5'],
        ['Lenovo V15 Gen 5', 'Core i5, 16 GB, SSD 512 GB', '$1.699.299 (11/12)', 'la usás para trabajar y querés un equipo más sobrio'],
        ['Lenovo ThinkBook 16 G8', 'Core 5 210H, 16 GB DDR5, SSD 512 GB', '$1.741.596 (11/12)', 'necesitás pantalla de 16" para trabajar con planillas'],
      ],
      nota: 'Precios de lista de Mercado Libre en la fecha indicada, sin sumar cuotas ni promos de tu banco. El precio de hoy de cada equipo está en la lista de abajo, con el botón a la publicación.',
    },
    secciones: [
      {
        h: 'Qué notebook según el uso',
        p: [
          'Facultad y oficina: Ryzen 5 o Core i5, 8 a 16 GB de RAM y SSD de 512 GB.',
          'Programar: Ryzen 5 o Core i5 como mínimo, 16 GB de RAM y SSD de 512 GB.',
          'Diseño y video: Ryzen 7 o Core i7, 16 GB o más y SSD de 512 GB a 1 TB.',
          'Jugar: Ryzen 7 o Core i7 con placa de video dedicada, 16 GB y SSD de 1 TB. Ahí el precio sube bastante: mirá la guía de notebooks gamer.',
        ],
      },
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
      { q: '¿Cuánto sale una buena notebook para estudiar en Argentina?', a: 'En Mercado Libre, una con Ryzen 5, 8 GB y SSD de 512 GB arrancaba en $889.049 (Lenovo IdeaPad Slim 3, visto el 11/12/2026); con 16 GB de RAM, entre $1.413.600 y $1.700.000 (11/12/2026).' },
      { q: '¿Conviene comprarla antes de Navidad?', a: 'Si el modelo está igual o por debajo de su precio habitual (figura en la lista de arriba), sí: comprando antes asegurás la entrega. Si hoy está caro frente a su historial y no te urge, esperá.' },
      { q: '¿Sirve una notebook con Celeron o 4 GB?', a: 'Solo para navegar y tareas livianas. Para estudiar toda una carrera queda corta enseguida.' },
    ],
    enlaces: [
      { href: '/guias/notebook-para-la-facultad', texto: 'Notebook para la facultad según la carrera' },
      { href: '/guias/que-notebook-regalar-en-navidad', texto: 'Qué notebook regalar en Navidad' },
      { href: '/guias/notebook-14-o-15-pulgadas', texto: 'Notebook de 14 o 15 pulgadas' },
      { href: '/precio-hoy/notebook', texto: 'Precio de las notebooks hoy' },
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
    titulo: 'Smart TV de 65 pulgadas: cuál comprar en diciembre 2026, con precios',
    seoTitulo: 'Smart TV de 65 pulgadas: cuál comprar (precios 12/2026)',
    seoDescripcion:
      'Qué smart TV de 65 pulgadas comprar: Samsung Crystal desde $1.176.999, TCL QLED $1.229.999, Noblex y Philips QLED y OLED, con precio y fecha de lectura.',
    descripcion: 'Qué smart TV de 65 pulgadas comprar en diciembre de 2026: modelos, panel y precios vistos en Mercado Libre con su fecha.',
    pregunta: '¿Qué smart TV de 65 pulgadas conviene comprar?',
    respuestaCorta:
      'Por precio, el Samsung Crystal UHD U8000F 4K: $1.176.999, visto en Mercado Libre el 11/12/2026. Si querés QLED, el TCL 65" QLED 4K con Google TV estaba $1.229.999 (12/12) y el Noblex DL65X9500 QLED, $1.294.699 (11/12). Para jugar o ver cine con poca luz, un OLED: el Samsung S90H, $4.319.999 (11/12). Los precios cambian a diario: confirmalos antes de pagar.',
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Televisores de 65 pulgadas, con el precio de hoy',
      incluye: /\b65\b/,
      excluye: MARCAS_EXCLUIDAS_CTA,
      desde: 600_000,
      orden: 'precio-desc',
    },
    tabla: {
      titulo: 'Smart TV de 65 pulgadas: modelos y precios vistos (diciembre 2026)',
      columnas: ['Modelo', 'Panel y sistema', 'Precio visto', 'Conviene si…'],
      filas: [
        ['Samsung Crystal UHD U8000F', 'LED 4K, Tizen', '$1.176.999 (11/12)', 'mirás series, fútbol y buscás lo más barato de marca'],
        ['TCL 65" QLED con Google TV', 'QLED 4K, Dolby Atmos', '$1.229.999 (12/12)', 'querés color QLED sin pasar el millón y medio'],
        ['Noblex DL65X9500', 'QLED 4K, Google TV', '$1.294.699 (11/12)', 'preferís una marca con service local y Google TV'],
        ['Samsung QLED QN65Q6FAAGCZB', 'QLED 4K, Tizen', '$1.439.999 (11/12)', 'el living tiene mucha luz y querés más brillo'],
        ['Philips 65PUD8250 Ambilight', 'QLED 4K, Ambilight', '$1.562.105 (11/12)', 'querés la luz que se proyecta en la pared'],
        ['Samsung S90H (2026)', 'OLED 4K, Tizen', '$4.319.999 (11/12)', 'mirás cine con poca luz y buscás el mejor contraste'],
      ],
      nota: 'Precios de lista de Mercado Libre en la fecha indicada, sin sumar cuotas ni promos de tu banco. El precio de hoy de cada equipo está en la lista de abajo, con el botón a la publicación.',
    },
    secciones: [
      {
        h: 'Para qué distancia sirven 65 pulgadas',
        p: [
          'Con contenido 4K, 65 pulgadas se ven bien desde unos 2,5 metros del sillón o más. Más cerca, un 55" es más cómodo; a 3 metros o más, el 65" es el tamaño que se aprovecha.',
          'La pantalla de 65" mide unos 144 cm de ancho por 81 cm de alto, más el marco. Si va apoyado, mirá en la ficha el ancho entre las patas: en muchos modelos van en los extremos y no entran en un mueble angosto.',
        ],
      },
      {
        h: 'Qué panel elegir en 65 pulgadas',
        p: [
          'LED 4K (como el Crystal de Samsung): imagen correcta para series, TV y fútbol, y el menor precio de marca conocida.',
          'QLED: más color y brillo, bueno para livings con luz de día. Mini LED y OLED: más contraste; el OLED da negros perfectos y es lo mejor para películas a oscuras, pero cuesta casi el triple que un QLED.',
          'Si jugás con PS5 o Xbox Series, buscá en la ficha HDMI 2.1 y 120 Hz: no todos los 65" lo traen.',
        ],
        link: { href: '/guias/led-qled-u-oled-diferencias-smart-tv', texto: 'LED, QLED u OLED: diferencias de pantalla' },
      },
      {
        h: 'Envío, garantía y cómo comprarlo bien en Navidad',
        p: [
          'Es un paquete grande: revisá que entre por la puerta o el ascensor, quién lo entrega y la fecha de llegada que muestra la publicación. Al recibirlo, encendelo antes de colgarlo.',
          'Priorizá una marca con garantía y service oficial en tu zona: en un TV de más de un millón de pesos pesa más que una diferencia chica de precio.',
          'Comparalo contra su precio habitual (figura en la lista de arriba), no contra el tachado de la publicación. Y sumá cuotas y envío al costo final.',
        ],
      },
    ],
    faq: [
      { q: '¿Desde qué distancia se ve bien un televisor de 65 pulgadas?', a: 'Desde 2,5 metros aproximadamente, con contenido 4K. Más cerca, conviene uno de 55 pulgadas.' },
      { q: '¿Cuánto sale un smart TV de 65 pulgadas en Argentina?', a: 'En Mercado Libre, un 65" 4K de marca conocida arrancaba en $1.176.999 (Samsung Crystal U8000F, visto el 11/12/2026); los QLED rondaban $1.230.000 a $1.560.000 y un OLED Samsung, $4.319.999 (11/12/2026).' },
      { q: '¿Conviene un 65 pulgadas para jugar?', a: 'Sí, si estás a buena distancia. Para consola conviene que la ficha indique HDMI 2.1 y 120 Hz.' },
      { q: '¿Qué conviene en 65 pulgadas, QLED u OLED?', a: 'QLED si el ambiente tiene mucha luz o querés buen precio con más color que un LED; OLED si mirás películas con poca luz y buscás el mejor contraste, aunque cuesta casi el triple.' },
      { q: '¿Conviene comprar el TV de 65" antes de Navidad?', a: 'Si el modelo está igual o por debajo de su precio habitual, sí: comprando antes asegurás la entrega. Si hoy está caro frente a su historial y no te urge, esperá.' },
    ],
    enlaces: [
      { href: '/guias/que-televisor-comprar-50-55-o-65-pulgadas', texto: '50, 55 o 65 pulgadas' },
      { href: '/guias/smart-tv-55-pulgadas-cual-comprar', texto: 'Smart TV de 55 pulgadas' },
      { href: '/precio-hoy/smart-tv-65-pulgadas', texto: 'Precio de un smart TV de 65" hoy' },
      { href: '/mejores/mejores-tv-55-65-pulgadas', texto: 'TV de 55 y 65 pulgadas, comparados' },
      { href: '/guias/de-cuantas-pulgadas-comprar-el-smart-tv', texto: 'Pulgadas según la distancia' },
      { href: '/guias/smart-tv-para-ps5', texto: 'Smart TV para PS5' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
  },
  {
    slug: 'ps5-o-nintendo-switch-2-cual-regalar',
    titulo: 'PS5 o Nintendo Switch 2: cuál regalar',
    seoTitulo: 'PS5 o Nintendo Switch 2: cuál regalar en Navidad 2026',
    seoDescripcion:
      'Comparativa corta para elegir entre PlayStation 5 y Nintendo Switch 2 como regalo: dónde se juega, para quién va y qué revisar antes de comprar.',
    descripcion: 'PlayStation 5 o Nintendo Switch 2 como regalo: dónde se juega, para quién va y qué revisar.',
    pregunta: '¿Conviene regalar una PS5 o una Nintendo Switch 2?',
    respuestaCorta:
      'Switch 2 si quiere jugar en la tele y también como portátil, o jugar en familia. PS5 si juega en el living y busca los juegos grandes de PlayStation. Mirá también qué consola tienen sus amigos.',
    producto: { nombre: 'consola ps5 nintendo switch 2', patron: /^(consola nintendo switch 2|sony playstation 5)\b/ },
    tabla: {
      titulo: 'PS5 contra Switch 2',
      columnas: ['', 'PlayStation 5', 'Nintendo Switch 2'],
      filas: [
        ['Dónde se juega', 'En la tele', 'En la tele y como portátil'],
        ['Juegos en disco o físicos', 'La versión Standard tiene lectora', 'Hay juegos físicos y descargables'],
        ['Va mejor para', 'Jugar en el living', 'Viajes y juegos en familia'],
      ],
    },
    secciones: [
      {
        h: 'Antes de comprar',
        p: [
          'Leé qué trae el combo: algunos incluyen un juego descargable o un código de suscripción por unos meses.',
          'Revisá en la publicación la garantía, quién vende y la fecha de entrega antes del 24 de diciembre.',
        ],
      },
    ],
    faq: [
      { q: '¿Cuál conviene para chicos?', a: 'Switch 2 suele ser la opción más simple para jugar en familia, en la tele o en la mano.' },
      { q: '¿La PS5 Standard usa juegos en disco?', a: 'Sí, la versión Standard tiene lectora, así que se pueden regalar y prestar juegos físicos.' },
    ],
    enlaces: [
      { href: '/guias/guia-compatibilidad-nintendo-switch-2', texto: 'Qué es compatible con Switch 2' },
      { href: '/guias/ps5-digital-standard-o-pro', texto: 'PS5 Digital, Standard o Pro' },
      { href: '/guias/regalos-tecnologicos-grandes-navidad', texto: 'Más regalos tecnológicos grandes' },
    ],
  },
]

export const FECHAS_GUIAS_TECNO_CAROS = Object.fromEntries(GUIAS_TECNO_CAROS.map(g => [g.slug, { publicada: FECHA, modificada: g.slug === 'smart-tv-65-pulgadas-cual-comprar' ? FECHA_65 : g.slug === 'mejor-notebook-calidad-precio-para-estudiar-y-trabajar' ? FECHA_NB : FECHA }]))
