import Link from 'next/link'
import GuiasNavidad from '@/components/GuiasNavidad'
import { descripcionSeo, tituloSeo, urlInternaPrecio } from '@/lib/seo'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import AvisoBFRubro from '@/components/AvisoBFRubro'
import { avisoBFVigente } from '@/lib/bf-enlaces'
import LastUpdated from '@/components/LastUpdated'
import { getScrapedAt } from '@/lib/productos'
import { disponibilidadLD, precioLD } from '@/lib/bf-jsonld'
import { getCategoria } from '@/lib/categorias'
import { busquedaML, SIN_LINK } from '@/lib/afiliado'
import ProductosConLink from '@/components/ProductosConLink'
import { diasDesde, edadVieja } from '@/lib/frescura'
import { diaMesART, hoyART } from '@/lib/actualizado'
import { miniaturaML } from '@/lib/imagenml'
import { nombreCorto } from '@/lib/nombrecorto'
import { sinOmen } from '@/lib/prioridades'
import DestacadoML from '@/components/DestacadoML'
import { BOTON_ML, UltVerificacion } from '@/components/PartesTarjeta'
import { PRECIOS_HOY, getPrecioHoy, mediana, ofertasDe, seguidosDe, art, precioHoyVisible, preciosHoyVisibles } from '@/lib/preciohoy'
import { precioActual, slugPorId } from '@/lib/seguimiento'
import { MARCA, ORG_ID, WEBSITE_ID } from '@/lib/marca'
import TambienTeServira from '@/components/TambienTeServira'
import CtaOfertaDestacada from '@/components/CtaOfertaDestacada'
import EnlacesBF from '@/components/EnlacesBF'
import { ctaDestacado } from '@/lib/cta-destacados'
import { complementariosDeCategoria, extrasDeCategoria, relacionadosDePrecioHoy } from '@/lib/relacionados'
import { conOficial } from '@/lib/links-oficiales'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

const precio = (n: number) => '$' + Math.round(n).toLocaleString('es-AR')
const fecha = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/')

// Black Friday (26/11/2026): el bloque del rubro (AvisoBFRubro) cambia de texto según el modo del día
// (lib/cybermonday.ts) sin esperar al deploy agrupado: como mucho una regeneración por hora y por página.
export const revalidate = 21600

export function generateStaticParams() {
  return PRECIOS_HOY.map(p => ({ slug: p.slug }))
}

function titulo(nombre: string) {
  const d = getScrapedAt()
  return `Precio de ${nombre} hoy en Argentina (${MESES[d.getMonth()]} ${d.getFullYear()})`
}

// Urgencia veraz sobre el CTA (lote 5/12), solo en estas 3. Sin «stock limitado»: el catálogo no trae
// stock. «Hoy» solo si el precio del más barato se vio hoy; si no, solo la fecha.
const CON_URGENCIA = ['ventilador', 'pileta-estructural', 'notebook-gamer']
function lineaUrgencia(slug: string, visto: string | null | undefined, hoy = hoyART()): string | null {
  const dia = diaMesART(visto)
  if (!CON_URGENCIA.includes(slug) || !dia) return null
  if (diasDesde(visto, hoy) !== 0) return `Precio verificado el ${dia}`
  const md = hoy.slice(5)
  const frases = [`Precio de hoy, verificado el ${dia}`, `Precio verificado hoy (${dia})`]
  if (md >= '12-01' && md <= '12-24') frases.push(`Antes de Navidad: mirá el envío en ML · precio verificado el ${dia}`)
  const n = [...slug].reduce((a, c) => a + c.charCodeAt(0), 0)
  return frases[n % frases.length]
}

// Title/description a mano para las búsquedas con CTR bajo en Search Console (lote 24/11). Solo con
// ofertas de hoy (si no, quedan los genéricos). Formatos del más completo al más corto; title ≤ 60.
// `desde` = « desde $X» (con espacio adelante) y `cuando` = «noviembre 2026», los mismos de siempre.
const MAX_TITULO_CTR = 60
const mesCorto = (cuando: string) => cuando.replace(/^(\S{3})\S*/, '$1')
const ofertas = (n: number) => `${n} ${n === 1 ? 'oferta' : 'ofertas'}`
// Modelo concreto de la oferta más barata de hoy («iPhone 16 128 GB»); '' si el título no lo deja leer.
// Sale de la misma lista que el «desde $X»: si cambia el precio o el modelo, el título lo sigue solo.
const modeloIphone = (titulo?: string) => {
  const m = titulo?.match(/iphone\s+(\d{1,2}e?)(?:\s+(pro max|pro|plus|air))?\s*\(?\s*(\d{2,4})\s*gb/i)
  if (!m) return ''
  const sufijo = m[2] ? ' ' + m[2].replace(/\b[a-z]/g, c => c.toUpperCase()) : ''
  return `iPhone ${m[1]}${sufijo} ${m[3]} GB`
}
const SEO_CTR: Record<string, { titulo: (desde: string, cuando: string, modelo: string) => ((n: string) => string)[]; descripcion: (desde: string, n: number, modelo: string) => string }> = {
  'aire-acondicionado-inverter': {
    titulo: (desde, cuando) => [
      () => `Aire acondicionado inverter: precio hoy${desde} (${mesCorto(cuando)})`,
      () => `Aire acondicionado inverter: precio hoy${desde}`,
      () => 'Aire acondicionado inverter: precio hoy',
    ],
    descripcion: (desde, n) =>
      `Aires acondicionados inverter en oferta hoy en Mercado Libre desde ${desde}. ${ofertas(n)} con descuento real y el historial de precio, para el verano.`,
  },
  // 24/11: 7.207 impresiones en 28 días, posición 8,4 y 0 clics. 30/11: 9.599 impresiones y 0,05 % de CTR
  // con «iPhone: precio hoy…». Terminado el BF, el título responde la pregunta de compra («cuánto sale»,
  // «precio hoy») con el menor precio real de hoy; sin variantes de Black Friday.
  iphone: {
    // 17/12: 4.648 impresiones y 0 clics con «modelos nuevos». Ahora nombra el modelo más barato de hoy.
    titulo: (desde, _cuando, modelo) => [
      () => `Cuánto sale un ${modelo} hoy:${desde}`,
      () => `iPhone nuevo: precio hoy en Argentina${desde}`,
      () => 'Cuánto sale un iPhone nuevo hoy en Argentina',
    ],
    // 24/11 (ctr-cta): «nuevo» porque la lista ya no suma reacondicionados (lib/preciohoy, excluirTodo).
    descripcion: (desde, n, modelo) =>
      `${modelo} nuevo desde ${desde} en Mercado Libre hoy. Compará ${ofertas(n)} con su historial de precio y elegí el modelo.`,
  },
  // 24/11: «tv / televisor / smart tv 32 pulgadas», ~390 impresiones en posición 10-14.
  // Lote 2 ctr-cta (24/11): 1.083 imp / 28 días, posición 12,4 y 0,28 % de CTR. Hasta el 30/11
  // el título nombra el Black Friday; la meta pide la compra.
  'smart-tv-32-pulgadas': {
    titulo: desde =>
      avisoBFVigente(getScrapedAt().getTime())
        ? [
            () => `Smart TV 32 pulgadas${desde}: ofertas Black Friday`,
            () => `Smart TV 32 pulgadas: precio hoy${desde}`,
            () => 'Smart TV 32 pulgadas: precio hoy y Black Friday 2026',
          ]
        : [
            () => `Smart TV 32 pulgadas: ofertas y precio hoy${desde}`,
            () => `Smart TV 32 pulgadas: precio hoy${desde}`,
            () => 'Smart TV 32 pulgadas: ofertas y precio hoy',
          ],
    descripcion: (desde, n) =>
      `Smart TV de 32 pulgadas en oferta hoy desde ${desde}: ${ofertas(n)} en Mercado Libre y el historial de precio de cada uno. Compralo con link directo.`,
  },
  // Lote 2 ctr-cta (24/11): 893 imp / 28 días en posición 9,9 y 0 clics. «nuevo»: la lista no
  // suma reacondicionados ni usados (lib/preciohoy, excluirTodo).
  'samsung-galaxy-s': {
    titulo: (desde, cuando) =>
      avisoBFVigente(getScrapedAt().getTime())
        ? [
            () => `Samsung Galaxy S: precio hoy${desde} y Black Friday`,
            () => `Samsung Galaxy S: precio hoy${desde}`,
            () => 'Samsung Galaxy S: precio hoy y ofertas Black Friday 2026',
          ]
        : [
            () => `Samsung Galaxy S: precio hoy${desde} (${mesCorto(cuando)})`,
            () => `Samsung Galaxy S: precio hoy${desde}`,
            () => 'Samsung Galaxy S: precio hoy en Argentina 2026',
          ],
    descripcion: (desde, n) =>
      `Cuánto sale un Samsung Galaxy S nuevo hoy en Mercado Libre: desde ${desde}, ${ofertas(n)} (S26, S26 FE y Ultra) y el historial de cada modelo.`,
  },
  celular: {
    titulo: desde => [
      () => `Celulares en oferta hoy${desde} en Mercado Libre`,
      () => `Celulares en oferta hoy${desde}`,
      () => 'Celulares en oferta hoy en Mercado Libre',
    ],
    descripcion: (desde, n) =>
      `${n} ${n === 1 ? 'celular' : 'celulares'} en oferta hoy en Mercado Libre Argentina, con descuento real verificado. Desde ${desde}. Compará antes de Navidad.`,
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPrecioHoy((await params).slug)
  if (!p) return {}
  const url = `${DEALS_URL}/precio-hoy/${p.slug}`
  const d = getScrapedAt()
  const cuando = `${MESES[d.getMonth()]} ${d.getFullYear()}`
  // El precio real en el título: en Google compite contra títulos genéricos (1.549
  // impresiones y 0 clics en iPhone la semana del 27/10 con el título sin precio).
  // El «desde $X» del título sale de precios vistos en la última semana (no de uno de hace dos).
  const vigentes = sinOmen(ofertasDe(p))
  const hoyOfertas = vigentes.filter(o => !edadVieja(diasDesde(o.precio_visto)))
  const precios = (hoyOfertas.length ? hoyOfertas : vigentes).map(o => o.precio_actual)
  const desde = precios.length ? ` desde ${precio(precios[0])}` : ''
  const especial = precios.length ? SEO_CTR[p.slug] : undefined
  const modelo = p.slug === 'iphone' ? modeloIphone((hoyOfertas.length ? hoyOfertas : vigentes)[0]?.titulo) || 'iPhone' : ''
  const t = especial
    ? tituloSeo('', especial.titulo(desde, cuando, modelo), MAX_TITULO_CTR)
    : tituloSeo(p.seoNombre ?? p.nombre, [
        n => `Precio de ${n} hoy${desde} en Argentina (${cuando})`,
        n => `${n}${desde}: precio hoy (${cuando})`,
        n => `Precio de ${n} hoy (${cuando})`,
      ])
  const description = descripcionSeo(especial
    ? especial.descripcion(precio(precios[0]), precios.length, modelo)
    : precios.length
    ? `${p.seoNombre ?? p.nombre} desde ${precio(precios[0])} en Mercado Libre (${precios.length} ${precios.length === 1 ? 'oferta' : 'ofertas'}, ${cuando}). Rango, mediana e historial para comprar sin pagar de más.`
    : `Cuánto sale ${art(p, false)} ${p.nombre} hoy en Mercado Libre Argentina: precios, rango y mediana de ofertas con descuento real e historial de precios.`)
  return {
    title: t,
    description,
    metadataBase: new globalThis.URL(DEALS_URL),
    alternates: { canonical: url },
    ...(precioHoyVisible(p) ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title: t, description, url, type: 'website', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
  }
}

export default async function PrecioHoyPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPrecioHoy((await params).slug)
  if (!p) notFound()

  const url = `${DEALS_URL}/precio-hoy/${p.slug}`
  const scrapedAt = getScrapedAt().toISOString()
  const hoy = fecha(scrapedAt)
  // Precio «de hoy» = visto en los últimos 7 días (lib/frescura). Los números de arriba (más barato,
  // mediana, cantidad) salen solo de esos; las de precio más viejo van al final de la tabla con su antigüedad.
  // Si no hay ninguna reciente, se muestran las que hay, dichas como lo que son: últimos precios vistos.
  const todas = sinOmen(ofertasDe(p))
  const recientes = todas.filter(o => !edadVieja(diasDesde(o.precio_visto)))
  const sinRecientes = recientes.length === 0 && todas.length > 0
  const ofertas = sinRecientes ? todas : recientes
  const viejas = sinRecientes ? [] : todas.filter(o => edadVieja(diasDesde(o.precio_visto)))
  const filasTabla = [...ofertas, ...viejas].slice(0, 10)
  const seguidos = sinOmen(seguidosDe(p)).sort((a, b) => precioActual(a) - precioActual(b))
  const precios = ofertas.map(o => o.precio_actual)
  const min = precios[0]
  const max = precios[precios.length - 1]
  const med = mediana(precios)
  const cat = p.categoria ? getCategoria(p.categoria) : undefined
  // Fichas de la categoría que no son de este producto genérico (ya listadas arriba)
  const referencia = med || mediana(seguidos.map(precioActual))
  const yaListados = new Set(seguidos.map(x => x.id))
  const combinalo = complementariosDeCategoria(p.categoria, referencia, yaListados, 4)
  const tambien = relacionadosDePrecioHoy(p.categoria, yaListados, referencia, 12).filter(t => !combinalo.some(c => c.href === t.href)).slice(0, 4)
  const tambienExtras = extrasDeCategoria(p.categoria, p.slug)
  // Bloque de productos elegidos con botón en la primera pantalla (lote ctr-cta 24/11,
  // lib/cta-destacados.ts): iPhone (2.866 impresiones en 7 días y 0 clics), smart TV 32" y Galaxy S.
  const destacado = ctaDestacado(`/precio-hoy/${p.slug}`)
  const urgencia = !destacado && ofertas[0] ? lineaUrgencia(p.slug, ofertas[0].precio_visto) : null

  // El párrafo que un buscador o una IA puede citar tal cual
  // GEO (plan 10M, 5/12): la primera oración trae producto, precio y fecha, para que una IA la cite sola.
  const articulo = art(p, true)
  const respuesta = ofertas.length
    ? `${articulo[0].toUpperCase() + articulo.slice(1)} ${p.nombre} de menor precio en oferta en Mercado Libre Argentina cuesta ${precio(min)} (${sinRecientes ? `último precio visto el ${fecha(ofertas[0].precio_visto ?? scrapedAt)}` : `precio actualizado al ${hoy}`}). ` +
      (ofertas.length > 1
        ? `Entre las ${ofertas.length} ofertas que relevamos, el precio va de ${precio(min)} a ${precio(max)}, con una mediana de ${precio(med)}.`
        : 'Es la única oferta de este producto que relevamos.')
    : seguidos.length
      ? `Hoy (${hoy}) no tenemos ${p.nombre} en oferta. El último precio que registramos del modelo de menor precio que seguimos fue ${precio(precioActual(seguidos[0]))}.`
      : `Hoy (${hoy}) no tenemos ${p.nombre} en oferta.`

  const faqs = [
    { q: `¿Cuánto sale ${art(p, false)} ${p.nombre} hoy en Argentina?`, a: respuesta },
    ...(ofertas[0]
      ? [{ q: `¿Cuál es ${art(p, true)} ${p.nombre} de menor precio hoy?`, a: `${nombreCorto(ofertas[0].titulo)}, a ${precio(min)} en Mercado Libre (precio visto el ${fecha(ofertas[0].precio_visto ?? scrapedAt)}).` }]
      : []),
    { q: `¿Qué mirar antes de comprar ${art(p, false)} ${p.nombre}?`, a: p.consejo },
    {
      q: '¿De dónde salen estos precios?',
      a: 'Revisamos las ofertas de Mercado Libre y guardamos el precio de cada producto. En cada oferta mostramos el día en que vimos ese precio; puede cambiar.',
    },
  ]

  const fichas = slugPorId()
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: titulo(p.nombre),
      description: respuesta,
      url,
      inLanguage: 'es-AR',
      dateModified: scrapedAt,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@type': 'Organization', '@id': ORG_ID, name: MARCA, url: DEALS_URL },
      about: p.nombre,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
        { '@type': 'ListItem', position: 2, name: 'Precio hoy', item: `${DEALS_URL}/precio-hoy` },
        { '@type': 'ListItem', position: 3, name: p.nombre, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    // Las mismas filas de la tabla, con la ficha /precio de cada una (sin ficha: esta página, como en /regalos-navidad).
    ...(filasTabla.length
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: `${p.nombre} en oferta en Mercado Libre`,
            itemListElement: filasTabla.map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: o.titulo, url: urlInternaPrecio(o.id_ml, fichas, url) })),
          },
        ]
      : []),
    // AggregateOffer solo con lowPrice/highPrice válidos (nunca un offers sin precio).
    ...(ofertas.length && precioLD(min) !== null && precioLD(max) !== null
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: p.nombre,
            description: respuesta,
            url,
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'ARS',
              lowPrice: Math.round(min),
              highPrice: Math.round(max),
              offerCount: ofertas.length,
              availability: disponibilidadLD(min),
            },
          },
        ]
      : []),
  ]

  return (
    <main className={`lectura-movil min-h-screen ${ofertas.length ? 'pb-24 sm:pb-0' : ''}`}>
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <header className="border-b border-zinc-900 bg-zinc-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1 sm:py-4">
          <a href={DEALS_URL} className="font-display text-base sm:text-lg font-extrabold tracking-tight flex min-h-11 items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- avatar local de 64 px, ya optimizado */}
            <img src="/personaje/avatar-64.webp" alt="Don Ofertín" width={32} height={32} className="h-8 w-8 shrink-0 rounded-full" />
            <span className="text-yellow-400">Cazador de Ofertas</span>
          </a>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-4 pt-3 pb-8 sm:py-12">
        <nav aria-label="Ruta" className="hidden sm:block text-xs text-zinc-500 mb-3">
          <a href={DEALS_URL} className="hover:text-yellow-400">Ofertas de hoy</a> /{' '}
          <Link href="/precio-hoy" className="hover:text-yellow-400">Precio hoy</Link> / <span className="text-zinc-300">{p.nombre}</span>
        </nav>
        <h1 className="font-display text-xl sm:text-4xl font-black leading-[1.1] tracking-tight mb-3 [text-wrap:balance]">
          {titulo(p.nombre)}
        </h1>
        {/* Bloque citable (GEO): respuesta directa antes que todo lo demás. */}
        <p className="text-base sm:text-lg text-zinc-200 leading-relaxed mb-4">
          {/* Clarity 5-7/12: clics muertos en /precio-hoy/celular; el precio de la respuesta ahora lleva a ML. */}
          {ofertas[0] ? (
            <>
              {respuesta.slice(0, respuesta.indexOf(precio(min)))}
              <a
                href={conOficial(ofertas[0].url_producto)}
                data-seccion="preciohoy_respuesta"
                target="_blank"
                rel="sponsored nofollow noopener"
                className="font-bold text-yellow-400 underline underline-offset-4"
              >
                {precio(min)} ↗
              </a>
              {respuesta.slice(respuesta.indexOf(precio(min)) + precio(min).length)}
            </>
          ) : (
            respuesta
          )}
        </p>
        {urgencia && <p className="mb-1.5 text-sm font-semibold text-emerald-300">{urgencia}</p>}
        {destacado ? (
          <CtaOfertaDestacada cta={destacado} destacarPrimero className="mb-4" />
        ) : (
          ofertas[0] && <DestacadoML producto={ofertas[0]} lista={ofertas} rotulo="El de menor precio que vimos" />
        )}
        {/* 2/1: 9 de estas páginas no tenían ningún botón de compra (productos sin link a mano): mostramos otros del rubro que sí. */}
        {!destacado && filasTabla.every(o => conOficial(o.url_producto) === SIN_LINK) && (
          <ProductosConLink slug={p.slug} seccion="preciohoy_con_link" />
        )}
        {/* Banner BF debajo del CTA para que producto y botón queden en la primera pantalla. */}
        <AvisoBFRubro ruta={`/precio-hoy/${p.slug}`} />
        <p className="mb-6 inline-flex text-[11px] sm:text-xs font-semibold text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 rounded-full px-4 py-1.5">
          <LastUpdated scrapedAt={scrapedAt} />
        </p>
        {/* Enlazado interno a /black-friday y sus landings (lib/bf-enlaces.ts, páginas top de GSC). */}
        <EnlacesBF ruta={`/precio-hoy/${p.slug}`} className="-mt-3 mb-6" />

        {ofertas.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-6">
            {/* Clarity 21-23/10: este recuadro se tocaba como si fuera un botón */}
            <a
              href={conOficial(ofertas[0].url_producto)}
              data-seccion="preciohoy_minimo"
              target="_blank"
              rel="sponsored nofollow noopener"
              className="rounded-xl border border-yellow-400/30 bg-yellow-400/10 hover:border-yellow-400/60 p-3 transition-colors"
            >
              <p className="text-xl sm:text-2xl font-black text-yellow-300">{precio(min)}</p>
              <p className="text-xs text-zinc-400 mt-1">{sinRecientes ? 'el de menor precio que vimos ↗' : 'el de menor precio de la semana ↗'}</p>
            </a>
            {/* Clarity 16-18/11: 7 clics muertos en /precio-hoy/smart-tv-55-pulgadas,
                se tocaban estos recuadros como botones. Ahora llevan a ML / a la tabla. */}
            <a
              href={busquedaML(p.busqueda)}
              data-seccion="preciohoy_mediana"
              target="_blank"
              rel="sponsored nofollow noopener"
              className="rounded-xl border border-zinc-800 bg-zinc-900 hover:border-yellow-400/60 p-3 transition-colors"
            >
              <p className="text-xl sm:text-2xl font-black">{precio(med)}</p>
              <p className="text-xs text-zinc-400 mt-1">mediana · ver todos ↗</p>
            </a>
            <a
              href="#los-mas-baratos"
              className="rounded-xl border border-zinc-800 bg-zinc-900 hover:border-yellow-400/60 p-3 transition-colors"
            >
              <p className="text-xl sm:text-2xl font-black">{ofertas.length}</p>
              <p className="text-xs text-zinc-400 mt-1">{sinRecientes ? 'ofertas vistas ↓' : 'ofertas de la semana ↓'}</p>
            </a>
          </div>
        )}

        {/* Botón a ML arriba: en el celular el scroll medio es 25% (Clarity 21-23/10)
            y el botón de abajo de las tablas casi nadie lo ve. */}
        <div data-seccion="preciohoy_cta_arriba" className="mb-8 flex flex-col sm:flex-row gap-2">
          <a
            href={busquedaML(p.busqueda)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className={
              ofertas[0]
                ? 'flex items-center justify-center text-center rounded-xl border border-yellow-400/40 hover:border-yellow-400 px-5 py-3 text-sm font-bold text-yellow-200 transition-colors'
                : 'flex items-center justify-center text-center rounded-xl bg-yellow-400 hover:bg-yellow-300 px-5 py-3.5 font-black text-black transition-colors'
            }
          >
            Ver todos los modelos en Mercado Libre ↗
          </a>
        </div>

        {ofertas.length > 0 && (
          <section id="los-mas-baratos" data-seccion="preciohoy_tabla" className="mb-8 scroll-mt-4">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Los de menor precio</h2>
            {/* Tarjetas en vez de tabla: en el celular el botón quedaba fuera de pantalla */}
            <ul className="grid gap-3 sm:grid-cols-2">
              {filasTabla.map(o => (
                <li key={o.id_ml} className="min-w-0">
                  <a href={conOficial(o.url_producto)} rel="sponsored nofollow noopener" target="_blank" className="group flex h-full flex-col gap-2.5 rounded-2xl border border-zinc-800 bg-zinc-900 p-2.5 hover:border-yellow-400">
                    <span className="flex gap-3">
                      <span className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white">
                        {o.url_imagen && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={miniaturaML(o.url_imagen, 'chica')} alt="" width={96} height={96} sizes="96px" loading="lazy" decoding="async" className="h-full w-full object-contain p-1" />
                        )}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="line-clamp-2 text-base leading-snug text-zinc-100">{nombreCorto(o.titulo)}</span>
                        <span className="mt-1 font-display text-xl font-black leading-tight tabular-nums text-yellow-400">{precio(o.precio_actual)}</span>
                        <UltVerificacion fecha={o.precio_visto} />
                        {edadVieja(diasDesde(o.precio_visto)) && <span className="text-base text-amber-300">Confirmalo en ML</span>}
                      </span>
                    </span>
                    <span className={`${BOTON_ML} mt-auto`}>Ver en Mercado Libre</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {seguidos.length > 0 && (
          <section className="mb-8">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Historial de precios</h2>
            <p className="text-sm text-zinc-500 mb-3">
              Modelos que seguimos todos los días: último precio y su precio habitual.
            </p>
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-sm">
                <thead className="bg-zinc-900 text-zinc-400 text-left">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Producto</th>
                    <th className="px-3 py-2 font-semibold whitespace-nowrap">Último precio</th>
                    <th className="px-3 py-2 font-semibold whitespace-nowrap">Precio de referencia</th>
                  </tr>
                </thead>
                <tbody>
                  {seguidos.slice(0, 15).map(s => (
                    <tr key={s.id} className="border-t border-zinc-800">
                      <td className="px-3 py-2">
                        <a href={`/precio/${s.slug}`} className="text-yellow-400/80 hover:text-yellow-400">{s.titulo}</a>
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        <a href={`/precio/${s.slug}`} className="block hover:text-yellow-400">{precio(precioActual(s))}</a>
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap text-zinc-400">
                        <a href={`/precio/${s.slug}`} className="block hover:text-yellow-400">
                          {precio(s.min)} <span className="text-xs">({fecha(s.min_ts)})</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <TambienTeServira items={combinalo} titulo="Combinalo con" seccion="preciohoy_combinalo" />
        <TambienTeServira items={tambien} extras={tambienExtras} seccion="preciohoy_tambien" />

        <div className="flex flex-wrap gap-3 mb-10">
          <a
            href={busquedaML(p.busqueda)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-block text-sm font-bold bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl px-6 py-2.5"
          >
            Ver todos los modelos en Mercado Libre ↗
          </a>
          {cat && (
            <a href={`/categoria/${cat.slug}`} className="inline-block text-sm font-bold border border-zinc-700 hover:border-yellow-400 rounded-xl px-6 py-2.5">
              Ofertas de {cat.nombre.toLowerCase()}
            </a>
          )}
        </div>

        <GuiasNavidad ruta={`/precio-hoy/${p.slug}`} className="mb-8" />

        <section className="mb-8">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-4">Preguntas frecuentes</h2>
          <div className="space-y-3">
            {faqs.map(f => (
              <details key={f.q} className="group bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3">
                <summary className="cursor-pointer text-sm font-bold text-zinc-100 list-none flex items-center justify-between gap-3">
                  {f.q}
                  <span className="text-yellow-400 shrink-0 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <nav className="text-sm">
          <p className="font-bold text-zinc-300 mb-2">Precio hoy de otros productos</p>
          <ul className="flex flex-wrap gap-2">
            {preciosHoyVisibles().filter(x => x.slug !== p.slug).map(x => (
              <li key={x.slug}>
                <a href={`/precio-hoy/${x.slug}`} className="block rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-300 hover:text-yellow-300">
                  {x.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </article>

      <Footer brand="ofertas" />

      {/* Celular: la oferta más barata de hoy queda a mano mientras se compara */}
      {ofertas[0] && (
        <div className="sm:hidden fixed inset-x-0 bottom-0 z-20 border-t border-zinc-800 bg-zinc-950/95 backdrop-blur-md px-4 py-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-base text-zinc-300 truncate">{ofertas[0].titulo}</p>
            <p className="font-display text-lg font-black text-yellow-400 leading-tight">{precio(ofertas[0].precio_actual)}</p>
          </div>
          <a
            href={conOficial(ofertas[0].url_producto)}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="flex min-h-12 w-[52%] shrink-0 items-center justify-center rounded-xl bg-[#FACC15] px-2 text-center text-base font-black leading-tight text-black active:scale-[0.97] transition-transform"
          >
            Ver en Mercado Libre
          </a>
        </div>
      )}
    </main>
  )
}
