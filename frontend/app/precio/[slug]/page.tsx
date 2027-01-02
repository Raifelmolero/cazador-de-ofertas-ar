import type { Metadata } from 'next'
import GuiasNavidad from '@/components/GuiasNavidad'
import { MAX_DESCRIPCION, MAX_DESCRIPCION_TOP, conDiferencia, diferenciadores, esFichaTop, recortar, tituloPrecioHoy, tituloSeo } from '@/lib/seo'
import AlertaCTA from '@/components/AlertaCTA'
import TambienTeServira from '@/components/TambienTeServira'
import { complementariosDePrecio, extrasDeCategoria, relacionadosDePrecio } from '@/lib/relacionados'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import Footer from '@/components/Footer'
import { getOfertas, getProductoById } from '@/lib/productos'
import { disponibilidadLD } from '@/lib/bf-jsonld'
import { seoManual } from '@/lib/seguidos-manuales'
import { nombreBusqueda } from '@/lib/nombrebusqueda'
import { CALC_URL } from '@/lib/vender'
import { COMPARATIVAS } from '@/lib/comparativas'
import { ofertasDeCategoria } from '@/lib/categorias'
import { alternativasConLink } from '@/lib/alternativas'
import { NICHOS } from '@/lib/nichos'
import { preciosHoyVisibles, seguidosDe } from '@/lib/preciohoy'
import { conEtiqueta, ETIQUETA_JSONLD, SIN_LINK } from '@/lib/afiliado'
import { marcaDeTitulo } from '@/lib/marca-producto'
import { miniaturaML } from '@/lib/imagenml'
import { nombreCorto as nombreTarjeta } from '@/lib/nombrecorto'
import { sinOmen } from '@/lib/prioridades'
import { BOTON_ML, UltVerificacion } from '@/components/PartesTarjeta'
import NavInferior from '@/components/NavInferior'
import AvisoSeguir from '@/components/AvisoSeguir'
import { leerPrecio, minimoDe, type Lectura } from '@/lib/lectura-precio'
import { diasDesde, edadVieja } from '@/lib/frescura'
import { diaMesART } from '@/lib/actualizado'
import { enlaceNavidadVigente } from '@/lib/navidad-post-bf'
import {
  categoriaDeSeguido,
  getSeguido,
  getSeguidosSinPrecio,
  getSeguidosPrincipales,
  principalDe,
  slugPorId,
  precioActual,
  seguidosDeCategoria,
  vigente,
  type Seguido,
} from '@/lib/seguimiento'

import CompletaTuCompra from '@/components/CompletaTuCompra'
import MasElegidosParaRegalar from '@/components/MasElegidosParaRegalar'
import MasDelRally from '@/components/MasDelRally'
import { mostrarMasElegidosEnFicha } from '@/lib/mas-elegidos-regalar'
import { accesoriosNotebook } from '@/lib/bundles-notebook'
import { conOficial } from '@/lib/links-oficiales'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const TELEGRAM_URL = 'https://t.me/cazadordeofertasar'

function busquedaDesdeSlug(slug: string): string {
  return slug
    .replace(/-mla\d+$/i, '')
    .split('-')
    .filter(w => w.length > 1)
    .slice(0, 3)
    .join(' ')
}

// Se prerenderizan solo las páginas principales (las demás redirigen a ellas)
// y hasta 500; el resto se arma en la primera visita y queda cacheado.
export function generateStaticParams() {
  return [...getSeguidosPrincipales().slice(0, 500), ...getSeguidosSinPrecio()].map(s => ({ slug: s.slug }))
}

function nombreCorto(s: Seguido) {
  return s.titulo.split(/\s+/).slice(0, 8).join(' ')
}

const FORMATOS_TITULO = [
  (n: string) => `Precio ${n} hoy e historial — Cazador de Ofertas AR`,
  (n: string) => `Precio ${n} hoy e historial de precios`,
  (n: string) => `Precio ${n}: hoy e historial`,
  (n: string) => `Precio ${n}: historial`,
]

/** Productos distintos (color, capacidad…) cuyo título recortado coincide: sumamos lo que los distingue. */
let difs: Map<string, string> | null = null
function diferenciaDe(s: Seguido) {
  difs ??= diferenciadores(
    new Map(getSeguidosPrincipales().map(x => [x.id, x.titulo])),
    n => tituloSeo(n, FORMATOS_TITULO),
  )
  return difs.get(s.id)
}

/** Nombre «como se busca» (lib/nombrebusqueda). Cada uno se usa en una sola ficha: dos iguales
 *  (mismo equipo en otro color) darían titles repetidos, así que las demás conservan su título de ML. */
let busquedas: Map<string, string> | null = null
function busquedaDe(s: Seguido) {
  if (!busquedas) {
    busquedas = new Map()
    const usados = new Set<string>()
    for (const x of getSeguidosPrincipales()) {
      const n = nombreBusqueda(x.titulo)
      if (n && !usados.has(n)) busquedas.set(x.id, n)
      if (n) usados.add(n)
    }
  }
  return busquedas.get(s.id)
}

/** Nombre «como se busca» para fichas puntuales con CTR bajo (9/12); la meta pide entrar. */
const NOMBRE_CTR: Record<string, string> = { MLA2000081745: 'iPhone 14 128 GB reacondicionado' }

/** Nombre para title/GEO de las fichas top: el de la ficha manual (antes de «:»), el de búsqueda o el título de ML. */
function nombreTop(s: Seguido, dif?: string) {
  const m = seoManual(s.id)
  return m ? m.seoTitulo.split(':')[0] : NOMBRE_CTR[s.id] ?? busquedaDe(s) ?? (dif ? `${s.titulo} ${dif}` : s.titulo)
}

/** Foto de la ficha; sin foto, la imagen que ya genera /hoy (no hay generador por ficha: inflaría el build). */
const imagenesOg = (img: string | null, alt: string) => [{ url: img || `${DEALS_URL}/hoy/opengraph-image`, alt }]

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSeguido((await params).slug)
  if (!s) return {}
  const url = `${DEALS_URL}/precio/${principalDe(s).slug}`
  if (s.sinPrecioRegistrado) {
    const m = seoManual(s.id)
    const titulo = esFichaTop(s.titulo)
      ? tituloPrecioHoy(nombreTop(s), s.ultimo_visto)
      : m?.seoTitulo ?? tituloSeo(s.titulo, [n => `${n}: ver precio en Mercado Libre`])
    const descripcion = recortar(m?.seoDescripcion ?? `${s.titulo}: ver precio en Mercado Libre.`, MAX_DESCRIPCION)
    return {
      title: titulo,
      description: descripcion,
      metadataBase: new globalThis.URL(DEALS_URL),
      alternates: { canonical: url },
      openGraph: { title: titulo, description: descripcion, url, locale: 'es_AR', siteName: 'Cazador de Ofertas AR', images: imagenesOg(s.img, titulo) },
      twitter: { card: 'summary_large_image', title: titulo, description: descripcion, images: imagenesOg(s.img, titulo).map(i => i.url) },
    }
  }
  const dif = diferenciaDe(s)
  // Fichas confirmadas a mano (lib/seguidos-manuales.ts): title y description propios.
  const manual = seoManual(s.id)
  const ultimo = s.serie[s.serie.length - 1]
  const top = esFichaTop(s.titulo) && !!ultimo
  const titulo = top
    ? tituloPrecioHoy(nombreTop(s, dif), ultimo[0])
    : manual ? manual.seoTitulo : tituloSeo(s.titulo, conDiferencia(dif, FORMATOS_TITULO))
  const piso = minimoDe(s.serie, s.min, s.min_ts)
  // Top: precio primero (el recorte a 155 come la cola, no el monto). «Tienda oficial» solo con el dato del catálogo.
  const oficial = getProductoById(s.id)?.tienda_oficial ? ' (tienda oficial)' : ''
  const descripcion = top && NOMBRE_CTR[s.id]
    ? recortar(`${NOMBRE_CTR[s.id]}: ${precio(ultimo[1])} en Mercado Libre, precio del ${fecha(ultimo[0])}. Mirá su historial diario y decidí antes de comprar.`, MAX_DESCRIPCION_TOP)
    : top && manual?.metaPropia
    ? recortar(manual.seoDescripcion, MAX_DESCRIPCION_TOP)
    : top
    ? recortar(
        `${recortar(nombreTop(s, dif), 70, '')}: ${precio(ultimo[1])} en Mercado Libre Argentina${oficial}, precio actualizado el ${fecha(ultimo[0])}. Historial diario de precios.`,
        MAX_DESCRIPCION_TOP,
      )
    : manual
    ? recortar(`${manual.seoDescripcion} Último precio visto: ${precio(ultimo[1])} el ${fecha(ultimo[0])}.`, MAX_DESCRIPCION)
    : tituloSeo(s.titulo, conDiferencia(dif, [
    n => `Precio de hoy e historial de ${n} en Mercado Libre Argentina. Precio de referencia: ${precio(piso.min)} el ${fecha(piso.min_ts)}. Seguido desde ${fecha(s.desde)}.`,
    n => `Precio de hoy e historial de ${n} en Mercado Libre. Precio de referencia: ${precio(piso.min)} el ${fecha(piso.min_ts)}.`,
  ]), MAX_DESCRIPCION)
  return {
    title: titulo,
    description: descripcion,
    metadataBase: new globalThis.URL(DEALS_URL),
    alternates: { canonical: url },
    openGraph: {
      title: titulo,
      description: descripcion,
      url,
      // og:type "product": el tipo de Next no lo admite y `other` lo emite con
      // name= en vez de property=, así que la etiqueta va en el JSX de la página
      // (React la sube al <head>). Acá no se declara type para no duplicarla.
      locale: 'es_AR',
      siteName: 'Cazador de Ofertas AR',
      images: imagenesOg(s.img, titulo),
    },
    twitter: { card: 'summary_large_image', title: titulo, description: descripcion, images: imagenesOg(s.img, titulo).map(i => i.url) },
  }
}

export default async function PrecioPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug
  const s = getSeguido(slug)
  // Ficha que salió del seguimiento (links viejos de Google/ChatGPT): en vez de
  // un 404, la home con la búsqueda de ese producto ya cargada.
  if (!s) redirect(`/?q=${encodeURIComponent(busquedaDesdeSlug(slug))}#ofertas`)

  if (s.sinPrecioRegistrado) return <FichaSinPrecio s={s} />

  const url = `${DEALS_URL}/precio/${s.slug}`
  const hoy = precioActual(s)
  const enOferta = vigente(s)
  const piso = minimoDe(s.serie, s.min, s.min_ts)
  const puntosSerie = s.serie.filter(([, n]) => Number.isFinite(n) && n > 0).length
  // Con un solo día no hay historial: no decir que bajó respecto de su precio habitual.
  const historialCorto = puntosSerie < 2
  const enMinimo = enOferta && !historialCorto && hoy <= piso.min
  const cat = categoriaDeSeguido(s)
  // Si hoy no está en oferta, mostramos las de su categoría que sí lo están
  const tieneLink = conOficial(s.url) !== SIN_LINK
  // Solo las que tienen link generado a mano, entre la mitad y el doble de precio, las más parecidas primero.
  // Sin link propio siempre hay qué tocar (lib/alternativas.ts), aunque la categoría no tenga parecidos.
  const suplentes = tieneLink ? null : alternativasConLink(s.id, s.titulo, hoy, cat ? sinOmen(ofertasDeCategoria(cat)) : [], sinOmen(getOfertas()))
  const alternativas = suplentes
    ? suplentes.items
    : !enOferta && cat
    ? sinOmen(ofertasDeCategoria(cat))
        .filter(o => o.id_ml !== s.id && conOficial(o.url_producto) !== SIN_LINK && o.precio_actual >= hoy / 2 && o.precio_actual <= hoy * 2)
        .sort((a, b) => Math.abs(a.precio_actual - hoy) - Math.abs(b.precio_actual - hoy))
        .slice(0, 4)
    : []
  // Sin link propio la ficha no tiene botón: las parecidas que sí se pueden comprar van en ese lugar.
  const bloqueAlternativas = alternativas.length > (tieneLink ? 0 : 1) && (
          <section id="parecidos" className="mb-8 scroll-mt-20" aria-label="En oferta hoy">
            <p className="text-xs font-bold tracking-widest text-yellow-400 mb-2">{tieneLink ? '🔥 OTROS DE ESTA CATEGORÍA' : suplentes?.parecidos ? '🛒 PARECIDOS CON COMPRA DIRECTA' : '🛒 OFERTAS CON COMPRA DIRECTA'}</p>
            <ul className="grid grid-cols-2 gap-3">
              {alternativas.map(p => (
                <li key={p.id_ml} className="min-w-0 rounded-2xl border border-zinc-800 bg-zinc-900 p-2">
                  <a href={conOficial(p.url_producto)} rel="sponsored nofollow noopener" target="_blank" className="group flex h-full flex-col">
                    <div className="h-28 shrink-0 rounded-xl bg-white overflow-hidden">
                      {p.url_imagen && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={miniaturaML(p.url_imagen, 'chica')} alt="" width={160} height={112} sizes="(min-width: 768px) 360px, 50vw" loading="lazy" decoding="async" className="w-full h-full object-contain p-1" />
                      )}
                    </div>
                    <p className="mt-2 text-base leading-snug text-zinc-300 line-clamp-2">{nombreTarjeta(p.titulo)}</p>
                    <p className="mt-1 text-lg font-black tabular-nums text-yellow-400">{precio(p.precio_actual)}</p>
                    <UltVerificacion fecha={p.precio_visto} />
                    <span className="mt-auto pt-2"><span className={BOTON_ML}>Ver en Mercado Libre</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )
  // Foto, nombre, precio y sello: a Mercado Libre si hay link; si no, bajan a los que sí se pueden comprar.
  const destino = tieneLink || !bloqueAlternativas
    ? { href: conOficial(s.url), target: '_blank', rel: 'sponsored nofollow noopener' }
    : { href: '#parecidos' }
  const comparativas = cat ? COMPARATIVAS.filter(c => c.categoria === cat.slug).slice(0, 3) : []
  const nicho = cat ? NICHOS.find(n => n.categorias.includes(cat.slug)) : undefined
  const preciosHoy = preciosHoyVisibles().filter(
    p => seguidosDe(p).some(x => x.id === s.id) || (cat && p.categoria === cat.slug),
  ).slice(0, 3)
  // Ficha de ganancia para vendedores en calculadoraml (otro dominio, mismo deploy)
  const ficha = getProductoById(s.id)
  // La fecha sale del catálogo y solo si es de este mismo precio: `ultimo_visto` se renueva
  // cada día aunque el precio no se haya releído (tendencias 22/11).
  const verificado = ficha && ficha.precio_actual === hoy ? ficha.precio_visto : undefined
  // Viejo solo si la última fecha que tenemos (catálogo o ficha) pasa los 7 días. Sin fecha, también.
  const diasPrecio = diasDesde(verificado ?? s.ultimo_visto)
  const precioViejo = diasPrecio === null || edadVieja(diasPrecio)
  // Sello «Precio verificado el DD/MM»: último punto de la serie diaria que escribe el bot.
  const verificadoSerie = diaMesART(s.serie[s.serie.length - 1]?.[0])
  const relacionados = sinOmen(hermanos(s, cat ? seguidosDeCategoria(cat.slug) : getSeguidosPrincipales()))
  const nombre = nombreCorto(s)
  // Ficha de notebook: «Completá tu compra» con funda, mochila y mouse vigentes (30/11)
  const accesorios = cat?.slug === 'notebooks' ? accesoriosNotebook(getOfertas(), slugPorId()) : []
  const combinalo = complementariosDePrecio(s, 4)
  const tambien = sinOmen(relacionadosDePrecio(s, 12)).filter(t => !combinalo.some(c => c.href === t.href)).slice(0, 4)
  const tambienExtras = extrasDeCategoria(cat?.slug)
  // Sin campo de marca en los datos: se deduce del título solo si es inequívoca
  const marca = marcaDeTitulo(s.titulo)

  // GEO (plan 10M, 5/12): respuesta directa citable en las fichas top, solo con datos de la ficha y el catálogo.
  const fechaPrecio = verificado ?? s.ultimo_visto
  const respuestaTop = esFichaTop(s.titulo)
    ? precioViejo
      ? `El último precio que registramos de ${nombreTop(s)} en Mercado Libre Argentina fue ${precio(hoy)}, el ${fecha(fechaPrecio)}.`
      : `${nombreTop(s)} cuesta ${precio(hoy)}${diasPrecio === 0 ? ' hoy' : ''} en Mercado Libre Argentina${ficha?.tienda_oficial ? ' (tienda oficial)' : ''}; precio actualizado el ${fecha(fechaPrecio)}.`
    : null

  // «¿Es buen momento para comprar?» (rediseño 27/11): solo con ≥ 3 días de serie propia.
  const lectura = leerPrecio(hoy, s.serie, s.min)

  const veredicto = historialCorto
    ? enOferta
      ? `El último precio que vimos es ${precio(hoy)} (${fecha(s.ultimo_visto)}).`
      : `El último precio que registramos fue ${precio(hoy)} (${fecha(s.ultimo_visto)}). Mirá el precio de hoy en la publicación de Mercado Libre.`
    : !enOferta
      ? `El último precio que registramos fue ${precio(hoy)} (${fecha(s.ultimo_visto)}); el más bajo, ${precio(piso.min)} el ${fecha(piso.min_ts)}. Mirá el precio de hoy en la publicación de Mercado Libre.`
      : enMinimo
        ? `El último precio que vimos, ${precio(hoy)}, bajó respecto de su precio habitual (seguimos el producto desde el ${fecha(s.desde)}).`
        : `El último precio que vimos, ${precio(hoy)}, está por encima del precio de referencia (${precio(piso.min)} el ${fecha(piso.min_ts)}).`

  const faqs = [
    {
      q: historialCorto ? `¿Cuál es el precio de ${nombre}?` : `¿Cuál es el precio más bajo de ${nombre}?`,
      a: historialCorto
        ? `El precio que registramos en Mercado Libre Argentina es ${precio(hoy)}, el ${fecha(s.ultimo_visto)}.`
        : `El precio de referencia en Mercado Libre Argentina es ${precio(piso.min)}, el ${fecha(piso.min_ts)}. Seguimos el precio desde el ${fecha(s.desde)}.`,
    },
    {
      q: `¿Conviene comprar ${nombre} hoy?`,
      a: veredicto +
        (enOferta && !enMinimo ? ' Si no te urge, puede convenir esperar a que vuelva a bajar.' : ''),
    },
  ]

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
        { '@type': 'ListItem', position: 2, name: 'Historial de precios', item: `${DEALS_URL}/precio` },
        ...(cat ? [{ '@type': 'ListItem', position: 3, name: cat.nombre, item: `${DEALS_URL}/categoria/${cat.slug}` }] : []),
        { '@type': 'ListItem', position: cat ? 4 : 3, name: nombre, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    // Product/Offer solo con precio visto hace 2 días o menos: no se declaran precios viejos.
    ...(typeof hoy === 'number' && hoy > 0 && diasPrecio !== null && diasPrecio <= 2
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: s.titulo,
            sku: s.id,
            url,
            description: historialCorto
              ? `Precio de ${s.titulo} en Mercado Libre Argentina: ${precio(hoy)} el ${fecha(s.ultimo_visto)}.`
              : `Historial de precios de ${s.titulo} en Mercado Libre Argentina. Precio de referencia: ${precio(piso.min)} el ${fecha(piso.min_ts)}.`,
            ...(s.img ? { image: s.img } : {}),
            ...(marca ? { brand: { '@type': 'Brand', name: marca } } : {}),
            offers: {
              '@type': 'Offer',
              price: hoy,
              priceCurrency: 'ARS',
              availability: disponibilidadLD(hoy),
              url: conEtiqueta(s.url, ETIQUETA_JSONLD),
              validFrom: fechaPrecio,
              // el precio lo seguimos a diario: se declara válido 2 días desde la última vez que se vio
              priceValidUntil: new Date(new Date(fechaPrecio).getTime() + 2 * 86400000).toISOString().slice(0, 10),
              description: veredicto,
            },
          },
        ]
      : []),
  ]

  return (
    <main className="lectura-movil min-h-screen pb-[calc(7rem+env(safe-area-inset-bottom))] sm:pb-0">
      <meta property="og:type" content="product" />
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <header className="sticky top-0 z-10 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1 sm:py-4 flex items-center justify-between gap-2">
          <a href={DEALS_URL} className="font-display text-base sm:text-lg font-extrabold tracking-tight flex min-h-11 min-w-0 items-center gap-2 leading-tight">
            <Image src="/personaje/avatar-64.webp" alt="Don Ofertín" width={32} height={32} className="rounded-full" />
            <span className="text-yellow-400">Cazador de Ofertas</span>
          </a>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-base sm:text-xs font-bold text-yellow-400 border border-yellow-400/50 hover:border-yellow-300 px-3 rounded-full transition-colors whitespace-nowrap"
          >
            Canal ✈️
          </a>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-4 pt-3 pb-8 sm:py-12">
        <nav aria-label="Ruta" className="hidden sm:block text-xs text-zinc-500 mb-3">
          <a href={DEALS_URL} className="hover:text-yellow-400">Ofertas de hoy</a>
          {' '}
          <span aria-hidden="true">/</span>{' '}
          <Link href="/precio" className="hover:text-yellow-400">
            Historial de precios
          </Link>
          {cat && (
            <>
              {' '}
              <span aria-hidden="true">/</span>{' '}
              <a href={`/categoria/${cat.slug}`} className="hover:text-yellow-400">
                {cat.nombre}
              </a>
            </>
          )}{' '}
          <span aria-hidden="true">/</span> <span className="text-zinc-300">{nombre}</span>
        </nav>
        {/* Móvil: foto chica al costado + precio y botón de compra visibles sin scroll */}
        <div className="flex flex-row gap-3 sm:gap-5 mb-3">
          {s.img && (
            <a
              {...destino}
              data-seccion={tieneLink ? 'precio_foto' : 'precio_foto_parecidos'}
              className="shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={miniaturaML(s.img, 'chica')}
                alt={s.titulo}
                width={160}
                height={160}
                sizes="(min-width: 640px) 160px, 96px"
                fetchPriority="high"
                decoding="async"
                className="w-24 h-24 sm:w-40 sm:h-40 object-contain bg-white rounded-xl p-1.5 sm:p-2"
              />
            </a>
          )}
          <div className="min-w-0">
            {/* Celular: 2 líneas a la vista; el título completo sigue en el HTML */}
            <h1 className="line-clamp-2 sm:line-clamp-none font-display text-base sm:text-4xl font-black leading-tight tracking-tight mb-1.5 [text-wrap:balance]">
              {/* Clarity 21-23/10: el título se tocaba sin respuesta (clic muerto) */}
              <a {...destino} data-seccion={tieneLink ? 'precio_titulo' : 'precio_titulo_parecidos'} className="hover:text-yellow-300">
                {s.titulo}
              </a>
              : historial de precios
            </h1>
            <a
              {...destino}
              data-seccion={tieneLink ? 'precio_cabecera' : 'precio_cabecera_parecidos'}
              className="block font-display text-2xl sm:text-3xl font-black text-yellow-400 leading-tight tabular-nums"
            >
              {precio(hoy)}
            </a>
            {verificadoSerie && (
              <a {...destino} data-seccion={tieneLink ? 'precio_sello' : 'precio_sello_parecidos'} className="presionable mt-1 inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-300">
                Precio verificado el {verificadoSerie} →
              </a>
            )}
            <UltVerificacion fecha={verificado} />
            {!verificado && <p className="text-base leading-snug text-zinc-300">último precio registrado</p>}
          </div>
        </div>
        {respuestaTop && <p className="mb-2 text-base leading-snug text-zinc-200">{respuestaTop}</p>}
        {precioViejo && (
          <p className="mb-2 text-sm font-semibold text-amber-300">Confirmá el precio en Mercado Libre: puede haber cambiado.</p>
        )}
        <a
          href={conOficial(s.url)}
          data-seccion="precio_cta"
          target="_blank"
          rel="sponsored nofollow noopener"
          className={`${BOTON_ML} min-h-[52px] text-lg mb-3 sm:max-w-sm`}
        >
          Ver en Mercado Libre
        </a>
        {!tieneLink && bloqueAlternativas}
        {/* Sin reseñas ni estrellas propias (ni en schema): remitimos a las opiniones reales de la publicación. */}
        <p className="mb-4 text-sm text-zinc-400">
          ¿Qué dicen quienes ya lo compraron?{' '}
          <a href={conOficial(s.url)} target="_blank" rel="sponsored nofollow noopener" data-seccion="precio_opiniones" className="font-semibold text-yellow-400 hover:underline">
            Leé las opiniones en Mercado Libre
          </a>
          . No escribimos reseñas propias.
        </p>
        {enlaceNavidadVigente() && (
          <p className="mb-4 text-sm text-zinc-400">
            ¿Para Navidad?{' '}
            <Link href="/regalos-navidad" className="font-semibold text-yellow-400 hover:underline">
              Regalos por presupuesto
            </Link>
          </p>
        )}
        <GuiasNavidad ruta={`/precio/${s.slug}`} className="mb-4" />
        <MomentoDeCompra lectura={lectura} enOferta={enOferta} min={piso.min} url={conOficial(s.url)} />

        <section
          className={`rounded-2xl border p-5 mb-6 ${
            enMinimo ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-zinc-800 bg-zinc-900'
          }`}
        >
          <div className="flex items-center gap-3 mb-1">
            {/* Don Ofertín: festeja el mínimo, aprueba la oferta, desconfía si no hay */}
            <Image
              src={enMinimo ? '/personaje/cara-enamorado.webp' : enOferta ? '/personaje/cara-contento.webp' : '/personaje/cara-desconfiado.webp'}
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 object-contain"
            />
            <p className="font-bold text-zinc-100">
              {enMinimo ? '📉 Bajó respecto de su precio habitual' : enOferta ? '¿Es buen precio?' : 'Precio en Mercado Libre'}
            </p>
          </div>
          <p className="text-zinc-300 leading-relaxed">{veredicto}</p>
          {!enOferta && (
            <a
              href={conOficial(s.url)}
              data-seccion="precio_veredicto_ml"
              target="_blank"
              rel="sponsored nofollow noopener"
              className={`${BOTON_ML} min-h-11 mt-3 sm:max-w-sm`}
            >
              Ver precio en Mercado Libre
            </a>
          )}
          {s.relampago && enOferta && (
            <p className="text-sm font-bold text-blue-400 mt-2">⚡ Es una oferta relámpago: dura pocas horas o hasta agotar stock.</p>
          )}
          <p className="mt-2 text-xs text-zinc-500">Link oficial de Mercado Libre. Comprás ahí, al mismo precio.</p>
          <AlertaCTA id={s.id} className="mt-4" />
        </section>

        {tieneLink && bloqueAlternativas}

        <TambienTeServira items={combinalo} titulo="Combinalo con" seccion="precio_combinalo" />
        <TambienTeServira items={tambien} extras={tambienExtras} seccion="precio_tambien" />

        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8 text-sm">
          <Dato label="Último precio" valor={precio(hoy)} />
          <Dato label={historialCorto ? 'Precio registrado' : 'Precio de referencia'} valor={precio(piso.min)} sub={fecha(piso.min_ts)} />
          <Dato label="Seguido desde" valor={fecha(s.desde)} />
        </dl>

        <section className="mb-10">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Evolución del precio</h2>
          {s.serie.length >= 2 ? (
            <Grafico serie={s.serie} min={piso.min} promedio={lectura?.promedio} url={conOficial(s.url)} />
          ) : s.serie.length === 1 ? (
            <p className="text-sm text-zinc-500">
              Empezamos a guardar la serie diaria el {fecha(s.serie[0][0])}; el gráfico aparece a partir del segundo día.
            </p>
          ) : null}
        </section>

        <section className="mb-10">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-4">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {faqs.map(f => (
              <div key={f.q}>
                <h3 className="font-bold text-zinc-100 mb-1">{f.q}</h3>
                <p className="text-zinc-400 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <CompletaTuCompra items={accesorios} className="mb-8" />

        {(cat || nicho || comparativas.length > 0 || preciosHoy.length > 0) && (
          <nav aria-label="Relacionados" className="mb-8 text-sm">
            <p className="font-bold text-zinc-300 mb-2">Relacionados</p>
            <div className="flex flex-wrap gap-2">
              {cat && (
                <a href={`/categoria/${cat.slug}`} className="font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-4 py-2">
                  Ofertas de {cat.nombre.toLowerCase()} hoy
                </a>
              )}
              {nicho && (
                <a href={`/${nicho.slug}`} className="font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-4 py-2">
                  {nicho.emoji} {nicho.marca}
                </a>
              )}
              {comparativas.map(c => (
                <a key={c.slug} href={`/mejores/${c.slug}`} className="font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-4 py-2">
                  📊 Comparativa de {c.nombre}
                </a>
              ))}
              {preciosHoy.map(p => (
                <a key={p.slug} href={`/precio-hoy/${p.slug}`} className="font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-4 py-2">
                  Precio de {p.nombre} hoy
                </a>
              ))}
            </div>
          </nav>
        )}

        {ficha && (
          <p className="mb-8 text-sm text-zinc-400">
            ¿Lo vendés?{' '}
            <a href={`${CALC_URL}/calculadora/${ficha.id_ml}`} className="text-yellow-400 hover:underline">
              Calculá cuánto te deposita Mercado Libre por cada venta
            </a>
          </p>
        )}

        <MasDelRally slug={s.slug} />
        {mostrarMasElegidosEnFicha(s.slug) && (
          <div className="-mx-4 sm:-mx-6">
            <MasElegidosParaRegalar exceptoSlug={s.slug} seccion="mas_elegidos_ficha" />
          </div>
        )}

        {relacionados.length > 0 && (
          <nav className="text-sm">
            <p className="font-bold text-zinc-300 mb-2">Historial de precios de productos parecidos</p>
            <ul className="space-y-1.5">
              {relacionados.map(r => (
                <li key={r.id}>
                  <a href={`/precio/${r.slug}`} className="text-yellow-400/80 hover:text-yellow-400">
                    {nombreCorto(r)}
                  </a>{' '}
                  <span className="text-zinc-500">— precio de referencia {precio(r.min)}</span>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <p className="text-xs text-zinc-600 mt-10">
          Los precios los registra nuestro bot revisando Mercado Libre Argentina; pueden cambiar en cualquier momento.
          Podemos cobrar comisión por el link: el precio para vos es el mismo.
        </p>
      </article>

      <Footer brand="ofertas" />

      {/* Celular: barra inferior con el botón de compra integrado (no se apilan dos barras fijas).
          Con link vigente, el botón fijo pedido en el lote 5/12 (sin precio: el texto largo ocupa las dos líneas). */}
      <NavInferior
        pagina="precio"
        cta={
          enOferta
            ? { url: conOficial(s.url), texto: 'Ver precio y cuotas en Mercado Libre', seccion: 'precio_sticky_mobile' }
            : { url: conOficial(s.url), precio: precio(hoy), texto: 'Ver precio en Mercado Libre', seccion: 'precio_barra_fija' }
        }
      />
      <AvisoSeguir dosBarras />
    </main>
  )
}

/** Ficha manual sin precio leído: ni monto, ni mínimo, ni %; solo manda a ver el precio en Mercado Libre. */
function FichaSinPrecio({ s }: { s: Seguido }) {
  const url = `${DEALS_URL}/precio/${s.slug}`
  const cat = categoriaDeSeguido(s)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
        { '@type': 'ListItem', position: 2, name: 'Historial de precios', item: `${DEALS_URL}/precio` },
        { '@type': 'ListItem', position: 3, name: nombreCorto(s), item: url },
      ],
    },
    // Sin precio confirmado no va Product: sin offers/review/aggregateRating, Google lo marca inválido.
  ]
  return (
    <main className="lectura-movil min-h-screen pb-32 sm:pb-0">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      <article className="max-w-3xl mx-auto px-4 pt-6 pb-8 sm:py-12">
        <p className="text-xs text-zinc-500 mb-3">
          <a href={DEALS_URL} className="hover:text-yellow-400">Ofertas de hoy</a> /{' '}
          <Link href="/precio" className="hover:text-yellow-400">Historial de precios</Link>
          {cat && <> / <a href={`/categoria/${cat.slug}`} className="hover:text-yellow-400">{cat.nombre}</a></>}
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-black leading-tight tracking-tight mb-4 [text-wrap:balance]">{s.titulo}</h1>
        <p className="mb-4 text-zinc-300 leading-relaxed">
          Todavía no tenemos un precio registrado de este producto. El precio vigente está en la publicación de Mercado Libre.
        </p>
        <a
          href={conOficial(s.url)}
          data-seccion="precio_cta"
          target="_blank"
          rel="sponsored nofollow noopener"
          className={`${BOTON_ML} min-h-[52px] text-lg mb-5 sm:max-w-sm`}
        >
          Ver precio en Mercado Libre
        </a>
        <p className="text-xs text-zinc-500">Podemos cobrar comisión por el link: el precio para vos es el mismo.</p>
        <div className="mt-8">
          <MasDelRally slug={s.slug} />
        </div>
        {mostrarMasElegidosEnFicha(s.slug) && (
          <div className="-mx-4 sm:-mx-6 mt-8">
            <MasElegidosParaRegalar exceptoSlug={s.slug} seccion="mas_elegidos_ficha" />
          </div>
        )}
      </article>
      <Footer brand="ofertas" />
      <NavInferior pagina="precio" cta={{ url: conOficial(s.url), texto: 'Ver precio en Mercado Libre', seccion: 'precio_barra_fija' }} />
    </main>
  )
}

/**
 * 6 hermanos determinísticos: los que siguen a este en el grupo ordenado por
 * slug (circular). Así cada página recibe links de sus vecinos y no se
 * concentran todos en los primeros de la lista.
 */
function hermanos(s: Seguido, grupo: Seguido[], n = 6): Seguido[] {
  const orden = [...grupo].sort((a, b) => a.slug.localeCompare(b.slug))
  const i = orden.findIndex(x => x.id === s.id)
  const out: Seguido[] = []
  for (let k = 1; k < orden.length && out.length < n; k++) out.push(orden[(i + k) % orden.length])
  return out.filter(x => x.id !== s.id)
}

function Dato({ label, valor, sub }: { label: string; valor: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
      <dt className="text-xs text-zinc-500">{label}</dt>
      <dd className="font-bold text-zinc-100">{valor}</dd>
      {sub && <dd className="text-xs text-zinc-500">{sub}</dd>}
    </div>
  )
}

/**
 * Veredicto corto arriba del pliegue: compara el último precio con NUESTRO mínimo y promedio.
 * Sin ≥ 3 días de serie no opina (nunca un «buen momento» sin datos).
 */
function MomentoDeCompra({ lectura, enOferta, min, url }: { lectura: Lectura | null; enOferta: boolean; min: number; url: string }) {
  if (!lectura || !enOferta) return null
  const v = {
    minimo: { tono: 'border-emerald-400/50 bg-emerald-400/10 text-emerald-200', titulo: 'Sí: bajó respecto de su precio habitual', icono: '🟢' },
    bueno: { tono: 'border-sky-400/50 bg-sky-400/10 text-sky-200', titulo: 'Buen momento: abajo de su promedio', icono: '🔵' },
    normal: { tono: 'border-zinc-700 bg-zinc-900 text-zinc-200', titulo: 'Precio normal: cerca de su promedio', icono: '⚪' },
    caro: { tono: 'border-amber-400/50 bg-amber-400/10 text-amber-200', titulo: 'Si no te urge, esperá: arriba de su promedio', icono: '🟠' },
  }[lectura.veredicto]
  return (
    // Es un link a ML (antes un recuadro mudo): Clarity 3-5/12 marcaba clics muertos en las fichas /precio.
    <a
      href={url}
      data-seccion="precio_veredicto"
      target="_blank"
      rel="sponsored nofollow noopener"
      className={`group mb-3 block rounded-xl border px-3 py-2.5 transition-colors hover:border-yellow-400/70 ${v.tono}`}
    >
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-400">¿Es buen momento para comprar?</p>
      <p className="mt-0.5 font-display text-base sm:text-lg font-black leading-snug">
        <span aria-hidden="true">{v.icono}</span> {v.titulo}
      </p>
      <p className="text-sm text-zinc-400 tabular-nums">
        Promedio {precio(lectura.promedio)} · más bajo {precio(min)} · {lectura.dias} días registrados
      </p>
      <p className="mt-1 text-sm font-bold text-yellow-400 group-hover:underline">Ver el precio de hoy en Mercado Libre →</p>
    </a>
  )
}

function Grafico({ serie, min, promedio, url }: { serie: [string, number][]; min: number; promedio?: number; url: string }) {
  const W = 600
  const H = 200
  const P = 10
  const precios = serie.map(p => p[1])
  const lo = Math.min(...precios, min)
  const hi = Math.max(...precios)
  const rango = hi - lo || 1
  const x = (i: number) => P + (i * (W - 2 * P)) / (serie.length - 1)
  const y = (v: number) => H - P - ((v - lo) * (H - 2 * P)) / rango
  const puntos = serie.map((p, i) => `${x(i)},${y(p[1])}`).join(' ')
  // Área bajo la línea: se lee de un vistazo si hoy está arriba o abajo
  const area = `${x(0)},${H - P} ${puntos} ${x(serie.length - 1)},${H - P}`
  const ultimo = precios[precios.length - 1]
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-xl bg-zinc-900 border border-zinc-800" role="img" aria-label={`Evolución del precio: último ${precio(ultimo)}, más bajo ${precio(min)}, máximo ${precio(hi)}`}>
        <defs>
          <linearGradient id="area-precio" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={area} fill="url(#area-precio)" />
        {promedio && <line x1={P} x2={W - P} y1={y(promedio)} y2={y(promedio)} stroke="#71717a" strokeDasharray="2 5" strokeWidth="1" />}
        <line x1={P} x2={W - P} y1={y(min)} y2={y(min)} stroke="#10b981" strokeDasharray="4 4" strokeWidth="1" />
        <polyline points={puntos} fill="none" stroke="#facc15" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx={x(serie.length - 1)} cy={y(ultimo)} r="5" fill="#facc15" stroke="#09090b" strokeWidth="2" />
      </svg>
      <figcaption className="mt-1 flex flex-wrap justify-between gap-x-3 text-xs text-zinc-400">
        <span>{fecha(serie[0][0])}</span>
        <a href={url} data-seccion="precio_minimo" target="_blank" rel="sponsored nofollow noopener" className="text-emerald-400 underline underline-offset-4">- - más bajo {precio(min)}</a>
        {promedio && <span>·· promedio {precio(promedio)}</span>}
        <span>máximo {precio(hi)}</span>
        <span>{fecha(serie[serie.length - 1][0])}</span>
      </figcaption>
    </figure>
  )
}

function precio(n: number) {
  return '$' + Math.round(n).toLocaleString('es-AR')
}

function fecha(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${y}`
}
