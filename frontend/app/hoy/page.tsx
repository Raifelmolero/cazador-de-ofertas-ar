import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getOfertas, getScrapedAt } from '@/lib/productos'
import { disponibilidadLD, precioLD } from '@/lib/bf-jsonld'
import OfertasGrid from '@/components/OfertasGrid'
import { conDestacada, conSpark, ofertasHoyLight } from '@/lib/ofertashoy'
import BackToTop from '@/components/BackToTop'
import CtaFijoML from '@/components/CtaFijoML'
import TarjetaTop from '@/components/TarjetaTop'
import PortadaCaras from '@/components/PortadaCaras'
import type { OfertaLight } from '@/components/OfertaCard'
import { cargarLoMasVendido } from '@/lib/lo-mas-vendido-datos'
import { armarDestacado, precioBarraFija } from '@/lib/destacado-portada'
import configDestacado from '@/data/destacado-portada.json'
import { SLUG_GUIA_CAROS } from '@/lib/guia-caros-viva'
import { SLUG_REGALOS_EL, SLUG_REGALOS_ELLA } from '@/lib/guias-regalos-1219'
import { paginaProducto } from '@/lib/links-oficiales'
import AnclaVerificador from '@/components/AnclaVerificador'
import ExtensionCTA from '@/components/ExtensionCTA'
import Verificador from '@/components/Verificador'
import { getEstudio, ultimaPasada } from '@/lib/estudio'
import { getHistorial } from '@/lib/historial'
import Footer from '@/components/Footer'
import MasComprados from '@/components/MasComprados'
import EnlacesVerano from '@/components/EnlacesVerano'
import BannerTemporada from '@/components/BannerTemporada'
import EnlaceNavidad from '@/components/EnlaceNavidad'
import AtajosVerano, { esVerano } from '@/components/AtajosVerano'
import SeccionTemporada from '@/components/SeccionTemporada'
import { seccionNavidad, seccionVerano } from '@/lib/secciones-temporada'
import TopOfertasHoy from '@/components/TopOfertasHoy'
import TopConcurso from '@/components/TopConcurso'
import { corregirConcurso } from '@/lib/topconcurso'
import { categoriaPrioritaria, cupoComputacion, elegirMezcla, esExcluidaDeDestacados, porGanancia } from '@/lib/prioridades'
import { elegirAncla } from '@/lib/ancla-oferta'
import CtaAncla from '@/components/CtaAncla'
import AtajosCelular from '@/components/AtajosCelular'
import CarruselCategorias from '@/components/CarruselCategorias'
import ChipsHero, { BotonMinimos, type ChipHero } from '@/components/ChipsHero'
import NavInferior from '@/components/NavInferior'
import AvisoSeguir from '@/components/AvisoSeguir'
import { BloqueSeguir } from '@/components/BloqueSeguir'
import { OFERTAS_EN_HTML, PRESUPUESTOS_FILTRO, RUBROS_FILTRO, enPresupuesto } from '@/lib/rubros-filtro'
import { enlaceNavidadVigente } from '@/lib/navidad-post-bf'
import CajaQueConviene from '@/components/CajaQueConviene'
import { ofertasVerificadasHome, precioReciente } from '@/lib/queconviene'
import LoMasSeCompra from '@/components/LoMasSeCompra'
import TendenciasML from '@/components/TendenciasML'
import { TICKET_ALTO_DESDE } from '@/lib/ticketalto'
import VidrieraTecno from '@/components/VidrieraTecno'
import { ATAJOS_BUSCADO, loMasBuscado } from '@/lib/lomasbuscado'
import CompletaTuCompra from '@/components/CompletaTuCompra'
import { accesoriosNotebook } from '@/lib/bundles-notebook'
import { slugPorId } from '@/lib/seguimiento'
import { vidrieraTecno } from '@/lib/vidrieratecno'
import { getTendencias } from '@/lib/tendencias'
import ColchonesDestacados from '@/components/ColchonesDestacados'
import DesdeAsistenteIA from '@/components/DesdeAsistenteIA'
import LastUpdated from '@/components/LastUpdated'
import { GUIAS } from '@/lib/guias'
import { CATEGORIAS, enCategoria, getCategoria, normalizar } from '@/lib/categorias'
import { LANDINGS, indexableLanding } from '@/lib/landings'
import { NICHOS } from '@/lib/nichos'
import { COMPARATIVAS } from '@/lib/comparativas'
import { LANDINGS_BF } from '@/lib/black-friday-landings'
import { etapaBlackFriday } from '@/lib/cybermonday'
import { diaMes, getInfladas, pesos } from '@/lib/infladas'
import { conEtiqueta, ETIQUETA_JSONLD } from '@/lib/afiliado'
import { sinOmen } from '@/lib/prioridades'
import { diasDesde, edadVieja } from '@/lib/frescura'
import { DEALS_URL, ORG_ID, TELEGRAM_URL, WEBSITE_ID } from '@/lib/marca'
import CarruselRegalos from '@/components/CarruselRegalos'
import LoMasVendido from '@/components/LoMasVendido'
import EnTendencia from '@/components/EnTendencia'
import { cargarEnTendencia } from '@/lib/en-tendencia'
import RegalosReyes from '@/components/RegalosReyes'
import { cargarReyes } from '@/lib/reyes'
import RegalosPorPrecio from '@/components/RegalosPorPrecio'
// DEALS_URL: dominio propio de la marca de ofertas; su raíz sirve esta página
// (rewrite en next.config.mjs), así que el canonical consolida todo ahí.

// 23/12: la portada se regenera sola cada hora (ISR): las secciones con fecha («Regalos caros para Reyes» desde el 25/12) aparecen
// sin otro deploy, y los datos de GitHub raw (revalidate 1 h) se vuelven a leer. «Llegan antes del 24» se retiró de /hoy.
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Ofertas de Mercado Libre hoy: precios y cuál conviene comprar',
  description:
    'Ofertas de Mercado Libre Argentina hoy, con el precio de cada producto y regalos de Navidad 2026 por presupuesto. Colchones, heladeras, aires, celulares y más.',
  keywords: [
    'ofertas mercado libre argentina',
    'descuentos mercadolibre hoy',
    'promociones mercado libre',
    'ofertas del día argentina',
    'ofertas mercado libre navidad 2026',
    'qué comprar en mercado libre hoy',
  ],
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: {
    canonical: DEALS_URL,
    types: { 'text/markdown': `${DEALS_URL}/llms-full.txt` },
  },
  openGraph: {
    title: 'Ofertas de Mercado Libre hoy: precios y cuál conviene comprar',
    description:
      'Ofertas y descuentos reales de Mercado Libre Argentina, verificados contra el historial de precios y revisados a mano.',
    url: DEALS_URL,
    siteName: 'Cazador de Ofertas AR',
    locale: 'es_AR',
    type: 'website',
  },
}

// Comparativas que se compran en diciembre: arriba de la lista (las que existan en COMPARATIVAS).
const COMPARATIVAS_PRIMERO = [
  'regalos-de-navidad', 'mejores-aires-acondicionados', 'mejores-aires-inverter', 'mejores-piletas', 'mejores-ventiladores',
  'mejores-notebooks', 'mejores-celulares', 'mejores-celulares-gama-alta', 'mejores-smart-tv', 'mejores-tv-55-65-pulgadas',
]
const esBF = (slug: string) => slug === 'ofertas-black-friday' || slug.startsWith('black-friday-')

export default async function HoyPage() {
  const ofertas = conDestacada(corregirConcurso(getOfertas()))
  const scrapedAt = getScrapedAt().toISOString()
  const minimos = ofertas.filter(o => o.minimo_historico).length
  const estudio = getEstudio()
  const conHistorial = Object.keys(getHistorial()).length
  const infladas = getInfladas()
  const tendencias = getTendencias()
  const pasada = ultimaPasada()

  // Solo los campos que la grilla usa; en el HTML van las primeras, el resto
  // lo baja la grilla de /ofertas-hoy.json después de pintar.
  const ofertasLight = ofertasHoyLight()
  const catColchones = getCategoria('colchones')

  // Hero (rediseño 27/11): chips con la cantidad real de ofertas de cada filtro.
  const chipsPresupuesto: ChipHero[] = PRESUPUESTOS_FILTRO.map(p => ({
    texto: p.label,
    n: ofertasLight.filter(o => enPresupuesto(o.precio_actual, p.slug)).length,
    filtro: { presupuesto: p.slug },
    href: `?presupuesto=${p.slug}#ofertas`,
  })).filter(c => c.n > 0)
  const chipsRubro: ChipHero[] = RUBROS_FILTRO.map(r => ({
    texto: r.label,
    n: ofertasLight.filter(o => o.rubro === r.slug).length,
    filtro: { rubro: r.slug },
    href: `?categoria=${r.slug}#ofertas`,
  })).filter(c => c.n > 0)
  // Mismos rangos que /regalos-navidad/[presupuesto] (páginas que ya existen)
  const regalosPorPresupuesto = [
    ['hasta-300000', 'Hasta $300 mil'],
    ['300000-a-700000', '$300 a $700 mil'],
    ['700000-a-1500000', '$700 mil a $1,5 M'],
    ['mas-de-1500000', 'Más de $1,5 M'],
  ] as const
  // Buscador de regalos (28/11): destinatarios = anclas de las secciones del hub /regalos-navidad
  // (DESTINATARIOS en app/regalos-navidad/page.tsx). Sin rutas nuevas.
  const regalosPorDestinatario = [
    ['para-el', '🧔 Para él'],
    ['para-ella', '💐 Para ella'],
    ['para-chicos', '🧸 Chicos'],
    ['para-tech', '💻 Tech'],
    ['para-verano', '☀️ Verano'],
    ['decoracion-navidad', '🎄 Decoración'],
  ] as const
  const guiasRegalos = [
    ['/guias/regalos-para-papa-navidad-2026', 'Para papá'],
    ['/guias/regalos-para-mama-navidad-2026', 'Para mamá'],
    ['/guias/regalos-gamer-navidad-2026', 'Gamer'],
    ['/guias/regalos-para-tu-pareja-navidad-2026', 'Para tu pareja'],
    ['/guias/regalos-para-abuelos-navidad-2026', 'Abuelos'],
    ['/guias/regalos-para-el-que-tiene-todo-navidad-2026', 'Tiene todo'],
    ['/guias/regalos-de-navidad-hasta-50000-pesos', 'Hasta 50 mil'],
    ['/guias/regalos-de-navidad-hasta-300000-pesos', 'Hasta 300 mil'],
    ['/guias/regalos-de-navidad-por-presupuesto', 'Por presupuesto'],
    ['/guias/regalos-para-la-casa-navidad-2026', 'Para la casa'],
    ['/guias/colchon-o-sommier-por-medida-y-presupuesto-2026', 'Colchón o sommier'],
    ['/guias/heladera-no-frost-o-ciclica-que-litros-elegir-2026', 'Qué heladera'],
    ['/guias/herramientas-para-regalar-en-navidad-2026', 'Herramientas'],
    ['/guias/aire-acondicionado-o-ventilador-verano-2026-que-conviene', 'Aire o ventilador'],
    ['/guias/que-bicicleta-regalar-navidad-2026', 'Bicicletas'],
    ['#lo-mas-vendido', '🛒 Lo más vendido'],
  ] as const
  const buscadorRegalos = [
    { titulo: '¿Para quién es?', chips: regalosPorDestinatario.map(([ancla, texto]) => ({ href: `/regalos-navidad#${ancla}`, texto })) },
    { titulo: '¿Cuánto querés gastar?', chips: regalosPorPresupuesto.map(([slug, texto]) => ({ href: `/regalos-navidad/${slug}`, texto })) },
    { titulo: 'Guías de regalos', chips: guiasRegalos.map(([href, texto]) => ({ href, texto })) },
  ]
  // Mezcla de categorías (data/categorias-prioritarias.json, se actualiza cada día
  // desde tendencias-hoy.md): aires, consolas, heladeras, TV, lavarropas, celulares
  // y piletas de ticket alto y vigentes. Computación queda con su tope (~20 %).
  // Propuesta 1 (19/11): notebook, TV y aire con precio reciente, arriba de todo.
  // Esos ids no se repiten en «Las 5 de hoy» ni en la vidriera de notebooks.
  const verificadas = ofertasVerificadasHome(ofertasLight)
  const verificadasIds = verificadas.map(v => v.id)
  // 29/11 (semana 22-28/11: el sitio convierte 6,9 %; notebooks y celulares son lo que se vende):
  // las vidrieras de notebooks y celulares premium van arriba de todo, apenas pasa el hero,
  // y se eligen primero; la mezcla de categorías (aires, heladeras...) se arma con lo que queda.
  // Notebooks: solo lo que entra en el tope de computación sobre el total de destacados
  // (5 de hoy + 6 que más sube + 6 celulares + 3 compras grandes).
  // 11/12: primer bloque tras el hero; las vidrieras de abajo no repiten sus productos.
  const buscado = loMasBuscado(verificadasIds)
  const buscadoIds = buscado.map(o => o.id_ml)
  const notebooks = vidrieraTecno({
    // 30/11: franja dedicada de 8 (el tope del 20 % sigue para las mezclas). `hasta` $2 M ordena
    // primero el rango que más se vende; TUF A15 y Gigabyte Aero (>$2 M) entran igual, al final.
    cantidad: Math.max(8, cupoComputacion(5 + 6 + 6 + 3)),
    excluir: [...verificadasIds, ...buscadoIds],
    solo: 'notebook',
    hasta: 2_000_000,
  })
  const accesorios = accesoriosNotebook(getOfertas(), slugPorId())
  // Plan 10M #5 (5/12): cada vidriera se muestra por ganancia esperada (precio × tasa, lib/prioridades).
  // La elección (una por categoría, topes, exclusiones) no cambia; solo el orden dentro de la vidriera.
  const tecno = porGanancia(vidrieraTecno({ cantidad: 6, excluir: [...verificadasIds, ...buscadoIds, ...notebooks.map(o => o.id_ml)], solo: 'celular' }))
  const tecnoIds = new Set(tecno.map(o => o.id_ml))
  const premiumIds = [...verificadasIds, ...buscadoIds, ...notebooks.map(o => o.id_ml), ...tecnoIds]
  const top5 = porGanancia(elegirMezcla(ofertasLight, 5, premiumIds))
  // 9/12: la portada ofrecía lo más caro (un celular de $3,8 M). Primero va una notebook o un
  // destacado del rango que de verdad se vende; si no hay, queda el criterio anterior.
  const rangoQueVende = [...notebooks, ...top5].filter(
    o => o.precio_actual >= 300_000 && o.precio_actual <= 1_500_000 && precioReciente(o.precio_visto),
  )
  // 14/12 (panel 7 días: 1.018 clics, 37 pedidos, $294.011; se vende barato): el botón grande y la barra
  // pegajosa empujan primero un regalo top de «Lo más vendido» (precio leído esta semana, >= $1 M); si la
  // lista no tiene ninguno, queda el criterio anterior. Antes: rangoQueVende ($300 mil a $1,5 M) → top5.
  const listaTop = (await cargarLoMasVendido()).productos
  const enTendencia = await cargarEnTendencia() // null si hay menos de 3 con precio de ≤ 7 días
  const reyes = await cargarReyes() // 25/12–5/1: null fuera de fecha, con precios de más de 7 días o con menos de 3
  const regalosTop = listaTop.filter(p => p.precio >= 1_000_000)
  // 15/12 (Vercel Analytics: mucha gente en la portada, casi nadie en las páginas caras): arriba de todo va el regalo
  // destacado (data/destacado-portada.json; precio solo si se leyó hoy) y el acceso a la guía de regalos de Navidad.
  const destacado = armarDestacado(configDestacado, listaTop, new Date())
  const anclaTop: OfertaLight | undefined = regalosTop[0] && {
    id_ml: regalosTop[0].id,
    titulo: regalosTop[0].titulo,
    precio_actual: regalosTop[0].precio,
    url_producto: paginaProducto(regalosTop[0].url),
    url_imagen: regalosTop[0].imagen ?? null,
    precio_visto: regalosTop[0].leido_en.slice(0, 10),
  }
  const anclaHome = anclaTop ?? elegirAncla(rangoQueVende, top5, ofertasLight.filter(o => precioReciente(o.precio_visto)))
  const top3Ids = new Set(top5.map(o => o.id_ml))
  const mezclaTendencia = porGanancia(elegirMezcla(ofertasLight, 6, [...top3Ids, ...premiumIds]))
  const sacarIds = ofertasLight.filter(esExcluidaDeDestacados).map(o => o.id_ml)
  const usadosMezcla = new Set([...top3Ids, ...mezclaTendencia.map(o => o.id_ml), ...sacarIds, ...premiumIds])
  const comprasGrandes = porGanancia(elegirMezcla(ofertasLight, 3, usadosMezcla))
  // 1/12: vidrieras de Navidad y Verano (lib/secciones-temporada), precio visto hace 7 días o menos.
  const navidad = enlaceNavidadVigente() ? seccionNavidad() : []
  const verano = esVerano(new Date()) ? seccionVerano() : []
  const usadosTodos = [...usadosMezcla, ...comprasGrandes.map(o => o.id_ml)]
  // Panel 11-17/11: herramientas y bicis pagan 15 % de comisión directa y
  // dejaron el 27 % de la ganancia con 3 ventas (una bici $64.500). El título
  // tiene que EMPEZAR con el producto: así quedan afuera mechas, baterías, cascos.
  const RUBRO_15 = /^(kit |combo )?(taladro|atornillador|rotomartillo|amoladora|soldadora|hidrolavadora|sierra circular|bicicleta)/
  const ocupados = new Set([...usadosTodos, ...notebooks.map(o => o.id_ml), ...tecnoIds])
  const candidatas15 = ofertasLight.filter(o => o.precio_actual >= 60000 && !ocupados.has(o.id_ml) && RUBRO_15.test(normalizar(o.titulo)))
  const bicis = candidatas15.filter(o => normalizar(o.titulo).includes('bicicleta')).slice(0, 2)
  const herramientas = [...bicis, ...candidatas15.filter(o => !normalizar(o.titulo).includes('bicicleta'))].slice(0, 6)
  const ticketAlto = ofertasLight.filter(o => o.precio_actual >= TICKET_ALTO_DESDE && !top3Ids.has(o.id_ml) && !tecnoIds.has(o.id_ml) && !esExcluidaDeDestacados(o) && categoriaPrioritaria(o.titulo) !== 'computacion')
  // Ni las destacadas ni las 3 «compras grandes» se repiten en colchones
  // (auditoría 18/10: la home mostraba el mismo sommier en tres secciones).
  const yaMostrados = new Set([...top3Ids, ...comprasGrandes.map(o => o.id_ml)])
  const colchones = catColchones
    ? ofertasLight.filter(o => enCategoria(catColchones, o.titulo) && !yaMostrados.has(o.id_ml))
    : []

  // Datos estructurados para rich results de Google (top 20 alcanza:
  // el resto no aporta y agranda el HTML). priceValidUntil = build + 7 días:
  // la página es estática y se arma en el deploy, así que "fin de hoy" quedaba
  // vencido apenas pasaba la medianoche sin deploy nuevo (auditoría SEO 13/11).
  // Sin este campo Search Console tira warning en cada Offer.
  const validUntil = new Date()
  validUntil.setDate(validUntil.getDate() + 7)
  const priceValidUntil = validUntil.toISOString().slice(0, 10)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Ofertas de hoy — Cazador de Ofertas AR',
    url: DEALS_URL,
    numberOfItems: ofertas.length,
    itemListElement: sinOmen(ofertas).slice(0, 20).map((o, i) => (edadVieja(diasDesde(o.precio_visto)) || precioLD(o.precio_actual) === null)
    ? { '@type': 'ListItem', position: i + 1, name: o.titulo, url: conEtiqueta(o.url_producto, ETIQUETA_JSONLD) }
    : {
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: o.titulo,
        description: `${o.titulo} en oferta en Mercado Libre Argentina${o.minimo_historico ? ', por debajo de su precio habitual' : ''}.`,
        ...(o.url_imagen ? { image: o.url_imagen } : {}),
        offers: {
          '@type': 'Offer',
          price: precioLD(o.precio_actual),
          priceCurrency: 'ARS',
          availability: disponibilidadLD(o.precio_actual),
          itemCondition: 'https://schema.org/NewCondition',
          priceValidUntil,
          validFrom: scrapedAt,
          url: conEtiqueta(o.url_producto, ETIQUETA_JSONLD),
        },
      },
    }),
  }

  // Organization + WebSite van en components/LdSitio.tsx (las pone el Footer en todo el sitio).
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${DEALS_URL}/#webpage`,
    url: DEALS_URL,
    name: 'Ofertas de Mercado Libre Argentina hoy',
    inLanguage: 'es-AR',
    dateModified: scrapedAt,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
  }

  // FAQ: responde en texto plano las preguntas que la gente le hace a un
  // buscador o a un asistente de IA sobre este tema — es el contenido que
  // más se cita textual en respuestas de ChatGPT/Perplexity/Gemini (GEO).
  const faqs = [
    {
      q: '¿Dónde encuentro ofertas reales de Mercado Libre Argentina?',
      a: 'En Cazador de Ofertas AR (cazadordeofertas.com.ar) publicamos las ofertas de Mercado Libre Argentina cazadas varias veces por día, filtrando los descuentos inflados: solo mostramos bajas de precio verificadas contra el historial real del producto.',
    },
    {
      q: '¿Cómo sé si un descuento de Mercado Libre es real o está inflado?',
      a: 'Registramos el historial de precios de cada producto. Si el precio "anterior" que muestra la oferta nunca se cobró de verdad (el precio venía más bajo en días anteriores), la descartamos. Las que quedan tienen la baja verificada, y marcamos las que están por debajo de su precio habitual. El criterio completo (umbral del 5%, qué páginas revisamos y limitaciones) está en la página de metodología.',
      link: { href: '/metodologia', texto: 'Ver la metodología completa →' },
    },
    {
      q: '¿Cada cuánto se actualizan las ofertas?',
      a: 'El catálogo se actualiza a medida que cargamos ofertas nuevas (mañana, tarde y noche, hora Argentina).',
    },
    {
      q: '¿Cuáles son las mejores ofertas de Mercado Libre Argentina hoy?',
      a: 'Las de hoy están arriba en esta página, ordenadas por relevancia, con la fecha en que vimos cada precio. Se actualizan a medida que cargamos ofertas nuevas, así que conviene volver a mirar a la mañana, a la tarde y a la noche.',
    },
    {
      // 27/11: la home se rebuildea cada ~3 días; el texto vale antes y después del fin de semana del BF.
      q: '¿Cuándo fue el Black Friday y qué conviene ahora para Navidad?',
      a: 'El Black Friday 2026 cayó el viernes 27 de noviembre y muchas tiendas lo estiraron el fin de semana. Ahora vienen las compras de Navidad: como en cualquier evento, muchos descuentos se calculan sobre un precio de lista inflado, así que lo más seguro es comparar contra el historial de precios. Si el regalo ya está por debajo de su precio habitual, esperar no aporta; para que llegue antes del 24/12, revisá la fecha de entrega en la publicación.',
      link: { href: '/regalos-navidad', texto: 'Ver los regalos de Navidad por presupuesto →' },
    },
    {
      q: '¿Cómo encuentro cupones y descuentos extra en Mercado Libre?',
      a: 'Además del precio en oferta, Mercado Libre suele tener cupones, cuotas sin interés y beneficios de Mercado Puntos o Meli+ que se aplican al pagar. Las ofertas de esta página muestran el precio publicado; el descuento extra de un cupón se ve recién en el carrito, así que revisá la sección Cupones de Mercado Libre antes de pagar.',
    },
    {
      q: '¿Cazador de Ofertas AR cobra algo o hay que registrarse?',
      a: 'No, es gratis y no requiere registro. El sitio se sostiene con la comisión que podemos recibir si comprás desde nuestros links: el precio para quien compra es el mismo que comprando directo en Mercado Libre.',
    },
  ]
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <main className="lectura-movil min-h-screen pb-[calc(3.5rem+env(safe-area-inset-bottom))] sm:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-zinc-900 bg-zinc-950/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-1 sm:py-3.5 flex items-center justify-between gap-2">
          {/* Clarity 21-23/10 y 22/12: el logo se tocaba sin respuesta; recarga la portada */}
          <Link href="/" className="presionable font-display text-base sm:text-lg font-extrabold tracking-tight flex min-h-11 min-w-0 items-center gap-2 leading-tight sm:shrink-0 sm:whitespace-nowrap">
            <Image src="/personaje/avatar-64.webp" alt="Don Ofertín" width={32} height={32} className="rounded-full" priority />
            <span className="text-yellow-400">Cazador de Ofertas</span>
          </Link>
          <nav aria-label="Rubros" className="hidden xl:flex items-center gap-3 whitespace-nowrap text-[13px] font-semibold text-zinc-400">
            {NICHOS.map(n => (
              <a key={n.slug} href={`/${n.slug}`} className="hover:text-yellow-300 transition-colors">
                {n.marca.replace('Cazador de ', '')}
              </a>
            ))}
            <Link href="/precio-hoy" className="hover:text-yellow-300 transition-colors">Precio hoy</Link>
            <Link href="/aliexpress" className="hover:text-yellow-300 transition-colors">Importados</Link>
          </nav>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-base sm:text-xs font-bold text-yellow-400 border border-yellow-400/50 hover:border-yellow-300 px-3 rounded-full transition-colors whitespace-nowrap"
          >
            Alertas
          </a>
        </div>
        <AtajosCelular />
      </header>

      {/* Hero (rediseño 27/11): la idea central en 3 segundos + filtros a un pulgar.
          Contador honesto: sale del registro de la última pasada del bot (bot/state/scan_log.jsonl)
          y del catálogo del día; si la pasada tiene más de 3 días, no se muestra. */}
      <section aria-labelledby="hero-titulo" data-seccion="hero_filtro" className="hero-filtro relative overflow-hidden border-b border-zinc-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-5 sm:pt-12 sm:pb-10">
          <h1 id="hero-titulo" className="font-display text-[1.7rem] sm:text-5xl font-black leading-[1.02] tracking-tight [text-wrap:balance]">
            {/* Clarity 20-22/12: el título era lo más tocado sin respuesta; ahora baja a las ofertas. */}
            <a href="#ofertas" data-seccion="hoy_hero_titulo" className="block">
              <span className="text-zinc-400">Mercado Libre tiene millones de productos.</span>{' '}
              Acá quedan solo <span className="subrayado-oferta text-yellow-400">las ofertas reales</span>.
            </a>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed [text-wrap:pretty]">
            {pasada ? (
              <>
                Última revisión: <strong className="text-zinc-50 tabular-nums">{pasada.revisadas.toLocaleString('es-AR')}</strong> ofertas →{' '}
                <BotonMinimos className="font-bold text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 hover:text-emerald-200">
                  {minimos.toLocaleString('es-AR')} por debajo de su precio habitual
                </BotonMinimos>
                .{' '}
              </>
            ) : (
              minimos > 0 && (
                <>
                  <BotonMinimos className="font-bold text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 hover:text-emerald-200">
                    {minimos.toLocaleString('es-AR')} ofertas por debajo de su precio habitual
                  </BotonMinimos>
                  .{' '}
                </>
              )
            )}
            {estudio.infladas > 0 && (
              <span className="text-zinc-400">
                Desde el {estudio.desde.split('-').reverse().join('/')} descartamos {estudio.infladas.toLocaleString('es-AR')} descuentos inflados.
              </span>
            )}
          </p>
          {destacado && (
            <section data-seccion="hoy_destacado" aria-label={destacado.kicker} className="mt-4">
              <ul>
                <TarjetaTop p={destacado.p} kicker={destacado.kicker} sinPrecio={!destacado.mostrarPrecio} cuotasVisto={destacado.cuotasVistoEn} />
              </ul>
            </section>
          )}
          <PortadaCaras />
          {/* 25/12: pasa de «Llegan antes del 24» a regalos caros para Reyes (data/reyes-caros.json; se oculta solo). */}
          {reyes && <RegalosReyes lista={reyes} />}
          {enlaceNavidadVigente() && (
            <nav aria-label="Guía de regalos de Navidad" data-seccion="hoy_guia_regalos" className="mt-3">
              <Link
                href={`/guias/${SLUG_GUIA_CAROS}`}
                data-evento="navidad_guia_portada"
                className="presionable flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-[#FACC15] px-4 py-3 text-black shadow-md hover:bg-yellow-300"
              >
                <span className="min-w-0">
                  <span className="block font-display text-lg font-black leading-tight">🎄 Guía de regalos de Navidad</span>
                  <span className="block text-sm font-semibold leading-snug">Notebooks, celulares y consolas, con el precio revisado</span>
                </span>
                <span aria-hidden="true" className="font-display text-2xl font-black">→</span>
              </Link>
              <Link href="/regalos-navidad" data-evento="navidad_enlace" className="mt-1.5 inline-flex min-h-11 items-center text-sm font-bold text-yellow-400 hover:underline">
                O buscá regalos por presupuesto →
              </Link>
              <p className="flex flex-wrap gap-x-4">
                <Link href={`/guias/${SLUG_REGALOS_EL}`} data-evento="navidad_guia_el_portada" className="inline-flex min-h-11 items-center text-sm font-bold text-yellow-400 hover:underline">
                  Regalos para él →
                </Link>
                <Link href={`/guias/${SLUG_REGALOS_ELLA}`} data-evento="navidad_guia_ella_portada" className="inline-flex min-h-11 items-center text-sm font-bold text-yellow-400 hover:underline">
                  Regalos para ella →
                </Link>
              </p>
            </nav>
          )}
          <VidrieraTecno
            items={corregirConcurso(buscado)}
            titulo="🔎 Lo más buscado en tecnología"
            seccion="portada-lo-mas-buscado"
            id="lo-mas-buscado"
            atajos={ATAJOS_BUSCADO}
            columnas="sm:grid-cols-3 lg:grid-cols-4"
            className="mt-4 mb-4"
          />
          {regalosTop.length > 1 && (
            <section data-seccion="hoy_regalos_top" aria-labelledby="regalos-top-hoy" className="mt-4">
              <h2 id="regalos-top-hoy" className="mb-2 font-display text-lg font-black">🛒 Regalos top, con el precio leído hoy</h2>
              <ol className="space-y-3">
                {regalosTop.slice(1, 4).map((p, i) => (
                  <TarjetaTop key={p.id} p={p} n={i + 2} />
                ))}
              </ol>
              <a href="/lo-mas-vendido" className="mt-2 inline-block text-sm font-bold text-yellow-400 hover:underline">Ver todos los regalos top →</a>
              <p className="mt-1 text-sm text-zinc-400">
                <Link href="/regalos-papa-noel" className="font-bold text-yellow-400 hover:underline">Regalos de Papá Noel</Link> · <Link href="/celulares-para-regalar-segun-presupuesto" className="font-bold text-yellow-400 hover:underline">Celulares según presupuesto</Link> · <Link href="/consolas-para-regalar-en-navidad" className="font-bold text-yellow-400 hover:underline">Consolas para regalar</Link> · <Link href="/colchones-en-caja-para-navidad" className="font-bold text-yellow-400 hover:underline">Colchones en caja</Link> · <Link href="/guias/ps5-o-nintendo-switch-2-cual-regalar" className="font-bold text-yellow-400 hover:underline">PS5 o Switch 2</Link> · <Link href="/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia" className="font-bold text-yellow-400 hover:underline">Regalos caros</Link>
              </p>
            </section>
          )}
          {anclaHome && anclaHome.id_ml !== destacado?.p.id && <CtaAncla producto={anclaHome} seccion="ancla_home" titulo="Oferta para ver ahora" />}
          <div className="mt-4 space-y-3">
            <ChipsHero titulo="¿Cuánto querés gastar?" chips={chipsPresupuesto} />
            <CarruselCategorias />
            <ChipsHero titulo="¿Qué buscás?" chips={chipsRubro} />
          </div>
          {(navidad.length > 0 || verano.length > 0) && (
            <nav aria-label="Ofertas de temporada" data-seccion="temporada_hero" className="mt-3 flex flex-wrap gap-2">
              <Link href="/lo-mas-vendido" data-evento="hero_regalos_top" className="chip presionable flex min-h-11 items-center rounded-full border border-yellow-400/50 bg-yellow-400/10 px-4 text-base font-bold text-yellow-100 hover:border-yellow-300">
                🎁 Notebooks, celulares y consolas
              </Link>
              {navidad.length > 0 && (
                <a href="#navidad-hoy" className="chip presionable flex min-h-11 items-center rounded-full border border-zinc-600 bg-zinc-950/60 px-4 text-sm font-semibold text-zinc-300 hover:border-zinc-400">
                  Decoración navideña
                </a>
              )}
              {verano.length > 0 && (
                <a href="#verano-hoy" className="chip presionable flex min-h-11 items-center rounded-full border border-sky-400/40 bg-zinc-950/60 px-4 text-base font-bold text-sky-100 hover:border-sky-300">
                  ☀️ Verano: piletas, aires y ventiladores
                </a>
              )}
              <Link href="/verano" data-evento="verano_enlace" className="chip presionable flex min-h-11 items-center rounded-full border border-sky-400/40 bg-sky-500/10 px-4 text-base font-bold text-sky-100 hover:border-sky-300">
                Todo el verano →
              </Link>
            </nav>
          )}
          <EnlaceNavidad seccion="navidad_hero_banner" className="mt-4" />
          {enlaceNavidadVigente() && (
            <nav aria-label="Buscador de regalos de Navidad" data-seccion="navidad_hero" className="mt-4 rounded-2xl border border-green-400/30 bg-green-500/[0.07] p-3 sm:p-4">
              <Link href="/regalos-navidad" data-evento="navidad_enlace" className="flex min-h-11 items-center justify-between gap-2 font-display text-lg font-black text-green-200 hover:text-green-100">
                <span>🎄 Buscador de regalos de Navidad</span>
                <span aria-hidden="true">→</span>
              </Link>
              {buscadorRegalos.map(fila => (
                <div key={fila.titulo} className="mt-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-green-300/80">{fila.titulo}</p>
                  <ul className="-mx-3 mt-1.5 flex gap-2 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible">
                    {fila.chips.map(c => (
                      <li key={c.href} className="shrink-0">
                        <Link
                          href={c.href}
                          data-evento="navidad_enlace"
                          className="chip presionable flex min-h-11 items-center whitespace-nowrap rounded-full border border-green-400/40 bg-zinc-950/60 px-4 text-base font-bold text-green-100 hover:border-green-300"
                        >
                          {c.texto}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          )}
        </div>
      </section>

      {/* 29/11: notebooks y celulares premium apenas pasa el hero, antes que «Las 5 de hoy»,
          aires y heladeras (semana 22-28/11: es lo que se vende desde el sitio). */}
      <VidrieraTecno
        items={corregirConcurso(notebooks)}
        titulo="💻 Notebooks en oferta hoy"
        seccion="portada-notebooks"
        id="notebooks-hoy"
        atajos={[
          { href: '/mejor/notebook-hasta-800-mil', texto: 'Hasta $800 mil' },
          { href: '/mejor/notebook-hasta-1-millon', texto: 'Hasta $1 millón' },
          { href: '/mejor/notebook-hasta-1-5-millones', texto: 'Hasta $1,5 millones' },
          { href: '/comparador/notebooks', texto: 'Comparar notebooks' },
        ]}
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-2"
      />
      {/* 30/11: bundle de prueba para subir el ticket de la notebook (lib/bundles-notebook). */}
      <CompletaTuCompra items={accesorios} />
      {/* 17/12: ticket alto de tienda oficial marcado «Más vendido» (data/en-tendencia.json; sin ≥ 3 vigentes no aparece). */}
      {enTendencia && <EnTendencia lista={enTendencia} />}
      {/* 7/12: lo que más ventas generó, con foto; reemplaza a la lista «Más elegidos» de más abajo. */}
      <RegalosPorPrecio seccion="regalos_por_precio_home" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6" />
      <CarruselRegalos />
      <LoMasVendido />
      <VidrieraTecno
        items={tecno}
        titulo="📱 Celulares destacados"
        seccion="portada-ticket-alto"
        id="tecno-hoy"
      />
      <MasComprados />
      {/* 29/11: guías /mejores de ticket alto (tecno + Navidad + verano) a la vista, justo después de las
          vidrieras. Antes el bloque de verano estaba al fondo de la página. Solo links internos. */}
      <section aria-label="Guías de compra de ticket alto" data-seccion="guias_ticket_alto_home" className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <p className="mb-2 font-display text-lg font-black leading-tight text-zinc-100">Guías para una compra grande</p>
        <ul className="flex flex-wrap gap-2">
          {[
            ['mejores-notebooks', '💻 Notebooks'],
            ['mejores-celulares', '📱 Celulares'],
            ['mejores-smart-tv', '📺 Smart TV'],
            ['regalos-de-navidad', '🎄 Regalos de Navidad'],
          ].map(([slug, texto]) => (
            <li key={slug}>
              <Link href={`/mejores/${slug}`} className="inline-flex min-h-11 items-center rounded-xl border border-[#FACC15]/50 px-4 text-sm font-bold text-[#FACC15] hover:bg-[#FACC15]/10">
                {texto}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 1/12: Navidad y Verano con productos (precio de los últimos 7 días), antes de «Las 5 de hoy». */}
      <SeccionTemporada
        grupos={navidad}
        id="navidad-hoy"
        titulo="🎄 Más para Navidad: decoración y combos"
        bajada="Para completar el regalo grande. Si lo querés para el 24, mirá la fecha de entrega antes de pagar."
        seccion="navidad_vidriera_home"
        verMas={{ href: '/regalos-navidad', texto: 'Ver regalos' }}
      />
      <SeccionTemporada
        grupos={verano}
        id="verano-hoy"
        titulo="☀️ Verano: piletas, aires y ventiladores"
        seccion="verano_vidriera_home"
        verMas={{ href: '/verano', texto: 'Ver todo el verano' }}
      >
        <EnlacesVerano seccion="verano_home" titulo="Comparativas de verano" className="pt-4" />
      </SeccionTemporada>
      <AtajosVerano />

      <TopConcurso seccion="top_concurso_hoy" id="top-concurso-hoy" />
      {/* Black Friday (27/11): landings de ticket alto, a un toque. Se apaga solo después del evento. */}
      {etapaBlackFriday().etapa !== 'despues' && (
        <nav aria-label="Black Friday por rubro" className="bg-yellow-400 text-black" data-seccion="bf_rubros_home">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <p className="text-sm font-black">
              🖤 Black Friday viernes 27/11 ·{' '}
              <Link href="/black-friday" className="underline underline-offset-2">ver todo</Link>
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {LANDINGS_BF.map(l => (
                <li key={l.slug}>
                  <Link
                    href={`/mejores/${l.slug}`}
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-black px-3 text-center text-sm font-black text-yellow-400 hover:bg-zinc-900"
                  >
                    <span aria-hidden="true">{l.emoji}</span> {l.rubro}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      {verificadas.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-2 sm:pt-4">
          <CajaQueConviene items={verificadas} titulo="Precios vistos en los últimos días" seccion="verificadas_home" />
        </div>
      )}

      {/* Clarity 4-6/11: la home manda solo el 12 % a ML. Las 5 mejores de hoy,
          con botón directo, antes que cualquier otra cosa. */}
      <TopOfertasHoy ofertas={top5.length ? top5 : ofertasLight} n={5} tal_cual={top5.length > 0} titulo="🔥 Las 5 de hoy" seccion="top5_home" id="top5-hoy" />
      <TopOfertasHoy
        ofertas={mezclaTendencia}
        n={6}
        tal_cual
        titulo="🌡️ Lo que más sube: aires, heladeras, consolas y TV"
        seccion="mezcla_tendencias_home"
        id="mezcla-tendencias-hoy"
      />

      {/* Hero: el verificador es lo primero que se ve */}
      <section
        className="border-b border-zinc-900 px-4 pt-6 pb-5 sm:pt-16 sm:pb-12"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% -20%, rgba(250,204,21,0.09) 0%, transparent 70%)' }}
      >
        <div className="max-w-3xl mx-auto">
          {/* Celular: la presentación ya la hace el hero de arriba (rediseño 27/11) */}
          <h2 className="font-display text-base sm:text-6xl font-black tracking-tight leading-[1.02] [text-wrap:balance]">
            ¿Ese descuento de Mercado Libre es real?
            {/* Celular: el verificador va debajo de la grilla; las ofertas primero */}
            <a href="#verificador-movil" className="sm:hidden ml-1 font-sans text-sm font-bold text-yellow-400 underline underline-offset-2">
              Verificalo acá ↓
            </a>
          </h2>
          <p className="hidden sm:block mt-4 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed [text-wrap:pretty]">
            Pegá el link y te lo decimos con el historial de precios que registramos desde julio.
            El precio tachado no siempre es real: compará con el historial.
          </p>
          <div id="verificador" className="hidden sm:block mt-4 sm:mt-7 scroll-mt-24">
            <Verificador />
            {/* la extensión es de Chrome de escritorio: en el celular solo ocupa lugar */}
            <ExtensionCTA className="mt-4 hidden sm:block" />
          </div>
        </div>

        {/* Contadores en vivo: salen del registro del bot y del catálogo del día */}
        <dl className="max-w-5xl mx-auto mt-10 sm:mt-14 hidden sm:grid grid-cols-2 sm:grid-cols-4 border-y border-zinc-800 divide-zinc-800 sm:divide-x">
          {[
            [estudio.revisadas.toLocaleString('es-AR'), 'ofertas revisadas', `desde el ${estudio.desde.split('-').reverse().join('/')}`],
            [estudio.infladas.toLocaleString('es-AR'), 'descuentos inflados', 'detectados y descartados'],
            [conHistorial.toLocaleString('es-AR'), 'productos con historial', 'precio registrado en cada revisión'],
            [ofertas.length.toLocaleString('es-AR'), 'ofertas reales hoy', minimos > 0 ? `${minimos} por debajo de su precio habitual` : 'verificadas contra el historial'],
          ].map(([n, t, d]) => (
            <div key={t} className="px-4 py-4 sm:py-5">
              <dt className="sr-only">{t}</dt>
              <dd className="font-display text-2xl sm:text-3xl font-black tabular-nums text-zinc-50">{n}</dd>
              <dd className="text-sm font-semibold text-zinc-300">{t}</dd>
              <dd className="text-xs text-zinc-500">{d}</dd>
            </div>
          ))}
        </dl>
        <p className="max-w-5xl mx-auto mt-3 px-4 text-xs text-zinc-500 hidden sm:flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Actualizado <LastUpdated scrapedAt={scrapedAt} />
        </p>

        {/* Rubros + los dos atajos con datos propios */}
        <div className="max-w-5xl mx-auto mt-8 hidden sm:grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {NICHOS.map(n => (
            <a
              key={n.slug}
              href={`/${n.slug}`}
              className="group rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3.5 transition-colors hover:border-yellow-400/50"
            >
              <span className="text-xl" aria-hidden="true">{n.emoji}</span>
              <span className="mt-1 block font-bold text-zinc-100 group-hover:text-yellow-300">{n.marca.replace('Cazador de ', '')}</span>
              <span className="block text-xs text-zinc-500">{n.busquedas.slice(0, 3).join(', ')}</span>
            </a>
          ))}
          <a
            href="/estudio/descuentos-inflados-mercado-libre"
            className="group rounded-xl border border-red-500/30 bg-red-500/5 px-4 py-3.5 transition-colors hover:border-red-400/60"
          >
            <span className="font-display text-xl font-black text-red-400">📉</span>
            <span className="mt-1 block font-bold text-zinc-100 group-hover:text-red-300">El estudio</span>
            <span className="block text-xs text-zinc-500">Cuántos descuentos de ML están inflados</span>
          </a>
          <Link
            href="/precio-hoy"
            className="group rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3.5 transition-colors hover:border-emerald-400/60"
          >
            <span className="font-display text-xl font-black text-emerald-400">$</span>
            <span className="mt-1 block font-bold text-zinc-100 group-hover:text-emerald-300">Precio hoy</span>
            <span className="block text-xs text-zinc-500">Cuánto sale un TV, un aire, una heladera</span>
          </Link>
        </div>
      </section>

      {/* Fecha comercial vigente: una sola fuente en lib/temporada.ts (se evalúa en cada rebuild, 3×/día) */}
      {/* Los celulares que iban acá (antes que estos banners en el celular) subieron arriba de todo (29/11) */}
      <DesdeAsistenteIA />
      <BannerTemporada />
      {/* Compras grandes (el tráfico de asistentes de IA llega con intención de
          ticket alto): las 3 mejores que no estén ya en el top 3. */}
      <TopOfertasHoy
        ofertas={comprasGrandes.length ? comprasGrandes : ticketAlto}
        tal_cual={comprasGrandes.length > 0}
        titulo="💎 Compras grandes: lo mejor de hoy"
        seccion="ticket_alto_home"
        id="ticket-alto-hoy"
      />
      {/* Del Black Friday a Navidad (27/11): link destacado a /regalos-navidad */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <EnlaceNavidad seccion="navidad_home" />
      </div>

      {herramientas.length >= 3 && (
        <>
          <TopOfertasHoy
            ofertas={herramientas}
            n={6}
            tal_cual
            titulo="🛠️ Herramientas y bicis en oferta hoy"
            seccion="herramientas_bicis_home"
            id="herramientas-bicis-hoy"
          />
          <p className="max-w-7xl mx-auto px-4 sm:px-6 pt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <Link href="/mejores/mejores-taladros" className="font-semibold text-yellow-400 hover:text-yellow-300">Taladros →</Link>
            <Link href="/mejores/mejores-soldadoras" className="font-semibold text-yellow-400 hover:text-yellow-300">Soldadoras →</Link>
            <Link href="/mejores/mejores-bicicletas" className="font-semibold text-yellow-400 hover:text-yellow-300">Bicicletas →</Link>
          </p>
        </>
      )}
      <LoMasSeCompra ofertas={ofertasLight} />
      {tendencias && <TendenciasML datos={tendencias} />}
      <ColchonesDestacados ofertas={colchones} />
      {/* Importados: el menú y los rubros están ocultos en celular, así que el
          acceso a /aliexpress va visible en todos los tamaños. */}
      <section aria-label="Importados" className="max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-2">
        <Link
          href="/aliexpress"
          className="flex items-center justify-between gap-3 rounded-xl border border-orange-500/30 bg-orange-500/5 px-4 py-3 transition-colors hover:border-orange-400/60"
        >
          <span>
            <span className="block font-bold text-zinc-100">🌎 Importados: ofertas de AliExpress</span>
            <span className="block text-xs text-zinc-400">Tecnología y accesorios baratos, con envío internacional (15 a 40 días)</span>
          </span>
          <span className="text-sm font-bold text-orange-300 whitespace-nowrap">Ver →</span>
        </Link>
      </section>

      {/* Grid con búsqueda y filtros */}
      <section id="ofertas" className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-6 sm:py-8 scroll-mt-16">
        {ofertas.length === 0 ? (
          <p className="text-center text-zinc-500 py-16">
            Estamos cazando las ofertas de hoy… volvé en un rato 🎯
          </p>
        ) : (
          <OfertasGrid
            ofertas={conSpark(ofertasLight.slice(0, OFERTAS_EN_HTML))}
            total={ofertasLight.length}
            telegramUrl={TELEGRAM_URL}
            omitirIds={ofertasLight.length > 6 && ofertasLight.length < 40 ? Array.from(top3Ids) : undefined}
          />
        )}
      </section>

      <section id="verificador-movil" className="sm:hidden max-w-3xl mx-auto px-4 pb-10 scroll-mt-20">
        <h2 className="font-display text-xl font-black mb-1">¿Viste una oferta en otro lado?</h2>
        <p className="text-sm text-zinc-400 mb-4">Pegá el link de Mercado Libre y te decimos si el descuento es real, con el historial de precios.</p>
        <Verificador idPrefijo="vm" />
      </section>

      {/* Descuentos inflados de hoy: después de la grilla (el verificador y los
          contadores van primero). Sin link de afiliado: lleva a la página propia. */}
      {infladas.casos.length > 0 && (
        <section aria-labelledby="infladas-hoy" className="max-w-3xl mx-auto px-4 pb-10">
          <div className="overflow-hidden rounded-2xl border border-red-500/30 bg-red-500/[0.04] p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="infladas-hoy" className="font-display text-xl sm:text-2xl font-black">Descuentos inflados de hoy</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Ofertas con precio tachado que ya registramos más baratas. Por eso no están en la grilla de arriba.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="stamp hidden shrink-0 rotate-[-9deg] rounded-md border-[3px] border-red-500 px-2 py-0.5 font-display text-sm font-black tracking-widest text-red-400 sm:block"
              >
                INFLADO
              </span>
            </div>
            <ul className="mt-4 divide-y divide-zinc-800 border-y border-zinc-800">
              {sinOmen(infladas.casos).slice(0, 3).map(c => (
                <li key={c.id}>
                  <Link href={`/descuentos-inflados#${c.id}`} className="group flex items-center gap-3 py-3">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white">
                      {c.img && <Image src={c.img} alt="" fill unoptimized className="object-contain p-1" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-zinc-200 group-hover:text-red-300">{c.titulo}</span>
                      <span className="block text-xs text-zinc-400 tabular-nums">
                        Tachado {pesos(c.precio_tachado)} · el{' '}
                        {diaMes(c.minimo_fecha, infladas.fecha)} lo registramos a{' '}
                        <span className="font-semibold text-zinc-200">{pesos(c.minimo_registrado)}</span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/descuentos-inflados" className="mt-4 inline-block text-sm font-bold text-red-400 hover:text-red-300">
              Ver {infladas.casos.length > 3 ? `los ${infladas.casos.length} casos` : 'los casos'} de hoy y cómo los medimos →
            </Link>
          </div>
        </section>
      )}

      {/* Seguir en redes (rediseño 27/11): mismo lugar que el viejo CTA del canal */}
      <BloqueSeguir className="pb-4" />
      <section className="max-w-2xl mx-auto px-4 pb-4 text-center">
        <p className="text-xs text-zinc-600 mt-6">
          ¿Revendés en Mercado Libre?{' '}
          {/* Absoluto a propósito: en cazadordeofertas.com.ar la raíz vuelve a esta misma página */}
          <a href="https://calculadoraml.com.ar" className="text-yellow-400/80 hover:text-yellow-400 transition-colors">
            Mirá el margen de estos productos en CalculadoraML →
          </a>
        </p>
      </section>

      {/* FAQ: visible para gente Y para que Google/IA la puedan citar */}
      <section className="max-w-2xl mx-auto px-4 pb-16">
        <h2 className="text-lg font-black mb-4 text-center">Preguntas frecuentes</h2>
        <div className="space-y-3">
          {faqs.map(f => (
            <details
              key={f.q}
              className="group bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 open:bg-zinc-900/80"
            >
              <summary className="cursor-pointer text-sm font-bold text-zinc-100 list-none flex items-center justify-between gap-3">
                {f.q}
                <span className="text-yellow-400 shrink-0 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{f.a}</p>
              {f.link && (
                <Link href={f.link.href} className="mt-2 inline-block text-sm font-bold text-yellow-400 hover:text-yellow-300">
                  {f.link.texto}
                </Link>
              )}
            </details>
          ))}
        </div>
      </section>

      {/* Categorías: enlazado interno hacia las páginas por rubro (destino de «Rubros» en la barra inferior) */}
      <section id="rubros" className="max-w-2xl mx-auto px-4 pb-10 scroll-mt-20">
        <h2 className="font-display text-lg font-black mb-4 text-center">Ofertas por categoría</h2>
        <ul className="flex flex-wrap justify-center gap-2 mb-3">
          {NICHOS.map(n => (
            <li key={n.slug}>
              <a
                href={`/${n.slug}`}
                className="block rounded-full border border-yellow-400/40 bg-yellow-400/10 px-4 py-2 text-sm font-bold text-yellow-300 hover:bg-yellow-400/20 transition-colors"
              >
                {n.emoji} {n.marca.replace('Cazador de ', '')}
              </a>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap justify-center gap-2">
          {CATEGORIAS.map(c => (
            <li key={c.slug}>
              <a
                href={`/categoria/${c.slug}`}
                className="block rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-bold text-zinc-200 hover:border-yellow-400/40 hover:text-yellow-300 transition-colors"
              >
                {c.nombre}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Landings por tipo de oferta: enlaces internos desde la página más fuerte */}
      {LANDINGS.filter(indexableLanding).length > 0 && (
        <section className="max-w-2xl mx-auto px-4 pb-10">
          <h2 className="font-display text-lg font-black mb-4 text-center">Ofertas más buscadas hoy</h2>
          <ul className="flex flex-wrap justify-center gap-2">
            {/* 1/12: arriba Navidad y Verano; el Black Friday (27/11) queda al final, como algo que ya pasó. */}
            {[
              ['/regalos-navidad', '🎄 Regalos de Navidad'],
              ['/lo-mas-vendido', '🛒 Lo más vendido'],
              ['/hasta-cuando-comprar-para-navidad', '📦 Hasta cuándo comprar'],
              ['/verano', '☀️ Ofertas de verano'],
            ].map(([href, texto]) => (
              <li key={href}>
                <a
                  href={href}
                  className="block rounded-full border border-yellow-400/40 bg-yellow-400/10 px-4 py-2 text-sm font-bold text-yellow-300 hover:bg-yellow-400/20 transition-colors"
                >
                  {texto}
                </a>
              </li>
            ))}
            {/* Sin las landings «X% OFF»: ese % es el tachado de ML */}
            {LANDINGS.filter(indexableLanding).filter(l => !l.slug.includes('cyber-monday') && !l.nombre.includes('%')).map(l => (
              <li key={l.slug}>
                <a
                  href={`/ofertas/${l.slug}`}
                  className="block rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-bold text-zinc-200 hover:border-yellow-400/40 hover:text-yellow-300 transition-colors"
                >
                  {l.nombre}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/black-friday"
                className="block rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-bold text-zinc-400 hover:border-yellow-400/40 hover:text-yellow-300 transition-colors"
              >
                Después del Black Friday: qué sigue en oferta
              </a>
            </li>
          </ul>
        </section>
      )}

      {/* Comparativas de ticket alto */}
      <section className="max-w-2xl mx-auto px-4 pb-10">
        <h2 className="font-display text-lg font-black mb-4 text-center">Comparativas antes de comprar</h2>
        <ul className="space-y-2 text-center">
          {[
            // 1/12: primero lo que se compra ahora (verano y tecno para Navidad); las del Black Friday,
            // retituladas a diciembre, van al final.
            ...COMPARATIVAS_PRIMERO.flatMap(s => COMPARATIVAS.filter(c => c.slug === s)),
            ...COMPARATIVAS.filter(c => !COMPARATIVAS_PRIMERO.includes(c.slug) && !esBF(c.slug) && c.slug !== 'ofertas-cyber-monday'),
            ...COMPARATIVAS.filter(c => esBF(c.slug)),
          ].map(c => (
            <li key={c.slug}>
              <a href={`/mejores/${c.slug}`} className="text-sm font-bold text-yellow-400/90 hover:text-yellow-300">
                📊 {c.titulo}
              </a>
            </li>
          ))}
          <li>
            <Link href="/precio" className="text-sm font-bold text-yellow-400/90 hover:text-yellow-300">
              📈 Historial de precios de productos de ticket alto
            </Link>
          </li>
        </ul>
      </section>

      {/* Guías: contenido citable + enlazado interno */}
      <section className="max-w-2xl mx-auto px-4 pb-12">
        <h2 className="font-display text-lg font-black mb-4 text-center">Guías para comprar mejor</h2>
        <ul className="space-y-2">
          {GUIAS.map(g => (
            <li key={g.slug}>
              <a
                href={`/guias/${g.slug}`}
                className="block rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm font-semibold text-zinc-200 hover:border-yellow-400/40 hover:text-yellow-300 transition-colors"
              >
                {g.titulo} <span className="text-yellow-400">→</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Footer brand="ofertas" />
      {anclaHome && (
        <CtaFijoML
          titulo={anclaHome.titulo}
          precio={precioBarraFija(destacado, anclaHome.id_ml) ?? '$' + Math.round(anclaHome.precio_actual).toLocaleString('es-AR')}
          url={anclaHome.url_producto}
          desde={420}
          sobreNav
          seccion="ancla_home_fija"
        />
      )}
      <BackToTop sobreNav />
      <NavInferior pagina="hoy" />
      <AvisoSeguir dosBarras />
      <AnclaVerificador />
    </main>
  )
}
