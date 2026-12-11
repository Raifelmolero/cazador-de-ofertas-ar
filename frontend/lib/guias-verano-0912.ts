// Guías del 9/12/2026: verano y Navidad en rubros de ticket y comisión altos que no pisan guías
// existentes (luces para patio, bici por edad y colchón para el calor). Sin precios ni descuentos:
// cada enlace lleva a la categoría o a la búsqueda interna, donde se ve el precio del día.
import type { Guia } from './guias'

const buscar = (q: string) => `/buscar?q=${encodeURIComponent(q)}`

export const GUIAS_VERANO_0912: Guia[] = [
  {
    slug: 'cortinas-de-luces-led-para-patio-y-navidad-como-elegir',
    titulo: 'Cortinas de luces LED para el patio y Navidad: cómo elegir',
    seoTitulo: 'Cortinas de luces LED para patio y Navidad: cuál elegir',
    seoDescripcion: 'Medidas, cantidad de luces, USB o enchufe y protección para exterior: qué mirar antes de comprar una cortina de luces LED.',
    descripcion: 'Qué mirar en una cortina de luces LED para el balcón, el patio o la mesa de Navidad: medida, alimentación y uso al aire libre.',
    pregunta: '¿Qué cortina de luces LED conviene comprar?',
    respuestaCorta:
      'Para una ventana o un fondo de fotos alcanza con una cortina de 3 × 3 metros y 300 luces cálidas. Si va afuera, buscá que la publicación indique protección IP44 o superior y dejá la fuente bajo techo. Las de USB sirven con un cargador o power bank; las de enchufe convienen si quedan fijas.',
    tabla: {
      titulo: 'Qué cortina según el lugar',
      columnas: ['Lugar', 'Medida orientativa', 'Qué mirar'],
      filas: [
        ['Ventana o fondo de fotos', '3 × 2 m o 3 × 3 m', 'Control remoto y modos de luz'],
        ['Balcón', '3 × 1 m en cascada', 'Que el cable de alimentación llegue al enchufe'],
        ['Patio o pérgola', 'Guirnalda larga en vez de cortina', 'Protección IP44 o superior'],
      ],
      nota: 'Las medidas y la protección cambian entre publicaciones: confirmalas en la ficha antes de comprar.',
    },
    secciones: [
      {
        h: 'Cálida o multicolor',
        p: ['La luz cálida queda bien todo el año y sirve para patio, cumpleaños y fotos. La multicolor es más navideña: si la vas a guardar en enero, cualquiera de las dos va.'],
        link: { href: buscar('cortina led'), texto: 'Ver cortinas de luces LED' },
      },
      {
        h: 'USB, pilas o enchufe',
        p: ['USB es práctico y se mueve fácil. A pilas sirve donde no hay enchufe, pero hay que reponerlas. Con enchufe es lo más cómodo si queda prendida todas las noches.'],
      },
      {
        h: 'Si va al aire libre',
        p: ['Que diga que es para exterior no alcanza: buscá el grado IP. Con IP44 aguanta salpicaduras; el transformador y las uniones tienen que quedar protegidos de la lluvia.'],
      },
    ],
    faq: [
      { q: '¿Las luces LED gastan mucha electricidad?', a: 'No. Consumen muy poco en comparación con las luces incandescentes, incluso prendidas varias horas por noche.' },
      { q: '¿Se pueden dejar afuera toda la temporada?', a: 'Solo si la publicación indica protección para exterior (IP44 o superior) y la fuente queda bajo techo.' },
      { q: '¿Cuántas luces necesito para una pared de 3 metros?', a: 'Una cortina de 3 × 3 m con unas 300 luces cubre bien el fondo sin que se vea vacío.' },
    ],
    enlaces: [
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
      { href: '/guias/que-muebles-de-jardin-comprar', texto: 'Qué muebles de jardín comprar' },
    ],
    cta: { href: '/regalos-navidad', titulo: 'Ideas para las fiestas con el precio de hoy', boton: 'Ver regalos 🎁' },
  },
  {
    slug: 'que-rodado-de-bicicleta-regalar-segun-la-edad',
    titulo: 'Qué rodado de bicicleta regalar según la edad y la altura',
    seoTitulo: 'Qué rodado de bici regalar según edad y altura',
    seoDescripcion: 'Tabla de rodados 12, 16, 20, 24, 26 y 29 según edad y altura, y cómo comprobar el talle antes de regalar una bicicleta en Navidad.',
    descripcion: 'Cómo elegir el rodado de una bicicleta para regalar, con tabla por edad y altura.',
    pregunta: '¿Qué rodado de bicicleta corresponde a cada edad?',
    respuestaCorta:
      'Como guía: rodado 12 de 2 a 4 años, 16 de 4 a 6, 20 de 6 a 9, 24 de 9 a 12, y desde ahí 26, 27,5 o 29. Manda la altura más que la edad: sentado en el asiento bajo, un chico que recién aprende tiene que apoyar los pies en el piso.',
    tabla: {
      titulo: 'Rodado según edad y altura (orientativo)',
      columnas: ['Rodado', 'Edad', 'Altura'],
      filas: [
        ['12', '2 a 4 años', '85 a 100 cm'],
        ['16', '4 a 6 años', '100 a 115 cm'],
        ['20', '6 a 9 años', '115 a 135 cm'],
        ['24', '9 a 12 años', '135 a 150 cm'],
        ['26 a 29', 'Desde 12 años y adultos', 'Más de 150 cm'],
      ],
      nota: 'Cada fabricante tiene su tabla: la de la publicación manda.',
    },
    secciones: [
      {
        h: 'Cómo comprobar el talle',
        p: ['Medí la entrepierna sin zapatillas y comparala con la altura mínima del asiento que indica la publicación. En adultos, además del rodado, mirá el talle del cuadro (S, M, L).'],
        link: { href: '/categoria/bicicletas', texto: 'Ver bicicletas' },
      },
      {
        h: 'No compres de más para que le dure',
        p: ['Una bici grande cuesta dominarla y se termina usando menos. Entre dos talles, elegí el que le queda cómodo hoy.'],
      },
      {
        h: 'Para sumar al regalo',
        p: ['Casco del talle correcto, luces y un inflador. El casco es lo primero.'],
        link: { href: buscar('casco bicicleta'), texto: 'Ver cascos' },
      },
    ],
    faq: [
      { q: '¿Qué rodado usa un chico de 5 años?', a: 'En general rodado 16. Si mide menos de 100 cm, probablemente le quede mejor un 12.' },
      { q: '¿Rodado 26 o 29 para un adulto?', a: 'El 29 rueda mejor en distancias largas y caminos rotos; el 26 es más ágil y suele convenir a personas más bajas.' },
      { q: '¿La bicicleta llega armada?', a: 'Muchas llegan semiarmadas: hay que colocar manubrio, pedales y rueda delantera. Revisalo en la publicación y pedilo con tiempo.' },
    ],
    enlaces: [
      { href: '/guias/bicicleta-rodado-26-27-5-o-29', texto: 'Rodado 26, 27,5 o 29' },
      { href: '/guias/que-bicicleta-comprar', texto: 'Qué bicicleta comprar' },
    ],
    cta: { href: '/categoria/bicicletas', titulo: 'Bicicletas con el precio de hoy', boton: 'Ver bicicletas 🚲' },
  },
  {
    slug: 'colchon-para-el-calor-que-material-conviene',
    titulo: 'Colchón para el calor: qué material conviene en verano',
    seoTitulo: 'Colchón para el calor: qué material es más fresco',
    seoDescripcion: 'Resortes, espuma o viscoelástica: cuál junta menos calor, qué mirar en la tela y cómo dormir más fresco sin cambiar de colchón.',
    descripcion: 'Qué colchón junta menos calor en las noches de verano y qué mirar antes de comprarlo.',
    pregunta: '¿Qué colchón es más fresco para el verano?',
    respuestaCorta:
      'En general el de resortes ventila más que el de espuma, porque tiene aire adentro. La viscoelástica es la que más suele retener calor, salvo que el fabricante indique una versión ventilada o con gel. Importan también la tela de la tapa, el protector y la base.',
    tabla: {
      titulo: 'Materiales y calor',
      columnas: ['Material', 'Ventilación', 'Para quién'],
      filas: [
        ['Resortes (pocket o continuos)', 'Alta', 'Quien duerme con calor'],
        ['Espuma de alta densidad', 'Media', 'Quien quiere firmeza y poco rebote'],
        ['Viscoelástica', 'Baja a media', 'Quien prioriza que copie el cuerpo'],
      ],
      nota: 'Es una orientación general: cada modelo cambia según capas y tela.',
    },
    secciones: [
      {
        h: 'Resortes: la opción más ventilada',
        p: ['Los resortes dejan circular el aire. Los pocket, además, transmiten menos movimiento a quien duerme al lado.'],
        link: { href: buscar('colchon resortes pocket'), texto: 'Ver colchones de resortes' },
      },
      {
        h: 'La base y el protector también cuentan',
        p: ['Un sommier o una base que deje respirar ayuda. Los protectores plásticos impermeables dan más calor que los de tela con barrera respirable.'],
      },
      {
        h: 'Sin cambiar el colchón',
        p: ['Sábanas de algodón, girar el colchón según indique el fabricante y ventilar el dormitorio a la mañana temprano.'],
      },
    ],
    faq: [
      { q: '¿La espuma da más calor que los resortes?', a: 'Suele retener un poco más, porque es un bloque macizo. La diferencia depende de la densidad y de la tela.' },
      { q: '¿Sirve un topper para el calor?', a: 'Solo si es ventilado. Un topper de viscoelástica común suele sumar calor.' },
      { q: '¿Cada cuánto conviene cambiar el colchón?', a: 'Cuando se hunde, hace ruido o te levantás dolorido. Como referencia, entre 8 y 10 años.' },
    ],
    enlaces: [
      { href: '/guias/colchon-de-resortes-o-de-espuma', texto: 'Resortes o espuma' },
      { href: '/guias/medidas-de-colchon-y-sommier', texto: 'Medidas de colchón y sommier' },
    ],
    cta: { href: '/categoria/colchones', titulo: 'Colchones con el precio de hoy', boton: 'Ver colchones 🛏️' },
  },
]

export const FECHAS_GUIAS_VERANO_0912: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_VERANO_0912.map(g => [g.slug, { publicada: '2026-12-09', modificada: '2026-12-09' }]),
)
