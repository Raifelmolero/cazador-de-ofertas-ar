// Guías del 29/12/2026: Reyes por presupuesto y vuelta al cole 2027. Sin precios escritos a mano:
// los productos y sus precios salen del catálogo vigente (campo `producto`).
import type { Guia } from './guias'

export const GUIAS_COLE_2912: Guia[] = [
  {
    slug: 'regalos-de-reyes-2027-segun-presupuesto',
    titulo: 'Regalos de Reyes 2027 según tu presupuesto',
    seoTitulo: 'Regalos de Reyes 2027 según tu presupuesto',
    seoDescripcion:
      'Qué regalar el 6 de enero si querés gastar poco, algo intermedio o hacer un regalo grande. Ideas por edad y qué revisar antes de pagar.',
    descripcion: 'Ideas para Reyes ordenadas por cuánto querés gastar, con lo que conviene revisar en cada caso.',
    pregunta: '¿Qué regalar para Reyes según el presupuesto?',
    respuestaCorta:
      'Con poco presupuesto rinden los juegos de mesa, libros, pelotas y juguetes de agua; en un nivel intermedio, bloques para armar, monopatín o auriculares; y para un regalo grande, bicicleta, tablet o consola, muchas veces compartido entre varios adultos.',
    tabla: {
      titulo: 'Ideas según cuánto querés gastar',
      columnas: ['Presupuesto', 'Ideas', 'Revisá antes de pagar'],
      filas: [
        ['Ajustado', 'Juegos de mesa, libros, pelota, juguetes de agua', 'Costo de envío: puede pesar más que el regalo'],
        ['Intermedio', 'Bloques, monopatín, auriculares, pileta inflable', 'Edad recomendada y medidas'],
        ['Regalo grande', 'Bicicleta, tablet, consola', 'Rodado, memoria y garantía'],
      ],
      nota: 'La edad recomendada por el fabricante manda sobre cualquier lista.',
    },
    secciones: [
      {
        h: 'Cómo comparar el precio real',
        p: [
          'Mirá el total con envío y el precio en cuotas, no solo el número grande de la publicación. Un precio tachado no siempre es una rebaja: compará con otras publicaciones del mismo modelo.',
        ],
      },
      {
        h: 'Regalo compartido',
        p: ['Para una bicicleta o una tablet, juntarse entre padres, tíos y abuelos suele ser mejor que varios regalos chicos. Acordá antes quién compra, para no repetir.'],
      },
      {
        h: 'Fechas de entrega',
        p: ['Reyes es el miércoles 6 de enero. Antes de pagar, mirá la fecha de entrega para tu dirección: entre las Fiestas hay días sin reparto.'],
      },
    ],
    producto: {
      nombre: 'regalos de Reyes',
      patron: /^(?!.*(perro|gato|mascota|adulto|repuesto|funda|soporte|electric|spinning)).*\b(lego|juguetes?|juegos? de mesa|monopatin|pileta|tablet|consola|bicicleta (infantil|nin[oa]|(bmx )?.*\b(rodado|r) ?(12|14|16|20|24)))\b/,
    },
    faq: [
      { q: '¿Cuándo es el Día de Reyes 2027?', a: 'El miércoles 6 de enero. Los regalos se dejan la noche del 5.' },
      { q: '¿Qué hago si el envío no llega a tiempo?', a: 'Elegí otra publicación con entrega antes del 5 o regalá una tarjeta dibujada con lo que está en camino.' },
    ],
    enlaces: [
      { href: '/guias/regalos-de-reyes-2027-ideas-para-chicos', texto: 'Ideas de Reyes por edad' },
      { href: '/guias/que-rodado-de-bicicleta-regalar-segun-la-edad', texto: 'Qué rodado regalar según la edad' },
      { href: '/bebes-y-jugueteria', texto: 'Juguetería y bebés' },
    ],
  },
  {
    slug: 'vuelta-al-cole-2027-que-comprar-y-cuando',
    titulo: 'Vuelta al cole 2027: qué comprar ahora y qué puede esperar',
    seoTitulo: 'Vuelta al cole 2027: qué comprar y cuándo',
    seoDescripcion:
      'Mochila, útiles, escritorio, tablet o notebook para las clases 2027: qué conviene comprar en enero, qué esperar a la lista y qué revisar.',
    descripcion: 'Un orden para comprar lo de la escuela, la secundaria y la facultad sin gastar de más.',
    pregunta: '¿Qué conviene comprar para la vuelta al cole 2027?',
    respuestaCorta:
      'En enero conviene resolver lo que no depende de la lista de la escuela: mochila, escritorio, silla y, si hace falta, tablet o notebook. Los útiles puntuales conviene comprarlos cuando la escuela entrega la lista, para no repetir ni equivocarse.',
    tabla: {
      titulo: 'Qué comprar en cada momento',
      columnas: ['Cuándo', 'Qué', 'Por qué'],
      filas: [
        ['Enero', 'Mochila, escritorio, silla, tablet o notebook', 'No dependen de la lista y hay tiempo para comparar'],
        ['Con la lista', 'Cuadernos, carpetas, útiles específicos', 'Cada escuela pide cosas distintas'],
        ['Empezadas las clases', 'Calculadora científica, libros', 'Recién ahí se sabe qué modelo piden'],
      ],
      nota: 'El inicio de clases cambia según la provincia; suele caer entre fines de febrero y principios de marzo.',
    },
    secciones: [
      {
        h: 'Mochila: el tamaño importa más que el dibujo',
        p: ['Tiene que tener las dos tiras acolchadas, no superar el ancho de la espalda del chico y apoyar en la zona media, no colgar por debajo de la cintura. Si va con notebook, buscá compartimento propio con la medida de la pantalla.'],
      },
      {
        h: 'Tablet o notebook',
        p: ['Para primaria, leer y ver clases, una tablet suele alcanzar. Para secundaria avanzada o facultad, con trabajos escritos y varios programas, conviene una notebook con al menos 8 GB de RAM y disco SSD.'],
        link: { href: '/guias/notebook-para-la-facultad', texto: 'Notebook para la facultad según la carrera' },
      },
      {
        h: 'El lugar para estudiar',
        p: ['Un escritorio donde entren la carpeta abierta y la pantalla, una silla en la que los pies apoyen en el piso y una luz que venga del costado rinden más que un equipo más caro.'],
      },
    ],
    producto: {
      nombre: 'equipos para estudiar',
      patron: /^(?!.*(gamer|funda|soporte|cargador|bateria|repuesto|mascota)).*\b(mochila (escolar|porta ?notebook|notebook)|escritorio|tablet|notebook)\b/,
    },
    faq: [
      { q: '¿Cuándo empiezan las clases en 2027?', a: 'Depende de la provincia; en general entre fines de febrero y principios de marzo. Confirmalo en el calendario escolar de tu jurisdicción.' },
      { q: '¿Cuánta memoria necesita una notebook para estudiar?', a: '8 GB de RAM y disco SSD de 256 GB o más alcanzan para navegar, escribir y hacer videollamadas.' },
    ],
    enlaces: [
      { href: '/guias/notebook-para-la-facultad', texto: 'Notebook para la facultad' },
      { href: '/guias/tablet-o-notebook-cual-conviene', texto: 'Tablet o notebook' },
      { href: '/calculadora-cuotas-sin-interes', texto: 'Calculadora de cuotas sin interés' },
    ],
  },
]

export const FECHAS_GUIAS_COLE_2912: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_COLE_2912.map(g => [g.slug, { publicada: '2026-12-29', modificada: '2026-12-29' }]),
)
