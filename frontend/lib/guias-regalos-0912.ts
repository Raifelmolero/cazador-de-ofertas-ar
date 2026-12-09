// Guías de regalo del 9/12/2026: los públicos y presupuestos que faltaban. Sin precios por producto:
// cada uno enlaza a su ficha, donde se confirma el precio del día.
import type { Guia } from './guias'

const producto = (h: string, porQue: string, texto: string, slug: string) => ({
  h,
  p: [porQue, 'Precio: se confirma en la web hoy.'],
  link: { href: `/precio/${slug}?utm_source=blog`, texto },
})

export const GUIAS_REGALOS_0912: Guia[] = [
  {
    slug: 'regalos-para-tu-pareja-navidad-2026',
    titulo: "Regalos para tu pareja en Navidad 2026",
    seoTitulo: "Regalos para tu pareja en Navidad 2026",
    seoDescripcion: "Ideas para regalarle a tu pareja en Navidad: reloj, auriculares, cafetera, reposeras y bicicleta. Cómo elegir según lo que hacen juntos.",
    descripcion: "Seis ideas para tu pareja según lo que le gusta hacer, solo o de a dos.",
    pregunta: "¿Qué le regalo a mi pareja en Navidad?",
    respuestaCorta: "Mirá qué usa todos los días o qué quieren hacer juntos este verano: café a la mañana, salir en bici o quedarse en el patio.",
    secciones: [
      producto("Para el que mide todo: Huawei Watch GT 7 de 41 mm", "Reloj con GPS y NFC, para Android y iPhone.", "Ver el reloj", 'smartwatch-huawei-watch-gt-7-de-41-mm-con-mla77845794'),
      producto("Auriculares Anker Soundcore Liberty 5 Pro", "Inalámbricos, para el viaje al trabajo o para entrenar.", "Ver los auriculares", 'auriculares-inalambricos-bluetooth-anker-soundcore-liberty-5-pro-record-mla74779873'),
      producto("Auriculares Huawei FreeBuds Pro 5", "Con cancelación de ruido, para quien trabaja o estudia con ruido alrededor.", "Ver los FreeBuds", 'auriculares-inalambricos-huawei-freebuds-pro-5-bluetooth-cancelacion-de-mla64531692'),
      producto("Para el café de la mañana: cafetera espresso Gadnic de 20 bar", "Tiene panel táctil y vaporizador para la leche. Medí el lugar en la mesada.", "Ver la cafetera", 'cafetera-espresso-gadnic-20-bar-panel-tactil-vaporizador-de-mla60283322'),
      producto("Para el patio, de a dos: set de dos reposeras de aluminio", "Vienen de a par, para jardín o al lado de la pileta.", "Ver las reposeras", 'reposera-camastro-aluminio-jardin-exterior-pileta-set-x2-gris-mlau6119300146'),
      producto("Bicicleta Overtech R29 de 21 velocidades", "Para salir a pedalear juntos. Revisá el talle del cuadro según la altura.", "Ver la bicicleta", 'bicicleta-mtb-overtech-r29-q5-21v-freno-a-disco-mla47793067'),
    ],
    cta: { href: '/mejores/regalos-de-navidad?utm_source=blog', titulo: '¿Todavía no te decidís?', boton: 'Ver más ideas de regalos de Navidad 🎄' },
    faq: [
      { q: "¿Qué hago si no sé qué le gusta?", a: "Elegí algo que use seguido y que se pueda cambiar: revisá las condiciones de devolución de la publicación." },
      { q: "¿Qué reviso antes de regalar un reloj o auriculares?", a: "Que funcione con su celular y qué trae la caja." },
      { q: "¿Cómo me aseguro de que llegue antes de Navidad?", a: "Mirá la fecha de entrega que muestra la publicación para tu dirección antes de pagar." },
    ],
  },
  {
    slug: 'regalos-para-abuelos-navidad-2026',
    titulo: "Regalos para abuelos en Navidad 2026",
    seoTitulo: "Regalos para abuelos en Navidad 2026",
    seoDescripcion: "Regalos útiles para abuelos: ventilador con control remoto, reposera, tele, licuadora, aspiradora y cafetera. Qué mirar antes de elegir.",
    descripcion: "Siete regalos para que los abuelos estén más cómodos en casa este verano.",
    pregunta: "¿Qué regalarles a los abuelos en Navidad?",
    respuestaCorta: "Algo que les haga más fácil el día: que refresque, que sea simple de usar y que no pese demasiado.",
    secciones: [
      producto("Para no levantarse: ventilador de pie Liliana VPD20MR", "Tiene control remoto y pantalla digital.", "Ver el ventilador", 'ventilador-de-pie-digital-liliana-vpd20mr-20-control-remoto-mla79585991'),
      producto("Ventilador de pie Liliana VPC18M silencioso", "Tres velocidades y oscila, para el dormitorio.", "Ver el ventilador silencioso", 'ventilador-de-pie-liliana-vpc18m-silencioso-con-3-velocidades-mla16160573'),
      producto("Reposera plegable con respaldo regulable", "Se pliega y se guarda; el respaldo se acomoda.", "Ver la reposera", 'reposera-tumbona-plegable-respaldo-regulable-almohadon-ber55487-negro-mla63777512'),
      producto("Smart TV TCL de 32 pulgadas", "Un tamaño cómodo para el dormitorio o la cocina.", "Ver el televisor", 'smart-tv-32-tcl-full-hd-qled-32s5k-mla49197371'),
      producto("Licuadora Liliana Digimix AL701", "Para los licuados de verano, con display.", "Ver la licuadora", 'licuadora-liliana-digimix-al701-1800-w-1-8-l-mla72901593'),
      producto("Aspiradora ciclónica Gadnic 2000 W", "Con filtro lavable. Fijate el peso si la van a mover por toda la casa.", "Ver la aspiradora", 'aspiradora-ciclonica-gadnic-2000w-regulador-de-potencia-filtro-lavable-mla57666566'),
      producto("Cafetera expreso automática Suono", "Con espumador de leche, para los que reciben visitas.", "Ver la cafetera", 'cafetera-digital-expresso-automatica-suono-con-espumador-de-leche-mla64543386'),
    ],
    cta: { href: '/mejores/regalos-de-navidad?utm_source=blog', titulo: '¿Todavía no te decidís?', boton: 'Ver más ideas de regalos de Navidad 🎄' },
    faq: [
      { q: "¿Qué conviene si les cuesta la tecnología?", a: "Algo con pocos botones. Si regalás una tele, dejásela instalada y con las aplicaciones listas." },
      { q: "¿Qué mido antes de comprar?", a: "El lugar donde va a ir y el enchufe más cercano." },
      { q: "¿Cómo me aseguro de que llegue antes de Navidad?", a: "Mirá la fecha de entrega que muestra la publicación para tu dirección antes de pagar." },
    ],
  },
  {
    slug: 'regalos-para-el-que-tiene-todo-navidad-2026',
    titulo: "Regalos para el que tiene todo: Navidad 2026",
    seoTitulo: "Qué regalar al que ya tiene todo",
    seoDescripcion: "Ideas de Navidad para quien ya tiene todo: proyector, freidora de doble zona, auriculares para dormir, reposera gravedad cero y más.",
    descripcion: "Seis regalos menos obvios para alguien difícil de sorprender.",
    pregunta: "¿Qué le regalo a alguien que ya tiene todo?",
    respuestaCorta: "Buscá algo que no se compraría solo: una experiencia en casa, como cine en el patio, o una versión más cómoda de algo que ya usa.",
    secciones: [
      producto("Cine en el patio: proyector Magcubic HY350MAX", "Con Android, para poner películas en una pared o una tela.", "Ver el proyector", 'magcubic-proyector-hd-4k-hy350max-android-proyector-corriente-domestica-mla79642708'),
      producto("Auriculares para dormir Anker Soundcore Sleep A30", "Pensados para la cama, con ruido blanco y cancelación.", "Ver los auriculares", 'auriculares-para-dormir-anker-soundcore-sleep-a30-ruido-blanco-mla62830457'),
      producto("Auriculares abiertos Huawei FreeClip 2", "Se enganchan en la oreja sin tapar el oído.", "Ver los FreeClip", 'auriculares-inalambricos-huawei-freeclip-2-negros-open-ear-con-mla64237214'),
      producto("Freidora de aire de doble zona Ditron 28 L", "Cocina dos cosas a la vez.", "Ver la freidora", 'horno-freidora-de-aire-doble-zona-28l-1800w-led-mla65951287'),
      producto("Reposera gravedad cero reforzada", "Plegable y reclinable, para la siesta afuera.", "Ver la reposera", 'reposera-gravedad-cero-acolchada-reforzada-150-kg-plegable-reclinable-mla86948096'),
      producto("Para toda la familia: pileta Bestway de 14.970 litros con bomba", "Un regalo para hacer entre varios. Necesita piso nivelado y lugar.", "Ver la pileta", 'pileta-estructural-redonda-con-bomba-14970-lts-bestway-56488-mla17749299'),
    ],
    cta: { href: '/mejores/regalos-de-navidad?utm_source=blog', titulo: '¿Todavía no te decidís?', boton: 'Ver más ideas de regalos de Navidad 🎄' },
    faq: [
      { q: "¿Conviene un regalo entre varios?", a: "Sí, si es algo grande: se elige mejor uno bueno que varios que no se usan." },
      { q: "¿Qué reviso en un proyector?", a: "El brillo que declara la publicación: se ve mejor con el ambiente oscuro." },
      { q: "¿Cómo me aseguro de que llegue antes de Navidad?", a: "Mirá la fecha de entrega que muestra la publicación para tu dirección antes de pagar." },
    ],
  },
  {
    slug: 'regalos-de-navidad-hasta-50000-pesos',
    titulo: "Regalos de Navidad hasta 50.000 pesos: ideas 2026",
    seoTitulo: "Regalos de Navidad hasta 50.000 pesos",
    seoDescripcion: "Regalos de Navidad hasta 50.000 pesos: micrófono, teclado y mouse, ventiladores, mochila y adaptador USB. Confirmá el precio del día.",
    descripcion: "Seis ideas que al 9 de diciembre costaban menos de 50.000 pesos.",
    pregunta: "¿Qué regalar en Navidad con hasta 50.000 pesos?",
    respuestaCorta: "Cosas chicas que se usan seguido. Estas costaban menos de 50.000 pesos cuando armamos la lista, el 9 de diciembre: confirmalo en la publicación.",
    secciones: [
      producto("Micrófono corbatero inalámbrico doble", "Para quien graba videos con el celular.", "Ver el micrófono", 'microfono-inalambrico-corbatero-doble-bagatti-dk9-r-usb-c-mla80617830'),
      producto("Combo de teclado y mouse Bluetooth", "Para estudiar o trabajar desde la tablet o la notebook.", "Ver el combo", 'combo-teclado-y-mouse-bluetooth-color-negro-apto-celular-mla37044336'),
      producto("Mochila carry on para notebook", "Para el que viaja en el verano. Compará las medidas con las que pide la aerolínea.", "Ver la mochila", 'mochila-viaje-carry-on-avion-porta-notebook-waggs-negro-mla43803009'),
      producto("Turbo ventilador de pie de 16 pulgadas", "Para un cuarto chico.", "Ver el turbo ventilador", 'turbo-ventilador-de-pie-hamer-s-international-turbox-40-mla29340358'),
      producto("Ventilador 3 en 1 de 10 pulgadas", "Sirve de pie, de pared o de piso.", "Ver el ventilador 3 en 1", 'ventilador-3-en-1-pie-pared-piso-10-pulgadas-mla26986040'),
      producto("Adaptador USB-C 8 en 1", "Suma puertos a una notebook que tiene pocos.", "Ver el adaptador", 'adaptador-usb-c-hub-8-1-hdmi-4k-ethernet-mla66621647'),
    ],
    cta: { href: '/mejores/regalos-de-navidad?utm_source=blog', titulo: '¿Todavía no te decidís?', boton: 'Ver más ideas de regalos de Navidad 🎄' },
    faq: [
      { q: "¿El envío entra en el presupuesto?", a: "Depende de tu dirección: miralo en la publicación antes de pagar." },
      { q: "¿Los precios pueden cambiar?", a: "Sí, cambian en el día. El que vale es el de la publicación." },
      { q: "¿Cómo me aseguro de que llegue antes de Navidad?", a: "Mirá la fecha de entrega que muestra la publicación para tu dirección antes de pagar." },
    ],
  },
  {
    slug: 'regalos-de-navidad-hasta-300000-pesos',
    titulo: "Regalos de Navidad hasta 300.000 pesos: ideas 2026",
    seoTitulo: "Regalos de Navidad hasta 300.000 pesos",
    seoDescripcion: "Regalos de Navidad hasta 300.000 pesos: bicicleta, colchón, freidora, monitor, ventilador, aspiradora e hidrolavadora.",
    descripcion: "Siete regalos que al 9 de diciembre costaban menos de 300.000 pesos.",
    pregunta: "¿Qué regalar en Navidad con hasta 300.000 pesos?",
    respuestaCorta: "Da para una bicicleta, un colchón o un electrodoméstico. Estos costaban menos de 300.000 pesos el 9 de diciembre: confirmalo en la publicación.",
    secciones: [
      producto("Bicicleta Overtech R29 de 21 velocidades", "Con freno a disco. Revisá el talle según la altura.", "Ver la bicicleta", 'bicicleta-mtb-overtech-r29-q5-21v-freno-a-disco-mla47793067'),
      producto("Colchón en caja Sueño Dorado de plaza y media", "Llega enrollado. Medí la cama antes.", "Ver el colchón", 'colchon-en-caja-sueno-dorado-box-black-1-plaza-mla79373859'),
      producto("Freidora de aire de doble zona Ditron 28 L", "Cocina dos cosas a la vez.", "Ver la freidora", 'horno-freidora-de-aire-doble-zona-28l-1800w-led-mla65951287'),
      producto("Monitor gamer Samsung de 27 pulgadas", "Full HD y 100 Hz, para jugar o trabajar.", "Ver el monitor", 'monitor-gamer-27-samsung-full-hd-ips-100hz-ls27d300galx-mla50907992'),
      producto("Ventilador de pie Peabody de 20 pulgadas", "Paletas de metal, para ambientes grandes.", "Ver el ventilador", 'ventilador-de-pie-peabody-pe-vp350-20-3-paletas-mla13547648'),
      producto("Aspiradora vertical inalámbrica", "Para pasadas rápidas sin cable.", "Ver la aspiradora", 'aspiradora-vertical-inalambrica-potente-18kpa-de-mano-recargable-luz-mla63541816'),
      producto("Hidrolavadora eléctrica Suono 135 bar", "Para el auto, la vereda y el patio.", "Ver la hidrolavadora", 'hidrolavadora-electrica-alta-presion-suono-135bar-1600w-1950psi-50hz-mla81042859'),
    ],
    cta: { href: '/mejores/regalos-de-navidad?utm_source=blog', titulo: '¿Todavía no te decidís?', boton: 'Ver más ideas de regalos de Navidad 🎄' },
    faq: [
      { q: "¿Conviene un regalo grande o dos chicos?", a: "Si sabés qué necesita, uno grande." },
      { q: "¿Los precios pueden cambiar?", a: "Sí, cambian en el día. El que vale es el de la publicación." },
      { q: "¿Cómo me aseguro de que llegue antes de Navidad?", a: "Mirá la fecha de entrega que muestra la publicación para tu dirección antes de pagar." },
    ],
  },
]

export const FECHAS_GUIAS_REGALOS_0912: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_REGALOS_0912.map(g => [g.slug, { publicada: '2026-12-09', modificada: '2026-12-09' }]),
)
