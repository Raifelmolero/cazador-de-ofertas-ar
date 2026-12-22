// Guías de Navidad 2026 de ticket alto (1/12/2026): notebook, celular y smart TV para regalar.
// Sin precios ni modelos escritos a mano: los equipos y sus precios salen de los datos del día
// (`equipos`, lib/guias-equipos.ts). Con menos de 3 equipos hoy la guía queda noindex sola.
// Sin las marcas que el sitio no empuja (HP, OMEN, Victus, Omnibook, BGH, Vivobook, Likon):
// `excluye` las saca de la lista de equipos (sobre el título normalizado).
import type { Guia } from './guias'

// 17/12/2026 (pedido del dueño): HP, Omen, Victus, Omnibook y Vivobook permitidas; solo BGH y Likon excluidas.
const SIN_EXCLUIDAS = /\b(bgh|likon)\b/

export const GUIAS_NAVIDAD_TICKET_ALTO: Guia[] = [
  {
    slug: 'notebook-para-regalar-en-navidad-2026',
    titulo: 'Notebook para regalar en Navidad 2026: las de gama media y alta que conviene mirar',
    seoTitulo: 'Notebook para regalar en Navidad 2026: cuál elegir',
    seoDescripcion:
      'Notebook para regalar en Navidad 2026: las de 16 GB de RAM y SSD que hoy están en oferta, con precio de hoy e historial. Cómo elegir y cuándo comprar.',
    descripcion:
      'Las notebooks de gama media y alta para regalar en Navidad 2026: RAM, SSD, pantalla y garantía, con las ofertas de hoy comparadas contra su precio habitual.',
    pregunta: '¿Qué notebook conviene regalar en Navidad 2026?',
    respuestaCorta:
      'Para un regalo que dure, buscá una notebook con 16 GB de RAM y SSD de 512 GB o más, de una marca con servicio técnico en Argentina. Las de gama media alta (Ryzen 5 o 7, Core i5 o i7, Apple M) rinden varios años para estudiar, trabajar y editar. Comprala con tiempo para que llegue antes del 24/12 y compará el precio de hoy contra su precio habitual.',
    secciones: [
      {
        h: 'Por qué regalar una de gama media alta',
        p: [
          'Una notebook de entrada se queda corta en dos o tres años; una de gama media alta, con más RAM y un procesador actual, sigue andando bien mucho más tiempo. Para un regalo, ese es el mejor uso de la plata.',
          'Si la persona va a editar video, diseñar o jugar, sumá placa de video dedicada y buena refrigeración. Para estudio y trabajo, el procesador y los 16 GB de RAM pesan más que la placa.',
        ],
      },
      {
        h: 'Qué mirar antes de pagar',
        p: [
          'RAM: 16 GB como piso para un regalo caro. SSD: 512 GB alcanza, 1 TB si va a guardar mucho material.',
          'Pantalla Full HD o mejor, 14 pulgadas si la va a llevar todos los días y 15,6 si la usa más en casa. Mirá la batería que declara el fabricante y el peso.',
          'Garantía oficial en Argentina y vendedor con buena reputación: en un regalo caro, el cambio y el servicio técnico importan tanto como el precio.',
        ],
      },
      {
        h: 'Cómo saber si la oferta es real',
        p: [
          'No te guíes por el precio tachado: lo pone quien vende. En la lista de abajo cada notebook muestra el precio de hoy y su precio habitual, así ves si ya estuvo igual de barata.',
          'Si el precio de hoy te cierra frente a su historial, esperar no suele aportar nada. Para Navidad conviene decidir con tiempo: en diciembre los envíos se cargan.',
        ],
      },
      {
        h: 'Entrega antes del 24/12',
        p: [
          'La fecha de entrega la da cada publicación según el vendedor y tu código postal. Revisala antes de pagar y elegí una que llegue con algunos días de margen; si la fecha es muy justa, buscá el mismo modelo con entrega más rápida.',
        ],
      },
    ],
    equipos: {
      comparador: 'notebooks',
      titulo: 'Notebooks de 16 GB de RAM y 512 GB de SSD o más, con el precio de hoy',
      excluye: SIN_EXCLUIDAS,
      minimos: { ram: 16, disco: 512 },
      desde: 1_000_000,
      orden: 'precio-desc',
      max: 8,
    },
    categoria: { slug: 'notebooks', nombre: 'notebooks' },
    comparativa: 'mejores-notebooks',
    cta: { href: '/mejores/mejores-notebooks', titulo: 'Notebooks en oferta hoy, comparadas', boton: 'Ver la comparativa de notebooks 💻' },
    faq: [
      {
        q: '¿Conviene una MacBook como regalo de Navidad?',
        a: 'Si la persona ya vive en el ecosistema Apple o va a editar foto y video, sí: rinde muy bien y mantiene el valor. Para estudio y oficina, una notebook con Windows de gama media alta rinde igual y cuesta menos.',
      },
      {
        q: '¿Cuánta RAM tiene que tener una notebook para regalar?',
        a: '16 GB. Con 8 GB funciona hoy, pero se queda corta antes; en un regalo caro conviene que dure.',
      },
      {
        q: '¿Hasta cuándo puedo comprarla para que llegue antes de Navidad?',
        a: 'No hay una fecha única: depende de la publicación y de tu código postal. Mirá la fecha de entrega antes de pagar y dejá margen.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-notebooks', texto: 'Notebooks, comparadas' },
      { href: '/precio-hoy/notebook-16gb-ram', texto: 'Notebooks con 16 GB de RAM: precio hoy' },
      { href: '/comparador/notebooks', texto: 'Comparador de notebooks' },
      { href: '/guias/que-notebook-comprar', texto: 'Qué notebook comprar' },
      { href: '/notebooks-para-regalar-segun-presupuesto', texto: 'Notebooks para regalar según presupuesto' },
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
    ],
  },
  {
    slug: 'celular-para-regalar-en-navidad-2026',
    titulo: 'Celular para regalar en Navidad 2026: gama alta y media alta, con el precio de hoy',
    seoTitulo: 'Celular para regalar en Navidad 2026: cuál elegir',
    seoDescripcion:
      'Celular para regalar en Navidad 2026: iPhone, Galaxy S y gama media alta con el precio de hoy e historial. Qué mirar y cómo no pagar de más.',
    descripcion:
      'Qué celular regalar en Navidad 2026: iPhone, Samsung Galaxy S y gama media alta, con memoria, cámara, batería y años de actualizaciones, y el precio de hoy contra su precio habitual.',
    pregunta: '¿Qué celular conviene regalar en Navidad 2026?',
    respuestaCorta:
      'Para un regalo importante, un gama alta (iPhone o Samsung Galaxy S) o un gama media alta con 256 GB de almacenamiento, buena cámara y varios años de actualizaciones. Comprá nuevo, liberado y con garantía en Argentina, y compará el precio de hoy contra su precio habitual antes de pagar.',
    secciones: [
      {
        h: 'iPhone o Galaxy: cómo elegir',
        p: [
          'Si la persona ya usa iPhone o tiene otros equipos Apple, seguir en el ecosistema es lo más cómodo. Si viene de Android o prefiere pantalla y carga rápidas, un Galaxy S es el camino.',
          'Un modelo de la generación anterior suele mantener muy buena cámara y varios años de soporte, y baja de precio cuando sale el nuevo: mirá el precio de hoy de cada uno en la lista de abajo.',
        ],
      },
      {
        h: 'Almacenamiento y cámara',
        p: [
          '128 GB queda justo con fotos, video y apps; 256 GB es la versión cómoda para un regalo que se va a usar años.',
          'En cámara importan el sensor, la estabilización y el procesamiento más que los megapíxeles.',
        ],
      },
      {
        h: 'Para regalar sin sorpresas',
        p: [
          'Comprá nuevo, liberado y con garantía oficial en Argentina. Evitá publicaciones sin factura o de equipos reacondicionados si el regalo es para estrenar.',
          'Revisá la política de cambio por si no le convence el color o la memoria, y la fecha de entrega antes de pagar: elegí una que llegue antes del 24/12.',
        ],
      },
      {
        h: 'Cómo saber si el precio de hoy es bueno',
        p: [
          'Compará contra su precio habitual para ese modelo, no contra el tachado. Cada celular de la lista muestra las dos cifras.',
        ],
      },
    ],
    equipos: {
      comparador: 'celulares',
      titulo: 'iPhone y Samsung Galaxy S, con el precio de hoy',
      incluye: /\biphone\b|galaxy s2[456]/,
      excluye: SIN_EXCLUIDAS,
      orden: 'precio-desc',
      max: 8,
    },
    categoria: { slug: 'celulares', nombre: 'celulares' },
    comparativa: 'mejores-celulares-gama-alta',
    cta: { href: '/mejores/mejores-celulares-gama-alta', titulo: 'Celulares de gama alta, comparados', boton: 'Ver los celulares de gama alta 📱' },
    faq: [
      {
        q: '¿Conviene regalar un iPhone del año pasado?',
        a: 'Muchas veces sí: mantiene buena cámara y varios años de soporte, y suele costar menos. Compará su precio de hoy contra el historial.',
      },
      {
        q: '¿128 GB o 256 GB?',
        a: 'Para un regalo que se va a usar varios años, 256 GB. Con 128 GB se llena rápido con fotos, video y WhatsApp.',
      },
      {
        q: '¿Dónde veo el precio de hoy de un iPhone?',
        a: 'En la página de precio de iPhone de hoy: tiene las ofertas vigentes con su precio habitual.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-celulares-gama-alta', texto: 'Celulares de gama alta, comparados' },
      { href: '/precio-hoy/iphone', texto: 'Cuánto sale un iPhone hoy' },
      { href: '/precio-hoy/samsung-galaxy-s', texto: 'Samsung Galaxy S: precio hoy' },
      { href: '/comparador/celulares', texto: 'Comparador de celulares' },
      { href: '/celulares-para-regalar-segun-presupuesto', texto: 'Celulares para regalar según presupuesto' },
      { href: '/galaxy-s25-ultra-vs-motorola-signature-27', texto: 'Galaxy S25 Ultra vs Motorola Signature 27' },
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
    ],
  },
  {
    slug: 'smart-tv-para-navidad-2026',
    titulo: 'Smart TV para Navidad 2026: 55, 65 y 75 pulgadas con el precio de hoy',
    seoTitulo: 'Smart TV para Navidad 2026: cuál comprar',
    seoDescripcion:
      'Smart TV para Navidad 2026: 4K, QLED y OLED de 55 pulgadas o más con el precio de hoy e historial. Tamaño según la distancia, panel y entrega antes del 24/12.',
    descripcion:
      'Qué Smart TV comprar para Navidad 2026: tamaño según la distancia, 4K, QLED u OLED, sistema operativo y entrega, con las ofertas de hoy comparadas contra su precio habitual.',
    pregunta: '¿Qué Smart TV conviene comprar para Navidad 2026?',
    respuestaCorta:
      'Para la sala, un 4K de 55 pulgadas o más (QLED u OLED si querés mejor imagen) con un sistema operativo que tenga tus apps. A unos 2 metros del sillón alcanzan 50 a 55 pulgadas; a 3 metros, 65 o más. Un TV grande es el regalo que más cuesta reponer si llega tarde: comprá con tiempo y compará el precio de hoy contra su precio habitual.',
    secciones: [
      {
        h: 'Tamaño según la distancia',
        p: [
          'A 2 metros del sillón, 50 a 55 pulgadas. A 3 metros, 65 pulgadas. Para un living grande o cine en casa, 75 o más. Un TV muy grande en un ambiente chico cansa la vista.',
        ],
      },
      {
        h: '4K, QLED u OLED',
        p: [
          'Desde 43 pulgadas conviene 4K: la diferencia se nota y el streaming ya viene en esa resolución.',
          'QLED da más brillo y color que un LED común; OLED da negros perfectos y es la mejor opción para ver en una sala oscura, pero cuesta más. Mirá también la frecuencia de 120 Hz si va a jugar con consola.',
        ],
      },
      {
        h: 'Sistema operativo y conexiones',
        p: [
          'Google TV, Tizen y webOS traen las apps más usadas. Elegí el que ya conoce quien lo recibe. Fijate que tenga las entradas HDMI que necesitás para consola o barra de sonido.',
        ],
      },
      {
        h: 'Envío y entrega para Navidad',
        p: [
          'Un TV grande puede tener un envío distinto al de un paquete chico: la publicación te dice cómo llega y cuándo según tu código postal. Revisá la fecha antes de pagar y dejá margen antes del 24/12.',
          'Guardá la caja y el comprobante hasta después de las fiestas por si hay que hacer un reclamo.',
        ],
      },
      {
        h: 'Cómo saber si el precio es bueno',
        p: [
          'Compará contra su precio habitual para ese modelo: cada TV de la lista muestra las dos cifras. Si el precio de hoy te cierra, esperar no suele aportar.',
        ],
      },
    ],
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Smart TV 4K, QLED y OLED, con el precio de hoy',
      incluye: /\b(4k|qled|oled|uhd)\b/,
      excluye: SIN_EXCLUIDAS,
      desde: 600_000,
      orden: 'precio-desc',
      max: 8,
    },
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    comparativa: 'mejores-tv-55-65-pulgadas',
    cta: { href: '/mejores/mejores-tv-55-65-pulgadas', titulo: 'TV de 55 a 65 pulgadas, comparados', boton: 'Ver los TV de 55 a 65 pulgadas 📺' },
    faq: [
      {
        q: '¿55 o 65 pulgadas?',
        a: 'Depende de la distancia: a 2 metros, 55; a 3 metros, 65. Medí el lugar antes de elegir.',
      },
      {
        q: '¿Vale la pena OLED frente a QLED?',
        a: 'Si ves mucho cine en una sala oscura, sí: los negros son mucho mejores. Para una sala con luz, un QLED rinde muy bien y cuesta menos.',
      },
      {
        q: '¿Llega antes de Navidad?',
        a: 'Depende de la publicación y de tu código postal: la fecha de entrega aparece antes de pagar. Comprá con margen.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-tv-55-65-pulgadas', texto: 'TV de 55 a 65 pulgadas, comparados' },
      { href: '/precio-hoy/smart-tv-55-pulgadas', texto: 'Smart TV 55 pulgadas: precio hoy' },
      { href: '/precio-hoy/smart-tv-65-pulgadas', texto: 'Smart TV 65 pulgadas: precio hoy' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
    ],
  },
]

export const FECHAS_GUIAS_NAVIDAD_TICKET_ALTO: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_NAVIDAD_TICKET_ALTO.map(g => [g.slug, { publicada: '2026-12-01', modificada: '2026-12-01' }]),
)
