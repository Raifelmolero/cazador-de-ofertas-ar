// Guías de diciembre (tanda 11/12): adolescentes, suegros y calor sin aire. No pisan guías
// existentes. Sin precios ni descuentos: cada enlace lleva a una página del sitio con el precio del día.
import type { Guia } from './guias'

export const GUIAS_DIC_1212: Guia[] = [
  {
    slug: 'regalos-para-adolescentes-navidad-2026',
    categoria: { slug: 'gamer', nombre: 'gamer' },
    titulo: 'Regalos de Navidad para adolescentes: ideas que usan de verdad (2026)',
    seoTitulo: 'Regalos para adolescentes en Navidad 2026',
    seoDescripcion:
      'Qué regalarle a un adolescente en Navidad 2026: auriculares, celular, consola, bicicleta o monitor. Qué mirar antes de comprar y el precio de hoy.',
    descripcion: 'Ideas de regalo de Navidad para adolescentes y qué revisar antes de comprar cada una.',
    pregunta: '¿Qué regalarle a un adolescente en Navidad?',
    respuestaCorta:
      'Lo que más se usa a esa edad: auriculares inalámbricos, un celular, una consola o un accesorio para la que ya tiene, una bicicleta o un monitor para estudiar y jugar. Antes de comprar, averiguá qué equipo usa hoy (marca del celular, qué consola tiene) para que el regalo sea compatible.',
    tabla: {
      titulo: 'Qué regalar según lo que le gusta',
      columnas: ['Si le gusta', 'Regalo', 'Qué averiguar antes'],
      filas: [
        ['La música', 'Auriculares inalámbricos', 'Si su celular es iPhone o Android'],
        ['Jugar', 'Consola, joystick o auriculares gamer', 'Qué consola tiene'],
        ['Salir', 'Bicicleta o monopatín', 'Altura y dónde lo va a guardar'],
        ['Estudiar', 'Monitor, notebook o silla', 'Espacio del escritorio'],
      ],
      nota: 'Ideas orientativas: nadie conoce mejor que vos a quien lo recibe. Tocá el regalo para ver opciones.',
      // Clarity 19-21/12: tocaban «Jugar» y «Consola, joystick…» y no pasaba nada.
      enlacesFila: {
        'La música': '/mejores/mejores-auriculares',
        Jugar: '/gamer',
        Salir: '/mejores/mejores-bicicletas',
        Estudiar: '/mejores/mejores-monitores',
      },
    },
    secciones: [
      {
        h: 'Auriculares',
        p: ['Es el regalo que menos falla. Mirá la autonomía, si tienen micrófono para llamadas y si son in-ear o de vincha.'],
        link: { href: '/mejores/mejores-auriculares', texto: 'Auriculares comparados' },
      },
      {
        h: 'Consola o accesorios',
        p: ['Si ya tiene consola, un joystick o un juego rinde más que otra máquina. Confirmá el modelo exacto: los accesorios no siempre son compatibles entre generaciones.'],
        link: { href: '/guias/ps5-o-nintendo-switch-2-cual-regalar', texto: 'PS5 o Switch 2: cuál regalar' },
      },
      {
        h: 'Celular',
        p: ['Mirá memoria, almacenamiento y que el vendedor ofrezca garantía. En una publicación de usados o reacondicionados lo tiene que decir el título: leelo completo.'],
        link: { href: '/categoria/celulares', texto: 'Ver celulares' },
      },
    ],
    faq: [
      { q: '¿Qué le regalo a un adolescente si no sé qué quiere?', a: 'Auriculares inalámbricos: se usan todos los días y sirven con cualquier celular con Bluetooth.' },
      { q: '¿Puedo devolver el regalo si no le gusta?', a: 'Las compras online tienen 10 días de arrepentimiento desde que se recibe el producto. Mercado Libre además muestra el plazo de devolución en cada publicación.' },
    ],
    enlaces: [
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
      { href: '/guias/amigo-invisible-ideas-por-presupuesto-2026', texto: 'Ideas para el amigo invisible' },
      { href: '/guias/regalos-para-suegros-navidad-2026', texto: 'Qué regalar a los suegros' },
    ],
    cta: { href: '/gamer', titulo: 'Consolas y accesorios con el precio de hoy', boton: 'Ver gamer 🎮' },
  },
  {
    slug: 'regalos-para-suegros-navidad-2026',
    categoria: { slug: 'electro-de-cocina', nombre: 'electro de cocina' },
    titulo: 'Qué regalarles a los suegros en Navidad: ideas para quedar bien (2026)',
    seoTitulo: 'Qué regalar a los suegros en Navidad 2026',
    seoDescripcion:
      'Regalos de Navidad para suegro y suegra: cafetera, parrilla, perfume, colchón o electrodomésticos. Ideas útiles, qué mirar y el precio de hoy.',
    descripcion: 'Regalos útiles para suegros, para entregar de a uno o compartido entre la pareja.',
    pregunta: '¿Qué les regalo a mis suegros en Navidad?',
    respuestaCorta:
      'Algo útil para la casa suele quedar mejor que un adorno: cafetera, freidora de aire, juego para la parrilla, un perfume si conocés cuál usan, o un regalo compartido más grande entre hermanos, como un colchón o un televisor.',
    secciones: [
      {
        h: 'Para la cocina',
        p: ['Cafetera o freidora de aire. Antes de elegir, mirá cuánto lugar ocupa en la mesada y para cuántas personas rinde.'],
        link: { href: '/pequenos-electrodomesticos', texto: 'Ver pequeños electrodomésticos' },
      },
      {
        h: 'Para el que hace el asado',
        p: ['Una parrilla o un juego de utensilios. Medí el lugar antes de comprar una parrilla grande.'],
        link: { href: '/categoria/parrillas', texto: 'Ver parrillas' },
      },
      {
        h: 'Entre todos',
        p: ['Si se juntan varios, conviene un solo regalo grande: colchón, televisor o heladera. Preguntá la medida y confirmá que alguien pueda recibir el envío.'],
        link: { href: '/categoria/colchones', texto: 'Ver colchones' },
      },
    ],
    faq: [
      { q: '¿Perfume sí o no?', a: 'Solo si sabés cuál usan. Si no, elegí algo para la casa.' },
      { q: '¿Se puede enviar el regalo directo a su casa?', a: 'Sí: al comprar elegís la dirección de entrega. Revisá la fecha prometida antes de pagar para que llegue antes del 24.' },
    ],
    enlaces: [
      { href: '/guias/regalos-para-abuelos-navidad-2026', texto: 'Regalos para abuelos' },
      { href: '/guias/regalos-para-la-casa-navidad-2026', texto: 'Regalos para la casa' },
      { href: '/guias/regalos-para-adolescentes-navidad-2026', texto: 'Regalos para adolescentes' },
    ],
    cta: { href: '/regalos-navidad', titulo: 'Ideas para las fiestas con el precio de hoy', boton: 'Ver regalos 🎁' },
  },
  {
    slug: 'como-pasar-el-calor-sin-aire-acondicionado',
    categoria: { slug: 'ventiladores', nombre: 'ventiladores' },
    titulo: 'Cómo pasar el calor en casa sin aire acondicionado (verano 2027)',
    seoTitulo: 'Cómo refrescar la casa sin aire acondicionado',
    seoDescripcion:
      'Cómo bajar el calor sin aire acondicionado: ventilar de noche, tapar el sol, elegir bien el ventilador y qué cambia en el dormitorio.',
    descripcion: 'Medidas simples para pasar el verano sin aire y qué ventilador conviene según el ambiente.',
    pregunta: '¿Cómo refresco la casa sin aire acondicionado?',
    respuestaCorta:
      'Cerrá persianas y cortinas de las ventanas al sol durante el día, ventilá de noche y temprano abriendo dos aberturas enfrentadas, y usá el ventilador cerca de las personas: no baja la temperatura del cuarto, pero hace que se sienta más fresco.',
    secciones: [
      {
        h: 'Qué ventilador conviene',
        p: ['De techo para el dormitorio o el living, de pie si lo vas a mover, turbo si necesitás mucho caudal y el ruido no molesta.'],
        link: { href: '/guias/ventilador-de-pie-de-techo-o-turbo', texto: 'Ventilador de pie, de techo o turbo' },
      },
      {
        h: 'Para dormir',
        p: ['Sábanas de algodón, el ventilador con temporizador y un colchón que no acumule calor.'],
        link: { href: '/guias/colchon-para-el-calor-que-material-conviene', texto: 'Colchón para el calor' },
      },
      {
        h: 'Si igual vas a poner aire',
        p: ['Calculá las frigorías según los metros y el sol que recibe el ambiente antes de elegir equipo.'],
        link: { href: '/calculadora-frigorias', texto: 'Calculadora de frigorías' },
      },
    ],
    faq: [
      { q: '¿El ventilador enfría el ambiente?', a: 'No. Mueve el aire y ayuda a que el cuerpo pierda calor. Apagalo si no hay nadie en el cuarto.' },
      { q: '¿Conviene abrir las ventanas durante el día?', a: 'Si afuera hace más calor que adentro, no. Abrilas a la noche y a la mañana temprano.' },
    ],
    enlaces: [
      { href: '/verano', texto: 'Ofertas de verano' },
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
      { href: '/categoria/ventiladores', texto: 'Ver ventiladores' },
    ],
    cta: { href: '/categoria/ventiladores', titulo: 'Ventiladores con el precio de hoy', boton: 'Ver ventiladores 🌀' },
  },
]

export const FECHAS_GUIAS_DIC_1212: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_DIC_1212.map(g => [g.slug, { publicada: '2026-12-11', modificada: '2026-12-11' }]),
)
