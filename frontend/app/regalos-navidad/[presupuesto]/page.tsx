// Regalos de Navidad caros por presupuesto (hasta $300 mil, $300-700 mil, $700 mil-1,5 M, más de 1,5 M).
// Solo categorías regalables que ya tenemos cargadas (tecno, consolas, electro, colchones, juguetes, bicis);
// los precios son los de hoy, no los de diciembre. Mismo pool y mismas tarjetas que /regalos-navidad.
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { tituloSeo, descripcionSeo, urlInternaPrecio } from '@/lib/seo'
import Footer from '@/components/Footer'
import LastUpdated from '@/components/LastUpdated'
import OfertaCard, { type OfertaLight } from '@/components/OfertaCard'
import { getScrapedAt, type ProductWithMargins } from '@/lib/productos'
import { getCategoria, ofertasDeCategoria } from '@/lib/categorias'
import { slugPorId } from '@/lib/seguimiento'
import { FAQ_ENVIO_NAVIDAD } from '@/lib/navidad-post-bf'
import { bloquesTicketAlto } from '@/lib/regalos-ticket-alto'
import { esMarcaExcluida } from '@/lib/prioridades'
import RegalosTicketAlto from '@/components/RegalosTicketAlto'
import CtaAncla from '@/components/CtaAncla'
import CtaFijoML from '@/components/CtaFijoML'
import PuentesNavidad from '@/components/PuentesNavidad'
import { elegirAncla } from '@/lib/ancla-oferta'
import { busquedaML } from '@/lib/afiliado'
import { PAGINAS_REGALO, paginaRegalo, productosRegalo } from '@/lib/regalos-paginas'
import { BOTON_ML } from '@/components/PartesTarjeta'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const AÑO = 2026
const MAX = 24

const RANGOS = [
  { slug: 'hasta-300000', nombre: 'hasta $300.000', corto: 'hasta $300 mil', min: 0, max: 300000 },
  { slug: '300000-a-700000', nombre: 'de $300.000 a $700.000', corto: 'de $300 a $700 mil', min: 300000, max: 700000 },
  { slug: '700000-a-1500000', nombre: 'de $700.000 a $1.500.000', corto: 'de $700 mil a $1,5 millones', min: 700000, max: 1500000 },
  { slug: 'mas-de-1500000', nombre: 'de más de $1.500.000', corto: 'de más de $1,5 millones', min: 1500000, max: Infinity },
] as const

// Sin marcas excluidas (esMarcaExcluida, 30/11): HP, OMEN, Victus, Omnibook, BGH, Vivobook, Likon.
const CATEGORIAS_REGALO = [
  'notebooks', 'celulares', 'smart-tv', 'gamer', 'monitores', 'bebes-y-jugueteria', 'bicicletas', 'perfumes',
  'electro-de-cocina', 'freidoras-de-aire', 'heladeras', 'lavarropas', 'aspiradoras', 'colchones',
  'herramientas-electricas', 'cocinas-y-hornos', 'parrillas',
]

export const generateStaticParams = () => [...RANGOS, ...PAGINAS_REGALO].map(r => ({ presupuesto: r.slug }))
export const dynamicParams = false

const rango = (slug: string) => RANGOS.find(r => r.slug === slug) ?? paginaRegalo(slug)
const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`

function regalos(r: NonNullable<ReturnType<typeof rango>>): ProductWithMargins[] {
  if ('grupos' in r) return productosRegalo(r)
  const vistos = new Set<string>()
  return CATEGORIAS_REGALO.flatMap(s => {
    const c = getCategoria(s)
    return c ? ofertasDeCategoria(c) : []
  })
    .filter(p => p.precio_actual >= r.min && p.precio_actual < r.max && !esMarcaExcluida(p.titulo) && (vistos.has(p.id_ml) ? false : (vistos.add(p.id_ml), true)))
    .sort((a, b) => (b.prioridad ?? 0) - (a.prioridad ?? 0) || (b.descuento_pct ?? 0) - (a.descuento_pct ?? 0))
}

export async function generateMetadata({ params }: { params: Promise<{ presupuesto: string }> }): Promise<Metadata> {
  const r = rango((await params).presupuesto)
  if (!r) return {}
  const url = `${DEALS_URL}/regalos-navidad/${r.slug}`
  const t = 'seo' in r ? r.seo : `Regalos de Navidad ${AÑO} ${r.corto}`
  const d = 'seo' in r ? r.descripcion : `Regalos de Navidad ${AÑO} ${r.nombre} en Mercado Libre Argentina. Precio de hoy en cada tarjeta y ficha con historial. Comprá con margen para el 24/12.`
  return {
    title: tituloSeo(t, [s => `${s} — Cazador de Ofertas AR`, s => s]),
    description: descripcionSeo(d),
    metadataBase: new globalThis.URL(DEALS_URL),
    alternates: { canonical: url },
    openGraph: { title: t, description: d, url, type: 'website', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
  }
}

export default async function Page({ params }: { params: Promise<{ presupuesto: string }> }) {
  const r = rango((await params).presupuesto)
  if (!r) notFound()
  const historial = slugPorId()
  const todos = regalos(r)
  const productos = todos.slice(0, MAX)
  const light = (o: ProductWithMargins): OfertaLight => ({
    id_ml: o.id_ml, titulo: o.titulo, precio_actual: o.precio_actual, precio_anterior: o.precio_anterior,
    descuento_pct: o.descuento_pct, minimo_historico: o.minimo_historico, relampago: o.relampago,
    url_producto: o.url_producto, url_imagen: o.url_imagen, historial: historial[o.id_ml],
  })
  const url = `${DEALS_URL}/regalos-navidad/${r.slug}`
  const pagina = 'grupos' in r ? r : undefined
  const nombre = 'nombre' in r ? r.nombre : 'en esta selección'
  const titulo = pagina ? pagina.titulo : `Regalos de Navidad ${nombre} (${AÑO})`
  // Notebooks, celulares y TV de este presupuesto, de mayor a menor precio (solo datos del repo).
  const ticketAlto = pagina ? [] : bloquesTicketAlto(4, r.min, r.max)
  const ancla = elegirAncla(productos.map(light))
  const faqs = [
    ...(pagina?.faqs ?? []),
    {
      q: pagina ? `¿Cuántas opciones hay hoy en «${r.corto}»?` : `¿Qué regalos de Navidad ${AÑO} hay ${nombre}?`,
      a: todos.length > 0
        ? `Hoy hay ${todos.length} ofertas en esa selección, del catálogo de este sitio. El botón de cada tarjeta abre Mercado Libre, que es donde se paga.`
        : 'Hoy no hay ofertas en ese rango. Mirá los otros presupuestos o la búsqueda de regalos en Mercado Libre.',
    },
    ...FAQ_ENVIO_NAVIDAD,
  ]
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
        { '@type': 'ListItem', position: 2, name: `Regalos de Navidad ${AÑO}`, item: `${DEALS_URL}/regalos-navidad` },
        { '@type': 'ListItem', position: 3, name: r.corto, item: url },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    ...(productos.length > 0
      ? [{
          '@context': 'https://schema.org', '@type': 'ItemList', name: titulo,
          itemListElement: productos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.titulo, url: urlInternaPrecio(p.id_ml, historial, url) })),
        }]
      : []),
  ]
  return (
    <main className="min-h-screen">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      <section className="border-b border-zinc-900 px-4 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Ruta" className="text-xs text-zinc-500 mb-3">
            <a href={DEALS_URL} className="hover:text-yellow-400">Ofertas de hoy</a> <span aria-hidden="true">/</span>{' '}
            <Link href="/regalos-navidad" className="hover:text-yellow-400">Regalos de Navidad</Link> <span aria-hidden="true">/</span>{' '}
            <span className="text-zinc-300">{r.corto}</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-4 [text-wrap:balance]">{titulo}</h1>
          <p className="text-zinc-400 leading-relaxed [text-wrap:pretty]">
            {todos.length > 0
              ? `Hoy hay ${todos.length} ofertas regalables ${nombre}${productos.length < todos.length ? `; acá van las ${productos.length} mejores` : ''}. Desde ${pesos(Math.min(...productos.map(p => p.precio_actual)))}. `
              : 'Hoy no hay ofertas regalables en este rango; volvé en unas horas. '}
            {pagina ? `${pagina.intro} ` : 'Cada una está comparada contra su precio habitual. '}Ojo: son los precios de hoy, no los de diciembre; verificá el precio el día que compres.{' '}
            <span className="text-zinc-500"><LastUpdated scrapedAt={getScrapedAt().toISOString()} />.</span>
          </p>
          {ancla ? (
            <CtaAncla producto={ancla} seccion={`navidad_ancla_${r.slug}`} titulo="Para ver el precio ahora" />
          ) : (
            <a href={busquedaML(pagina ? `regalos ${r.corto.toLowerCase()}` : 'regalos navidad')} target="_blank" rel="sponsored nofollow noopener" className={`${BOTON_ML} mt-4`}>
              Ver regalos en Mercado Libre
            </a>
          )}
          <PuentesNavidad seccion={`navidad_puentes_${r.slug}`} ocultar={`/regalos-navidad/${r.slug}`} />
        </div>
      </section>
      <RegalosTicketAlto bloques={ticketAlto} titulo={`Notebooks, celulares y TV ${r.corto}`} seccion={`navidad_ticket_alto_${r.slug}`} />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {ticketAlto.some(b => b.productos.length > 0) && productos.length > 0 && (
          <h2 className="font-display text-xl sm:text-2xl font-black mb-4">Todos los regalos {r.corto}</h2>
        )}
        {productos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {productos.map((o, i) => <OfertaCard key={o.id_ml} producto={light(o)} priority={i < 4} />)}
          </div>
        ) : (
          <p className="text-sm text-zinc-400">En este rango no hay ofertas con precio reciente. Los otros presupuestos están arriba.</p>
        )}
        <p className="mt-6 text-sm">
          <Link href="/regalos-navidad" className="font-bold text-yellow-400 hover:underline">← Todos los regalos de Navidad, por presupuesto y destinatario</Link>
        </p>
      </section>
      <section className="max-w-3xl mx-auto px-4 pb-10">
        <h2 className="font-display text-xl sm:text-2xl font-black mb-4">Envíos para Navidad: preguntas frecuentes</h2>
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
      <Footer brand="ofertas" />
      {ancla && (
        <CtaFijoML titulo={ancla.titulo} precio={pesos(ancla.precio_actual)} url={ancla.url_producto} desde={420} seccion={`navidad_barra_${r.slug}`} />
      )}
    </main>
  )
}
