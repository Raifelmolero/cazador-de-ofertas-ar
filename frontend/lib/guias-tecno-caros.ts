// Guías de compra de ticket alto (11/12/2026): notebook, TV y consola. Sin montos ni specs de
// modelos en el texto: los productos y precios salen de los datos del día (equipos / producto).
import type { Guia } from './guias'
import { MARCAS_EXCLUIDAS_CTA } from './cta-destacados'

const FECHA = '2026-12-11'
const FECHA_65 = '2026-12-13'
const FECHA_NB = '2026-12-14'
const FECHA_CEL = '2026-12-16'
const FECHA_TVP = '2026-12-17'
const FECHA_NBP = '2026-12-19'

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
    slug: 'que-celular-comprar-segun-presupuesto-diciembre-2026',
    titulo: '¿Qué celular comprar en diciembre 2026 según tu presupuesto? Con precios',
    seoTitulo: 'Qué celular comprar según tu presupuesto (precios 12/2026)',
    seoDescripcion:
      'Qué celular comprar en Argentina según cuánto gastes: Galaxy A16 $349.999, Moto G17 $359.999, Galaxy A37 5G $799.999, iPhone 16 $1.999.999, con fecha de lectura.',
    descripcion: 'Qué celular comprar en diciembre de 2026 según tu presupuesto: modelos y precios vistos en Mercado Libre con su fecha.',
    pregunta: '¿Qué celular conviene comprar según el presupuesto?',
    respuestaCorta:
      'Hasta $350.000: Samsung Galaxy A16 de 128 GB, $349.999 (visto el 11/12/2026). Hasta $500.000: Motorola Moto G17 de 128 GB, $359.999 (11/12), o el Galaxy A17, $402.999 (10/12). Hasta $850.000, con 5G y 256 GB: Galaxy A37 5G, $799.999 (10/12), o Motorola Edge 70 Fusion, $829.999 (10/12). Más de $2.000.000: iPhone 16 de 128 GB, $1.999.999 (10/12). Los precios cambian a diario: confirmalos antes de pagar.',
    categoria: { slug: 'celulares', nombre: 'celulares' },
    equipos: {
      comparador: 'celulares',
      titulo: 'Celulares de $300.000 a $1.300.000, con el precio de hoy',
      excluye: MARCAS_EXCLUIDAS_CTA,
      desde: 300_000,
      hasta: 1_300_000,
    },
    tabla: {
      titulo: 'Qué celular conviene según tu presupuesto: modelos y precios vistos (diciembre 2026)',
      columnas: ['Presupuesto', 'Modelo', 'Precio visto', 'Conviene si…'],
      filas: [
        ['Hasta $350.000', 'Samsung Galaxy A16, 128 GB, 4 GB de RAM', '$349.999 (11/12)', 'querés una marca conocida para WhatsApp, redes y fotos'],
        ['Hasta $350.000', 'Motorola Moto G06, 128 GB, 4 GB de RAM', '$280.896 (10/12)', 'lo más barato con 128 GB y uso básico'],
        ['Hasta $500.000', 'Motorola Moto G17, 128 GB', '$359.999 (11/12)', 'buscás equilibrio entre precio y marca con service'],
        ['Hasta $500.000', 'Samsung Galaxy A17, 128 GB', '$402.999 (10/12)', 'preferís Samsung y actualizaciones de la marca'],
        ['Hasta $850.000', 'Samsung Galaxy A37 5G, 256 GB, 8 GB de RAM', '$799.999 (10/12)', 'querés 5G y espacio para fotos y videos'],
        ['Hasta $850.000', 'Motorola Edge 70 Fusion 5G, 256 GB', '$829.999 (10/12)', 'priorizás pantalla y cámara en la gama media alta'],
        ['Más de $2.000.000', 'Apple iPhone 16, 128 GB', '$1.999.999 (10/12)', 'querés iPhone con distribuidor autorizado'],
        ['Más de $2.000.000', 'Apple iPhone 17, 256 GB', '$2.279.999 (12/12)', 'querés el iPhone más nuevo de la lista y 256 GB'],
      ],
      nota: 'Precios de lista de Mercado Libre en la fecha indicada, sin sumar cuotas ni promos de tu banco. Algunos tienen más de cinco días: el precio de hoy de cada equipo está en la lista de abajo, con el botón a la publicación.',
    },
    secciones: [
      {
        h: 'Cuánto gastar: qué te da cada escalón',
        p: [
          'Hasta unos $350.000 hay celulares de entrada con 128 GB que alcanzan para WhatsApp, redes, fotos y videos. Entre $350.000 y $500.000 suben las marcas con más soporte y mejor pantalla.',
          'Cerca de $800.000 aparecen los de gama media con 5G, 256 GB y 8 GB de RAM, que aguantan varios años. Desde $2.000.000 estás en iPhone y Galaxy de gama alta.',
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
      { q: '¿Qué celular conviene comprar hasta $350.000?', a: 'Uno con 128 GB de una marca conocida: el Samsung Galaxy A16 estaba $349.999 (visto el 11/12/2026) y el Motorola Moto G06 de 128 GB, $280.896 (10/12/2026).' },
      { q: '¿Cuánto sale un celular de gama media en Argentina?', a: 'En Mercado Libre, con 5G y 256 GB rondaba los $800.000: Samsung Galaxy A37 5G $799.999 y Motorola Edge 70 Fusion $829.999 (ambos vistos el 10/12/2026).' },
      { q: '¿Cuánto cuesta un iPhone hoy en Argentina?', a: 'El iPhone 16 de 128 GB con distribuidor autorizado estaba $1.999.999 (10/12/2026) y el iPhone 17 de 256 GB, $2.279.999 (12/12/2026).' },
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
    titulo: '¿Qué smart TV comprar en diciembre 2026 según tu presupuesto? Con precios',
    seoTitulo: 'Qué smart TV comprar según tu presupuesto (precios 12/2026)',
    seoDescripcion:
      'Qué smart TV comprar en Argentina según cuánto gastes: LG 32 $349.999, BGH 43 Full HD $399.999, Noblex 50 4K $563.999, TCL 55 QLED $854.499, Samsung 65 $1.176.999, con fecha.',
    descripcion: 'Qué smart TV comprar en diciembre de 2026 según tu presupuesto: modelos y precios vistos en Mercado Libre con su fecha.',
    pregunta: '¿Qué smart TV conviene comprar según el presupuesto?',
    respuestaCorta:
      'Hasta $400.000: BGH Full HD de 43 pulgadas, $399.999 (visto el 12/12/2026), o LG HD de 32, $349.999 (10/12). Hasta $700.000, en 4K de 50 pulgadas: Noblex Google TV, $563.999 (10/12), o BGH, $659.599 (12/12). Hasta $900.000 en 55 pulgadas: TCL QLED 4K, $854.499 (10/12). Cerca de $1.200.000, en 65 pulgadas: Samsung Crystal UHD U8000F, $1.176.999 (10/12), o TCL QLED, $1.229.999 (12/12). Los precios cambian a diario: confirmalos antes de pagar.',
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Smart TV de $300.000 a $1.300.000, con el precio de hoy',
      excluye: MARCAS_EXCLUIDAS_CTA,
      desde: 300_000,
      hasta: 1_300_000,
    },
    tabla: {
      titulo: 'Qué smart TV conviene según tu presupuesto: modelos y precios vistos (diciembre 2026)',
      columnas: ['Presupuesto', 'Modelo', 'Precio visto', 'Conviene si…'],
      filas: [
        ['Hasta $400.000', 'LG HD de 32 pulgadas (32LR650)', '$349.999 (10/12)', 'es para una cocina o un dormitorio chico'],
        ['Hasta $400.000', 'BGH Full HD de 43 pulgadas, Vidaa', '$399.999 (12/12)', 'querés un segundo televisor barato y más grande'],
        ['Hasta $700.000', 'Noblex 50 pulgadas 4K, Google TV (DV50X8580)', '$563.999 (10/12)', 'querés 4K en 50 pulgadas con el menor gasto'],
        ['Hasta $700.000', 'BGH 50 pulgadas 4K, Google TV (B5026UH6G)', '$659.599 (12/12)', 'preferís una marca con service en el país'],
        ['Hasta $900.000', 'TCL 55 pulgadas QLED 4K (55T6C)', '$854.499 (10/12)', 'buscás más color y brillo en un living mediano'],
        ['Hasta $1.000.000', 'Samsung QLED 4K de 55 pulgadas (Q65C)', '$999.099 (12/12)', 'querés QLED de Samsung en 55 pulgadas'],
        ['Cerca de $1.200.000', 'Samsung Crystal UHD de 65 pulgadas (U8000F)', '$1.176.999 (10/12)', 'querés la pantalla más grande sin pasar del millón doscientos'],
        ['Cerca de $1.200.000', 'TCL QLED 4K de 65 pulgadas, Google TV', '$1.229.999 (12/12)', 'priorizás QLED y sonido Dolby Atmos en 65 pulgadas'],
      ],
      nota: 'Precios de lista de Mercado Libre en la fecha indicada, sin sumar cuotas ni promos de tu banco. Algunos tienen más de cinco días: el precio de hoy de cada equipo está en la lista de abajo, con el botón a la publicación.',
    },
    secciones: [
      {
        h: 'Cuánto gastar: qué te da cada escalón',
        p: [
          'Hasta unos $400.000 hay televisores de 32 a 43 pulgadas con resolución HD o Full HD, suficientes para una cocina, un cuarto o un segundo living.',
          'Desde unos $560.000 entra el 4K en 50 pulgadas. Cerca de $850.000 aparecen los QLED de 55 pulgadas con más color y brillo, y alrededor de $1.200.000 se consiguen modelos de 65 pulgadas.',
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
      { q: '¿Qué smart TV conviene comprar hasta $400.000?', a: 'Un Full HD de 43 pulgadas o un HD de 32: el BGH de 43 estaba $399.999 (visto el 12/12/2026) y el LG de 32 pulgadas, $349.999 (10/12/2026).' },
      { q: '¿Cuánto sale un smart TV 4K de 50 pulgadas en Argentina?', a: 'En Mercado Libre rondaba entre $560.000 y $660.000: Noblex con Google TV $563.999 (10/12/2026) y BGH $659.599 (12/12/2026).' },
      { q: '¿Cuánto cuesta un televisor de 65 pulgadas?', a: 'Cerca de $1.200.000: Samsung Crystal UHD U8000F $1.176.999 (10/12/2026) y TCL QLED $1.229.999 (12/12/2026).' },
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
    titulo: '¿Qué notebook comprar en diciembre 2026 según tu presupuesto? Con precios',
    seoTitulo: 'Qué notebook comprar según tu presupuesto (precios 12/2026)',
    seoDescripcion:
      'Qué notebook comprar en Argentina según cuánto gastes: HP Core i3 $508.187, Lenovo IdeaPad Slim 3 Ryzen 5 $889.049, Asus Vivobook 14 16 GB $1.169.999, Acer Aspire Go 15 Ryzen 7 $1.410.999, con fecha.',
    descripcion: 'Qué notebook comprar en diciembre de 2026 según tu presupuesto: modelos, RAM, SSD y precios vistos en Mercado Libre con su fecha.',
    pregunta: '¿Qué notebook conviene comprar según el presupuesto?',
    respuestaCorta:
      'Hasta $600.000: HP 15 con Core i3 N305, 8 GB y SSD de 256 GB, $508.187 (visto el 13/12/2026). Hasta $900.000: Lenovo IdeaPad Slim 3 con Ryzen 5, 8 GB y SSD de 512 GB, $889.049 (13/12). Hasta $1.200.000: Asus Vivobook 14 con Core i3 de 13.ª, 16 GB y 512 GB, $1.169.999 (13/12). Hasta $1.500.000: Acer Aspire Go 15 con Ryzen 7 7730U, 16 GB y 512 GB, $1.410.999 (13/12), o Asus Vivobook 15 con Ryzen 5 y 16 GB, $1.372.999 (13/12). Los precios cambian a diario: confirmalos antes de pagar.',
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
      titulo: 'Qué notebook conviene según tu presupuesto: modelos y precios vistos (diciembre 2026)',
      columnas: ['Presupuesto', 'Modelo', 'Procesador, RAM y disco', 'Precio visto', 'Conviene si…'],
      filas: [
        ['Hasta $600.000', 'HP 15-fd0130wm (táctil)', 'Core i3 N305, 8 GB, SSD 256 GB', '$508.187 (13/12)', 'es para navegar, mirar series y tareas de la escuela'],
        ['Hasta $900.000', 'Lenovo IdeaPad Slim 3 15,6" FHD', 'Ryzen 5, 8 GB, SSD 512 GB', '$889.049 (13/12)', 'querés lo más barato con Ryzen 5 y 512 GB de disco'],
        ['Hasta $1.200.000', 'Asus Vivobook 14 X1404VA', 'Core i3-1315U, 16 GB, SSD 512 GB', '$1.169.999 (13/12)', 'priorizás los 16 GB de RAM para abrir muchas pestañas'],
        ['Hasta $1.200.000', 'Asus Vivobook Go 15 (E1504FA)', 'Ryzen 5, 8 GB DDR5, SSD 512 GB', '$1.187.259 (13/12)', 'querés marca conocida para facultad y oficina'],
        ['Hasta $1.500.000', 'Asus Vivobook 15 (M1502NAQ)', 'Ryzen 5, 16 GB, SSD 512 GB', '$1.372.999 (13/12)', 'querés 16 GB con Ryzen 5 sin pasar el millón y medio'],
        ['Hasta $1.500.000', 'Acer Aspire Go 15', 'Ryzen 7 7730U, 16 GB, SSD 512 GB', '$1.410.999 (13/12)', 'programás, abrís muchas pestañas o vas a usarla varios años'],
        ['Cerca de $1.600.000', 'Lenovo V15 Gen 5', 'Core i5, 16 GB, SSD 512 GB', '$1.598.640 (13/12)', 'la usás para trabajar y querés un equipo sobrio'],
      ],
      nota: 'Precios de lista de Mercado Libre en la fecha indicada, sin sumar cuotas ni promos de tu banco. Tienen unos días: el precio de hoy de cada equipo está en la lista de abajo, con el botón a la publicación.',
    },
    secciones: [
      {
        h: 'Cuánto gastar: qué te da cada escalón',
        p: [
          'Hasta unos $600.000 hay notebooks con procesador básico (Core i3 N305 o Ryzen 5 de gama baja), 8 GB de RAM y SSD de 256 GB: alcanzan para la escuela, mirar series y trabajar con documentos. Por menos de eso, la mayoría trae 4 GB de RAM y 128 GB de disco, y se queda corta rápido.',
          'Con unos $900.000 aparece el Ryzen 5 con SSD de 512 GB. Cerca de $1.200.000 podés tener 16 GB de RAM o una marca conocida, y hasta $1.500.000 entran los Ryzen 7 de 16 GB, que rinden bien para programar y editar algo de video.',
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
      { q: '¿Qué notebook conviene comprar hasta $600.000?', a: 'Una con 8 GB de RAM y SSD de 256 GB: la HP 15 con Core i3 N305 estaba $508.187 (visto el 13/12/2026). Evitá las de 4 GB de RAM y 128 GB: se quedan cortas enseguida.' },
      { q: '¿Cuánto cuesta una notebook con Ryzen 5 y SSD de 512 GB?', a: 'Desde unos $889.049: la Lenovo IdeaPad Slim 3 con 8 GB de RAM estaba a ese precio el 13/12/2026. Con 16 GB, la Asus Vivobook 15 M1502NAQ estaba $1.372.999 (13/12/2026).' },
      { q: '¿Cuánta RAM necesito en una notebook?', a: '8 GB alcanzan para la escuela, el navegador y Office. Si abrís muchas pestañas, programás o editás video, elegí 16 GB.' },
      { q: '¿Qué notebook conviene para programar hasta $1.500.000?', a: 'La Acer Aspire Go 15 con Ryzen 7 7730U, 16 GB y SSD de 512 GB: $1.410.999 el 13/12/2026.' },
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

export const FECHAS_GUIAS_TECNO_CAROS = Object.fromEntries(GUIAS_TECNO_CAROS.map(g => [g.slug, { publicada: FECHA, modificada: g.slug === 'smart-tv-65-pulgadas-cual-comprar' ? FECHA_65 : g.slug === 'mejor-notebook-calidad-precio-para-estudiar-y-trabajar' ? FECHA_NB : g.slug === 'que-celular-comprar-segun-presupuesto-diciembre-2026' ? FECHA_CEL : g.slug === 'que-smart-tv-comprar-segun-presupuesto-diciembre-2026' ? FECHA_TVP : g.slug === 'que-notebook-comprar-segun-presupuesto-diciembre-2026' ? FECHA_NBP : FECHA }]))
