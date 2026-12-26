// Guías de compra de ticket alto (11/12/2026): notebook, TV y consola. Sin montos ni specs de
// modelos en el texto: los productos y precios salen de los datos del día (equipos / producto).
import type { Guia } from './guias'
import { MARCAS_EXCLUIDAS_CTA } from './cta-destacados'

const FECHA = '2026-12-11'
const FECHA_65 = '2026-12-13'
const FECHA_NB = '2026-12-24'
const FECHA_CEL = '2026-12-16'
const FECHA_TVP = '2026-12-17'
const FECHA_NBP = '2026-12-19'
const FECHA_AIRE = '2026-12-20'
const FECHA_LAV = '2026-12-21'
const FECHA_6575 = '2026-12-25'

export const GUIAS_TECNO_CAROS: Guia[] = [
  {
    slug: 'mejor-notebook-calidad-precio-para-estudiar-y-trabajar',
    titulo: 'Mejor notebook calidad-precio para estudiar y trabajar en 2027',
    seoTitulo: 'Mejor notebook para estudiar en 2027: calidad-precio',
    seoDescripcion:
      'Qué notebook comprar para estudiar en 2027: procesador, RAM y SSD que pedir, y modelos de HP y Lenovo para comparar.',
    descripcion: 'Qué notebook comprar para estudiar o trabajar en 2027: modelos, RAM y SSD, y qué mirar antes de pagar.',
    pregunta: '¿Cuál es la mejor notebook calidad-precio para estudiar y trabajar?',
    respuestaCorta:
      'Una con Ryzen 5 o Core i5, 16 GB de RAM (8 GB como mínimo) y SSD de 512 GB. Para empezar, mirá la Lenovo IdeaPad Slim 3 con Ryzen 5; con 16 GB, la Acer Aspire Go 15 con Ryzen 7 7730U o la Lenovo V15 Gen 5 con Core i5. El precio cambia todos los días: miralo en la lista de abajo y confirmalo en la publicación antes de pagar.',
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
      titulo: 'Notebooks para estudiar y trabajar: modelos para comparar',
      columnas: ['Modelo', 'Procesador, RAM y disco', 'Conviene si…'],
      filas: [
        ['Lenovo IdeaPad Slim 3 15,6" FHD', 'Ryzen 5, 8 GB, SSD 512 GB', 'buscás lo básico bien: procesador y SSD decentes'],
        ['Asus Vivobook Go 15', 'Ryzen 5, 8 GB DDR5, SSD 512 GB', 'querés marca conocida para facultad y oficina'],
        ['Acer Aspire Go 15', 'Ryzen 7 7730U, 16 GB, SSD 512 GB', 'abrís muchas pestañas o programás un poco'],
        ['Asus Vivobook 15 M1502NAQ', 'Ryzen 5, 16 GB DDR5, SSD 512 GB', 'querés 16 GB desde el día uno con Ryzen 5'],
        ['Lenovo V15 Gen 5', 'Core i5, 16 GB, SSD 512 GB', 'la usás para trabajar y querés un equipo más sobrio'],
        ['Lenovo ThinkBook 16 G8', 'Core 5 210H, 16 GB DDR5, SSD 512 GB', 'necesitás pantalla de 16" para trabajar con planillas'],
      ],
      nota: 'Sin precios fijos: el precio vigente de cada equipo está en la publicación de Mercado Libre. Confirmalo antes de pagar y compará con el historial, no con el precio tachado.',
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
      { q: '¿Cuánto sale una buena notebook para estudiar en Argentina?', a: 'Cambia todos los días según modelo, RAM y vendedor. Compará las de Ryzen 5 o Core i5 con SSD de 512 GB en la lista y confirmá el precio en la publicación.' },
      { q: '¿Conviene comprarla en vacaciones o esperar a que empiecen las clases?', a: 'Si el modelo está igual o por debajo de su precio habitual, compralo ahora y llegás a las clases con la notebook probada. Si hoy está caro frente a su historial, esperá y volvé a mirar. Nadie puede asegurar cuánto va a costar en marzo.' },
      { q: '¿14 o 15,6 pulgadas para la facultad?', a: 'De 14 si la llevás todos los días en la mochila; de 15,6 si queda casi siempre en el escritorio y querés ver planillas más cómodo.' },
      { q: '¿Sirve una notebook con Celeron o 4 GB?', a: 'Solo para navegar y tareas livianas. Para estudiar toda una carrera queda corta enseguida.' },
    ],
    enlaces: [
      { href: '/guias/notebook-para-la-facultad', texto: 'Notebook para la facultad según la carrera' },
      { href: '/guias/que-notebook-comprar-segun-presupuesto-diciembre-2026', texto: 'Qué notebook comprar según tu presupuesto' },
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
    titulo: 'Smart TV de 65 pulgadas: cuál comprar en diciembre 2026',
    seoTitulo: 'Smart TV de 65 pulgadas: cuál comprar en 2026',
    seoDescripcion:
      'Qué smart TV de 65 pulgadas comprar: Samsung Crystal, TCL, Noblex y Philips QLED u OLED, según para qué lo vas a usar.',
    descripcion: 'Qué smart TV de 65 pulgadas comprar en diciembre de 2026: modelos, panel y qué mirar antes de pagar.',
    pregunta: '¿Qué smart TV de 65 pulgadas conviene comprar?',
    respuestaCorta:
      'Para series y fútbol, un LED 4K como el Samsung Crystal UHD U8000F. Si querés QLED, mirá el TCL 65" con Google TV o el Noblex DL65X9500. Para jugar o ver cine con poca luz, un OLED como el Samsung S90H. El precio cambia todos los días: miralo en la lista de abajo y confirmalo en la publicación antes de pagar.',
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
      titulo: 'Smart TV de 65 pulgadas: modelos para comparar',
      columnas: ['Modelo', 'Panel y sistema', 'Conviene si…'],
      filas: [
        ['Samsung Crystal UHD U8000F', 'LED 4K, Tizen', 'mirás series, fútbol y buscás una marca conocida sin irte a QLED'],
        ['TCL 65" QLED con Google TV', 'QLED 4K, Dolby Atmos', 'querés color QLED sin irte a un OLED'],
        ['Noblex DL65X9500', 'QLED 4K, Google TV', 'preferís una marca con service local y Google TV'],
        ['Samsung QLED QN65Q6FAAGCZB', 'QLED 4K, Tizen', 'el living tiene mucha luz y querés más brillo'],
        ['Philips 65PUD8250 Ambilight', 'QLED 4K, Ambilight', 'querés la luz que se proyecta en la pared'],
        ['Samsung S90H (2026)', 'OLED 4K, Tizen', 'mirás cine con poca luz y buscás el mejor contraste'],
      ],
      nota: 'Sin precios fijos: el precio vigente de cada equipo está en la publicación de Mercado Libre. Confirmalo antes de pagar y compará con el historial, no con el precio tachado.',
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
          'Priorizá una marca con garantía y service oficial en tu zona: en un TV grande pesa más que una diferencia chica de precio.',
          'Comparalo contra su precio habitual (figura en la lista de arriba), no contra el tachado de la publicación. Y sumá cuotas y envío al costo final.',
        ],
      },
    ],
    faq: [
      { q: '¿Desde qué distancia se ve bien un televisor de 65 pulgadas?', a: 'Desde 2,5 metros aproximadamente, con contenido 4K. Más cerca, conviene uno de 55 pulgadas.' },
      { q: '¿Cuánto sale un smart TV de 65 pulgadas en Argentina?', a: 'Cambia todos los días según panel y vendedor. Los LED 4K son los más accesibles, después los QLED y arriba los OLED. Confirmá el precio en la publicación.' },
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
      { href: '/guias/smart-tv-65-o-75-pulgadas', texto: '65 o 75 pulgadas: cuál conviene' },
      { href: '/guias/smart-tv-para-ps5', texto: 'Smart TV para PS5' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
  },
  {
    slug: 'que-celular-comprar-segun-presupuesto-diciembre-2026',
    titulo: '¿Qué celular comprar en diciembre 2026 según lo que necesitás?',
    seoTitulo: 'Qué celular comprar en diciembre 2026: guía por gama',
    seoDescripcion:
      'Qué celular comprar según tu uso: Galaxy A16, Moto G17, Galaxy A37 5G o iPhone, con qué mirar en cada gama.',
    descripcion: 'Qué celular comprar en diciembre de 2026: modelos de entrada, gama media y gama alta.',
    pregunta: '¿Qué celular conviene comprar según el presupuesto?',
    respuestaCorta:
      'De entrada: Samsung Galaxy A16 de 128 GB, Motorola Moto G17 o Galaxy A17. Con 5G y 256 GB: Galaxy A37 5G o Motorola Edge 70 Fusion. En gama alta: iPhone 16 o iPhone 17. El precio cambia todos los días: miralo en la lista de abajo y confirmalo en la publicación antes de pagar.',
    categoria: { slug: 'celulares', nombre: 'celulares' },
    equipos: {
      comparador: 'celulares',
      titulo: 'Celulares para comparar, con el precio del listado',
      excluye: MARCAS_EXCLUIDAS_CTA,
      desde: 300_000,
      hasta: 1_300_000,
    },
    tabla: {
      titulo: 'Qué celular conviene: modelos para comparar',
      columnas: ['Modelo', 'Conviene si…'],
      filas: [
        ['Samsung Galaxy A16, 128 GB, 4 GB de RAM', 'querés una marca conocida para WhatsApp, redes y fotos'],
        ['Motorola Moto G06, 128 GB, 4 GB de RAM', 'lo más barato con 128 GB y uso básico'],
        ['Motorola Moto G17, 128 GB', 'buscás equilibrio entre precio y marca con service'],
        ['Samsung Galaxy A17, 128 GB', 'preferís Samsung y actualizaciones de la marca'],
        ['Samsung Galaxy A37 5G, 256 GB, 8 GB de RAM', 'querés 5G y espacio para fotos y videos'],
        ['Motorola Edge 70 Fusion 5G, 256 GB', 'priorizás pantalla y cámara en la gama media alta'],
        ['Apple iPhone 16, 128 GB', 'querés iPhone con distribuidor autorizado'],
        ['Apple iPhone 17, 256 GB', 'querés el iPhone más nuevo de la lista y 256 GB'],
      ],
      nota: 'Sin precios fijos: el precio vigente de cada equipo está en la publicación de Mercado Libre. Confirmalo antes de pagar y compará con el historial, no con el precio tachado.',
    },
    secciones: [
      {
        h: 'Cuánto gastar: qué te da cada escalón',
        p: [
          'Los celulares de entrada con 128 GB alcanzan para WhatsApp, redes, fotos y videos. Un escalón arriba suben las marcas con más soporte y mejor pantalla.',
          'En gama media aparecen el 5G, los 256 GB y los 8 GB de RAM, que aguantan varios años. Arriba de todo están los iPhone y los Galaxy de gama alta.',
        ],
        link: { href: '/guias/que-celular-comprar-segun-presupuesto', texto: 'RAM, memoria, 5G y batería: qué mirar' },
      },
      {
        h: 'Qué mirar antes de pagar',
        p: [
          'Almacenamiento: 128 GB como mínimo; si grabás video, 256 GB. Confirmá en la ficha que sea la versión que vende la publicación, porque el mismo modelo viene con distintas memorias.',
          'Garantía: comprá a tiendas oficiales o vendedores con buena reputación, y revisá que diga garantía en Argentina. Los combos con regalo no siempre valen más: comparalos con el precio del equipo solo.',
          'Comparalo contra su precio habitual (figura en la lista de abajo), no contra el tachado de la publicación. Y sumá cuotas y envío al costo final.',
        ],
      },
    ],
    faq: [
      { q: '¿Qué celular conviene si querés gastar poco?', a: 'Uno de entrada con 128 GB de una marca conocida, como el Samsung Galaxy A16 o el Motorola Moto G06. Confirmá el precio en la publicación.' },
      { q: '¿Cuánto sale un celular de gama media en Argentina?', a: 'Cambia todos los días. Para comparar en gama media con 5G y 256 GB mirá el Samsung Galaxy A37 5G y el Motorola Edge 70 Fusion.' },
      { q: '¿Cuánto cuesta un iPhone hoy en Argentina?', a: 'Depende del modelo y del vendedor, y cambia seguido. Mirá el iPhone 16 y el iPhone 17 con distribuidor autorizado y confirmá el precio en la publicación.' },
      { q: '¿Conviene comprar el celular antes de Navidad?', a: 'Si está igual o por debajo de su precio habitual, sí: así asegurás la entrega. Si hoy está caro frente a su historial y no te urge, esperá.' },
      { q: '¿Alcanza con 128 GB?', a: 'Para la mayoría, sí. Si sacás muchas fotos o grabás video, conviene 256 GB.' },
    ],
    enlaces: [
      { href: '/guias/que-celular-comprar-segun-presupuesto', texto: 'Qué celular comprar: RAM, memoria y 5G' },
      { href: '/guias/que-celular-gama-alta-comprar', texto: 'Qué celular de gama alta comprar' },
      { href: '/guias/celular-para-regalar-en-navidad-2026', texto: 'Celular para regalar en Navidad' },
      { href: '/mejores/mejores-celulares', texto: 'Celulares en oferta, comparados' },
      { href: '/comparador/celulares', texto: 'Comparador de celulares' },
      { href: '/guias/cuantos-gb-necesito-celular', texto: 'Cuántos GB necesito' },
    ],
  },
  {
    slug: 'que-smart-tv-comprar-segun-presupuesto-diciembre-2026',
    titulo: '¿Qué smart TV comprar en diciembre 2026 según tu espacio?',
    seoTitulo: 'Qué smart TV comprar en diciembre 2026: guía',
    seoDescripcion:
      'Qué smart TV comprar según el ambiente: LG de 32, Noblex 4K de 50, TCL QLED de 55 o Samsung de 65 pulgadas.',
    descripcion: 'Qué smart TV comprar en diciembre de 2026: modelos por tamaño y qué mirar antes de pagar.',
    pregunta: '¿Qué smart TV conviene comprar según el presupuesto?',
    respuestaCorta:
      'Para una pieza chica, LG HD de 32 pulgadas. En 4K de 50, Noblex con Google TV. En 55, TCL QLED 4K. En 65, Samsung Crystal UHD U8000F o TCL QLED. El precio cambia todos los días: miralo en la lista de abajo y confirmalo en la publicación antes de pagar.',
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Smart TV para comparar, con el precio del listado',
      excluye: MARCAS_EXCLUIDAS_CTA,
      desde: 300_000,
      hasta: 1_300_000,
    },
    tabla: {
      titulo: 'Qué smart TV conviene: modelos para comparar',
      columnas: ['Modelo', 'Conviene si…'],
      filas: [
        ['LG HD de 32 pulgadas (32LR650)', 'es para una cocina o un dormitorio chico'],
        ['Noblex 50 pulgadas 4K, Google TV (DV50X8580)', 'querés 4K en 50 pulgadas sin pasar a marcas más caras'],
        ['TCL 55 pulgadas QLED 4K (55T6C)', 'buscás más color y brillo en un living mediano'],
        ['Samsung QLED 4K de 55 pulgadas (Q65C)', 'querés QLED de Samsung en 55 pulgadas'],
        ['Samsung Crystal UHD de 65 pulgadas (U8000F)', 'querés la pantalla más grande en LED 4K'],
        ['TCL QLED 4K de 65 pulgadas, Google TV', 'priorizás QLED y sonido Dolby Atmos en 65 pulgadas'],
      ],
      nota: 'Sin precios fijos: el precio vigente de cada equipo está en la publicación de Mercado Libre. Confirmalo antes de pagar y compará con el historial, no con el precio tachado.',
    },
    secciones: [
      {
        h: 'Cuánto gastar: qué te da cada escalón',
        p: [
          'Los televisores de 32 a 43 pulgadas en HD o Full HD alcanzan para una cocina, un cuarto o un segundo living.',
          'El 4K conviene desde las 50 pulgadas. En 55 aparecen los QLED con más color y brillo, y en 65 es donde más se aprovecha la resolución.',
        ],
        link: { href: '/guias/que-televisor-comprar-50-55-o-65-pulgadas', texto: '50, 55 o 65 pulgadas: qué tamaño elegir' },
      },
      {
        h: 'Qué mirar antes de pagar',
        p: [
          'Tamaño y distancia: medí del sillón a la pared. Con 4K, 55 pulgadas va bien a unos 2 metros y 65 a unos 2,5 metros o más.',
          'Sistema y garantía: confirmá en la ficha el sistema (Google TV, Vidaa, Roku, Tizen) y que tenga garantía en Argentina. Preferí tiendas oficiales o vendedores con buena reputación.',
          'Comparalo contra su precio habitual (figura en la lista de abajo), no contra el tachado de la publicación. Y sumá cuotas y envío al costo final.',
        ],
        link: { href: '/guias/led-qled-u-oled-diferencias-smart-tv', texto: 'LED, QLED u OLED: qué cambia' },
      },
    ],
    faq: [
      { q: '¿Qué smart TV conviene para un espacio chico?', a: 'Si el espacio es chico, un HD de 32 pulgadas como el LG alcanza. Confirmá el precio en la publicación.' },
      { q: '¿Cuánto sale un smart TV 4K de 50 pulgadas en Argentina?', a: 'Cambia todos los días según marca y vendedor. Para comparar en 4K de 50 mirá el Noblex con Google TV.' },
      { q: '¿Cuánto cuesta un televisor de 65 pulgadas?', a: 'Cambia según el panel: compará el Samsung Crystal UHD U8000F con el TCL QLED y confirmá el precio en la publicación.' },
      { q: '¿Conviene comprar el televisor antes de Navidad?', a: 'Si está igual o por debajo de su precio habitual, sí: así asegurás la entrega. Si hoy está caro frente a su historial y no te urge, esperá.' },
      { q: '¿Vale la pena pagar más por QLED?', a: 'Si el living tiene mucha luz o te importa el color, sí. Para series y fútbol en una pieza oscura, un LED 4K cumple y ahorrás.' },
    ],
    enlaces: [
      { href: '/guias/que-televisor-comprar-50-55-o-65-pulgadas', texto: '50, 55 o 65 pulgadas' },
      { href: '/guias/smart-tv-55-pulgadas-cual-comprar', texto: 'Smart TV de 55 pulgadas: cuál comprar' },
      { href: '/guias/smart-tv-65-pulgadas-cual-comprar', texto: 'Smart TV de 65 pulgadas: cuál comprar' },
      { href: '/guias/smart-tv-50-pulgadas-cual-comprar', texto: 'Smart TV de 50 pulgadas' },
      { href: '/guias/smart-tv-para-navidad-2026', texto: 'Smart TV para Navidad' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
  },
  {
    slug: 'que-notebook-comprar-segun-presupuesto-diciembre-2026',
    titulo: '¿Qué notebook comprar en diciembre 2026 según tu uso? Guía',
    seoTitulo: 'Qué notebook comprar en diciembre 2026 según tu uso',
    seoDescripcion:
      'Qué notebook comprar según tu uso: HP 15, IdeaPad Slim 3, Vivobook o Aspire Go 15, con RAM y SSD recomendados.',
    descripcion: 'Qué notebook comprar en diciembre de 2026 según tu uso: modelos, RAM y SSD, y qué mirar antes de pagar.',
    pregunta: '¿Qué notebook conviene comprar según el presupuesto?',
    respuestaCorta:
      'Para escuela y documentos, HP 15 con Core i3 N305. Con SSD de 512 GB, Lenovo IdeaPad Slim 3 con Ryzen 5. Con 16 GB, Asus Vivobook 14 o 15. Para programar, Acer Aspire Go 15 con Ryzen 7. El precio cambia todos los días: miralo en la lista de abajo y confirmalo en la publicación antes de pagar.',
    categoria: { slug: 'notebooks', nombre: 'notebooks' },
    equipos: {
      comparador: 'notebooks',
      titulo: 'Notebooks con 8 GB o más y SSD de 256 GB o más, con el precio de hoy',
      minimos: { ram: 8, disco: 256 },
      desde: 450_000,
      hasta: 1_800_000,
      excluye: MARCAS_EXCLUIDAS_CTA,
    },
    tabla: {
      titulo: 'Qué notebook conviene: modelos para comparar',
      columnas: ['Modelo', 'Procesador, RAM y disco', 'Conviene si…'],
      filas: [
        ['HP 15-fd0130wm (táctil)', 'Core i3 N305, 8 GB, SSD 256 GB', 'es para navegar, mirar series y tareas de la escuela'],
        ['Lenovo IdeaPad Slim 3 15,6" FHD', 'Ryzen 5, 8 GB, SSD 512 GB', 'querés lo más barato con Ryzen 5 y 512 GB de disco'],
        ['Asus Vivobook 14 X1404VA', 'Core i3-1315U, 16 GB, SSD 512 GB', 'priorizás los 16 GB de RAM para abrir muchas pestañas'],
        ['Asus Vivobook Go 15 (E1504FA)', 'Ryzen 5, 8 GB DDR5, SSD 512 GB', 'querés marca conocida para facultad y oficina'],
        ['Asus Vivobook 15 (M1502NAQ)', 'Ryzen 5, 16 GB, SSD 512 GB', 'querés 16 GB sin irte a un Ryzen 7'],
        ['Acer Aspire Go 15', 'Ryzen 7 7730U, 16 GB, SSD 512 GB', 'programás, abrís muchas pestañas o vas a usarla varios años'],
        ['Lenovo V15 Gen 5', 'Core i5, 16 GB, SSD 512 GB', 'la usás para trabajar y querés un equipo sobrio'],
      ],
      nota: 'Sin precios fijos: el precio vigente de cada equipo está en la publicación de Mercado Libre. Confirmalo antes de pagar y compará con el historial, no con el precio tachado.',
    },
    secciones: [
      {
        h: 'Cuánto gastar: qué te da cada escalón',
        p: [
          'Las de procesador básico (Core i3 N305 o Ryzen 5 de gama baja) con 8 GB de RAM y SSD de 256 GB alcanzan para la escuela, series y documentos. Con 4 GB de RAM y 128 GB de disco se quedan cortas rápido.',
          'Un escalón arriba aparece el Ryzen 5 con SSD de 512 GB, después los 16 GB de RAM y los Ryzen 7, que rinden bien para programar y editar algo de video.',
        ],
        link: { href: '/guias/mejor-notebook-calidad-precio-para-estudiar-y-trabajar', texto: 'Mejor notebook calidad-precio para estudiar y trabajar' },
      },
      {
        h: 'Qué mirar antes de pagar',
        p: [
          'RAM y disco: 8 GB es el mínimo; 16 GB si vas a abrir muchas pestañas o programar. El disco tiene que ser SSD (no eMMC ni UFS) y de 256 GB como mínimo.',
          'Sistema y garantía: confirmá que venga con Windows instalado y que tenga garantía en Argentina. Preferí tiendas oficiales o vendedores con buena reputación.',
          'Comparala contra su precio habitual (figura en la lista de abajo), no contra el tachado de la publicación, y sumá cuotas y envío al costo final.',
        ],
        link: { href: '/guias/notebook-14-o-15-pulgadas', texto: 'Notebook de 14 o 15 pulgadas: cuál conviene' },
      },
    ],
    faq: [
      { q: '¿Qué notebook alcanza para la escuela?', a: 'Una con 8 GB de RAM y SSD de 256 GB, como la HP 15 con Core i3 N305. Evitá las de 4 GB de RAM y 128 GB: se quedan cortas enseguida.' },
      { q: '¿Cuánto cuesta una notebook con Ryzen 5 y SSD de 512 GB?', a: 'Cambia todos los días. Para comparar mirá la Lenovo IdeaPad Slim 3 de 8 GB y, con 16 GB, la Asus Vivobook 15 M1502NAQ.' },
      { q: '¿Cuánta RAM necesito en una notebook?', a: '8 GB alcanzan para la escuela, el navegador y Office. Si abrís muchas pestañas, programás o editás video, elegí 16 GB.' },
      { q: '¿Qué notebook conviene para programar?', a: 'La Acer Aspire Go 15 con Ryzen 7 7730U, 16 GB y SSD de 512 GB es una buena candidata. Confirmá el precio en la publicación.' },
      { q: '¿Conviene comprar la notebook antes de Navidad?', a: 'Si está igual o por debajo de su precio habitual, sí: así asegurás la entrega. Si hoy está cara frente a su historial y no te urge, esperá.' },
    ],
    enlaces: [
      { href: '/guias/mejor-notebook-calidad-precio-para-estudiar-y-trabajar', texto: 'Mejor notebook calidad-precio para estudiar y trabajar' },
      { href: '/guias/notebook-para-la-facultad', texto: 'Notebook para la facultad' },
      { href: '/guias/que-notebook-comprar-para-programar', texto: 'Notebook para programar' },
      { href: '/guias/notebook-14-o-15-pulgadas', texto: 'Notebook de 14 o 15 pulgadas' },
      { href: '/guias/mejores-notebooks-para-regalar-navidad', texto: 'Notebooks para regalar en Navidad' },
      { href: '/comparador/notebooks', texto: 'Comparador de notebooks' },
    ],
  },
  {
    slug: 'que-aire-acondicionado-comprar-segun-presupuesto-diciembre-2026',
    titulo: '¿Qué aire acondicionado comprar en diciembre 2026 según tu ambiente?',
    seoTitulo: 'Qué aire comprar según tu ambiente (2026)',
    seoDescripcion:
      'Qué aire comprar según el ambiente: portátil, split o split inverter, con modelos para comparar y las frigorías recomendadas.',
    descripcion: 'Qué aire acondicionado comprar en diciembre de 2026: portátil o split, frigorías y qué mirar antes de pagar.',
    pregunta: '¿Qué aire acondicionado conviene comprar según el presupuesto?',
    respuestaCorta:
      'Si no podés instalar un split, un portátil frío/calor como el Broksonic Sky1R-1C o el Noblex NXP26HC9BN. Para un ambiente de hasta unos 15 m², el split Alaska AS26WCEW; hasta unos 22 m², un inverter de unas 3000 frigorías como el Sansei de 3225. Sumá la instalación. El precio cambia todos los días: miralo en la lista de abajo y confirmalo en la publicación antes de pagar.',
    tabla: {
      titulo: 'Qué aire acondicionado conviene: modelos para comparar',
      columnas: ['Modelo', 'Tipo y potencia', 'Conviene si…'],
      filas: [
        ['Broksonic Sky1R-1C', 'Portátil frío/calor', 'es para un dormitorio chico, no podés instalar un split o alquilás'],
        ['Noblex NXP26HC9BN', 'Portátil frío/calor, 2650 W', 'querés marca conocida y el precio más bajo en portátil de potencia media'],
        ['Philco PHP32HC6AN', 'Portátil frío/calor, 3200 W', 'preferís Philco y su service'],
        ['Alaska AS26WCEW', 'Split frío/calor, 2236 frigorías (R32)', 'el ambiente tiene hasta unos 15 m² y querés un split fijo'],
        ['Sansei 3225 fg', 'Split inverter frío/calor, 3750 W', 'querés el mismo rango de ambiente con marca con service'],
        ['Boher BO-AV3000', 'De ventana, solo frío, 2800 frigorías', 'solo necesitás frío y no podés colgar una unidad exterior'],
      ],
      nota: 'Sin precios fijos: el precio vigente de cada equipo está en la publicación de Mercado Libre. Confirmalo antes de pagar y compará con el historial, no con el precio tachado. La instalación del split no está incluida. Para ambientes de más de 22 m² mirá la guía de 4500 frigorías.',
    },
    secciones: [
      {
        h: 'Portátil o split: cuál elegir',
        p: [
          'El portátil se enchufa y se mueve, no necesita obra y sirve para alquilar, pero tiene un caño de salida de aire caliente y suele ser más ruidoso y menos eficiente. Rinde bien en un dormitorio o ambiente chico.',
          'El split se instala fija (unidad interior y exterior), enfría y calienta de forma más eficiente y silenciosa, y el inverter ajusta el compresor en vez de prender y apagar. Si lo vas a usar muchas horas por día, el consumo menor se nota en la factura.',
        ],
        link: { href: '/guias/mejor-aire-acondicionado-2026', texto: 'Mejor aire acondicionado inverter: 3000 o 4500 frigorías' },
      },
      {
        h: 'Cuántas frigorías necesitás',
        p: [
          'Hasta 15 m², entre 2250 y 2600 frigorías; de 15 a 22 m², unas 3000; de 22 a 35 m², 4500. Sumá un 10 a 20 por ciento si el ambiente da al oeste, es último piso o suele haber mucha gente.',
          'Elegir un equipo chico para ahorrar hace que trabaje al máximo y gaste más luz. Confirmá en la publicación la potencia declarada y usá la calculadora de frigorías del sitio.',
        ],
        link: { href: '/calculadora-frigorias', texto: 'Calculadora de frigorías' },
      },
      {
        h: 'Qué mirar antes de pagar',
        p: [
          'Frío solo o frío/calor: el frío/calor te sirve en invierno; el solo frío es más barato.',
          'Garantía oficial en Argentina y service: preferí tiendas oficiales o vendedores con buena reputación. Pedí presupuesto de instalación a un técnico matriculado antes de comprar y sumalo al total.',
          'Con el consumo en la mano, hacé la cuenta con la calculadora de consumo eléctrico antes de elegir la potencia.',
        ],
        link: { href: '/calculadora-consumo-electrico', texto: 'Calculadora de consumo eléctrico' },
      },
    ],
    categoria: { slug: 'aire-acondicionado', nombre: 'aires acondicionados' },
    comparativa: 'mejores-aires-acondicionados',
    cta: { href: '/mejores/mejores-aires-acondicionados', titulo: 'Aires acondicionados en oferta hoy, comparados', boton: 'Ver la comparativa de aires ❄️' },
    faq: [
      { q: '¿Qué aire acondicionado conviene si no podés instalar un split?', a: 'Si el presupuesto es ajustado o no podés instalar, un portátil frío/calor como el Broksonic Sky1R-1C. Para más de 15 m² conviene pasar a un split.' },
      { q: '¿Cuánto cuesta un aire split inverter frío/calor de 3000 frigorías?', a: 'Cambia todos los días. Para comparar mirá el Sansei de 3225 frigorías y sumá la instalación.' },
      { q: '¿Conviene un aire portátil o un split?', a: 'El portátil no requiere instalación y sirve si alquilás o es para un ambiente chico; el split es más eficiente y silencioso y conviene si lo vas a usar muchas horas por día.' },
      { q: '¿Cuántas frigorías necesito para un ambiente de 20 m²?', a: 'Unas 3000 frigorías como referencia; sumá un 10 a 20 por ciento si da al oeste, es último piso o suele haber mucha gente.' },
      { q: '¿Conviene comprar el aire antes de Navidad?', a: 'Si el precio está igual o por debajo de su historial, sí: así asegurás la entrega y la instalación antes de las olas de calor, cuando los técnicos tardan más. Si hoy está cara frente a su historial y no te urge, esperá.' },
    ],
    enlaces: [
      { href: '/guias/mejor-aire-acondicionado-2026', texto: 'Mejor aire acondicionado inverter 2026' },
      { href: '/guias/que-aire-acondicionado-comprar', texto: 'Qué aire acondicionado comprar' },
      { href: '/guias/aire-acondicionado-cuantas-frigorias-necesito', texto: 'Cuántas frigorías necesito' },
      { href: '/guias/cuanto-consume-un-aire-acondicionado', texto: 'Cuánto consume un aire acondicionado' },
      { href: '/mejores/mejores-aires-acondicionados', texto: 'Aires acondicionados, comparados' },
      { href: '/precio-hoy/aire-acondicionado-inverter', texto: 'Aire acondicionado inverter: precio hoy' },
    ],
  },
  {
    slug: 'que-lavarropas-comprar-segun-presupuesto-diciembre-2026',
    titulo: '¿Qué lavarropas comprar en diciembre 2026 según tu casa?',
    seoTitulo: 'Qué lavarropas comprar según tu presupuesto (12/2026)',
    seoDescripcion:
      'Qué lavarropas comprar: semiautomático o automático inverter, con modelos Goodstar, Drean, Philco y Boher y los kilos recomendados.',
    descripcion: 'Qué lavarropas comprar en diciembre de 2026: semiautomático o automático, kilos, inverter y qué mirar antes de pagar.',
    pregunta: '¿Qué lavarropas conviene comprar según el presupuesto?',
    respuestaCorta:
      'Semiautomático si querés gastar poco, como el Goodstar de 10 kg o el Drean LTDR87SB0 de 8 kg. Automático inverter de 6 kg, el Philco PHLF64BN. De 8 kg, el Boher de 1200 rpm o el Drean Lcfdr0814sb de 1400 rpm. Para una familia de 4 o más, 8 kg como mínimo.',
    tabla: {
      titulo: 'Qué lavarropas conviene: modelos para comparar',
      columnas: ['Modelo', 'Tipo y capacidad', 'Conviene si…'],
      filas: [
        ['Goodstar 10 kg', 'Semiautomático, 10 kg', 'querés gastar poco y no te molesta pasar la ropa al secarropas a mano'],
        ['Drean LTDR87SB0', 'Semiautomático, 8 kg', 'preferís una marca con service y una capacidad para 3 o 4 personas'],
        ['Wanke Comfort Lwbe105t3earb', 'Semiautomático, 10 kg', 'lavás mucho volumen y tenés lugar para dos tambores'],
        ['Boher carga frontal Invert', 'Automático inverter, 7 kg, 1000 rpm', 'querés automático inverter al menor precio en carga frontal'],
        ['Philco PHLF64BN', 'Automático inverter, 6 kg, 1200 rpm', 'vivís en pareja o solo y buscás marca conocida'],
        ['Boher carga frontal 1200 rpm', 'Automático inverter, 8 kg', 'es para una familia de 3 o 4 y querés inverter'],
        ['Gadnic carga frontal', 'Automático inverter, 10,5 kg, 1200 rpm', 'necesitás mucha capacidad por poco más'],
        ['Drean Lcfdr0814sb', 'Automático inverter, 8 kg, 1400 rpm', 'querés más centrifugado para que la ropa salga menos húmeda'],
        ['Whirlpool WNQ90AB', 'Automático inverter, 9 kg, 1400 rpm', 'priorizás una marca de línea blanca y un equipo para años de uso'],
      ],
      nota: 'Sin precios fijos: el precio vigente está en la publicación de Mercado Libre. Los kilos son los que declara la publicación: confirmalos antes de pagar.',
    },
    secciones: [
      {
        h: 'Semiautomático o automático: cuál elegir',
        p: [
          'El semiautomático tiene dos tambores: lavás en uno y centrifugás en el otro, y pasás la ropa a mano. Es mucho más barato y soporta bien volúmenes grandes, pero te exige estar presente.',
          'El automático hace todo el ciclo solo, gasta menos agua y es más cómodo. Si es inverter, el motor ajusta la velocidad: es más silencioso y consume menos energía que uno convencional.',
        ],
        link: { href: '/guias/lavarropas-inverter-que-es-y-conviene', texto: 'Lavarropas inverter: qué es y si conviene' },
      },
      {
        h: 'Cuántos kilos necesitás',
        p: [
          'Una persona o pareja: 6 kg alcanza. Familia de 3 o 4: 8 kg. Más de 4, o si lavás acolchados y ropa de cama seguido: 10 kg o más.',
          'Un tambor muy justo hace que laves en dos tandas y gastes más agua y luz; uno muy grande a media carga también desperdicia. Elegí por lo que lavás en una semana típica.',
        ],
      },
      {
        h: 'Carga frontal o superior',
        p: [
          'La carga frontal suele lavar mejor, usa menos agua y deja la parte de arriba libre para apoyar cosas. La carga superior ocupa menos espacio al frente y no te obliga a agacharte.',
        ],
        link: { href: '/guias/lavarropas-carga-frontal-o-superior', texto: 'Lavarropas de carga frontal o superior' },
      },
      {
        h: 'Qué mirar antes de pagar',
        p: [
          'Garantía oficial en Argentina y service cerca: preferí tiendas oficiales o vendedores con buena reputación.',
          'Revisá la tensión (220 V), las medidas del lugar donde va y el costo del envío o de la instalación, que algunos vendedores no incluyen.',
        ],
      },
    ],
    categoria: { slug: 'lavarropas', nombre: 'lavarropas' },
    comparativa: 'mejores-lavarropas',
    cta: { href: '/mejores/mejores-lavarropas', titulo: 'Lavarropas en oferta hoy, comparados', boton: 'Ver la comparativa de lavarropas 🧺' },
    faq: [
      { q: '¿Qué lavarropas conviene si querés gastar poco?', a: 'Un semiautomático como el Goodstar de 10 kg o el Drean LTDR87SB0 de 8 kg lavan bien y son de los más accesibles, pero tenés que pasar la ropa al centrifugado a mano.' },
      { q: '¿Cuánto cuesta un lavarropas automático inverter de 8 kg?', a: 'Cambia todos los días. Para comparar mirá el Boher de 8 kg y 1200 rpm y el Drean Lcfdr0814sb de 8 kg y 1400 rpm.' },
      { q: '¿Conviene un lavarropas inverter?', a: 'Si lo vas a usar varias veces por semana, sí: es más silencioso y gasta menos energía. Si lo usás poco, un automático convencional o un semiautomático puede alcanzar.' },
      { q: '¿De cuántos kilos tiene que ser el lavarropas para una familia de 4?', a: 'De 8 kg como mínimo; con 10 kg o más lavás acolchados y ropa de cama sin dividir en tandas.' },
      { q: '¿Conviene comprar el lavarropas antes de Navidad?', a: 'Si el precio está igual o por debajo de su historial, sí: así asegurás la entrega antes de las fiestas. Si hoy está cara frente a su historial y no te urge, esperá.' },
    ],
    enlaces: [
      { href: '/guias/que-lavarropas-comprar', texto: 'Qué lavarropas comprar' },
      { href: '/guias/lavarropas-inverter-que-es-y-conviene', texto: 'Lavarropas inverter: qué es y si conviene' },
      { href: '/guias/lavarropas-carga-frontal-o-superior', texto: 'Carga frontal o superior' },
      { href: '/mejores/mejores-lavarropas', texto: 'Lavarropas, comparados' },
      { href: '/mejor/lavarropas', texto: 'Mejor lavarropas' },
      { href: '/precio-hoy/lavarropas-automatico', texto: 'Lavarropas automático: precio hoy' },
    ],
  },
  {
    slug: 'ps5-o-nintendo-switch-2-cual-regalar',
    titulo: 'PS5 o Nintendo Switch 2: cuál regalar',
    seoTitulo: 'PS5 o Nintendo Switch 2: cuál regalar en Navidad',
    seoDescripcion:
      'PS5 Slim o Switch 2: cuál conviene regalar según cómo juega quien lo recibe. Mirá el precio de hoy y la entrega en cada publicación de Mercado Libre.',
    descripcion: 'PlayStation 5 Slim o Nintendo Switch 2: cuál conviene regalar, qué trae cada combo y qué mirar antes de comprar.',
    pregunta: '¿Conviene regalar una PS5 o una Nintendo Switch 2?',
    respuestaCorta:
      'Switch 2 si quiere jugar en la tele y también como portátil, o jugar en familia. PS5 si juega en el living y busca los juegos grandes de PlayStation. Los precios cambian: mirá el de hoy y la entrega en la publicación de Mercado Libre.',
    producto: { nombre: 'consola ps5 nintendo switch 2', patron: /^(consola nintendo switch 2|sony playstation 5)\b/ },
    secciones: [
      {
        h: 'PlayStation 5 Slim con Astro Bot y Gran Turismo 7',
        p: [
          'Consola Slim Standard con lectora de discos, pensada para jugar en el living y para los juegos grandes de PlayStation. Mirá en Mercado Libre qué juegos incluye cada publicación, quién vende, el precio de hoy y la fecha de entrega.',
        ],
      },
      {
        h: 'Nintendo Switch 2 con Mario Kart World',
        p: [
          'Consola de 256 GB con Mario Kart World descargable y 3 meses de Switch Online, vendida por la tienda oficial de Nintendo. El precio de hoy y la entrega están en «Lo más vendido» y en la publicación de Mercado Libre.',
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
      { q: '¿Los precios son fijos?', a: 'No. Pueden subir o bajar: confirmalos en Mercado Libre antes de pagar.' },
    ],
    enlaces: [
      { href: '/consolas-para-regalar-en-navidad', texto: 'Consolas para regalar en Navidad con precio de hoy' },
      { href: '/lo-mas-vendido', texto: 'Lo más vendido y regalos top con precio de hoy' },
      { href: '/guias/guia-compatibilidad-nintendo-switch-2', texto: 'Qué es compatible con Switch 2' },
      { href: '/guias/ps5-digital-standard-o-pro', texto: 'PS5 Digital, Standard o Pro' },
      { href: '/guias/regalos-tecnologicos-grandes-navidad', texto: 'Más regalos tecnológicos grandes' },
    ],
  },
  {
    slug: 'smart-tv-65-o-75-pulgadas',
    titulo: 'Smart TV de 65 o 75 pulgadas: cuál conviene comprar',
    seoTitulo: 'Smart TV de 65 o 75 pulgadas: cuál conviene comprar',
    seoDescripcion: '65 o 75 pulgadas: distancia al sillón, medidas reales, qué pesa más entre tamaño y panel, y qué revisar antes de comprar.',
    descripcion: 'Comparativa 65" vs 75": distancia recomendada, cuánto ocupa cada uno, tamaño contra calidad de panel y qué mirar antes de pagar.',
    pregunta: '¿Conviene un smart TV de 65 o de 75 pulgadas?',
    respuestaCorta:
      'Si te sentás a menos de 3 metros o el mueble es justo, andá por 65". Si estás a 3 metros o más y tenés unos 170 cm libres de ancho, el 75" se disfruta más: tiene cerca de un tercio más de pantalla. Con un presupuesto parecido, a veces hay que elegir entre un 75" UHD y un 65" con mejor panel.',
    secciones: [
      {
        h: 'Tamaño o panel: qué priorizar',
        p: [
          'Para fútbol y series en un living grande y de lejos, el tamaño suele pesar más que el tipo de panel.',
          'Para cine de noche o juegos, y si te sentás a unos 2,5 metros, conviene un 65" con mejor panel (QLED o Neo QLED) antes que un 75" básico.',
          'Antes de decidir por el precio, fijate en la publicación la frecuencia de actualización, los puertos HDMI y el sistema de cada modelo.',
        ],
      },
      {
        h: 'Cuánto ocupa cada uno',
        p: [
          'Un 65" tiene 165 cm de diagonal y cerca de 144 cm de ancho. Un 75" tiene 190 cm de diagonal y cerca de 166 cm de ancho, sin contar el marco.',
          'Si va sobre un mueble, mirá dónde van las patas. Si va colgado, revisá la medida VESA y que la pared aguante el peso que figura en la ficha.',
        ],
        link: { href: '/guias/de-cuantas-pulgadas-comprar-el-smart-tv', texto: 'Pulgadas según la distancia' },
      },
      {
        h: 'Antes de comprar un 75"',
        p: [
          'Medí la puerta, el pasillo y el ascensor: la caja es bastante más grande que la pantalla.',
          'Revisá en la publicación quién vende, la garantía y el envío a tu código postal. Al recibirlo, comprobá que la pantalla no llegue golpeada.',
        ],
      },
    ],
    faq: [
      { q: '¿A qué distancia conviene un TV de 75 pulgadas?', a: 'Con un TV 4K, desde unos 3 metros. Entre 2,5 y 3 metros suele ir mejor un 65".' },
      { q: '¿Cuánto más grande es un 75 que un 65?', a: 'Cerca de un tercio más de superficie de pantalla y unos 22 cm más de ancho.' },
      { q: '¿Conviene un 75 pulgadas UHD o un 65 con mejor panel?', a: 'Si mirás de lejos, el 75". Si mirás de noche cine o juegos y estás más cerca, el 65" con mejor panel.' },
    ],
    enlaces: [
      { href: '/guias/smart-tv-65-pulgadas-cual-comprar', texto: 'Smart TV de 65 pulgadas: cuál comprar' },
      { href: '/guias/de-cuantas-pulgadas-comprar-el-smart-tv', texto: 'Pulgadas según la distancia' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
  },
]

export const FECHAS_GUIAS_TECNO_CAROS = Object.fromEntries(GUIAS_TECNO_CAROS.map(g => [g.slug, { publicada: g.slug === 'smart-tv-65-o-75-pulgadas' ? FECHA_6575 : FECHA, modificada: g.slug === 'smart-tv-65-o-75-pulgadas' ? FECHA_6575 : g.slug === 'smart-tv-65-pulgadas-cual-comprar' ? FECHA_65 : g.slug === 'mejor-notebook-calidad-precio-para-estudiar-y-trabajar' ? FECHA_NB : g.slug === 'que-celular-comprar-segun-presupuesto-diciembre-2026' ? FECHA_CEL : g.slug === 'que-smart-tv-comprar-segun-presupuesto-diciembre-2026' ? FECHA_TVP : g.slug === 'que-notebook-comprar-segun-presupuesto-diciembre-2026' ? FECHA_NBP : g.slug === 'que-aire-acondicionado-comprar-segun-presupuesto-diciembre-2026' ? FECHA_AIRE : g.slug === 'que-lavarropas-comprar-segun-presupuesto-diciembre-2026' ? FECHA_LAV : g.slug === 'ps5-o-nintendo-switch-2-cual-regalar' ? '2026-12-18' : FECHA }]))
