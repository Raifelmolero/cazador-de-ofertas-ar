// Guía del 9/12/2026 (Redactor, tema de Tendencias 7/12: Juegos y Juguetes +76 %, «Instrumentos» +136 %).
// Sin precios ni descuentos: cada enlace lleva a la búsqueda interna, donde se ve el precio del día.
import type { Guia } from './guias'

const buscar = (q: string) => `/buscar?q=${encodeURIComponent(q)}`

export const GUIAS_INSTRUMENTOS_0912: Guia[] = [
  {
    slug: 'que-instrumento-musical-regalar-a-un-chico',
    titulo: 'Qué instrumento musical regalarle a un chico según la edad',
    seoTitulo: 'Instrumento musical para regalar a un chico: cuál elegir',
    seoDescripcion: 'Teclado, guitarra, ukelele, batería electrónica o juguete musical: cuál conviene según la edad y qué mirar antes de comprar en Navidad.',
    descripcion: 'Cómo elegir un instrumento para regalar a un chico: tabla por edad, qué mirar en cada uno y cuándo conviene el de juguete.',
    pregunta: '¿Qué instrumento musical conviene regalarle a un chico?',
    respuestaCorta:
      'Hasta los 4 años, un juguete musical con sonidos y teclas grandes. De 5 a 8, un teclado de 49 a 61 teclas o un ukelele. Desde los 8 o 9, una guitarra criolla de tamaño 3/4 o una batería electrónica si hay poco lugar y vecinos cerca. Lo importante es que el tamaño le quede cómodo y que suene afinado.',
    tabla: {
      titulo: 'Instrumento según la edad (orientativo)',
      columnas: ['Edad', 'Instrumento', 'Qué mirar'],
      filas: [
        ['1 a 4 años', 'Juguete musical (piano, xilofón, micrófono)', 'Volumen regulable y materiales sin bordes filosos'],
        ['5 a 8 años', 'Teclado de 49 a 61 teclas o ukelele', 'Salida para auriculares, atril y adaptador de corriente'],
        ['8 a 12 años', 'Guitarra criolla 3/4 o 4/4 chica', 'Cuerdas de nailon, buena afinación, funda'],
        ['10 años en adelante', 'Batería electrónica compacta', 'Pads con sensibilidad, auriculares, banco incluido'],
      ],
      nota: 'Las edades son una referencia: manda la altura y el tamaño de las manos. Confirmá medidas y qué trae en la ficha de cada publicación.',
    },
    secciones: [
      {
        h: 'Teclado: el más fácil para arrancar',
        p: [
          'Un teclado de 49 a 61 teclas alcanza para aprender las primeras canciones y no necesita afinarse. Conviene que tenga salida para auriculares (la casa se agradece) y que venga con atril para apoyar la partitura o la tablet.',
          'Las teclas sensibles al toque son un plus, pero para el primer año no son imprescindibles.',
        ],
        link: { href: buscar('teclado musical'), texto: 'Ver teclados musicales' },
      },
      {
        h: 'Guitarra criolla: cuidado con el tamaño',
        p: [
          'Una guitarra grande desanima a un chico de 8 años: le cuesta llegar al diapasón y le duelen los dedos. Para esa edad buscá una 3/4; de los 12 en adelante ya puede ir una de tamaño completo.',
          'Las cuerdas de nailon son más suaves que las de acero. Si no suena afinada de entrada, la clase se vuelve frustrante.',
        ],
        link: { href: buscar('guitarra criolla'), texto: 'Ver guitarras criollas' },
      },
      {
        h: 'Ukelele: liviano y rápido de aprender',
        p: ['Tiene cuatro cuerdas y es chico, así que sirve para manos pequeñas. Es una buena puerta de entrada antes de pasar a la guitarra.'],
        link: { href: buscar('ukelele'), texto: 'Ver ukeleles' },
      },
      {
        h: 'Batería electrónica: para departamentos',
        p: ['Con auriculares casi no molesta a los vecinos. Mirá que los pads respondan bien al golpe y que incluya banco y palillos; una batería acústica en un departamento suele terminar en problemas.'],
        link: { href: buscar('bateria electronica'), texto: 'Ver baterías electrónicas' },
      },
      {
        h: 'Juguete musical o instrumento de verdad',
        p: ['Antes de los 4 o 5 años un juguete musical cumple: es seguro y se rompe menos. A partir de ahí, un instrumento real, aunque sea de gama de entrada, enseña mejor porque afina y suena como debe.'],
      },
    ],
    faq: [
      { q: '¿A qué edad puede empezar a tocar un instrumento?', a: 'Con juguetes musicales desde el año. Un instrumento real, como el teclado o el ukelele, desde los 5 o 6 años, cuando coordina las dos manos.' },
      { q: '¿Teclado o guitarra para un chico de 8 años?', a: 'Si nunca tocó nada, el teclado es más fácil porque no hay que afinarlo. Si le gusta la guitarra, una 3/4 con cuerdas de nailon.' },
      { q: '¿Hace falta comprar también un atril o un banco?', a: 'Con teclado conviene un atril; con batería electrónica, un banco. Revisá en la ficha si vienen incluidos para no pagar de más.' },
      { q: '¿Conviene comprar un instrumento usado?', a: 'Para empezar puede servir, pero probalo: que afine, que no tenga teclas que no suenen y que las cuerdas estén en buen estado.' },
    ],
    enlaces: [
      { href: '/guias/regalos-tecnologicos-para-chicos', texto: 'Regalos tecnológicos para chicos' },
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
      { href: '/categoria/bebes-y-jugueteria', texto: 'Bebés y juguetería' },
    ],
    cta: { href: '/regalos-navidad', titulo: 'Ideas de regalo con el precio de hoy', boton: 'Ver regalos 🎁' },
  },
]

export const FECHAS_GUIAS_INSTRUMENTOS_0912: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_INSTRUMENTOS_0912.map(g => [g.slug, { publicada: '2026-12-09', modificada: '2026-12-09' }]),
)
