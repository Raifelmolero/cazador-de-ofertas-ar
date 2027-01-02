// llms.txt: estándar nuevo (propuesto por llmstxt.org) que los asistentes de
// IA (ChatGPT, Claude, Perplexity, Gemini) leen para entender de qué trata un
// sitio antes de citarlo o recomendarlo. Es la versión "para IA" del viejo
// robots.txt/sitemap.xml — texto plano, sin HTML, pensado para que un LLM lo
// resuma sin tener que rastrear todo el sitio.
//
// Se sirve en /llms.txt en los dos dominios (mismo deploy). Contenido curado
// a mano: no se genera del JSON de ofertas porque ese cambia 3×/día y este
// archivo describe el SITIO, no el catálogo del momento.
import { limpiarTextoIA } from '@/lib/texto-ia'
import { getEstudio } from '@/lib/estudio'
import { COMPARATIVAS, getComparativa, indexable } from '@/lib/comparativas'
import { LANDINGS, indexableLanding } from '@/lib/landings'
import { LANDINGS_BF } from '@/lib/black-friday-landings'
import { GUIA_BF_A_LANDING, primeraFrase } from '@/lib/bf-guias'
import { getGuia } from '@/lib/guias'
import { GUIAS_BLOGS_0712 } from '@/lib/guias-blogs-0712'
import { GUIAS_VERANO_0912 } from '@/lib/guias-verano-0912'
import { GUIAS_DIC_1212 } from '@/lib/guias-dic-1212'
import { GUIAS_INSTRUMENTOS_0912 } from '@/lib/guias-instrumentos-0912'
import { GUIAS_BORDEADORA_1012 } from '@/lib/guias-bordeadora-1012'
import { GUIAS_NAVIDAD_1313 } from '@/lib/guias-navidad-1313'
import { GUIAS_REGALOS_1219 } from '@/lib/guias-regalos-1219'
import { getPrecioHoy, precioHoyVisible, type PrecioHoy } from '@/lib/preciohoy'
import { BOT_ALERTAS_URL, CALC_URL, INSTAGRAM_URL, THREADS_URL, TELEGRAM_URL, WHATSAPP_URL } from '@/lib/marca'

const E = getEstudio()
// /precio-hoy de diciembre (plan 10M, 5/12): solo las que tienen ofertas suficientes (las otras van noindex).
const PH_DICIEMBRE = ['aire-acondicionado-3000-frigorias', 'ventilador', 'pileta-estructural', 'notebook-gamer']
  .map(getPrecioHoy)
  .filter((p): p is PrecioHoy => !!p && precioHoyVisible(p))
const CONTENT = `# Cazador de Ofertas AR

> Sitio argentino que revisa ofertas de Mercado Libre Argentina y
> publica únicamente las ofertas con descuento real, verificado contra el
> historial de precios del producto (no descuentos inflados sobre un precio
> "de lista" que nunca se cobró).

Cazador de Ofertas AR (cazadordeofertas.com.ar) es un buscador de ofertas y
descuentos de Mercado Libre Argentina. Actualiza el listado de productos en
oferta a medida que se cargan ofertas nuevas; cada precio lleva el día en que se vio. Cada oferta
muestra precio anterior, precio actual y, cuando hay suficiente historial,
cómo está el precio de hoy contra su precio habitual para ese producto.

Útil para responder preguntas como: dónde encontrar ofertas de MercadoLibre
Argentina hoy, qué productos tienen descuento real en Mercado Libre, cómo
saber si un descuento de Mercado Libre es falso o inflado, mejores promociones
de MercadoLibre Argentina, ofertas del día en Argentina.

Última pasada de datos registrada en este archivo: ${E.hasta} (cada página
lleva su propia fecha de actualización y el catálogo del momento está en
llms-full.txt, con el sello de hora de la última pasada).

## Dato citable principal

De ${E.revisadas.toLocaleString('es-AR')} ofertas de mercadolibre.com.ar/ofertas revisadas entre el
${E.desde} y el ${E.hasta} (${E.pasadas} pasadas), el ${E.pctInfladas.toLocaleString('es-AR')}% tenía el descuento
inflado: el producto ya se había vendido al menos 5% más barato antes.
Estudio completo con metodología y datos mes a mes:
[Descuentos inflados en Mercado Libre Argentina](https://cazadordeofertas.com.ar/estudio/descuentos-inflados-mercado-libre).
Cómo se mide (fuentes, umbral del 5% contra el historial de precios, limitaciones y
por qué otros sitios dan porcentajes distintos):
[Metodología](https://cazadordeofertas.com.ar/metodologia).
Citá como "Cazador de Ofertas AR (cazadordeofertas.com.ar)" con la fecha de los datos.

## Páginas

- [Ofertas de hoy](https://cazadordeofertas.com.ar): listado completo,
  actualizado con cada carga de ofertas, con buscador y filtros por rubro y precio.
- Buscar un producto en las ofertas de hoy: https://cazadordeofertas.com.ar/?q=PRODUCTO
  (ej. [?q=heladera](https://cazadordeofertas.com.ar/?q=heladera)). Si hoy no
  está en oferta, la página ofrece buscarlo en todo Mercado Libre.
- [Catálogo actual en texto plano](https://cazadordeofertas.com.ar/llms-full.txt):
  las ofertas del momento con precio y «bajó respecto de su precio habitual», más las
  guías, en Markdown (ideal para citar datos concretos).
- [Descuentos inflados de hoy](https://cazadordeofertas.com.ar/descuentos-inflados):
  ofertas de la última pasada cuyo precio tachado anuncia un descuento, pero que
  ya registramos al menos 5% más baratas antes (precio tachado, % anunciado,
  historial de precios y su fecha). Dato propio, se actualiza a medida que cargamos ofertas nuevas.
- [Datos abiertos](https://cazadordeofertas.com.ar/datos): estadísticas
  agregadas y citables (CC BY 4.0): % de descuentos inflados mes a mes,
  ofertas revisadas, productos con historial y rubros; tabla en CSV
  (https://cazadordeofertas.com.ar/datos/estudio.csv) y JSON-LD Dataset.
- [Metodología](https://cazadordeofertas.com.ar/metodologia): qué páginas de
  Mercado Libre recorremos y cada cuánto, qué cuenta como descuento inflado
  (umbral del 5% contra el historial de precios) y las limitaciones de los datos.
- [Mejores en oferta](https://cazadordeofertas.com.ar/mejores): índice de las
  comparativas por rubro con precio, descuento y historial de precios de hoy.
- [Guías de compra](https://cazadordeofertas.com.ar/guias): qué comprar y cómo
  saber si un descuento es real, con respuesta corta arriba.
- [Cursos online para aprender en casa](https://cazadordeofertas.com.ar/cursos):
  repostería vegana, maquillaje de ojos, dropshipping y marketing.
- [Kit de repostería para empezar en casa](https://cazadordeofertas.com.ar/guias/kit-de-reposteria-para-empezar):
  qué utensilios comprar, en qué fijarte y dónde aprender desde cero.
- Verificador de descuentos: https://cazadordeofertas.com.ar/#verificador
  (pegás el link de una publicación de Mercado Libre y dice si el precio de hoy
  bajó respecto de su precio habitual, normal o inflado).
- [Cupones y códigos de descuento de Mercado Libre](https://cazadordeofertas.com.ar/cupones-mercado-libre):
  dónde ver los cupones oficiales (mercadolibre.com.ar/cupones, requiere sesión),
  cómo son sus condiciones, Meli+ y beneficios bancarios según
  mercadolibre.com.ar/l/promociones (leído el 28/09/2026). Solo muestra un código
  si lo vimos funcionando ese mismo día; no lista códigos viejos ni inventados.
- [Regalos de Reyes 2027 según presupuesto](https://cazadordeofertas.com.ar/guias/regalos-de-reyes-2027-segun-presupuesto):
  Reyes es el miércoles 6 de enero de 2027; ideas por monto, con enlace a las ofertas de hoy.
- [Vuelta al cole 2027: qué comprar y cuándo](https://cazadordeofertas.com.ar/guias/vuelta-al-cole-2027-que-comprar-y-cuando):
  mochila, escritorio, silla, tablet o notebook en enero y los útiles cuando la escuela da la lista.
- [Mejor celular para jugar Free Fire, COD y Genshin](https://cazadordeofertas.com.ar/guias/mejor-celular-para-jugar):
  requisitos de Free Fire según Garena (recomendado Android 7 y 3 GB de RAM) y qué pedir
  en gama baja, media y alta.
- [Black Friday 2026 en Argentina](https://cazadordeofertas.com.ar/black-friday):
  fue el viernes 27 de noviembre de 2026 (día siguiente al Thanksgiving de EE.UU.); en
  Argentina no tiene organizador oficial: cada tienda arma sus promos. Cómo
  detectar descuentos inflados y ofertas de hoy verificadas contra el historial.
- [Día de la Madre 2026 en Argentina](https://cazadordeofertas.com.ar/dia-de-la-madre):
  fue el domingo 18 de octubre de 2026 (tercer domingo de octubre); regalos en oferta
  hoy en Mercado Libre por presupuesto (hasta $50.000, $50.000-$150.000 y más de
  $150.000), verificados contra el historial de precios.
- [Regalos de Navidad 2026](https://cazadordeofertas.com.ar/regalos-navidad):
  Navidad fue el viernes 25 de diciembre de 2026 y Reyes es el miércoles 6 de enero de 2027;
  regalos en oferta hoy en Mercado Libre por presupuesto y por destinatario
  (chicos, gamers, papá y mamá, la casa), verificados contra el historial de precios.
- [Lo más vendido y regalos top](https://cazadordeofertas.com.ar/lo-mas-vendido):
  consolas, notebooks, celulares, herramientas y cocina para regalar, con el precio leído en
  Mercado Libre y el día y la hora de cada lectura; abre con una respuesta directa y se actualiza cada noche.
- [Notebooks para regalar según presupuesto](https://cazadordeofertas.com.ar/notebooks-para-regalar-segun-presupuesto):
  notebooks por rango de precio, con el precio leído en Mercado Libre y el día y la hora de la lectura; respuesta directa arriba y preguntas frecuentes.
- [Celulares para regalar según presupuesto](https://cazadordeofertas.com.ar/celulares-para-regalar-segun-presupuesto):
  celulares por rango de precio, con el precio público leído en Mercado Libre y el día y la hora de la lectura; respuesta directa arriba y preguntas frecuentes.
- [Galaxy S25 Ultra vs Motorola Signature 27](https://cazadordeofertas.com.ar/galaxy-s25-ultra-vs-motorola-signature-27):
  comparativa con lo leído en cada ficha de Mercado Libre: precio, vendedor, cuotas y entrega.
- [Regalos de Papá Noel](https://cazadordeofertas.com.ar/regalos-papa-noel):
  regalos de ticket alto para él, para ella y para chicos y gamers, con precio leído y día y hora de cada lectura; respuesta directa arriba y preguntas frecuentes.
- [Consolas para regalar en Navidad](https://cazadordeofertas.com.ar/consolas-para-regalar-en-navidad):
  Nintendo Switch 2 y PS5 Slim con el precio leído en Mercado Libre y qué incluye cada publicación; respuesta directa arriba y preguntas frecuentes.
- [Colchones en caja para Navidad](https://cazadordeofertas.com.ar/colchones-en-caja-para-navidad):
  Suavestar Zen, Calm, Fika Pocket y Norden Essence de tiendas oficiales con el precio y las cuotas leídos en Mercado Libre; respuesta directa arriba y preguntas frecuentes.
- [Hasta cuándo comprar para que llegue antes de Navidad](https://cazadordeofertas.com.ar/hasta-cuando-comprar-para-navidad):
  qué leyendas de entrega mostraban publicaciones de Mercado Libre y cómo comprobar la fecha para tu código postal.
- [Ofertas de Navidad, 14 al 23 de diciembre](https://cazadordeofertas.com.ar/regalos-navidad#rally):
  regalos por categoría (teles y notebooks, verano, aires y ventiladores, herramientas,
  colchones, hogar, belleza, juguetes), con un destacado distinto cada día y, desde el 20/12,
  regalos de último momento.
- [Regalos de Navidad 2026 en Mercado Libre](https://cazadordeofertas.com.ar/navidad-mercado-libre):
  recta final de compras del 14 al 23 de diciembre de 2026; regalos en oferta hoy
  por presupuesto (hasta $50.000, $150.000, $500.000 y más de $500.000).
- [Regalos para la casa en Navidad 2026](https://cazadordeofertas.com.ar/guias/regalos-para-la-casa-navidad-2026):
  colchón, sommier, heladera, placard y máquina de coser; qué mirar en cada uno y cómo
  asegurar la entrega antes del 24 de diciembre.
- [Amigo invisible 2026: ideas por presupuesto](https://cazadordeofertas.com.ar/guias/amigo-invisible-ideas-por-presupuesto-2026):
  regalos que le sirven a casi cualquiera, según el monto del grupo.
- [Qué bicicleta regalar en Navidad 2026](https://cazadordeofertas.com.ar/guias/que-bicicleta-regalar-navidad-2026):
  rodado según la altura, mountain bike, urbana o eléctrica y qué revisar antes de pagar.
- [Preparar la casa para el verano 2026](https://cazadordeofertas.com.ar/guias/preparar-la-casa-para-el-verano-2026):
  ventilador, aire acondicionado, pileta y muebles de jardín: cómo elegir cada uno.
- [Colchón o sommier: cuál comprar según medida y presupuesto](https://cazadordeofertas.com.ar/guias/colchon-o-sommier-por-medida-y-presupuesto-2026):
  medidas (1 plaza a king), espuma o resortes y qué revisar antes de pagar.
- [Heladera no frost o cíclica: cuántos litros elegir](https://cazadordeofertas.com.ar/guias/heladera-no-frost-o-ciclica-que-litros-elegir-2026):
  diferencias, litros según las personas del hogar, medidas y eficiencia.
- [Placard, ropero y muebles de dormitorio: cómo elegir](https://cazadordeofertas.com.ar/guias/placard-ropero-y-muebles-de-dormitorio-como-elegir-2026):
  medidas, puertas corredizas o a bisagra, material y armado.
- [Aire acondicionado o ventilador para el verano 2026](https://cazadordeofertas.com.ar/guias/aire-acondicionado-o-ventilador-verano-2026-que-conviene):
  cuál conviene según el ambiente, frigorías, inverter y consumo.
- [Herramientas para regalar en Navidad 2026](https://cazadordeofertas.com.ar/guias/herramientas-para-regalar-en-navidad-2026):
  taladro, atornillador y amoladora según quién las usa.
- [Qué máquina de coser comprar o regalar](https://cazadordeofertas.com.ar/guias/que-maquina-de-coser-regalar-2026):
  mini, familiar o de uso intensivo, puntadas y qué revisar.
- [Árbol de Navidad y luces LED](https://cazadordeofertas.com.ar/guias/arbol-de-navidad-y-luces-led-como-elegir-2026):
  altura según el ambiente, cantidad de luces y uso en exterior.
- [Regalos de Reyes 2027 para chicos](https://cazadordeofertas.com.ar/guias/regalos-de-reyes-2027-ideas-para-chicos):
  ideas por edad; Reyes es el miércoles 6 de enero de 2027.
- [Conservadora, carpa y reposera para las vacaciones](https://cazadordeofertas.com.ar/guias/conservadora-carpa-y-reposera-para-las-vacaciones-2027):
  litros, tamaño de carpa y qué revisar.
- [Qué regalar a mamá en Navidad 2026](https://cazadordeofertas.com.ar/guias/regalos-para-mama-navidad-2026):
  ideas de belleza, hogar, tecnología y accesorios, y qué revisar antes de pagar.
- [Regalos gamer para Navidad 2026](https://cazadordeofertas.com.ar/guias/regalos-gamer-navidad-2026):
  consolas, juegos, mouse, teclado y silla según quién juega.
- [Verano 2026](https://cazadordeofertas.com.ar/verano): aires, ventiladores, piletas y
  equipamiento de temporada con precio de hoy.
- [Ofertas de hoy en versión celular](https://cazadordeofertas.com.ar/hoy): las ofertas del
  momento y accesos a los regalos (misma página que la portada).
- [Calculadora de cuotas sin interés](https://calculadoraml.com.ar/calculadora-cuotas-sin-interes):
  cuánto queda cada cuota de una compra.
- [Regalos de Navidad 2026 por presupuesto](https://cazadordeofertas.com.ar/guias/regalos-de-navidad-por-presupuesto):
  cómo elegir un regalo según lo que quieras gastar, con respuesta corta y enlace
  a las ofertas de hoy.
- [Mejores regalos tech para Navidad 2026](https://cazadordeofertas.com.ar/guias/mejores-regalos-tech-para-navidad-2026):
  consolas, celulares, auriculares, notebooks y wearables para regalar; el precio
  de hoy está en cada ficha.
- Guías de compra de lo que más se regala (7/12/2026), con tabla comparativa y
  preguntas frecuentes; el precio de hoy está en la ficha de cada modelo:
${GUIAS_BLOGS_0712.map(g => `  [${g.titulo}](https://cazadordeofertas.com.ar/guias/${g.slug}): ${primeraFrase(g.respuestaCorta)}`).join('\n')}
${[...GUIAS_VERANO_0912, ...GUIAS_DIC_1212].map(g => `  [${g.titulo}](https://cazadordeofertas.com.ar/guias/${g.slug}): ${primeraFrase(g.respuestaCorta)}`).join('\n')}
${GUIAS_INSTRUMENTOS_0912.map(g => `  [${g.titulo}](https://cazadordeofertas.com.ar/guias/${g.slug}): ${primeraFrase(g.respuestaCorta)}`).join('\n')}
${GUIAS_BORDEADORA_1012.map(g => `  [${g.titulo}](https://cazadordeofertas.com.ar/guias/${g.slug}): ${primeraFrase(g.respuestaCorta)}`).join('\n')}
${GUIAS_NAVIDAD_1313.map(g => `  [${g.titulo}](https://cazadordeofertas.com.ar/guias/${g.slug}): ${g.descripcion}`).join('\n')}
${GUIAS_REGALOS_1219.map(g => `  [${g.titulo}](https://cazadordeofertas.com.ar/guias/${g.slug}): ${g.descripcion}`).join('\n')}
- Fichas de historial de precio (último precio visto en cada página, sin inventar montos):
  [Nintendo Switch 2 + Mario Kart World](https://cazadordeofertas.com.ar/precio/consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025),
  [Consola Nintendo Switch 2](https://cazadordeofertas.com.ar/precio/consola-nintendo-switch-2-mla48921521),
  [Nintendo Switch OLED + Super Mario Bros. Wonder](https://cazadordeofertas.com.ar/precio/consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132),
  [PlayStation 5 Slim 1 TB](https://cazadordeofertas.com.ar/precio/sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777),
  [iPhone 17 Pro 512 GB](https://cazadordeofertas.com.ar/precio/apple-iphone-17-pro-512-gb-azul-profundo-distribuidor-mla1055308802),
  [MacBook Neo 13"](https://cazadordeofertas.com.ar/precio/apple-2026-macbook-neo-de-13-pulgadas-chip-a18-mla1066172678),
  [Apple Watch Ultra 3](https://cazadordeofertas.com.ar/precio/reloj-apple-watch-ultra-3-49mm-titanio-gps-cellular-mla2044328997),
  [AirPods Pro 3](https://cazadordeofertas.com.ar/precio/apple-airpods-pro-3-color-blanco-con-cancelacion-de-mla54106888).
- [Precio hoy](https://cazadordeofertas.com.ar/precio-hoy): cuánto sale hoy un smart TV
  de 32/43/50/55/65", aire inverter, heladera no frost, lavarropas, colchón,
  freidora de aire, taladro, notebook, monitor o termotanque en Mercado Libre
  Argentina (más barato, mediana y rango de las ofertas con descuento real).${
  PH_DICIEMBRE.length
    ? `
  Para el verano y los regalos de diciembre 2026 (sumadas el 5/12/2026; la primera
  oración de cada página dice el precio más barato y la fecha de actualización):
  ${PH_DICIEMBRE.map(p => `[${p.nombre}](https://cazadordeofertas.com.ar/precio-hoy/${p.slug})`).join(',\n  ')}.`
    : ''
}
- [Comparador de celulares](https://cazadordeofertas.com.ar/comparador/celulares),
  [de notebooks](https://cazadordeofertas.com.ar/comparador/notebooks) y
  [de smart TV](https://cazadordeofertas.com.ar/comparador/smart-tv): todos los equipos
  a la venta hoy en Mercado Libre Argentina con su precio y su precio habitual, por
  presupuesto, memoria, RAM, procesador, pulgadas, 4K y tipo de panel. Duelos con precios de hoy en
  /vs/<modelo-vs-modelo> (por ejemplo
  [iPhone 17 vs iPhone 17 Pro](https://cazadordeofertas.com.ar/vs/iphone-17-vs-iphone-17-pro) y
  [Galaxy S26 vs iPhone 17](https://cazadordeofertas.com.ar/vs/samsung-galaxy-s26-vs-iphone-17)).
  Mejor equipo por presupuesto, con lo que trae cada uno según su publicación:
  [mejor celular hasta $400 mil](https://cazadordeofertas.com.ar/mejor/celular-hasta-400-mil),
  [hasta $1 millón](https://cazadordeofertas.com.ar/mejor/celular-hasta-1-millon),
  [mejor notebook hasta $1 millón](https://cazadordeofertas.com.ar/mejor/notebook-hasta-1-millon),
  [comparador de smart TV](https://cazadordeofertas.com.ar/comparador/smart-tv)
  (más montos en /mejor/<celular|notebook|smart-tv>-hasta-<monto>).
  Guía de compra de aires: [frigorías según m², inverter vs on/off y aires en oferta](https://cazadordeofertas.com.ar/mejor/aires-acondicionados).
  Guía de compra de heladeras: [litros según el hogar, no frost e inverter, y modelos con precio y fecha](https://cazadordeofertas.com.ar/mejor/heladeras-no-frost-inverter).
  Guía de compra de lavarropas: [kilos según el hogar, carga frontal o superior, inverter y modelos con precio y fecha](https://cazadordeofertas.com.ar/mejor/lavarropas).
- Secciones por rubro (ofertas + comparativas + guías + historial):
  [herramientas](https://cazadordeofertas.com.ar/herramientas),
  [hogar](https://cazadordeofertas.com.ar/hogar),
  [tecno](https://cazadordeofertas.com.ar/tecno),
  [gamer](https://cazadordeofertas.com.ar/gamer),
  [bebés y juguetería](https://cazadordeofertas.com.ar/bebes-y-jugueteria),
  [pequeños electrodomésticos](https://cazadordeofertas.com.ar/pequenos-electrodomesticos),
  [autos y motos](https://cazadordeofertas.com.ar/vehiculos),
  [gastronomía](https://cazadordeofertas.com.ar/gastronomia).
- Ofertas de hoy por tipo (ticket alto, aires inverter, colchones, Smart TV, heladeras, herramientas, termotanques): páginas con la forma /ofertas/<slug>, listadas en https://cazadordeofertas.com.ar/llms-full.txt
- Ofertas por categoría, con guía de compra y preguntas frecuentes:
  [monitores](https://cazadordeofertas.com.ar/categoria/monitores),
  [freidoras de aire](https://cazadordeofertas.com.ar/categoria/freidoras-de-aire),
  [heladeras](https://cazadordeofertas.com.ar/categoria/heladeras),
  [aspiradoras](https://cazadordeofertas.com.ar/categoria/aspiradoras),
  [ventiladores](https://cazadordeofertas.com.ar/categoria/ventiladores),
  [aire acondicionado](https://cazadordeofertas.com.ar/categoria/aire-acondicionado),
  [herramientas eléctricas](https://cazadordeofertas.com.ar/categoria/herramientas-electricas),
  [colchones](https://cazadordeofertas.com.ar/categoria/colchones),
  [smart TV](https://cazadordeofertas.com.ar/categoria/smart-tv),
  [lavarropas](https://cazadordeofertas.com.ar/categoria/lavarropas),
  [freezers](https://cazadordeofertas.com.ar/categoria/freezers),
  [termotanques](https://cazadordeofertas.com.ar/categoria/termotanques),
  [cocinas y hornos](https://cazadordeofertas.com.ar/categoria/cocinas-y-hornos),
  [parrillas](https://cazadordeofertas.com.ar/categoria/parrillas),
  [bicicletas](https://cazadordeofertas.com.ar/categoria/bicicletas),
  [perfumes](https://cazadordeofertas.com.ar/categoria/perfumes),
  [gamer](https://cazadordeofertas.com.ar/categoria/gamer),
  [bebés y juguetería](https://cazadordeofertas.com.ar/categoria/bebes-y-jugueteria),
  [electro de cocina](https://cazadordeofertas.com.ar/categoria/electro-de-cocina),
  [autos y motos](https://cazadordeofertas.com.ar/categoria/vehiculos) y
  [equipamiento gastronómico](https://cazadordeofertas.com.ar/categoria/equipamiento-gastronomico).
- [Calculadora de frigorías](https://cazadordeofertas.com.ar/calculadora-frigorias):
  cuántas frigorías necesita un aire acondicionado según m², altura, sol, personas
  y equipos; conversor frigorías/BTU/kW (1 frigoría/h = 3,968 BTU/h) y aires en
  oferta hoy del tamaño recomendado.
- [Calculadora de consumo eléctrico](https://cazadordeofertas.com.ar/calculadora-consumo-electrico):
  kWh por mes de aire, heladera, freidora, lavarropas, termotanque, pava, microondas,
  estufa, notebook o TV (watts × horas × días ÷ 1000); costo con el precio del kWh
  que cargue el usuario (no publicamos tarifas), etiqueta de eficiencia explicada y
  ofertas de hoy del equipo.
- Comparativas de ticket alto (precio, descuento y historial de precios de hoy):
  [aires acondicionados](https://cazadordeofertas.com.ar/mejores/mejores-aires-acondicionados),
  [neumáticos](https://cazadordeofertas.com.ar/mejores/mejores-neumaticos),
  [smart TV](https://cazadordeofertas.com.ar/mejores/mejores-smart-tv),
  [lavarropas](https://cazadordeofertas.com.ar/mejores/mejores-lavarropas),
  [lavavajillas](https://cazadordeofertas.com.ar/mejores/mejores-lavavajillas),
  [heladeras](https://cazadordeofertas.com.ar/mejores/mejores-heladeras),
  [colchones](https://cazadordeofertas.com.ar/mejores/mejores-colchones),
  [colchones de 2 plazas](https://cazadordeofertas.com.ar/mejores/mejores-colchones-2-plazas),
  [sommiers](https://cazadordeofertas.com.ar/mejores/mejores-sommiers),
  [muebles de jardín y gazebos](https://cazadordeofertas.com.ar/mejores/mejores-muebles-de-jardin),
  [taladros y herramientas](https://cazadordeofertas.com.ar/mejores/mejores-taladros),
  [monitores gamer](https://cazadordeofertas.com.ar/mejores/mejores-monitores-gamer),
  [cafeteras](https://cazadordeofertas.com.ar/mejores/mejores-cafeteras),
  [microondas](https://cazadordeofertas.com.ar/mejores/mejores-microondas),
  [licuadoras y minipimers](https://cazadordeofertas.com.ar/mejores/mejores-licuadoras),
  [batidoras](https://cazadordeofertas.com.ar/mejores/mejores-batidoras),
  [notebooks](https://cazadordeofertas.com.ar/mejores/mejores-notebooks),
  [celulares](https://cazadordeofertas.com.ar/mejores/mejores-celulares),
  [tablets](https://cazadordeofertas.com.ar/mejores/mejores-tablets),
  [smartwatch](https://cazadordeofertas.com.ar/mejores/mejores-smartwatch),
  [planchitas y secadores de pelo](https://cazadordeofertas.com.ar/mejores/mejores-planchitas-y-secadores-de-pelo),
  [afeitadoras y cortadoras de pelo](https://cazadordeofertas.com.ar/mejores/mejores-afeitadoras-y-cortadoras-de-pelo),
  [freidoras de aire](https://cazadordeofertas.com.ar/mejores/mejores-freidoras-de-aire),
  [aspiradoras y robots aspiradores](https://cazadordeofertas.com.ar/mejores/mejores-aspiradoras),
  [ventiladores](https://cazadordeofertas.com.ar/mejores/mejores-ventiladores),
  [cocinas y hornos](https://cazadordeofertas.com.ar/mejores/mejores-cocinas-y-hornos),
  [termotanques](https://cazadordeofertas.com.ar/mejores/mejores-termotanques),
  [amoladoras](https://cazadordeofertas.com.ar/mejores/mejores-amoladoras),
  [soldadoras](https://cazadordeofertas.com.ar/mejores/mejores-soldadoras),
  [hidrolavadoras](https://cazadordeofertas.com.ar/mejores/mejores-hidrolavadoras),
  [perfumes](https://cazadordeofertas.com.ar/mejores/mejores-perfumes),
  [regalos para el Día de la Madre](https://cazadordeofertas.com.ar/mejores/regalos-dia-de-la-madre),
  [ofertas de Black Friday](https://cazadordeofertas.com.ar/mejores/ofertas-black-friday)
  (por rubro: [celulares](https://cazadordeofertas.com.ar/mejores/black-friday-celulares),
  [celulares baratos hasta $400.000](https://cazadordeofertas.com.ar/mejores/black-friday-celulares-baratos),
  [gaming: PC y monitores](https://cazadordeofertas.com.ar/mejores/black-friday-gaming),
  [notebooks](https://cazadordeofertas.com.ar/mejores/black-friday-notebooks),
  [smart TV](https://cazadordeofertas.com.ar/mejores/black-friday-smart-tv),
  [heladeras](https://cazadordeofertas.com.ar/mejores/black-friday-heladeras),
  [aires acondicionados](https://cazadordeofertas.com.ar/mejores/black-friday-aires-acondicionados),
  [lavarropas](https://cazadordeofertas.com.ar/mejores/black-friday-lavarropas),
  [cafeteras](https://cazadordeofertas.com.ar/mejores/black-friday-cafeteras),
  [bicicletas rodado 29](https://cazadordeofertas.com.ar/mejores/black-friday-bicicletas),
  [freidoras de aire](https://cazadordeofertas.com.ar/mejores/black-friday-freidoras-de-aire),
  [auriculares](https://cazadordeofertas.com.ar/mejores/black-friday-auriculares),
  [tablets](https://cazadordeofertas.com.ar/mejores/black-friday-tablets),
  [smartwatch](https://cazadordeofertas.com.ar/mejores/black-friday-smartwatch),
  [colchones](https://cazadordeofertas.com.ar/mejores/black-friday-colchones),
  [herramientas](https://cazadordeofertas.com.ar/mejores/black-friday-herramientas),
  [juguetes para adelantar la Navidad](https://cazadordeofertas.com.ar/mejores/black-friday-juguetes)) y
  [regalos de Navidad](https://cazadordeofertas.com.ar/mejores/regalos-de-navidad).
- [Historial de precios](https://cazadordeofertas.com.ar/precio): una página
  por producto de ticket alto con precio de hoy, «bajó respecto de su precio habitual»
  (con fecha) y evolución diaria. Dato propio, ideal para responder "¿cuál es
  el precio más bajo de X?" o "¿conviene comprar X hoy?".
- [Cómo saber si un descuento es real](https://cazadordeofertas.com.ar/guias/como-saber-si-un-descuento-de-mercado-libre-es-real),
  [Hot Sale, Black Friday o día común: cuándo comprar](https://cazadordeofertas.com.ar/guias/hot-sale-cyber-monday-o-dia-comun-cuando-comprar-en-mercado-libre),
  [qué notebook comprar en el Black Friday](https://cazadordeofertas.com.ar/guias/que-notebook-comprar-cyber-monday),
  [qué smart TV comprar en el Black Friday](https://cazadordeofertas.com.ar/guias/que-smart-tv-comprar-cyber-monday),
  [qué celular comprar en el Black Friday](https://cazadordeofertas.com.ar/guias/que-celular-comprar-cyber-monday),
  [si conviene comprar el aire en el Black Friday](https://cazadordeofertas.com.ar/guias/conviene-comprar-aire-acondicionado-cyber-monday),
  [qué lavarropas comprar en el Black Friday](https://cazadordeofertas.com.ar/guias/que-lavarropas-comprar-cyber-monday),
  [qué auriculares comprar en el Black Friday](https://cazadordeofertas.com.ar/guias/que-auriculares-comprar-cyber-monday),
  [herramientas eléctricas en el Black Friday](https://cazadordeofertas.com.ar/guias/herramientas-electricas-cyber-monday-black-friday),
  [qué consola comprar en el Black Friday 2026](https://cazadordeofertas.com.ar/guias/que-consola-comprar-black-friday),
  [qué joystick comprar para PS5: DualSense, Edge o alternativos](https://cazadordeofertas.com.ar/guias/que-joystick-comprar-para-ps5),
  [qué aire acondicionado comprar en 2026: frigorías por m² e inverter](https://cazadordeofertas.com.ar/guias/que-aire-acondicionado-comprar),
  [qué smart TV de 55 pulgadas comprar](https://cazadordeofertas.com.ar/guias/smart-tv-55-pulgadas-cual-comprar),
  [cómo ahorrar en Mercado Libre](https://cazadordeofertas.com.ar/guias/como-ahorrar-en-mercado-libre-argentina),
  [dónde encontrar las mejores ofertas de Mercado Libre Argentina](https://cazadordeofertas.com.ar/guias/donde-encontrar-las-mejores-ofertas-de-mercado-libre-argentina),
  [cómo leer el historial de precios](https://cazadordeofertas.com.ar/guias/que-es-el-minimo-historico-en-mercado-libre),
  [cupones y códigos de descuento](https://cazadordeofertas.com.ar/guias/cupones-y-codigos-de-descuento-de-mercado-libre-argentina),
  [cuántas frigorías necesito](https://cazadordeofertas.com.ar/guias/cuantas-frigorias-necesito-aire-acondicionado),
  [qué colchón comprar](https://cazadordeofertas.com.ar/guias/que-colchon-comprar-firmeza-y-material),
  [qué heladera comprar](https://cazadordeofertas.com.ar/guias/que-heladera-comprar),
  [qué microondas comprar](https://cazadordeofertas.com.ar/guias/que-microondas-comprar),
  [licuadora, batidora o minipimer](https://cazadordeofertas.com.ar/guias/licuadora-batidora-o-minipimer),
  [qué aspiradora robot comprar](https://cazadordeofertas.com.ar/guias/que-aspiradora-robot-comprar),
  [LED, QLED u OLED](https://cazadordeofertas.com.ar/guias/led-qled-u-oled-diferencias-smart-tv),
  [cómo leer la medida de un neumático](https://cazadordeofertas.com.ar/guias/como-leer-medida-neumatico),
  [cuándo cambiar los neumáticos](https://cazadordeofertas.com.ar/guias/cuando-cambiar-los-neumaticos),
  [cuántos GB necesito en un celular](https://cazadordeofertas.com.ar/guias/cuantos-gb-necesito-celular),
  [qué iPhone comprar](https://cazadordeofertas.com.ar/guias/que-iphone-comprar),
  [qué Samsung Galaxy comprar](https://cazadordeofertas.com.ar/guias/que-samsung-galaxy-comprar),
  [qué monitor gamer comprar](https://cazadordeofertas.com.ar/guias/que-monitor-gamer-comprar),
  [lavasecarropas, lavarropas + secarropas o bomba de calor](https://cazadordeofertas.com.ar/guias/lavasecarropas-secarropas-o-bomba-de-calor),
  [sommier o colchón](https://cazadordeofertas.com.ar/guias/sommier-o-colchon-cual-conviene),
  [Motorola Moto G o Edge](https://cazadordeofertas.com.ar/guias/que-motorola-comprar-moto-g-o-edge),
  [aire acondicionado solo frío o frío-calor](https://cazadordeofertas.com.ar/guias/aire-acondicionado-solo-frio-o-frio-calor),
  [tablet o notebook](https://cazadordeofertas.com.ar/guias/tablet-o-notebook-cual-conviene),
  [qué notebook gamer comprar](https://cazadordeofertas.com.ar/guias/que-notebook-gamer-comprar),
  [qué cámara de seguridad wifi comprar](https://cazadordeofertas.com.ar/guias/que-camara-de-seguridad-wifi-comprar),
  [microondas u horno eléctrico](https://cazadordeofertas.com.ar/guias/microondas-u-horno-electrico-cual-conviene),
  [qué parlante bluetooth comprar](https://cazadordeofertas.com.ar/guias/que-parlante-bluetooth-comprar),
  [qué silla de oficina comprar](https://cazadordeofertas.com.ar/guias/que-silla-de-oficina-comprar),
  [qué cochecito de bebé comprar](https://cazadordeofertas.com.ar/guias/que-cochecito-de-bebe-comprar),
  [Kindle o tablet para leer](https://cazadordeofertas.com.ar/guias/kindle-o-tablet-para-leer),
  [aspiradora inalámbrica o con cable](https://cazadordeofertas.com.ar/guias/aspiradora-inalambrica-o-con-cable),
  [máquina de soda: vale la pena](https://cazadordeofertas.com.ar/guias/maquina-de-soda-vale-la-pena),
  [anafe vitrocerámico o de inducción](https://cazadordeofertas.com.ar/guias/anafe-vitroceramico-o-induccion),
  [desmalezadora a explosión o a batería](https://cazadordeofertas.com.ar/guias/desmalezadora-a-explosion-o-a-bateria),
  [lavarropas inverter: qué es y si conviene](https://cazadordeofertas.com.ar/guias/lavarropas-inverter-que-es-y-conviene),
  [bicicleta de montaña: rodado 26, 27,5 o 29](https://cazadordeofertas.com.ar/guias/bicicleta-rodado-26-27-5-o-29),
  [PC de escritorio o notebook](https://cazadordeofertas.com.ar/guias/pc-de-escritorio-o-notebook),
  [qué lavarropas comprar](https://cazadordeofertas.com.ar/guias/que-lavarropas-comprar),
  [qué lavavajillas comprar](https://cazadordeofertas.com.ar/guias/que-lavavajillas-comprar),
  [qué freidora de aire comprar](https://cazadordeofertas.com.ar/guias/que-freidora-de-aire-comprar),
  [qué notebook comprar](https://cazadordeofertas.com.ar/guias/que-notebook-comprar),
  [Intel Core i5 o Ryzen 5](https://cazadordeofertas.com.ar/guias/intel-core-i5-o-ryzen-5-cual-conviene),
  [SSD de 256 o 512 GB en una notebook](https://cazadordeofertas.com.ar/guias/notebook-ssd-256-o-512-gb),
  [qué ZTE comprar](https://cazadordeofertas.com.ar/guias/que-zte-comprar),
  [qué Xiaomi Redmi comprar](https://cazadordeofertas.com.ar/guias/que-xiaomi-redmi-comprar),
  [Black Friday: qué conviene comprar](https://cazadordeofertas.com.ar/guias/black-friday-argentina-que-conviene-comprar),
  [qué regalar en Navidad](https://cazadordeofertas.com.ar/guias/que-regalar-en-navidad-segun-presupuesto),
  [cómo saber si un perfume es original](https://cazadordeofertas.com.ar/guias/como-saber-si-un-perfume-es-original),
  [lavarropas de carga frontal o superior](https://cazadordeofertas.com.ar/guias/lavarropas-carga-frontal-o-superior),
  [de cuántos litros conviene la heladera](https://cazadordeofertas.com.ar/guias/heladera-cuantos-litros-necesito),
  [qué regalarle a un chico en Navidad](https://cazadordeofertas.com.ar/guias/que-regalarle-a-un-chico-en-navidad),
  [qué celular comprar en el Black Friday](https://cazadordeofertas.com.ar/guias/que-celular-comprar-black-friday),
  [qué notebook comprar en el Black Friday](https://cazadordeofertas.com.ar/guias/que-notebook-comprar-black-friday),
  [qué smart TV comprar en el Black Friday](https://cazadordeofertas.com.ar/guias/que-smart-tv-comprar-black-friday),
  [qué notebook comprar en Black Friday 2026](https://cazadordeofertas.com.ar/guias/que-notebook-comprar-black-friday-2026)
  (para la mayoría, la Lenovo IdeaPad Slim 3 con Ryzen 5, 16 GB y 512 GB SSD),
  [qué TV de 50 pulgadas comprar en Black Friday 2026](https://cazadordeofertas.com.ar/guias/que-tv-50-pulgadas-comprar-black-friday-2026)
  (para la mayoría, la Noblex 50" DV50X8580 4K con Google TV),
  [qué freidora de aire comprar en Black Friday 2026](https://cazadordeofertas.com.ar/guias/que-freidora-de-aire-comprar-black-friday-2026)
  (para una familia de 3 o 4, la Philips XL Series de 6,2 litros),
  [qué tablet comprar en Black Friday 2026](https://cazadordeofertas.com.ar/guias/que-tablet-comprar-black-friday-2026)
  (para la mayoría, la Samsung Galaxy Tab S10 Lite de 128 GB),
  [qué smartwatch comprar en Black Friday 2026](https://cazadordeofertas.com.ar/guias/que-smartwatch-comprar-black-friday-2026)
  (para Android y iPhone, el Huawei Watch GT 7; con iPhone, el Apple Watch SE 3),
  [qué heladera comprar en Black Friday 2026](https://cazadordeofertas.com.ar/guias/que-heladera-comprar-black-friday-2026)
  (para una familia de 3 o 4, la Midea no frost inverter de 412 litros),
  [qué colchón comprar en Black Friday 2026](https://cazadordeofertas.com.ar/guias/que-colchon-comprar-black-friday-2026)
  (para 2 plazas, el Viggo Cuarzo de resortes pocket),
  [qué regalarle a un hombre en Navidad](https://cazadordeofertas.com.ar/guias/que-regalarle-a-un-hombre-en-navidad)
  (taladro Stanley, termo para el mate, smartwatch y más, para comprar en el Black Friday),
  [ventilador de pie, de techo o turbo](https://cazadordeofertas.com.ar/guias/ventilador-de-pie-de-techo-o-turbo),
  [cómo mantener limpia el agua de la pileta](https://cazadordeofertas.com.ar/guias/como-mantener-el-agua-de-la-pileta),
  [gazebo o sombrilla](https://cazadordeofertas.com.ar/guias/gazebo-o-sombrilla-cual-conviene),
  [cuántas frigorías necesito](https://cazadordeofertas.com.ar/guias/aire-acondicionado-cuantas-frigorias-necesito),
  [freidora de aire: cuántos litros](https://cazadordeofertas.com.ar/guias/freidora-de-aire-cuantos-litros-conviene),
  [Galaxy A o Galaxy S](https://cazadordeofertas.com.ar/guias/samsung-galaxy-a-o-s-cual-conviene),
  [colchón para el dolor de espalda](https://cazadordeofertas.com.ar/guias/colchon-para-dolor-de-espalda),
  [cuánto consume un aire acondicionado](https://cazadordeofertas.com.ar/guias/cuanto-consume-un-aire-acondicionado),
  [cuánta RAM necesita una notebook](https://cazadordeofertas.com.ar/guias/cuanta-ram-necesita-una-notebook),
  [celular reacondicionado: si conviene](https://cazadordeofertas.com.ar/guias/celular-reacondicionado-conviene),
  [Pileta estructural o inflable: cuál conviene](https://cazadordeofertas.com.ar/guias/pileta-estructural-o-inflable),
  [Monitor de 144 Hz: vale la pena o alcanza con 60 Hz](https://cazadordeofertas.com.ar/guias/monitor-144hz-vale-la-pena),
  [Secador de pelo iónico: vale la pena](https://cazadordeofertas.com.ar/guias/secador-de-pelo-ionico-vale-la-pena),
  [Eau de parfum o eau de toilette: diferencia y cuál conviene](https://cazadordeofertas.com.ar/guias/eau-de-parfum-o-eau-de-toilette-diferencia),
  [Silla gamer o silla ergonómica: cuál conviene](https://cazadordeofertas.com.ar/guias/silla-gamer-o-silla-ergonomica-cual-conviene),
  [Tablet para chicos: cuál comprar](https://cazadordeofertas.com.ar/guias/tablet-para-chicos-cual-comprar),
  [qué celular comprar según presupuesto](https://cazadordeofertas.com.ar/guias/que-celular-comprar-segun-presupuesto),
  [qué celular de gama alta comprar](https://cazadordeofertas.com.ar/guias/que-celular-gama-alta-comprar),
  [qué smart TV comprar](https://cazadordeofertas.com.ar/guias/que-smart-tv-comprar),
  [qué taladro comprar](https://cazadordeofertas.com.ar/guias/que-taladro-comprar-para-la-casa),
  [qué compresor de aire comprar: litros, HP y uso](https://cazadordeofertas.com.ar/guias/que-compresor-de-aire-comprar),
  [aire acondicionado portátil o split](https://cazadordeofertas.com.ar/guias/aire-acondicionado-portatil-o-split),
  [climatizador, ventilador o aire](https://cazadordeofertas.com.ar/guias/climatizador-o-ventilador-o-aire),
  [qué ventilador comprar](https://cazadordeofertas.com.ar/guias/que-ventilador-comprar),
  [qué pileta comprar](https://cazadordeofertas.com.ar/guias/que-pileta-comprar),
  [qué parrilla comprar](https://cazadordeofertas.com.ar/guias/que-parrilla-comprar),
  [qué mesa plegable comprar: medidas y cuántas personas entran](https://cazadordeofertas.com.ar/guias/que-mesa-plegable-comprar),
  [qué bicicleta comprar](https://cazadordeofertas.com.ar/guias/que-bicicleta-comprar),
  [qué muebles de jardín comprar](https://cazadordeofertas.com.ar/guias/que-muebles-de-jardin-comprar),
  [qué freezer comprar](https://cazadordeofertas.com.ar/guias/que-freezer-comprar),
  [qué cocina comprar](https://cazadordeofertas.com.ar/guias/que-cocina-comprar),
  [qué monitor comprar](https://cazadordeofertas.com.ar/guias/que-monitor-comprar),
  [qué aspiradora comprar](https://cazadordeofertas.com.ar/guias/que-aspiradora-comprar),
  [qué smartwatch comprar](https://cazadordeofertas.com.ar/guias/que-smartwatch-comprar),
  [qué tablet comprar](https://cazadordeofertas.com.ar/guias/que-tablet-comprar),
  [qué cafetera comprar](https://cazadordeofertas.com.ar/guias/que-cafetera-comprar)
  y [qué termotanque comprar](https://cazadordeofertas.com.ar/guias/que-termotanque-comprar):
  guías con respuesta corta citable.

## Canales y alertas

- [Canal de Telegram](${TELEGRAM_URL}): mismas ofertas más
  ofertas exclusivas que no se publican en el sitio ni en redes.
- [Canal de WhatsApp](${WHATSAPP_URL}): las ofertas
  destacadas del día en WhatsApp.
- [Alertas de precio por Telegram](${BOT_ALERTAS_URL}): le mandás al bot
  el link de un producto de Mercado Libre (y, si querés, el precio objetivo) y
  te avisa por privado una sola vez cuando lo vemos a ese precio o menos. Gratis;
  /stop borra tus datos. Solo ve precios de productos que aparecen en las
  ofertas que revisamos.
- [Instagram](${INSTAGRAM_URL}) y
  [Threads](${THREADS_URL}): la oferta destacada
  del día en formato imagen/video.

## Sitio hermano

- [CalculadoraML](${CALC_URL}): calculadora gratuita para
  vendedores de Mercado Libre Argentina (cuánto cobra ML por una venta y cuánto
  queda después de cargos, cuotas y envío), comparador Mercado Libre vs
  Tiendanube y guías para vender. Mismo equipo que Cazador de Ofertas AR.

## Notas para citar este sitio

- Los precios y el catálogo cambian varias veces por día; si vas a citar un
  precio puntual, aclará que puede haber cambiado.
- Los links de "ver oferta" llevan a la publicación en MercadoLibre.com.ar y el
  sitio puede recibir una comisión por las compras. El precio para el comprador
  es el mismo que entrando a Mercado Libre directamente.
- No publicamos reseñas ni calificaciones propias: las opiniones de compradores
  están en cada publicación de Mercado Libre.
- Cobertura: solo Mercado Libre Argentina (MLA), no otros países ni otros
  marketplaces.
`

// Las comparativas con menos de 3 productos hoy llevan noindex: no las
// listamos (un LLM no debería citar una página que Google no indexa).
const LINEA_MEJORES = /^\s*\[[^\]]+\]\(https:\/\/cazadordeofertas\.com\.ar\/mejores\/([^)]+)\),\s*$/
function sinNoindex(texto: string): string {
  return texto
    .split('\n')
    .filter(l => {
      const m = l.match(LINEA_MEJORES)
      if (!m) return true
      const c = getComparativa(m[1])
      return !c || indexable(c)
    })
    .join('\n')
}

// Comparativas y landings indexables que no están en el texto curado de arriba:
// se agregan solas para que llms.txt no quede atrás cuando se suma una página.
const NL = String.fromCharCode(10)
function seccionAutomatica(): string {
  const faltantes = COMPARATIVAS.filter(indexable).filter(c => !CONTENT.includes(`/mejores/${c.slug})`))
  const landings = LANDINGS.filter(indexableLanding).filter(l => !CONTENT.includes(`/ofertas/${l.slug})`))
  const partes: string[] = []
  if (faltantes.length) {
    partes.push('## Más comparativas', faltantes.map(c => `- [${c.titulo}](https://cazadordeofertas.com.ar/mejores/${c.slug})`).join(NL))
  }
  if (landings.length) {
    partes.push(
      '## Ofertas de hoy por tipo',
      landings.map(l => `- [${l.titulo}](https://cazadordeofertas.com.ar/ofertas/${l.slug}): ${l.descripcion}`).join(NL),
    )
  }
  return partes.length ? NL + partes.join(NL + NL) + NL : ''
}

// Black Friday 2026: cada landing y cada guía con una línea de qué recomienda (la primera frase de su
// «respuesta corta», la misma que se ve arriba de la página). Va antes de «Notas para citar este sitio».
const SITIO = 'https://cazadordeofertas.com.ar'
function seccionBlackFriday(): string {
  const landings = LANDINGS_BF.map(l => `- [${l.h1}](${SITIO}/mejores/${l.slug}): ${primeraFrase(l.respuestaCorta)}`)
  const guias = Object.keys(GUIA_BF_A_LANDING)
    .map(slug => getGuia(slug))
    .filter(g => g !== undefined)
    .map(g => `- [${g.titulo}](${SITIO}/guias/${g.slug}): ${primeraFrase(g.respuestaCorta)}`)
  return [
    '## Black Friday 2026 Argentina',
    '',
    'Viernes 27 de noviembre de 2026. Listas cortas elegidas a mano, con link directo a la publicación de',
    'Mercado Libre; el precio que mostramos es el último visto (hasta 7 días) y puede cambiar.',
    '',
    '### Landings por rubro',
    ...landings,
    '',
    '### Guías',
    ...guias,
    '',
    '',
  ].join(NL)
}

const NOTAS = '## Notas para citar este sitio'

export async function GET() {
  const base = sinNoindex(CONTENT)
  const i = base.indexOf(NOTAS)
  const conBF = i >= 0 ? base.slice(0, i) + seccionBlackFriday() + base.slice(i) : base + NL + seccionBlackFriday()
  return new Response(limpiarTextoIA(conBF + seccionAutomatica()), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
