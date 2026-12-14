// Guía «Regalos caros de Navidad» (13/12): arbolitos, inflables, luces, cristalería, cocina, herramientas y tecnología.
// Cada precio se leyó en la ficha de Mercado Libre el 13/12/2026 (a las 15:00) y lleva la fecha; sin descuentos ni
// porcentajes: el que importa es el de la publicación. La entrega es la leyenda que mostraba la ficha ese día.
import type { Guia } from './guias'

const VISTO = 'visto el 13/12 a las 15:00 en Mercado Libre'
const LINK = 'Ver ficha y precio'
const V14 = 'visto el 14/12 a las 07:35 en Mercado Libre'

export const GUIAS_NAVIDAD_1313: Guia[] = [
  {
    slug: 'regalos-caros-navidad-2026-casa-cocina-tecnologia',
    categoria: { slug: 'electro-de-cocina', nombre: 'electrodomésticos de cocina' },
    titulo: 'Regalos caros de Navidad 2026: notebooks, celulares, consolas y más con precio de hoy',
    seoTitulo: 'Regalos caros de Navidad 2026: notebooks, celulares',
    seoDescripcion:
      'Notebooks, S25 Ultra, PS5, TV QLED y más regalos caros con el precio leído el 13 y 14/12 en Mercado Libre y la entrega que mostraba cada ficha.',
    descripcion: 'Regalos de ticket alto para Navidad (notebooks, celulares, consolas, TV y casa), con el precio visto el 13 y 14/12 y la entrega de cada ficha.',
    pregunta: '¿Qué regalos grandes todavía se pueden comprar para Navidad?',
    respuestaCorta:
      'Entre los regalos grandes que relevamos en Mercado Libre: la notebook MacBook Neo a $1.999.999, la ASUS TUF Gaming 16 a $3.499.999 y la Legion Pro 5 a $4.599.999 (vistas el 14/12 a las 07:35), el Samsung Galaxy S25 Ultra de 512 GB a $1.949.999, la PS5 Slim con Astro Bot y GT7 a $2.099.999 y la notebook Lenovo LOQ a $2.701.328 (vistos el 13/12 a las 15:00), más un TV TCL 65 QLED a $1.299.999 (14/12). Los precios pueden cambiar: confirmá el precio y la entrega de cada publicación antes de pagar.',
    tabla: {
      titulo: 'Regalos caros de Navidad con precio visto el 13/12 y el 14/12/2026',
      columnas: ['Producto', 'Rubro', 'Precio visto (fecha y hora)', 'Entrega que mostraba la ficha'],
      filas: [
        ['Apple MacBook Neo de 13 pulgadas, chip A18 Pro, 256 GB', 'Notebooks', '$1.999.999 (14/12 07:35)', 'Llega gratis hoy; oferta por tiempo limitado'],
        ['Notebook ASUS TUF Gaming 16, i5, RTX 5050, 16 GB, 512 GB', 'Notebooks', '$3.499.999 (14/12 07:35)', 'Llega gratis hoy'],
        ['Notebook Lenovo Legion Pro 5, Ryzen 7, RTX 5060', 'Notebooks', '$4.599.999 (14/12 07:35)', 'Sin fecha visible en el bloque de compra'],
        ['Notebook Lenovo LOQ Ryzen 7, 16 GB, 512 GB, RTX 4050', 'Tecnología', '$2.701.328 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Samsung Galaxy S25 Ultra 512 GB 5G', 'Tecnología', '$1.949.999 (13/12 15:00)', 'Llega antes de Navidad'],
        ['PlayStation 5 Slim Standard con Astro Bot y GT7', 'Tecnología', '$2.099.999 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Smart TV TCL 65 QLED 4K Google TV (65P7L)', 'Televisores', '$1.299.999 (14/12 07:35)', 'Llega gratis mañana'],
        ['Auriculares Apple AirPods Pro 3', 'Audio', '$599.000 (14/12 07:35)', 'Llega gratis hoy'],
        ['Árbol Rocig Premium de 1,80 m, pie de metal reforzado', 'Arbolitos', '$179.999 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Árbol Premium Nevado de 2,10 m, pie metálico', 'Arbolitos', '$269.999 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Papá Noel inflable gigante de 2,4 m', 'Inflables', '$227.990 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Árbol de Navidad inflable gigante con luces', 'Inflables', '$200.823 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Cortina de luces LED 3x3 audiorrítmica, USB', 'Luces', '$91.049 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Set de 62 esferas surtidas', 'Adornos', '$50.430 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Juego de copas de cristal Bohemia, 36 piezas', 'Cristalería', '$426.654 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Freidora de aire Cuk by Gadnic de 17 L, horno digital', 'Cocina', '$187.649 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Cafetera espresso Oster Perfect Brew superautomática', 'Cocina', '$1.245.999 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Cafetera Philips Serie 5500 automática', 'Cocina', '$1.444.999 (13/12 15:00)', 'Llega antes de Navidad'],
        ['Taladro percutor Bosch brushless 18 V con 2 baterías', 'Herramientas', '$940.910 (13/12 15:00)', 'Llega en 1 día'],
        ['Taladro percutor DeWalt DCD796 20 V, baterías y cargador', 'Herramientas', '$838.756 (13/12 15:00)', 'Llega en 1 día'],
      ],
      nota: 'Precios de cada publicación leídos el 13/12/2026 a las 15:00 o el 14/12/2026 a las 07:35, según indica cada fila; pueden haber cambiado. «Llega antes de Navidad» y «llega en 1 día» son las leyendas que mostraba la ficha ese día: confirmalas antes de pagar.',
    },
    secciones: [
      {
        h: 'Apple MacBook Neo de 13 pulgadas',
        p: [`Apple MacBook Neo de 13 pulgadas con chip A18 Pro, 8 GB de memoria y 256 GB. Precio ${V14}: $1.999.999. Era una oferta por tiempo limitado, con cuenta regresiva en la publicación: puede haber cambiado.`],
        link: { href: '/lo-mas-vendido', texto: 'Ver en Lo más vendido' },
      },
      {
        h: 'Notebook ASUS TUF Gaming 16 con RTX 5050',
        p: [`Notebook ASUS TUF Gaming 16 con Core i5, 16 GB de RAM, 512 GB de SSD, placa RTX 5050 y pantalla de 144 Hz. Precio ${V14}: $3.499.999. La ficha mostraba «Llega gratis hoy» comprando dentro de un plazo en horas.`],
        link: { href: '/lo-mas-vendido', texto: 'Ver en Lo más vendido' },
      },
      {
        h: 'Notebook Lenovo Legion Pro 5 con RTX 5060',
        p: [`Notebook Lenovo Legion Pro 5 Gen 10 con Ryzen 7 y placa RTX 5060. Precio ${V14}: $4.599.999. La ficha no mostraba fecha de entrega en el bloque de compra (última unidad).`],
        link: { href: '/lo-mas-vendido', texto: 'Ver en Lo más vendido' },
      },
      {
        h: 'Notebook Lenovo LOQ con RTX 4050',
        p: [`Notebook Lenovo LOQ de 15.6" Full HD con Ryzen 7, 16 GB de RAM, 512 GB de SSD y placa RTX 4050. Precio ${VISTO}: $2.701.328.`],
        link: { href: '/precio/notebook-lenovo-loq-con-ryzen-7-16gb-ram-y-mla78830231', texto: LINK },
      },
      {
        h: 'Samsung Galaxy S25 Ultra de 512 GB',
        p: [`Samsung Galaxy S25 Ultra 5G de 512 GB, Titanium Gray. Precio ${VISTO}: $1.949.999. Vendedor: tienda oficial.`],
        link: { href: '/precio/samsung-galaxy-s25-ultra-512gb-titanium-gray-5g-mla45515203', texto: LINK },
      },
      {
        h: 'PlayStation 5 Slim con Astro Bot y GT7',
        p: [`Consola Sony PlayStation 5 Slim Standard, con los juegos Astro Bot y GT7. Precio ${VISTO}: $2.099.999. Vendedor: tienda oficial PlayStation.`],
        link: { href: '/precio/sony-playstation-5-consola-slim-standard-juego-astro-bot-mla63094251', texto: LINK },
      },
      {
        h: 'Smart TV TCL 65 QLED 4K',
        p: [`Smart TV TCL de 65 pulgadas 4K QLED con Google TV, modelo 65P7L. Precio ${V14}: $1.299.999. La ficha mostraba «Llega gratis mañana».`],
        link: { href: '/lo-mas-vendido', texto: 'Ver en Lo más vendido' },
      },
      {
        h: 'Auriculares Apple AirPods Pro 3',
        p: [`Auriculares Apple AirPods Pro 3. Precio ${V14}: $599.000. La ficha mostraba «Llega gratis hoy».`],
        link: { href: '/lo-mas-vendido', texto: 'Ver en Lo más vendido' },
      },
      {
        h: 'Arbolitos: de 1,80 m y de 2,10 m',
        p: [
          `Árbol de Navidad Rocig Premium de 1,80 m, con pie de metal reforzado y color verde. Precio ${VISTO}: $179.999. Vendedor: tienda oficial Sheshu Home.`,
        ],
        link: { href: '/precio/arbol-de-navidad-rocig-premium-1-80m-pie-metal-mla25678472', texto: LINK },
      },
      {
        h: 'Arbolito nevado Premium de 2,10 m',
        p: [`Árbol de Navidad Premium Nevado de 2,10 m con pie metálico. Precio ${VISTO}: $269.999. Es la opción más alta de las dos; medí la altura del techo antes de elegir.`],
        link: { href: '/precio/arbol-de-navidad-premium-nevado-2-10-mts-pie-mla62547858', texto: LINK },
      },
      {
        h: 'Inflable gigante: Papá Noel de 2,4 m',
        p: [`Inflable gigante de Papá Noel saludando, de 2,4 m, color rojo. Precio ${VISTO}: $227.990. Antes de comprar, leé en la ficha cómo se infla y si es para interior o exterior.`],
        link: { href: '/precio/inflable-gigante-saludo-santa-papa-noel-2-4-mts-mla59170863', texto: LINK },
      },
      {
        h: 'Árbol de Navidad inflable con luces',
        p: [`Árbol inflable gigante Premium con luces, color verde. Precio ${VISTO}: $200.823. Tienda oficial Manzana Cotillón.`],
        link: { href: '/precio/arbol-de-navidad-inflable-gigante-premium-con-luces-verde-mla63174092', texto: LINK },
      },
      {
        h: 'Luces: cortina LED de 3x3',
        p: [`Cortina de luces LED inteligente de 3x3 con modo audiorrítmico, alimentación USB y color multicolor. Precio ${VISTO}: $91.049.`],
        link: { href: '/precio/cortina-de-luces-led-inteligente-3x3-audioritmica-usb-multicolor-mla87785420', texto: LINK },
      },
      {
        h: 'Adornos: set de 62 esferas',
        p: [`Set de 62 esferas surtidas para el árbol. Precio ${VISTO}: $50.430. Es el regalo más económico de esta lista y completa cualquiera de los arbolitos.`],
        link: { href: '/precio/set-x-62-esferas-adornos-arbol-de-navidad-decoracion-mlau5863815148', texto: LINK },
      },
      {
        h: 'Cristalería: copas Bohemia de 36 piezas',
        p: [`Juego de copas de cristal Bohemia de 36 piezas, modelo Sandra. Precio ${VISTO}: $426.654. Pensado para la mesa de Nochebuena y Año Nuevo.`],
        link: { href: '/precio/juego-de-copas-cristal-bohemia-36-piezas-sandra-mlau151426342', texto: LINK },
      },
      {
        h: 'Cocina: freidora de aire de 17 litros',
        p: [`Freidora de aire Cuk by Gadnic de 17 litros, con horno digital y accesorios para asar y freír. Precio ${VISTO}: $187.649. Tienda oficial Bidcom.`],
        link: { href: '/precio/freidora-de-aire-cuk-by-gadnic-17-litros-horno-mla36816568', texto: LINK },
      },
      {
        h: 'Cafetera Oster superautomática',
        p: [`Cafetera espresso Oster Perfect Brew superautomática, de 19 bares de presión (modelo EM8101AR). Precio ${VISTO}: $1.245.999.`],
        link: { href: '/precio/cafetera-espresso-oster-superautomatica-perfect-brew-19-bares-de-mla82853602', texto: LINK },
      },
      {
        h: 'Cafetera Philips Serie 5500',
        p: [`Cafetera espresso automática Philips Serie 5500, color negro (PHEP554150). Precio ${VISTO}: $1.444.999. Vendedor: tienda oficial de Philips.`],
        link: { href: '/precio/cafetera-expresso-automatica-philips-phep554150-serie-5500-negro-mla63908884', texto: LINK },
      },
      {
        h: 'Herramientas: taladro Bosch brushless con 2 baterías',
        p: [
          `Taladro percutor Bosch Brushless GSB 18V-150, con 2 baterías. Precio ${VISTO}: $940.910.`,
          'Ojo con la entrega: la ficha decía «llega en 1 día», sin la leyenda «antes de Navidad». Mirá la fecha concreta antes de pagar.',
        ],
        link: { href: '/precio/taladro-percutor-bosch-brushless-gsb-18v-150nm-2-baterias-mlau126361700', texto: LINK },
      },
      {
        h: 'Taladro percutor DeWalt DCD796',
        p: [
          `Taladro percutor DeWalt DCD796 de 20 V y 13 mm, con baterías y cargador. Precio ${VISTO}: $838.756.`,
          'Igual que el Bosch, la ficha decía «llega en 1 día» y no prometía llegar antes de Navidad.',
        ],
        link: { href: '/precio/taladro-percutor-20v-13mm-dewalt-dcd796-baterias-y-cargador-mlau269365028', texto: LINK },
      },
      {
        h: 'Cómo asegurar que llegue antes del 24',
        p: [
          'Faltan pocos días: antes de pagar, abrí la publicación y mirá la fecha de entrega que muestra para tu código postal. Si dice «llega antes de Navidad», es la leyenda de la propia publicación; si solo dice «llega en 1 día», no hay una promesa para el 24.',
          'Conviene mirar hoy la entrega: el stock y las fechas de envío pueden cambiar, y un precio visto a las 15:00 puede ser otro más tarde.',
        ],
        link: { href: '/regalos-navidad', texto: 'Ver regalos de Navidad por presupuesto' },
      },
    ],
    faq: [
      { q: '¿Cómo me aseguro de que llegue antes del 24?', a: 'Mirá la fecha de entrega en la publicación antes de pagar. Cuando figura «llega antes de Navidad», esa es la leyenda de la propia publicación; con «llega en 1 día» no hay una promesa para el 24.' },
      { q: '¿Qué conviene mirar en un arbolito?', a: 'La altura (los dos que relevamos son de 1,80 m y 2,10 m, medí tu techo), el tipo de pie (los dos tienen pie metálico) y el color. Los datos exactos están en cada publicación.' },
      { q: '¿Qué tengo que revisar en un inflable?', a: 'Cómo se infla, si es para interior o exterior y el tamaño. Esos datos figuran en la ficha del producto.' },
      { q: '¿Los precios de esta guía son fijos?', a: 'No. Son los de cada publicación el 13/12/2026 a las 15:00. Pueden subir o bajar: confirmalos en Mercado Libre antes de pagar.' },
      { q: '¿Se puede devolver si no le gusta?', a: 'Las compras online tienen 10 días de arrepentimiento desde que se recibe el producto. Mercado Libre muestra el plazo en cada publicación.' },
    ],
    enlaces: [
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
      { href: '/lo-mas-vendido', texto: 'Lo más vendido y regalos top con precio de hoy' },
      { href: '/notebooks-para-regalar-segun-presupuesto', texto: 'Notebooks para regalar según presupuesto' },
      { href: '/celulares-para-regalar-segun-presupuesto', texto: 'Celulares para regalar según presupuesto' },
      { href: '/regalos-papa-noel', texto: 'Regalos de Papá Noel por destinatario' },
      { href: '/consolas-para-regalar-en-navidad', texto: 'Consolas para regalar en Navidad' },
      { href: '/hasta-cuando-comprar-para-navidad', texto: 'Hasta cuándo comprar para que llegue antes de Navidad' },
      { href: '/guias/notebook-para-regalar-en-navidad-2026', texto: 'Notebooks para regalar en Navidad' },
      { href: '/guias/celular-para-regalar-en-navidad-2026', texto: 'Celulares para regalar en Navidad' },
      { href: '/categoria/herramientas-electricas', texto: 'Herramientas eléctricas' },
    ],
    cta: { href: '/regalos-navidad', titulo: 'Más regalos de Navidad con el precio de hoy', boton: 'Ver regalos de Navidad 🎄' },
  },
]

export const FECHAS_GUIAS_NAVIDAD_1313: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_NAVIDAD_1313.map(g => [g.slug, { publicada: '2026-12-13', modificada: '2026-12-13' }]),
)
