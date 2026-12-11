// Guías de regalo del 7/12/2026. Sin precios ni descuentos en el texto: cada producto enlaza a su
// ficha o comparativa, donde se confirma el precio del día.
import type { Guia } from './guias'

const PRECIO = 'Precio: se confirma en la web hoy.'

const producto = (h: string, porQue: string, texto: string, ruta: string) => ({
  h,
  p: [porQue, PRECIO],
  link: { href: `${ruta}?utm_source=blog`, texto },
})

export const GUIAS_REGALOS_0712: Guia[] = [
  {
    slug: 'regalos-para-papa-herramientas-y-parrilla',
    titulo: 'Regalos para papá en Navidad: herramientas, parrilla y tecnología',
    seoTitulo: 'Regalos para papá en Navidad: herramientas y parrilla',
    seoDescripcion:
      '7 ideas de regalo para papá en Navidad: taladro, hidrolavadora, amoladora, parrilla, reloj y auriculares. Cómo elegir según cómo es él.',
    descripcion: '7 ideas de regalo para papá en Navidad según lo que hace en su tiempo libre: arreglar cosas, hacer asado o escuchar música.',
    pregunta: '¿Qué le regalo a mi papá en Navidad?',
    respuestaCorta:
      'Pensá en qué hace tu viejo un sábado libre: si arregla cosas, una herramienta; si prende el fuego, una parrilla; si sale a caminar con música, un reloj o auriculares.',
    secciones: [
      producto('Para el que arregla todo: combo taladro percutor Stanley 20V', 'Viene con baterías, cargador y caja. Sirve para colgar, atornillar y perforar sin andar buscando un enchufe.', 'Ver el combo Stanley', '/precio/combo-taladro-percutor-20v-stanley-baterias-cargador-caja-mla22329091'),
      producto('Amoladora angular Makita 9557HPG', '840 W para cortar y desbastar en los trabajos de casa. Es un buen salto si viene usando una prestada.', 'Ver la amoladora Makita', '/precio/amoladora-angular-makita-9557hpg-color-turquesa-840-w-220-mla13088632'),
      producto('Llave de impacto inalámbrica Pektra 20V', 'Encastre de 1/2" y motor brushless. Ideal para el que cambia las ruedas o desarma cosas con tornillos duros.', 'Ver la llave de impacto', '/precio/llave-impacto-inalambrica-20v-1-2-pulgadas-pektra-brushless-mla42782167'),
      producto('Hidrolavadora Kärcher K5', 'Para el auto, la vereda, el patio y las reposeras antes de las fiestas.', 'Ver la Kärcher K5', '/precio/hidrolavadora-k-rcher-electrica-k5-detergente-alta-presion-mla33710000'),
      producto('Para el asador: parrilla Los Molles Calden mediana', 'Un regalo que se puede usar el mismo 25. Antes de comprarla, medí el lugar donde va a ir.', 'Ver la parrilla Los Molles', '/precio/parrilla-asador-profesional-los-molles-calden-mediana-monte-negro-mla80167425'),
      producto('Para el que disfruta la tecnología: Samsung Galaxy Watch8 40 mm', 'Muestra notificaciones y registra la actividad desde la muñeca. Funciona con celulares Android, así que fijate cuál usa.', 'Ver el Galaxy Watch8', '/precio/smartwatch-samsung-galaxy-watch8-40-mm-bluetooth-resistente-al-mla53596432'),
      producto('Auriculares JBL Tune 730BT', 'Inalámbricos, para la radio, el partido o la música mientras trabaja en el taller.', 'Ver los JBL Tune 730BT', '/precio/auriculares-inalambricos-bluetooth-negros-jbl-tune-730bt-mla63948159'),
    ],
    cta: { href: '/mejores/regalos-de-navidad?utm_source=blog', titulo: '¿Todavía no te decidís?', boton: 'Ver más ideas de regalos de Navidad 🎄' },
    faq: [
      { q: '¿Qué le regalo si ya tiene herramientas?', a: 'Algo de otra parte de su tiempo libre: una parrilla si hace asado, o un reloj o auriculares si sale a caminar o escucha música.' },
      { q: '¿Qué reviso antes de comprar una herramienta a batería?', a: 'Qué incluye la publicación (baterías, cargador, caja), el voltaje y la garantía.' },
      { q: '¿Cómo me aseguro de que llegue antes de Navidad?', a: 'Mirá la fecha de entrega que muestra la publicación para tu dirección antes de pagar.' },
    ],
  },
  {
    slug: 'regalos-tecnologicos-grandes-navidad',
    titulo: 'Regalos tecnológicos grandes: consolas, TV, celulares y aires',
    seoTitulo: 'Regalo tecnológico caro para Navidad 2026',
    seoDescripcion:
      'Nintendo Switch 2, PS5, Smart TV, celulares, aire acondicionado y notebook: 8 regalos grandes y qué mirar antes de elegir cada uno.',
    descripcion: 'Ocho regalos tecnológicos para hacer entre varios y qué chequear en cada uno antes de comprar.',
    pregunta: '¿Qué regalo tecnológico grande conviene hacer en Navidad?',
    tabla: {
      titulo: 'Regalo tecnológico caro: cuál según la persona',
      columnas: ['Regalo', 'Para quién', 'Mirá antes'],
      filas: [
        ['Notebook', 'Estudia o trabaja', 'RAM, SSD y peso'],
        ['Smart TV', 'La casa entera', 'Distancia al sillón y medidas'],
        ['Celular', 'Saca fotos y usa todo el día', 'Memoria y si usa iPhone o Android'],
        ['Consola', 'Juega', 'Qué consola tienen sus amigos'],
        ['Aire acondicionado', 'Sufre el calor', 'Frigorías e instalación'],
      ],
    },
    respuestaCorta:
      'Depende de quién lo recibe: consola si juega, Smart TV para el living, celular si saca muchas fotos, aire para el calor o notebook para estudiar y jugar. Antes de comprar, mirá compatibilidad, medidas e instalación.',
    secciones: [
      producto('Consolas: Nintendo Switch 2 con Mario Kart World', 'Trae Mario Kart World para descargar y un código de 3 meses de Nintendo Switch Online. Sirve en la tele y también como portátil.', 'Ver la Switch 2', '/precio/consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025'),
      producto('PlayStation 5 Slim 1 TB Standard', 'La versión Standard tiene lectora de discos, así que se pueden prestar y regalar juegos físicos.', 'Ver la PS5 Slim', '/precio/sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777'),
      producto('Televisores: Samsung 70" Crystal UHD U8000H 4K', 'Pantalla grande para el living y las juntadas. Como referencia, va bien si el sillón está a unos 2,5 metros o más.', 'Ver el Samsung de 70"', '/precio/70-crystal-uhd-u8000h-4k-samsung-vision-ai-smart-mla77324738'),
      producto('LG QNED 55" 4K', 'Un tamaño que entra en la mayoría de los livings y en un dormitorio amplio.', 'Ver el LG QNED', '/precio/televisor-lg-qned-ai-55-pulgadas-smart-4k-55qned82asg-mla51226992'),
      producto('Celulares: iPhone 17 256 GB', 'Con 256 GB hay lugar de sobra para fotos y videos. Para quien ya usa Apple.', 'Ver el iPhone 17', '/precio/apple-iphone-17-256-gb-negro-distribuidor-autorizado-mla1055308917'),
      producto('Samsung Galaxy S26 Ultra 512 GB', 'El tope de la línea S de Samsung, con 12 GB de RAM y mucho espacio. Para quien saca muchas fotos.', 'Ver el S26 Ultra', '/precio/samsung-galaxy-s26-ultra-512-gb-12-gb-camara-mla65503975'),
      producto('Aire acondicionado: split inverter Philco frío/calor 3750 W (PHIN37HA2AN)', '3225 frigorías, pensado para ambientes de unos 25 a 30 m². Al ser inverter regula la potencia y sirve todo el año. Sumá la instalación al presupuesto.', 'Comparar aires acondicionados', '/mejores/mejores-aires-acondicionados'),
      producto('Notebook: ASUS TUF Gaming A15 con RTX 3050 y 16 GB', 'Para estudiar o trabajar de día y jugar a la noche, con placa de video dedicada.', 'Ver la TUF A15', '/precio/notebook-asus-gamer-tuf-gaming-a15-rtx-3050-16gb-mla68728717'),
    ],
    cta: { href: '/mejores/regalos-de-navidad?utm_source=blog', titulo: 'Más opciones por presupuesto', boton: 'Ver regalos de Navidad 🎄' },
    faq: [
      { q: '¿Qué tengo que medir antes de regalar un televisor?', a: 'El ancho del mueble o la pared y la distancia desde el sillón. Compará con las medidas que informa la publicación.' },
      { q: '¿El aire acondicionado incluye la instalación?', a: 'No lo des por hecho: confirmalo en la publicación y, si no la incluye, sumá un instalador al presupuesto.' },
      { q: '¿Qué reviso antes de regalar una consola o un celular?', a: 'Que sea compatible con lo que la persona ya usa, qué trae la caja, la garantía y la reputación del vendedor.' },
      { q: '¿Qué regalo tecnológico caro sirve para varios?', a: 'Un Smart TV o una consola: los usa toda la casa y se pueden hacer entre varios.' },
      { q: '¿Cuándo comprarlo para que llegue antes de Navidad?', a: 'Con tiempo: la fecha de entrega que vale es la que muestra la publicación para tu código postal.' },
    ],
  },
  {
    slug: 'regalos-de-verano-piletas-aires-ventiladores',
    titulo: 'Regalos para el verano: piletas, aires, ventiladores y heladera portátil',
    seoTitulo: 'Regalos para el verano: piletas, aires y ventiladores',
    seoDescripcion:
      'Ideas de regalo contra el calor: piletas, aire acondicionado, ventiladores y heladera portátil. Qué medir antes de comprar.',
    descripcion: 'Piletas, aires, ventiladores y heladera portátil para regalar en diciembre, con lo que hay que medir antes.',
    pregunta: '¿Qué regalar en verano?',
    respuestaCorta:
      'Algo que baje la temperatura: pileta, aire acondicionado, ventilador o heladera portátil. Antes de elegir, mirá cuánto espacio hay y qué aguanta la instalación eléctrica.',
    secciones: [
      producto('Piletas: Pelopincho estructural 16.000 litros (PXLRC16)', 'Para el patio grande y toda la familia adentro. Necesita piso nivelado y sumar filtro y productos para el agua si no los tenés.', 'Ver la Pelopincho 16.000 L', '/precio/pileta-estructural-pelopincho-pxlrc16-16000-litros-mla22099002'),
      producto('Avenli estructural redonda 360 x 76 cm', '6125 litros, un punto medio para patios más chicos.', 'Comparar piletas', '/mejores/mejores-piletas'),
      producto('Aires acondicionados: Philco de ventana 5130 W', 'Mucha potencia para ambientes grandes, sin unidad exterior aparte. Necesita un hueco en la pared o ventana acorde.', 'Ver el Philco de ventana', '/precio/aire-acondicionado-philco-ventana-5130w-mla15236640'),
      producto('Split TCL Elite frío/calor 2650 W', '2280 frigorías, como referencia, para un dormitorio de hasta unos 20 m². Sumá la instalación al presupuesto.', 'Comparar aires acondicionados', '/mejores/mejores-aires-acondicionados'),
      producto('Ventiladores: Liliana industrial 28" de pie y pared (VPI28)', 'Tres velocidades y mucho caudal para galería, quincho o taller. Para dormir, mejor uno más chico.', 'Comparar ventiladores', '/mejores/mejores-ventiladores'),
      producto('Ventilador de techo Liliana VTHB114', 'Cuatro palas de metal y no ocupa lugar en el piso. Revisá que haya altura suficiente.', 'Comparar ventiladores', '/mejores/mejores-ventiladores'),
      producto('Heladera portátil: conservadora termoeléctrica Black+Decker 33 litros', 'Enfría sin hielo mientras está enchufada, a 220V en casa o 12V en el auto. Va para el camping, la ruta o el quincho.', 'Ver la conservadora', '/precio/heladera-conservadora-black-decker-termoelectrica-portatil-33-litros-frio-mla33998382'),
    ],
    cta: { href: '/verano?utm_source=blog', titulo: 'Todo lo de la temporada', boton: 'Ver la página de verano ☀️' },
    faq: [
      { q: '¿Qué necesito además de la pileta?', a: 'Un piso nivelado y, si no vienen incluidos, filtro y productos para cuidar el agua.' },
      { q: '¿Aire acondicionado o ventilador?', a: 'El aire baja la temperatura del ambiente y necesita una instalación eléctrica adecuada. El ventilador mueve el aire, consume menos y se usa enseguida.' },
      { q: '¿La conservadora termoeléctrica enfría sin electricidad?', a: 'No: enfría mientras está enchufada, en casa o en el auto.' },
    ],
  },
]

export const FECHAS_GUIAS_REGALOS_0712: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_REGALOS_0712.map(g => [g.slug, { publicada: '2026-12-07', modificada: '2026-12-07' }]),
)
