// Guía «Regalos caros de Navidad» (publicada el 13/12, precios releídos el 18/12). Notebooks, celulares, consolas y TV (ticket alto)
// NO van escritos acá: los arma el bloque vivo de la guía por presupuesto y por perfil (lib/guia-caros-perfiles.ts) con los JSON de
// `main` (lo-mas-vendido, notebooks-regalo, celulares-regalo), así que sus precios se refrescan sin deploy. Acá quedan los regalos
// de la casa (arbolitos, inflables, cristalería, cocina y herramientas) con su lectura fija del 18/12. Cada precio es el PÚBLICO de la ficha de Mercado Libre (columna «En cuotas»; nunca el
// «Mejor precio» de una cuenta ni un cupón), leído el 18/12/2026 a la hora que lleva cada fila; sin descuentos ni porcentajes.
// La entrega es la leyenda que mostraba la ficha ese día. Sacados el 18/12 por no tener compra directa pública: Legion Pro 5
// («Ver opciones de compra»), árbol Rocig 1,80 m y cortina de luces (publicación no disponible) y freidora Gadnic (precio público no confirmable).
import type { Guia } from './guias'

const LINK = 'Ver ficha y precio'
const visto = (hora: string) => `visto el 18/12 a las ${hora} en Mercado Libre`

export const GUIAS_NAVIDAD_1313: Guia[] = [
  {
    slug: 'regalos-caros-navidad-2026-casa-cocina-tecnologia',
    categoria: { slug: 'electro-de-cocina', nombre: 'electrodomésticos de cocina' },
    titulo: 'Regalos caros de Navidad 2026: notebooks, celulares, consolas y más con precio de hoy',
    seoTitulo: 'Regalos caros de Navidad 2026: notebooks, celulares',
    seoDescripcion:
      'Notebooks, celulares, consolas y TV para regalar en Navidad, por presupuesto y por perfil, con el precio leído en Mercado Libre y la entrega de cada ficha.',
    descripcion: 'Regalos de ticket alto para Navidad (notebooks, celulares, consolas, TV y casa) por presupuesto y por perfil, con el precio leído en Mercado Libre, su fecha y hora y la entrega de cada ficha.',
    pregunta: '¿Qué regalos grandes todavía se pueden comprar para Navidad?',
    respuestaCorta:
      'Notebooks, celulares, consolas y TV de ticket alto, ordenados por presupuesto y por perfil. Cada precio es el público de la publicación en Mercado Libre, con la fecha y la hora en que lo leímos: puede cambiar, así que confirmá el precio y la entrega antes de pagar.',
    tabla: {
      titulo: 'Más regalos grandes para la casa, con precio visto el 18/12/2026',
      columnas: ['Producto', 'Rubro', 'Precio visto (fecha y hora)', 'Entrega que mostraba la ficha'],
      filas: [
        ['Árbol Premium Nevado de 2,10 m, pie metálico', 'Arbolitos', '$269.999 (18/12 09:30)', 'Llega gratis hoy'],
        ['Papá Noel inflable gigante de 2,4 m', 'Inflables', '$239.990 (18/12 09:30)', 'Llega gratis hoy'],
        ['Árbol de Navidad inflable gigante con luces', 'Inflables', '$200.823 (18/12 09:29)', 'Llega gratis hoy'],
        ['Set de 62 esferas surtidas', 'Adornos', '$50.430 (18/12 09:30)', 'Llega gratis hoy'],
        ['Juego de copas de cristal Bohemia, 36 piezas', 'Cristalería', '$489.449 (18/12 09:34)', 'Llega gratis mañana sábado'],
        ['Cafetera espresso Oster Perfect Brew superautomática', 'Cocina', '$1.365.798 (18/12 09:33)', 'Llega gratis hoy'],
        ['Cafetera Philips Serie 5500 automática', 'Cocina', '$1.444.999 (18/12 09:31)', 'Llega gratis mañana sábado'],
        ['Taladro percutor Bosch brushless 18 V con 2 baterías', 'Herramientas', '$940.910 (18/12 08:03)', 'Llega gratis hoy'],
        ['Taladro percutor DeWalt DCD796 20 V, baterías y cargador', 'Herramientas', '$838.756 (18/12 09:32)', 'Llega gratis hoy'],
      ],
      nota: 'Precio público de cada publicación leído el 18/12/2026 a la hora que indica cada fila; puede haber cambiado. La entrega es la leyenda que mostraba la ficha en ese momento (domicilio en CABA): confirmala antes de pagar. ',
    },
    secciones: [
      {
        h: 'Arbolito nevado Premium de 2,10 m',
        p: [`Árbol de Navidad Premium Nevado de 2,10 m con pie metálico. Precio ${visto('09:30')}: $269.999. Vendedor: tienda oficial Sheshu Home. La ficha mostraba «Llega gratis hoy» y 2 unidades disponibles; medí la altura del techo antes de elegir.`],
        link: { href: '/precio/arbol-de-navidad-premium-nevado-2-10-mts-pie-mla62547858', texto: LINK },
      },
      {
        h: 'Inflable gigante: Papá Noel de 2,4 m',
        p: [`Inflable gigante de Papá Noel saludando, de 2,4 m, color rojo. Precio ${visto('09:30')}: $239.990. Vendedor: MercadoLíder. La ficha mostraba «Llega gratis hoy» y 2 unidades disponibles. Antes de comprar, leé en la ficha cómo se infla y si es para interior o exterior.`],
        link: { href: '/precio/inflable-gigante-saludo-santa-papa-noel-2-4-mts-mla59170863', texto: LINK },
      },
      {
        h: 'Árbol de Navidad inflable con luces',
        p: [`Árbol inflable gigante Premium con luces, color verde. Precio ${visto('09:29')}: $200.823. Tienda oficial Manzana Cotillón. La ficha mostraba «Llega gratis hoy».`],
        link: { href: '/precio/arbol-de-navidad-inflable-gigante-premium-con-luces-verde-mla63174092', texto: LINK },
      },
      {
        h: 'Adornos: set de 62 esferas',
        p: [`Set de 62 esferas surtidas para el árbol. Precio ${visto('09:30')}: $50.430. Vendedor: MercadoLíder. La ficha mostraba «Llega gratis hoy». Es el regalo más económico de esta lista y completa cualquier arbolito.`],
        link: { href: '/precio/set-x-62-esferas-adornos-arbol-de-navidad-decoracion-mlau5863815148', texto: LINK },
      },
      {
        h: 'Cristalería: copas Bohemia de 36 piezas',
        p: [`Juego de copas de cristal Bohemia de 36 piezas, modelo Sandra. Precio ${visto('09:34')}: $489.449. Tienda oficial Bazar Bohemia Cristal. La ficha mostraba «Llega gratis mañana sábado». Pensado para la mesa de Nochebuena y Año Nuevo.`],
        link: { href: '/precio/juego-de-copas-cristal-bohemia-36-piezas-sandra-mlau151426342', texto: LINK },
      },
      {
        h: 'Cafetera Oster superautomática',
        p: [`Cafetera espresso Oster Perfect Brew superautomática, de 19 bares de presión (modelo EM8101AR). Precio ${visto('09:33')}: $1.365.798. Vendedor: tienda oficial Mexx Va. La ficha mostraba «Llega gratis hoy» y 2 unidades disponibles.`],
        link: { href: '/precio/cafetera-espresso-oster-superautomatica-perfect-brew-19-bares-de-mla82853602', texto: LINK },
      },
      {
        h: 'Cafetera Philips Serie 5500',
        p: [`Cafetera espresso automática Philips Serie 5500, color negro (PHEP554150). Precio ${visto('09:31')}: $1.444.999. Vendedor: tienda oficial de Philips. La ficha mostraba «Llega gratis mañana sábado».`],
        link: { href: '/precio/cafetera-expresso-automatica-philips-phep554150-serie-5500-negro-mla63908884', texto: LINK },
      },
      {
        h: 'Herramientas: taladro Bosch brushless con 2 baterías',
        p: [
          `Taladro percutor Bosch Brushless GSB 18V-150, con 2 baterías. Precio ${visto('08:03')}: $940.910. Vendedor: tienda oficial MERCADODEHERRAMIENTAS. La ficha mostraba «Llega gratis hoy» y 2 unidades disponibles.`,
        ],
        link: { href: '/precio/taladro-percutor-bosch-brushless-gsb-18v-150nm-2-baterias-mlau126361700', texto: LINK },
      },
      {
        h: 'Taladro percutor DeWalt DCD796',
        p: [
          `Taladro percutor DeWalt DCD796 de 20 V y 13 mm, con baterías y cargador. Precio ${visto('09:32')}: $838.756. Tienda oficial. La ficha mostraba «Llega gratis hoy».`,
        ],
        link: { href: '/precio/taladro-percutor-20v-13mm-dewalt-dcd796-baterias-y-cargador-mlau269365028', texto: LINK },
      },
      {
        h: 'Cómo asegurar que llegue antes del 24',
        p: [
          'Faltan pocos días: antes de pagar, abrí la publicación y mirá la fecha de entrega que muestra para tu código postal. Es la leyenda de la propia publicación: si dice una fecha posterior al 24, no llega para Nochebuena. Más arriba, en «Entrega antes de Navidad», está lo que mostraba cada ficha al leer el precio.',
          'Conviene mirar hoy la entrega: el stock, los plazos de compra para recibir hoy y las fechas de envío pueden cambiar durante el día, y un precio visto a la mañana puede ser otro más tarde.',
        ],
        link: { href: '/regalos-navidad', texto: 'Ver regalos de Navidad por presupuesto' },
      },
    ],
    faq: [
      { q: '¿Cómo me aseguro de que llegue antes del 24?', a: 'Mirá la fecha de entrega en la publicación antes de pagar. La leyenda que figura en la ficha es la que vale: si la fecha es posterior al 24, no llega para Nochebuena.' },
      { q: '¿Qué conviene mirar en un arbolito?', a: 'La altura (el que relevamos es de 2,10 m, medí tu techo), el tipo de pie (metálico) y el color. Los datos exactos están en la publicación.' },
      { q: '¿Qué tengo que revisar en un inflable?', a: 'Cómo se infla, si es para interior o exterior y el tamaño. Esos datos figuran en la ficha del producto.' },
      { q: '¿Los precios de esta guía son fijos?', a: 'No. Son los de cada publicación en el día y la hora que figuran junto a cada precio. Pueden subir o bajar: confirmalos en Mercado Libre antes de pagar.' },
      { q: '¿Se puede devolver si no le gusta?', a: 'Las compras online tienen 10 días de arrepentimiento desde que se recibe el producto. Mercado Libre muestra el plazo en cada publicación.' },
    ],
    enlaces: [
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
      { href: '/guias/regalos-para-el-navidad-2026-tecnologia-gaming-celulares', texto: 'Regalos para él en Navidad 2026' },
      { href: '/guias/regalos-para-ella-navidad-2026-notebooks-celulares-tecnologia', texto: 'Regalos para ella en Navidad 2026' },
      { href: '/lo-mas-vendido', texto: 'Lo más vendido y regalos top con precio de hoy' },
      { href: '/notebooks-para-regalar-segun-presupuesto', texto: 'Notebooks para regalar según presupuesto' },
      { href: '/celulares-para-regalar-segun-presupuesto', texto: 'Celulares para regalar según presupuesto' },
      { href: '/regalos-papa-noel', texto: 'Regalos de Papá Noel por destinatario' },
      { href: '/consolas-para-regalar-en-navidad', texto: 'Consolas para regalar en Navidad' },
      { href: '/colchones-en-caja-para-navidad', texto: 'Colchones en caja para Navidad' },
      { href: '/hasta-cuando-comprar-para-navidad', texto: 'Hasta cuándo comprar para que llegue antes de Navidad' },
      { href: '/guias/notebook-para-regalar-en-navidad-2026', texto: 'Notebooks para regalar en Navidad' },
      { href: '/guias/celular-para-regalar-en-navidad-2026', texto: 'Celulares para regalar en Navidad' },
      { href: '/guias/ps5-o-nintendo-switch-2-cual-regalar', texto: 'PS5 o Nintendo Switch 2: cuál regalar' },
      { href: '/categoria/herramientas-electricas', texto: 'Herramientas eléctricas' },
    ],
    cta: { href: '/regalos-navidad', titulo: 'Más regalos de Navidad con el precio de hoy', boton: 'Ver regalos de Navidad 🎄' },
  },
]

export const FECHAS_GUIAS_NAVIDAD_1313: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_NAVIDAD_1313.map(g => [g.slug, { publicada: '2026-12-13', modificada: '2026-12-18' }]),
)
