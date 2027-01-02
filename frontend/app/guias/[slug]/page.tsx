import RegalosPorPrecio from '@/components/RegalosPorPrecio'
import type { Metadata } from 'next'
import GuiasNavidad from '@/components/GuiasNavidad'
import GuiaCarosBloque from '@/components/GuiaCarosBloque'
import GuiaRegalosBloque from '@/components/GuiaRegalosBloque'
import { cargarRegalos1219, esGuiaRegalos1219, MIN_REGALOS_VIGENTES } from '@/lib/guias-regalos-1219'
import Link from 'next/link'
import { descripcionSeo, tituloSeo } from '@/lib/seo'
import { guiaCarosViva, SLUG_GUIA_CAROS } from '@/lib/guia-caros-viva'
import { airesPortatilSplit, SLUG_PORTATIL_SPLIT } from '@/lib/aires-portatil-split-vivo'
import { notebooksEstudio, SLUG_NOTEBOOK_ESTUDIO } from '@/lib/notebooks-estudio-vivo'
import { SLUG_TV_65_75, tv65o75 } from '@/lib/tv-65-75-vivo'
import { SLUG_TV_55, tv55 } from '@/lib/tv-55-vivo'
import { airesPortatiles, SLUG_AIRE_PORTATIL } from '@/lib/aires-portatiles-vivo'
import { airesGrandes, SLUG_AIRES_GRANDES } from '@/lib/aires-grandes-vivo'
import { nitroVsTuf, SLUG_NITRO_TUF } from '@/lib/notebooks-gamer-vivo'
import { heladerasSideBySide, SLUG_HELADERA_SBS } from '@/lib/heladeras-sbs-vivo'
import { celularesPresupuesto, SLUG_CELULARES_PRESUPUESTO } from '@/lib/celulares-presupuesto-vivo'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import AvisoBFRubro from '@/components/AvisoBFRubro'
import GuiaBFPage from '@/components/black-friday/GuiaBF'
import { GUIAS_REGALOS_0912 } from '@/lib/guias-regalos-0912'
import { GUIAS, fechasGuia, getGuia as getGuiaBase } from '@/lib/guias'
import {
  ETIQUETA_MODO_BF,
  aBlackFridayTrasCyber,
  etapaBlackFriday,
  eventosModoBF,
  modoBF,
  textoModoBF,
  tituloModoBF,
  type ModoBF,
} from '@/lib/cybermonday'
import { GUIA_CYBER_A_LANDING_BF } from '@/lib/bf-enlaces'
import TerminoBF from '@/components/black-friday/TerminoBF'
import EnlaceNavidad from '@/components/EnlaceNavidad'
import { descripcionConNavidad, guiaLlevaNavidad, terminoBF } from '@/lib/navidad-post-bf'

// Black Friday (26/11/2026): title, H1 y hero de las guías BF y «…-cyber-monday» siguen el modo del
// día (lib/cybermonday.ts, modoBF) sin esperar al deploy agrupado: una regeneración por hora y por
// página como mucho, solo si alguien la visita.
export const revalidate = 43200

/** Guía que sigue el modo del Black Friday: las BF y las «…-cyber-monday» (ya hablan del Black Friday). */
const guiaConModoBF = (slug: string) => slug.includes('cyber-monday') || slug.includes('black-friday') || esGuiaBF(slug)

/** Las guías «…-cyber-monday» ya están en Google: misma dirección, pero pasado el evento
 *  el título y la descripción hablan del Black Friday. Las guías BF y esas, además, pasan
 *  title/H1/respuesta corta al modo del día (previa / hoy / últimas horas / terminó). */
function getGuia(slug: string, modo: ModoBF = modoBF()) {
  const g = getGuiaBase(slug)
  if (!g || !guiaConModoBF(g.slug)) return g
  const cyber = g.slug.includes('cyber-monday')
  const bf = (t: string) => (cyber ? aBlackFridayTrasCyber(eventosModoBF(t, modo)) : eventosModoBF(t, modo))
  const m = (t: string) => textoModoBF(bf(t), modo)
  return {
    ...g,
    titulo: m(g.titulo),
    descripcion: m(g.descripcion),
    ...(g.seoTitulo ? { seoTitulo: tituloModoBF(bf(g.seoTitulo), modo, 60) } : {}),
    ...(g.seoDescripcion ? { seoDescripcion: descripcionSeo(m(g.seoDescripcion)) } : {}),
    pregunta: m(g.pregunta),
    respuestaCorta: m(g.respuestaCorta),
    secciones: cyber ? g.secciones.map(s => ({ ...s, h: bf(s.h), p: s.p.map(t => bf(t)) })) : g.secciones,
    faq: g.faq?.map(f => ({ q: m(f.q), a: bf(f.a) })),
    ...(g.cta ? { cta: { ...g.cta, titulo: m(g.cta.titulo) } } : {}),
  }
}
import { DEALS_URL, MARCA, ORG_ID, TELEGRAM_URL, WEBSITE_ID, WHATSAPP_URL, X_URL } from '@/lib/marca'
import { getComparativa, productosDe } from '@/lib/comparativas'
import { getOfertas, getProductos } from '@/lib/productos'
import { landingsDeGuia } from '@/lib/landings'
import { ctaDeGuia } from '@/lib/ctaguias'
import CtaCalculadora from '@/components/CtaCalculadora'
import CtaFijoML from '@/components/CtaFijoML'
import { elegirDestacado } from '@/components/DestacadoML'
import { equiposDeGuia, guiaIndexable } from '@/lib/guias-equipos'
import { etiquetaEdad, edadVieja } from '@/lib/frescura'
import { duelosConPrecio } from '@/lib/vs'
import { presupuestosConEquipos } from '@/lib/presupuesto'
import CajaQueConviene from '@/components/CajaQueConviene'
import { cajaDeGuia, ofertasDeCategoriaGuia, ofertasDeProductoGuia } from '@/lib/queconviene'
import { esAccesorioNoDestacar, esMarcaExcluida } from '@/lib/prioridades'
import { estadoRallyGuia, guiaRallyIndexable } from '@/lib/rallies-navidad'
import { slugsSeguidos } from '@/lib/seguimiento'
import { puentesDeGuia } from '@/lib/puentes-navidad'
import CtaOfertaDestacada from '@/components/CtaOfertaDestacada'
import EnlacesBF from '@/components/EnlacesBF'
import { MAX_TITULO_CTA, SEO_CTA, ctaDestacado, desdeCta } from '@/lib/cta-destacados'
import { LANDINGS_BF, getLandingBF, productosBF, type ProductoBF } from '@/lib/black-friday-landings'
import { GUIA_BF_A_LANDING, esGuiaBF, fechaAR } from '@/lib/bf-guias'
import { breadcrumbLD, itemListLD } from '@/lib/bf-jsonld'
import { Tarjeta } from '@/components/black-friday/LandingBF'
import { conOficial } from '@/lib/links-oficiales'
import { SIN_LINK } from '@/lib/afiliado'
import ProductosConLink from '@/components/ProductosConLink'
import RegalosConLink from '@/components/RegalosConLink'

/** Guías BF sin componente propio (lib/bf-guias.ts): productos de su landing (los 3 primeros) o, en la
 *  guía general, el recomendado de cada landing. Sin landing del rubro: ninguno. */
function productosGuiaBF(slug: string): ProductoBF[] {
  if (!esGuiaBF(slug)) return []
  const landing = GUIA_BF_A_LANDING[slug] ? getLandingBF(GUIA_BF_A_LANDING[slug]!) : undefined
  if (landing) return productosBF(landing).slice(0, 3)
  if (slug === 'black-friday-argentina-que-conviene-comprar') {
    return LANDINGS_BF.map(l => productosBF(l)[0]).filter((p): p is ProductoBF => !!p).slice(0, 4)
  }
  return []
}

const GUIAS_TITULO_PRECIO = new Set(['mejor-celular-para-jugar', 'que-motorola-comprar-moto-g-o-edge'])

export function generateStaticParams() {
  return GUIAS.map(g => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGuia((await params).slug)
  if (!g) return {}
  const url = `${DEALS_URL}/guias/${g.slug}`
  // Regalos para él / para ella: con menos de MIN_REGALOS_VIGENTES productos vigentes (dato de más de 48 h) queda noindex.
  const regalosIndexables = !esGuiaRegalos1219(g.slug) || ((await cargarRegalos1219(g.slug))?.productos.length ?? 0) >= MIN_REGALOS_VIGENTES
  // T-002 (15/11): guías con muchas vistas y pocos clics en Search Console. Año 2026 y, si hoy hay
  // equipos, «desde $X» (el más barato de los que muestra la guía). Solo las de esta lista.
  let titulo = tituloSeo(g.titulo, [n => `${n} — Cazador de Ofertas AR`, n => n])
  let descripcion = descripcionSeo(g.descripcion)
  if (GUIAS_TITULO_PRECIO.has(g.slug)) {
    const precios = equiposDeGuia(g).map(e => e.precio).filter(n => n > 0)
    const desde = precios.length ? `$${Math.round(Math.min(...precios)).toLocaleString('es-AR')}` : ''
    const conAnio = /20\d\d/.test(g.titulo) ? g.titulo : `${g.titulo} (2026)`
    const sufijo = desde ? `: desde ${desde}` : ''
    titulo = tituloSeo(conAnio, [n => `${n}${sufijo} — Cazador de Ofertas AR`, n => `${n}${sufijo}`, n => n])
    descripcion = descripcionSeo(
      // Pasado el Black Friday (29/11), «con vista al Black Friday» quedaba viejo: ahora mira a Navidad.
      terminoBF()
        ? desde ? `Hoy desde ${desde} en Mercado Libre, con vista a Navidad 2026. ${g.descripcion}` : `${g.descripcion} Actualizada a 2026, con vista a Navidad.`
        : desde ? `Hoy desde ${desde} en Mercado Libre, con vista al Black Friday 2026. ${g.descripcion}` : `${g.descripcion} Actualizada a 2026, con vista al Black Friday.`,
    )
  }
  // Textos puestos a mano por CTR bajo en Search Console (lote 24/11): pisan a los automáticos.
  if (g.seoTitulo) titulo = g.seoTitulo
  if (g.seoDescripcion) descripcion = g.seoDescripcion
  // Lote ctr-cta (24/11): guías de celulares con bloque destacado. El «desde $X» sale de los
  // productos que muestra el bloque (precio visto hace 7 días o menos); sin precio, sin «desde».
  const seoCta = SEO_CTA[`/guias/${g.slug}`]
  if (seoCta) {
    const desde = desdeCta(ctaDestacado(`/guias/${g.slug}`))
    titulo = tituloSeo('', seoCta.titulo(desde), MAX_TITULO_CTA)
    descripcion = descripcionSeo(seoCta.descripcion(desde))
  }
  // Guías BF ya terminado el Black Friday: la description suma los regalos de Navidad (si entra).
  if (guiaConModoBF(g.slug)) {
    const landing = g.bf?.landing ?? GUIA_BF_A_LANDING[g.slug] ?? GUIA_CYBER_A_LANDING_BF[g.slug]
    descripcion = descripcionConNavidad(descripcion, modoBF(), landing ? getLandingBF(landing)?.rubro : undefined)
  }
  return {
    metadataBase: new URL(DEALS_URL),
    title: titulo,
    description: descripcion,
    alternates: { canonical: url },
    // Guía con equipos que hoy no llega al mínimo, o un rally fuera de ventana / sin fichas: noindex.
    ...(!g.borrador && guiaIndexable(g) && guiaRallyIndexable(g.slug, new Date(), slugsSeguidos()) && regalosIndexables
      ? {}
      : { robots: { index: false, follow: true } }),
    openGraph: {
      title: titulo,
      description: descripcion,
      url,
      type: 'article',
      locale: 'es_AR',
      siteName: 'Cazador de Ofertas AR',
      images: [{ url: `${DEALS_URL}/guias/${g.slug}/opengraph-image`, alt: titulo }],
    },
    twitter: { card: 'summary_large_image', title: titulo, description: descripcion, images: [`${DEALS_URL}/guias/${g.slug}/opengraph-image`] },
  }
}

export default async function GuiaPage({ params }: { params: Promise<{ slug: string }> }) {
  const base = getGuia((await params).slug)
  if (!base) notFound()
  // Regalos caros de Navidad: respuesta corta y preguntas con los precios leídos hoy (mismos JSON que /lo-mas-vendido).
  const viva = base.slug === SLUG_GUIA_CAROS ? await guiaCarosViva() : null
  // Regalos para él / para ella (19/12): productos con precio y entrega leídos, ocultos solos si el dato tiene más de 48 h.
  const regalos = esGuiaRegalos1219(base.slug) ? await cargarRegalos1219(base.slug) : null
  // Aire portátil o split: tabla y precios del catálogo, solo si se leyeron hoy o ayer.
  const aires = base.slug === SLUG_PORTATIL_SPLIT ? airesPortatilSplit(getProductos()) : null
  // Notebook para estudiar: mismo criterio (tabla y frase solo con precios leídos hoy o ayer).
  const estudio = base.slug === SLUG_NOTEBOOK_ESTUDIO ? notebooksEstudio(getProductos()) : null
  // 65 o 75 pulgadas: mismo criterio.
  const teles = base.slug === SLUG_TV_65_75 ? tv65o75(getProductos()) : null
  // Smart TV de 55: la tabla sale siempre; los montos, solo si se leyeron hoy o ayer.
  const teles55 = base.slug === SLUG_TV_55 ? tv55(getProductos()) : null
  // Qué aire portátil: la tabla sale siempre; los montos, solo si se leyeron hoy o ayer.
  const portatiles = base.slug === SLUG_AIRE_PORTATIL ? airesPortatiles(getProductos()) : null
  // Aire para ambientes grandes: la tabla sale siempre; los montos, solo si se leyeron hoy o ayer.
  const grandes = base.slug === SLUG_AIRES_GRANDES ? airesGrandes(getProductos()) : null
  // Nitro V 15 vs TUF A15: tabla y precios solo si se leyeron hoy o ayer.
  const gamer = base.slug === SLUG_NITRO_TUF ? nitroVsTuf(getProductos()) : null
  // Side by side o freezer arriba: la tabla sale siempre; los montos, solo si se leyeron hoy o ayer.
  const sbs = base.slug === SLUG_HELADERA_SBS ? heladerasSideBySide(getProductos()) : null
  // Celulares por presupuesto: igual, y además suma preguntas «hasta $X» con el precio leído.
  const celus = base.slug === SLUG_CELULARES_PRESUPUESTO ? celularesPresupuesto(getProductos()) : null
  const conPrecio = aires ?? estudio ?? teles ?? grandes ?? gamer ?? sbs ?? celus ?? teles55 ?? portatiles
  const g = viva
    ? { ...base, respuestaCorta: viva.respuestaCorta, faq: [...viva.faq, ...(base.faq ?? []).filter(f => !/llegue antes del 24|aseguro de que llegue/i.test(f.q))] }
    : conPrecio
    ? {
        ...base,
        respuestaCorta: `${base.respuestaCorta} ${conPrecio.frase}`.trim(),
        tabla: conPrecio.tabla,
        faq: celus ? [...celus.faq, ...(base.faq ?? []).filter(f => !celus.faq.some(v => v.q === f.q))] : base.faq,
      }
    : base
  // Guías de Black Friday 2026 (lib/guias-bf-2026.ts): recomendado y botón de afiliado arriba, sin descuentos.
  if (g.bf) return <GuiaBFPage g={g} />
  const url = `${DEALS_URL}/guias/${g.slug}`
  const estadoRally = estadoRallyGuia(g.slug, new Date(), slugsSeguidos())
  // Guías de Black Friday (lib/bf-guias.ts): sin % de descuento ni «mínimo» (no van la tira de ofertas
  // del día ni la caja «qué conviene»); en su lugar, los elegidos de la landing BF con su botón.
  const guiaBF = esGuiaBF(g.slug)
  const modo = modoBF()
  const conModoBF = guiaConModoBF(g.slug)
  // Guías «…-cyber-monday» con tráfico (lib/bf-enlaces.ts): el botón de la respuesta corta va a la landing BF del rubro.
  const landingCyberBF = GUIA_CYBER_A_LANDING_BF[g.slug] ? getLandingBF(GUIA_CYBER_A_LANDING_BF[g.slug]) : undefined
  const landingBF = guiaBF && GUIA_BF_A_LANDING[g.slug] ? getLandingBF(GUIA_BF_A_LANDING[g.slug]!) : landingCyberBF
  const elegidosBF = productosGuiaBF(g.slug)
  const comp = g.comparativa ? getComparativa(g.comparativa) : undefined
  // Guías de tecnología: los equipos del comparador que cumplen su criterio (precio de hoy y su precio habitual).
  const equipos = equiposDeGuia(g)
  // Sin comparativa propia: ofertas recientes de la categoría de la guía (1/12; antes, los mínimos
  // históricos de todo el sitio: un colchón en la guía de auriculares). Sin categoría, nada. Vendedores, no.
  const deVendedor = /vend|comisi|tiendanube|factur|monotrib/.test(g.slug)
  const crudas = equipos.length > 0 || guiaBF
    ? []
    : comp
    ? productosDe(comp)
    : deVendedor
    ? []
    : g.producto && ofertasDeProductoGuia(g, getOfertas()).length > 0
    ? ofertasDeProductoGuia(g, getOfertas())
    : ofertasDeCategoriaGuia(g, getOfertas())
  // Sin accesorios ni marcas excluidas. Si no queda ninguno, no hay tira ni barra fija.
  // Reyes: los regalos con link propio (RegalosConLink) reemplazan la tira y la barra fija.
  const esReyes = g.slug.startsWith('regalos-de-reyes-2027')
  const ofertas = (esReyes ? [] : crudas).filter(p => !esAccesorioNoDestacar(p.titulo) && !esMarcaExcluida(p.titulo))
    // 31/12: sin link propio la tarjeta queda sin botón; no se muestra.
    .filter(p => conOficial(p.url_producto) !== SIN_LINK).slice(0, 4)
  // Barra fija de compra en celular: solo si la guía muestra ofertas reales del día.
  const destacado = ofertas.length > 0 ? elegirDestacado(ofertas) : undefined
  // 31/12: primero los que tienen botón (link propio); la barra fija solo con uno de esos.
  const equiposVista = [...equipos].sort((a, b) => Number(conOficial(b.url) !== SIN_LINK) - Number(conOficial(a.url) !== SIN_LINK))
  const equipoFijo = equipos.find(e => conOficial(e.url) !== SIN_LINK)
  // Los /vs y /mejor solo existen mientras tienen precio: un link a uno que hoy no está sería un 404.
  const vivos = new Set([
    ...duelosConPrecio().map(x => `/vs/${x.duelo.slug}`),
    ...presupuestosConEquipos().map(x => `/mejor/${x.p.slug}`),
  ])
  const propios = (g.enlaces ?? []).filter(e => !/^\/(vs|mejor)\//.test(e.href) || vivos.has(e.href))
  const ya = new Set(propios.map(e => e.href))
  const enlaces = [...propios, ...puentesDeGuia(g.slug).filter(e => !ya.has(e.href))]
  const fechas = viva ? { ...fechasGuia(g.slug), modificada: viva.modificada } : fechasGuia(g.slug)
  // Guías que mencionan «los duelos» en el texto: los /vs vivos van arriba, no solo al final.
  const duelosArriba = /duelo/i.test(JSON.stringify([g.respuestaCorta, g.secciones, g.faq])) ? enlaces.filter(e => /^\/vs\//.test(e.href)).slice(0, 4) : []
  // 3 guías relacionadas: primero las del mismo rubro, después las vecinas en la lista (nunca borradores).
  const otras = GUIAS.filter(x => x.slug !== g.slug && !x.borrador && !x.slug.includes('rally') && !esMarcaExcluida(x.titulo))
  const i0 = Math.max(0, GUIAS.findIndex(x => x.slug === g.slug))
  const vecinas = [...otras.slice(i0), ...otras.slice(0, i0)]
  const relacionadas = [...vecinas.filter(x => g.categoria && x.categoria?.slug === g.categoria.slug), ...vecinas].filter((x, i, a) => a.indexOf(x) === i).slice(0, 3)
  // Guías de alto impresiones y bajo CTR en Search Console (lote 24/11, lib/cta-destacados.ts):
  // bloque de productos elegidos con botón arriba. Si está, reemplaza a la caja «qué conviene».
  const destacadoGuia = ctaDestacado(`/guias/${g.slug}`)
  const queConviene = guiaBF || destacadoGuia ? [] : cajaDeGuia(g)
  const cta = ctaDeGuia(g)
  // Bloque Black Friday 2026: solo hasta el viernes 27/11 (hora argentina). Link a la comparativa
  // del rubro únicamente si existe en lib/comparativas.ts.
  const bf = etapaBlackFriday().etapa === 'despues'
    ? null
    : { comparativa: g.categoria && getComparativa(`black-friday-${g.categoria.slug}`) ? `black-friday-${g.categoria.slug}` : null }
  // La caja del medio va después de la mitad de las secciones (en guías cortas, tras la primera).
  const medio = Math.ceil(g.secciones.length / 2) - 1
  const org = { '@type': 'Organization', '@id': ORG_ID, name: MARCA, url: DEALS_URL }

  // Guía BF con landing del rubro: el botón de la respuesta corta lleva a esa landing (enlazado guía → landing).
  const ctaHref = landingBF ? `/mejores/${landingBF.slug}` : g.cta ? g.cta.href : g.categoria ? `/categoria/${g.categoria.slug}` : DEALS_URL
  const ctaBoton = landingBF ? `${landingBF.emoji} Ver ${landingBF.rubro.toLowerCase()} del Black Friday 2026 →` : g.cta ? g.cta.boton : g.categoria ? `Ver ${g.categoria.nombre} en oferta 🎯` : 'Ver las ofertas de hoy 🎯'

  const directo = !landingBF && !g.cta && !g.categoria ? destacado : undefined

  // Regalos de Navidad y verano: la respuesta va pegada al H1 (la citan los asistentes de IA).
  const respuestaArriba = /regal|verano/.test(g.slug)
  const cajaRespuesta = (
    <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4 mb-8">
      <p className="text-xs font-bold text-yellow-400 mb-1">RESPUESTA CORTA</p>
      <p className="text-zinc-200 leading-relaxed">
        <strong>{g.pregunta}</strong> {g.respuestaCorta}
      </p>
      <p className="mt-2 text-xs text-zinc-500">
        Actualizado el <time dateTime={fechas.modificada}>{fechaAR(fechas.modificada)}</time>
      </p>
      {conModoBF && (
        <a href="/black-friday" data-seccion="guia_link_black_friday" className="mt-2 flex min-h-11 items-center justify-center text-sm font-bold text-yellow-400 underline underline-offset-2 hover:text-yellow-300">
          Todo el Black Friday 2026 →
        </a>
      )}
    </div>
  )

  const recomendados: { name: string; url?: string }[] = equipos.length > 0
    ? equipos.map(e => ({ name: e.titulo, url: e.url }))
    : [
        ...queConviene.map(c => ({ name: c.titulo, url: c.url })),
        ...(destacadoGuia?.productos ?? []).map(c => ({ name: c.nombre, url: c.url })),
        ...ofertas.map(p => ({ name: p.titulo, url: p.url_producto })),
        ...(viva?.bloque?.tabla ?? []).map(p => ({ name: p.titulo })),
        ...(g.tabla?.filas ?? []).map(f => ({ name: String(f[0]) })),
      ].filter((r, i, a) => !esMarcaExcluida(r.name) && a.findIndex(x => x.name === r.name) === i)
  // Regalos sin lista de productos (mamá): las recomendaciones son sus secciones visibles.
  if (!recomendados.length && respuestaArriba) recomendados.push(...g.secciones.map(s => ({ name: s.h })))

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.titulo,
      description: g.descripcion,
      inLanguage: 'es-AR',
      mainEntityOfPage: url,
      datePublished: fechas.publicada,
      dateModified: fechas.modificada,
      author: org,
      publisher: org,
      isPartOf: { '@id': WEBSITE_ID },
    },
    guiaBF
      ? breadcrumbLD([
          { name: 'Ofertas de hoy', item: DEALS_URL },
          { name: 'Black Friday 2026', item: `${DEALS_URL}/black-friday` },
          { name: g.titulo, item: url },
        ])
      : {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: DEALS_URL },
            { '@type': 'ListItem', position: 2, name: 'Guías', item: `${DEALS_URL}/guias` },
            { '@type': 'ListItem', position: 3, name: g.titulo, item: url },
          ],
        },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: g.pregunta, acceptedAnswer: { '@type': 'Answer', text: g.respuestaCorta } },
        ...(g.faq ?? []).map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      ],
    },
    ...(equipos.length > 0
      ? [itemListLD(g.equipos!.titulo, url, equipos.map(e => ({ nombre: e.titulo, url: e.url, img: e.img, precio: edadVieja(e.dias) ? null : e.precio })))]
      : recomendados.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: `Recomendados: ${g.titulo}`,
            itemListElement: recomendados.map((r, i) => ({ '@type': 'ListItem', position: i + 1, ...r })),
          },
        ]
      : []),
    // Guías BF: Product + Offer solo con precio visto hace 7 días o menos (lib/bf-jsonld.ts); sin ratings.
    ...(elegidosBF.length > 0 ? [itemListLD(`Los que elegimos: ${g.titulo}`, url, elegidosBF)] : []),
  ]

  return (
    <main className="min-h-screen">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href={DEALS_URL} className="font-display text-lg font-extrabold tracking-tight">
            🎯 <span className="text-yellow-400">Cazador de Ofertas</span>
          </a>
          <a
            href={DEALS_URL}
            className="text-xs font-bold text-black bg-yellow-400 hover:bg-yellow-300 px-3 py-1.5 rounded-full"
          >
            Ver ofertas de hoy →
          </a>
        </div>
      </header>

      {/* Black Friday 27/11: link a la landing del rubro (lib/bf-enlaces.ts), se apaga tras el 30/11 */}
      <AvisoBFRubro ruta={`/guias/${g.slug}`} />

      <article className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        <p className="text-xs font-bold tracking-widest text-yellow-400 mb-3">{conModoBF ? `GUÍA · ${ETIQUETA_MODO_BF[modo]}` : 'GUÍA'}</p>
        <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-6 [text-wrap:balance]">
          {g.titulo}
        </h1>
        {respuestaArriba && cajaRespuesta}
        {estadoRally === 'termino' && (
          <p className="mb-6 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-300">
            Esta selección ya no está disponible. Las ofertas de hoy están en{' '}
            <Link href="/regalos-navidad" className="font-bold text-yellow-400 hover:underline">regalos de Navidad</Link>.
          </p>
        )}
        {estadoRally === 'pronto' && (
          <p className="mb-6 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-300">
            Esta selección todavía no está publicada. Mientras tanto, mirá{' '}
            <Link href="/regalos-navidad" className="font-bold text-yellow-400 hover:underline">los regalos de Navidad por presupuesto</Link>.
          </p>
        )}
        {estadoRally === 'poco' && (
          <p className="mb-6 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-300">
            Hoy no hay suficientes productos en esta selección. Mirá{' '}
            <Link href="/regalos-navidad" className="font-bold text-yellow-400 hover:underline">los regalos de Navidad</Link>.
          </p>
        )}
        {conModoBF && <TerminoBF modo={modo} landing={landingBF?.slug} className="mb-6" />}

        {/* Propuesta 1 (19/11): guías que más entran de Google, producto con botón en la primera pantalla. */}
        <CajaQueConviene items={queConviene} seccion="queconviene_guia" className="mb-6" />
        <CtaOfertaDestacada cta={destacadoGuia} className="mb-6" />
        {/* 8/12: el botón de la guía va antes del texto, para que se vea sin scrollear en celular. */}
        {/* 10/12: sin rubro ni comparativa propia, el botón va directo a la publicación del producto del día. */}
        {directo && <p className="mb-2 text-sm text-zinc-300 line-clamp-2">{directo.titulo}</p>}
        <a
          href={directo ? conOficial(directo.url_producto) : ctaHref}
          {...(directo ? { target: '_blank', rel: 'sponsored nofollow noopener', 'data-seccion': 'guia_boton_directo' } : {})}
          className="mb-6 flex min-h-12 items-center justify-center rounded-xl bg-yellow-400 px-4 py-3 text-center font-black text-black hover:bg-yellow-300 transition-colors"
        >
          {directo ? `Ver en Mercado Libre · $${Math.round(directo.precio_actual).toLocaleString('es-AR')}` : ctaBoton}
        </a>
        {/* Guías de rubros que se regalan (notebooks, celulares, TV, juguetes…): link a /regalos-navidad */}
        {(guiaLlevaNavidad(g.slug) || conModoBF) && <EnlaceNavidad seccion={`navidad_guia_${g.slug}`} className="mb-6" />}

        {/* 16/12 Estratega: Clarity 14-16/12, la guía de regalos por presupuesto = 3 sesiones, 3 quick backs. Atajos por precio en la primera pantalla. */}
        {respuestaArriba && /regal/.test(g.slug) && g.slug !== 'regalos-de-navidad-hasta-100000-pesos' && (
          <RegalosPorPrecio seccion="regalos_por_precio_guia" className="mb-6" />
        )}

        {!respuestaArriba && cajaRespuesta}

        {/* Enlazado interno a /black-friday y sus landings (lib/bf-enlaces.ts, guías top de GSC). */}
        <EnlacesBF ruta={`/guias/${g.slug}`} className="-mt-4 mb-8" />

        {elegidosBF.length > 0 && (
          <section className="mb-8" aria-label="Los que elegimos para el Black Friday" data-seccion={`guiabf_${g.slug}_elegidos`}>
            <h2 className="font-display text-xl sm:text-2xl font-black mb-3">
              {landingBF ? 'Los que elegimos para el Black Friday 2026' : 'Lo que elegimos por rubro'}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {elegidosBF.map((p, i) => (
                <Tarjeta key={p.id} p={p} slug={`guia_${g.slug}`} pos={i + 1} />
              ))}
            </ul>
            {landingBF && (
              <a href={`/mejores/${landingBF.slug}`} className="mt-3 inline-block text-sm font-bold text-yellow-400 hover:underline">
                Ver la lista completa: {landingBF.rubro} del Black Friday 2026 →
              </a>
            )}
          </section>
        )}

        {esReyes && <RegalosConLink seccion={`guia_${g.slug}_regalos`} />}
        {!esReyes && ofertas.length === 0 && equipos.filter(e => conOficial(e.url) !== SIN_LINK).length < 3 && <ProductosConLink slug={g.slug} />}

        {ofertas.length > 0 && (
          <section className="mb-8 -mx-4 sm:mx-0" aria-label="En oferta hoy">
            <p className="px-4 sm:px-0 text-xs font-bold tracking-widest text-yellow-400 mb-2">🔥 EN OFERTA HOY</p>
            <ul className="flex gap-3 overflow-x-auto px-4 sm:px-0 pb-1 snap-x">
              {ofertas.map(p => (
                <li key={p.id_ml} className="snap-start shrink-0 w-40 rounded-2xl border border-zinc-800 bg-zinc-900 p-2">
                  <a href={conOficial(p.url_producto)} rel="sponsored nofollow noopener" target="_blank" data-seccion={`guia_${g.slug}_oferta_hoy`} className="block">
                    <div className="h-28 rounded-xl bg-white overflow-hidden">
                      {p.url_imagen && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.url_imagen} alt="" loading="lazy" className="w-full h-full object-contain p-1" />
                      )}
                    </div>
                    <p className="mt-2 text-xs text-zinc-300 line-clamp-2">{p.titulo}</p>
                    <p className="mt-1 font-black text-zinc-50">${p.precio_actual.toLocaleString('es-AR')}</p>
                    <span className="mt-2 block rounded-lg bg-yellow-400 py-1.5 text-center text-xs font-black text-black">Ver en ML ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 17/12 Estratega: Clarity 15-17/12, /guias/iphone-o-samsung-cual-conviene-argentina = 8 clics muertos (el texto habla de «los duelos» y no había link arriba). */}
        {duelosArriba.length >= 2 && (
          <nav aria-label="Duelos modelo a modelo" className="mb-6">
            <p className="mb-2 text-sm font-bold text-zinc-300">Duelos modelo a modelo, con el precio de hoy</p>
            <ul className="flex flex-wrap gap-2">
              {duelosArriba.map(e => (
                <li key={e.href}>
                  <a href={e.href} data-seccion="guia_duelos_arriba" className="inline-flex min-h-11 items-center rounded-xl border border-zinc-700 px-4 py-2 text-sm font-bold text-zinc-200 hover:border-yellow-400">
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {equipos.length > 0 && (
          <section id="equipos" className="mb-8 scroll-mt-16" aria-label={g.equipos!.titulo}>
            <p className="text-xs font-bold tracking-widest text-yellow-400 mb-1">🔥 PRECIOS DE HOY EN MERCADO LIBRE</p>
            <h2 className="font-display text-lg sm:text-xl font-black mb-3">{g.equipos!.titulo}</h2>
            <ul className="space-y-2">
              {equiposVista.map(e => (
                <li key={e.id}>
                  {/* Toda la fila es el link: Clarity 17/11, se tocaba «Precio de referencia» sin respuesta */}
                  <a href={conOficial(e.url)} target="_blank" rel="sponsored nofollow noopener" data-seccion={`guia_${g.slug}_equipo_fila`} className="group flex gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 hover:border-yellow-400/50 transition-colors">
                  {e.img && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={e.img} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-lg bg-white object-contain p-1" />
                  )}
                  <div className="min-w-0 flex-1 text-sm">
                    <span className="font-semibold text-zinc-100 group-hover:text-yellow-400 line-clamp-2">
                      {e.titulo}
                    </span>
                    {Object.values(e.specs).length > 0 && <p className="text-xs text-zinc-400">{Object.values(e.specs).join(' · ')}</p>}
                    <p>
                      <strong className="text-yellow-400">${e.precio.toLocaleString('es-AR')}</strong>
                    </p>
                    {etiquetaEdad(e.dias) && <p className="text-xs text-amber-300/90">{etiquetaEdad(e.dias)}</p>}
                    {e.minimo ? <p className="text-xs text-zinc-500">Precio de referencia: ${e.minimo.toLocaleString('es-AR')}</p> : null}
                  </div>
                  <span className="self-center shrink-0 rounded-lg bg-yellow-400 px-3 py-2 text-xs font-black text-black group-hover:bg-yellow-300">
                    Ver en ML ↗
                  </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-zinc-500">
              Podemos cobrar comisión por estos links: no cambia tu precio. Los precios cambian todos los días; confirmalo en ML antes de comprar.
            </p>
          </section>
        )}

        {viva?.bloque && <GuiaCarosBloque b={viva.bloque} />}

        {regalos && <GuiaRegalosBloque b={regalos} urlGuia={url} />}

        {g.tabla && (
          <section className="mb-8" aria-label={g.tabla.titulo}>
            <h2 className="font-display text-xl sm:text-2xl font-black mb-3">{g.tabla.titulo}</h2>
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-zinc-900 text-zinc-200">
                  <tr>
                    {g.tabla.columnas.map(c => (
                      <th key={c} scope="col" className="px-3 py-2 font-bold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-zinc-400">
                  {g.tabla.filas.map(f => (
                    <tr key={f[0]} className="border-t border-zinc-800">
                      {f.map((v, j) =>
                        j === 0 ? (
                          <th key={j} scope="row" className="px-3 py-2 font-semibold text-zinc-200">
                            {g.tabla?.enlacesFila?.[f[0]] ? (
                              <Link href={g.tabla.enlacesFila[f[0]]} data-seccion="guia_tabla_fila" className="underline decoration-yellow-400/60 underline-offset-4">
                                {v}
                              </Link>
                            ) : (
                              v
                            )}
                          </th>
                        ) : (
                          <td key={j} className="px-3 py-2">
                            {j === 1 && g.tabla?.enlacesFila?.[f[0]] ? (
                              <Link href={g.tabla.enlacesFila[f[0]]} data-seccion="guia_tabla_fila" className="font-semibold text-yellow-400 underline">
                                {v} →
                              </Link>
                            ) : (
                              v
                            )}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {g.tabla.nota && <p className="mt-2 text-xs text-zinc-500">{g.tabla.nota}</p>}
          </section>
        )}

        {g.secciones.map((s, i) => (
          <div key={s.h}>
            <section className="mb-8">
              <h2 className="font-display text-xl sm:text-2xl font-black mb-3">{s.h}</h2>
              <div className="space-y-3 text-zinc-400 leading-relaxed">
                {s.p.map(t => (
                  <p key={t}>{t}</p>
                ))}
                {s.link && (
                  <Link href={s.link.href} data-seccion="guia_seccion_link" className="inline-flex min-h-11 items-center font-bold text-yellow-400 hover:underline">
                    {s.link.texto} →
                  </Link>
                )}
              </div>
            </section>
            {cta && i === medio && g.secciones.length > 1 && (
              <CtaCalculadora
                className="mb-8"
                titulo={`¿Ya sabés qué buscás? Mirá ${cta.nombre} en oferta hoy`}
                texto="Comparamos precio, descuento y el historial de precios de cada uno. Se actualiza a medida que cargamos ofertas nuevas."
                ml={cta.ml}
                internos={cta.internos}
              />
            )}
          </div>
        ))}

        <GuiasNavidad ruta={`/guias/${g.slug}`} className="mb-8" />

        {g.faq && g.faq.length > 0 && (
          <section className="mb-8">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Preguntas frecuentes</h2>
            <div className="space-y-4">
              {g.faq.map(f => (
                <div key={f.q}>
                  <h3 className="font-bold text-zinc-100 mb-1">{f.q}</h3>
                  <p className="text-zinc-400 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Si la caja del medio quedó a una sola sección y no hay preguntas, el botón se repetía pegado. */}
        {cta && !(g.secciones.length > 1 && g.secciones.length - medio === 2 && !g.faq?.length) && (
          <CtaCalculadora
            className="mb-8"
            titulo={`Pasá de la guía a la compra: ${cta.nombre} en Mercado Libre`}
            texto="Antes de pagar, chequeá que el descuento sea real contra el historial de precios."
            ml={cta.ml}
            internos={cta.internos}
          />
        )}

        {bf && (
          <section className="mb-8 rounded-2xl border border-yellow-400/30 bg-yellow-400/5 p-5" aria-label="Black Friday 2026">
            <h2 className="font-display text-lg font-black mb-1">🖤 Black Friday 2026</h2>
            <p className="text-sm text-zinc-400 mb-3">
              Es el viernes 27/11/2026. Antes de comprar, mirá el historial de precios del producto: así sabés si el descuento es real.
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="/black-friday" className="text-sm font-bold bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl px-4 py-2">
                Ver el Black Friday →
              </a>
              {bf.comparativa && (
                <a href={`/mejores/${bf.comparativa}`} className="text-sm font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-4 py-2">
                  Comparativa Black Friday →
                </a>
              )}
            </div>
          </section>
        )}

        {comp && ofertas.length > 0 && (
          <section className="mb-8 rounded-2xl border border-zinc-800 p-5">
            <h2 className="font-display text-lg font-black mb-1">En oferta hoy</h2>
            <p className="text-xs text-zinc-500 mb-3">
              Del catálogo del día (se actualiza a medida que cargamos ofertas nuevas). Podemos cobrar comisión por estos links: no cambia tu precio.
            </p>
            <ul className="space-y-2">
              {ofertas.map(p => (
                <li key={p.id_ml} className="flex items-baseline justify-between gap-3 text-sm">
                  <a href={conOficial(p.url_producto)} rel="sponsored nofollow" target="_blank" className="text-zinc-300 hover:text-yellow-400 line-clamp-1">
                    {p.titulo}
                  </a>
                  <span className="whitespace-nowrap text-zinc-100 font-semibold">
                    ${p.precio_actual.toLocaleString('es-AR')}
                  </span>
                </li>
              ))}
            </ul>
            <a href={`/mejores/${comp.slug}`} className="inline-block mt-3 text-sm font-bold text-yellow-400 hover:underline">
              Ver la comparativa completa →
            </a>
          </section>
        )}

        {enlaces.length > 0 && (
          <nav className="mb-8 flex flex-wrap gap-2">
            {enlaces.map(e => (
              <a key={e.href} href={e.href} className="text-sm font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-4 py-2">
                {e.texto}
              </a>
            ))}
          </nav>
        )}

        {landingsDeGuia(g).length > 0 && (
          <nav aria-label="Ofertas relacionadas" className="mb-8">
            <p className="text-sm font-bold text-zinc-300 mb-2">Mirá las ofertas de hoy</p>
            <ul className="flex flex-wrap gap-2">
              {landingsDeGuia(g).map(l => (
                <li key={l.slug}>
                  <a
                    href={`/ofertas/${l.slug}`}
                    className="block text-sm font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-4 py-2"
                  >
                    {l.nombre.charAt(0).toUpperCase() + l.nombre.slice(1)} en oferta →
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {g.fuentes && g.fuentes.length > 0 && (
          <div className="text-xs text-zinc-600 mb-8">
            <p>Fuentes:</p>
            <ul className="list-disc pl-5">
              {g.fuentes.map(f => (
                <li key={f.url}>
                  <a href={conOficial(f.url)} target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-400">
                    {f.texto}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 px-6 py-7 text-center mt-10">
          <p className="font-display text-xl font-black mb-2">
            {g.cta
              ? g.cta.titulo
              : g.categoria
              ? `Ofertas de ${g.categoria.nombre} de hoy, ya verificadas`
              : 'Las ofertas reales de hoy, ya verificadas'}
          </p>
          <p className="text-sm text-zinc-400 mb-5">Sin registro, sin costo, actualizadas a medida que cargamos ofertas.</p>
          <a
            href={g.cta ? g.cta.href : g.categoria ? `/categoria/${g.categoria.slug}` : DEALS_URL}
            className="inline-block text-sm font-bold bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl px-8 py-3"
          >
            {g.cta ? g.cta.boton : g.categoria ? `Ver ${g.categoria.nombre} en oferta 🎯` : 'Ver las ofertas de hoy 🎯'}
          </a>
        </div>

        <section className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="font-bold text-zinc-100 mb-1">
            ¿Todavía no comprás? Te avisamos cuando baje{g.categoria ? ` algo de ${g.categoria.nombre}` : ''} 🔔
          </p>
          <p className="text-sm text-zinc-400 mb-4">
            Todos los días publicamos las ofertas con descuento real verificado. Gratis, sin spam, te salís cuando quieras.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-black bg-green-500 hover:bg-green-400 px-4 py-2 rounded-full transition-colors"
            >
              Seguir el canal de WhatsApp 💬
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-black bg-yellow-400 hover:bg-yellow-300 px-4 py-2 rounded-full transition-colors"
            >
              Unirme a Telegram ✈️
            </a>
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-black bg-white hover:bg-zinc-200 px-4 py-2 rounded-full transition-colors"
            >
              Seguirnos en X
            </a>
          </div>
        </section>
        {(guiaLlevaNavidad(g.slug) || /regal|navidad/.test(g.slug)) && (
          <nav aria-label="Más regalos de Navidad" className="mt-10">
            <p className="font-bold text-zinc-100 mb-2">Más regalos de Navidad</p>
            <ul className="list-disc pl-5 space-y-1">
              {GUIAS_REGALOS_0912.filter(x => x.slug !== g.slug).map(x => (
                <li key={x.slug}>
                  <Link href={`/guias/${x.slug}`} className="underline">{x.titulo}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <nav aria-label="Guías relacionadas" className="mt-10">
          <p className="font-bold text-zinc-100 mb-2">Guías relacionadas</p>
          <ul className="grid gap-2 sm:grid-cols-3">
            {relacionadas.map(x => (
              <li key={x.slug}>
                <a href={`/guias/${x.slug}`} className="flex min-h-11 items-center rounded-xl border border-zinc-700 px-4 py-2 text-sm font-bold text-zinc-200 hover:border-yellow-400">
                  {x.titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="mt-10 text-sm">
          <p className="font-bold text-zinc-300 mb-2">Más guías</p>
          <ul className="space-y-1.5">
            {GUIAS.filter(x => x.slug !== g.slug).map(x => (
              <li key={x.slug}>
                <a href={`/guias/${x.slug}`} className="text-yellow-400/80 hover:text-yellow-400">
                  {x.titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </article>
      {/* Barra fija en celular (CtaFijoML): solo con producto del día. Sin producto no va: repetía
          pegado el botón de arriba de la guía. */}
      <div className="sm:hidden h-20" aria-hidden="true" />
      <Footer brand="ofertas" />
      {!destacado && equipoFijo && (
        <CtaFijoML
          titulo={equipoFijo.titulo}
          precio={'$' + Math.round(equipoFijo.precio).toLocaleString('es-AR')}
          url={equipoFijo.url}
          seccion="sticky_guia"
        />
      )}
      {destacado && (
        <CtaFijoML
          titulo={destacado.titulo}
          precio={'$' + Math.round(destacado.precio_actual).toLocaleString('es-AR')}
          url={destacado.url_producto}
          seccion="sticky_guia"
        />
      )}
    </main>
  )
}
