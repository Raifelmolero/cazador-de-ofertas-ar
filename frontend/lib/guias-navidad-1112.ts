// Guías de regalo de Navidad (11/12): notebooks y celulares. Precios leídos en la página de Mercado Libre
// el 11/12/2026 a las 22:47; cada uno lleva la fecha. Sin descuentos ni cuotas: eso lo ve cada uno en la publicación.
import type { Guia } from './guias'

export const GUIAS_NAVIDAD_1112: Guia[] = [
  {
    slug: 'notebooks-para-regalar-navidad-2026-que-mirar',
    categoria: { slug: 'notebooks', nombre: 'notebooks' },
    titulo: 'Notebooks para regalar en Navidad 2026: qué mirar y dos opciones con precio',
    seoTitulo: 'Notebook para regalar en Navidad 2026: guía',
    seoDescripcion:
      'Qué notebook regalar en Navidad 2026: RAM, SSD y garantía, y dos opciones de 16 GB y 512 GB con el precio leído el 11/12. Cómo llegar antes del 24.',
    descripcion: 'Guía para elegir una notebook de regalo en Navidad, con dos opciones y su precio del 11/12.',
    pregunta: '¿Qué notebook conviene regalar en Navidad?',
    respuestaCorta:
      'Para un regalo que dure, buscá 16 GB de RAM y 512 GB de SSD. El 11/12 vimos en Mercado Libre una Lenovo V15 Gen 5 con Intel Core i5 a $1.699.299 y una Dell Inspiron 15 con AMD Ryzen 7 a $1.709.999, las dos con esas características. Los precios cambian: confirmalos en la publicación antes de pagar.',
    tabla: {
      titulo: 'Dos notebooks con 16 GB de RAM y 512 GB de SSD (precio visto el 11/12/2026, 22:47)',
      columnas: ['Notebook', 'Procesador', 'Precio visto el 11/12'],
      filas: [
        ['Lenovo V15 Gen 5 de 15.6" Full HD', 'Intel Core i5', '$1.699.299'],
        ['Dell Inspiron 15', 'AMD Ryzen 7', '$1.709.999'],
      ],
      nota: 'Precio de la publicación al momento de leerla; puede haber cambiado. La ficha de cada una muestra su historial.',
    },
    secciones: [
      {
        h: 'Lenovo V15 Gen 5, Core i5',
        p: ['Pantalla de 15.6" Full HD, 16 GB de RAM y 512 GB de SSD. Precio visto el 11/12: $1.699.299.'],
        link: { href: '/precio/notebook-lenovo-v15-gen-5-de-15-6-full-mla72201391', texto: 'Ver ficha y historial de precio' },
      },
      {
        h: 'Dell Inspiron 15, Ryzen 7',
        p: ['Con procesador AMD Ryzen 7, 16 GB de RAM y 512 GB de SSD. Precio visto el 11/12: $1.709.999.'],
        link: { href: '/precio/notebook-dell-inspiron-15-con-procesador-amd-ryzen-7-mla79692488', texto: 'Ver ficha y historial de precio' },
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'RAM y SSD: 16 GB y 512 GB es un buen piso para estudiar y trabajar varios años. Garantía y vendedor: leé la reputación y el plazo de garantía en la publicación.',
          'Fecha de entrega: en diciembre los envíos se cargan. Mirá la fecha prometida antes de pagar para que llegue antes del 24.',
        ],
        link: { href: '/categoria/notebooks', texto: 'Ver más notebooks' },
      },
    ],
    faq: [
      { q: '¿Cuánta RAM tiene que tener una notebook de regalo?', a: '16 GB es una buena base para que rinda varios años con muchas pestañas y programas abiertos.' },
      { q: '¿Se puede devolver si no le gusta?', a: 'Las compras online tienen 10 días de arrepentimiento desde que se recibe el producto. Mercado Libre muestra el plazo en cada publicación.' },
    ],
    enlaces: [
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
      { href: '/guias/notebook-para-regalar-en-navidad-2026', texto: 'Notebooks en oferta hoy' },
      { href: '/guias/celulares-para-regalar-navidad-2026-que-mirar', texto: 'Celulares para regalar' },
    ],
    cta: { href: '/categoria/notebooks', titulo: 'Notebooks con el precio de hoy', boton: 'Ver notebooks 💻' },
  },
  {
    slug: 'celulares-para-regalar-navidad-2026-que-mirar',
    categoria: { slug: 'celulares', nombre: 'celulares' },
    titulo: 'Celulares para regalar en Navidad 2026: qué mirar antes de comprar',
    seoTitulo: 'Celular para regalar en Navidad 2026: guía',
    seoDescripcion:
      'Qué celular regalar en Navidad 2026: memoria, garantía y envío antes del 24, más el Samsung Galaxy S25 Ultra con el precio leído el 11/12.',
    descripcion: 'Guía para elegir un celular de regalo en Navidad y un ejemplo con precio del 11/12.',
    pregunta: '¿Qué celular conviene regalar en Navidad?',
    respuestaCorta:
      'Elegí uno de la marca que ya usa quien lo recibe, con almacenamiento suficiente y garantía. Como ejemplo de gama alta, el 11/12 vimos el Samsung Galaxy S25 Ultra de 256 GB y 12 GB de RAM a $1.910.290 en Mercado Libre. El precio cambia: confirmalo en la publicación.',
    tabla: {
      titulo: 'Ejemplo de gama alta (precio visto el 11/12/2026, 22:47)',
      columnas: ['Celular', 'Memoria', 'Precio visto el 11/12'],
      filas: [['Samsung Galaxy S25 Ultra 5G Dual SIM', '256 GB, 12 GB de RAM', '$1.910.290']],
      nota: 'Precio de la publicación al momento de leerla; puede haber cambiado.',
    },
    secciones: [
      {
        h: 'Samsung Galaxy S25 Ultra',
        p: ['5G, Dual SIM, 256 GB de almacenamiento y 12 GB de RAM. Precio visto el 11/12: $1.910.290.'],
        link: { href: '/precio/samsung-galaxy-s25-ultra-5g-dual-sim-256-gb-mla45524778', texto: 'Ver ficha y historial de precio' },
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Almacenamiento: fotos y videos lo llenan rápido; evitá quedarte corto. Garantía: confirmá que sea equipo nuevo y con garantía; en publicaciones de usados o reacondicionados el título lo aclara.',
          'Si no tenés presupuesto para gama alta, la categoría tiene opciones de todos los precios.',
        ],
        link: { href: '/categoria/celulares', texto: 'Ver celulares' },
      },
    ],
    faq: [
      { q: '¿Cómo sé que el celular es nuevo?', a: 'Leé el título completo y la descripción: si es usado o reacondicionado, tiene que decirlo.' },
      { q: '¿Llega antes del 24?', a: 'Mirá la fecha de entrega prometida en la publicación antes de pagar.' },
    ],
    enlaces: [
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
      { href: '/guias/celular-para-regalar-en-navidad-2026', texto: 'Celulares en oferta hoy' },
      { href: '/guias/notebooks-para-regalar-navidad-2026-que-mirar', texto: 'Notebooks para regalar' },
    ],
    cta: { href: '/categoria/celulares', titulo: 'Celulares con el precio de hoy', boton: 'Ver celulares 📱' },
  },
]

export const FECHAS_GUIAS_NAVIDAD_1112: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_NAVIDAD_1112.map(g => [g.slug, { publicada: '2026-12-11', modificada: '2026-12-11' }]),
)
