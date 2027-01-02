import { diasDesde, edadVieja } from '@/lib/frescura'
import type { Metadata } from 'next'
import { descripcionSeo, tituloSeo } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import { ofertasHoyLight, ticketAltoPrimero } from '@/lib/ofertashoy'
import OfertaCard, { type OfertaLight } from '@/components/OfertaCard'
import LastUpdated from '@/components/LastUpdated'
import { getScrapedAt } from '@/lib/productos'
import { disponibilidadLD, precioLD } from '@/lib/bf-jsonld'
import { CATEGORIAS, enFrase, getCategoria, ofertasDeCategoria } from '@/lib/categorias'
import { GUIAS } from '@/lib/guias'
import { getContenidoCategoria } from '@/lib/categorias-contenido'
import { categoriaIndexable } from '@/lib/categoria-indexable'
import { COMPARATIVAS, indexable } from '@/lib/comparativas'
import { LANDINGS, indexableLanding } from '@/lib/landings'
import { enlacesAfines } from '@/lib/afines'
import SinOfertas from '@/components/SinOfertas'
import TarjetaCurso, { cursosDeCategoria } from '@/components/TarjetaCurso'
import { RUBROS_REGALO } from '@/lib/puentes-navidad'
import { seguidosDeCategoria, slugPorId } from '@/lib/seguimiento'
import { busquedaML, conEtiqueta, ETIQUETA_JSONLD } from '@/lib/afiliado'
import DestacadoML, { elegirDestacado } from '@/components/DestacadoML'
import CtaFijoML from '@/components/CtaFijoML'
import TopOfertasHoy from '@/components/TopOfertasHoy'
import { topDescuento } from '@/lib/relacionados'
import {
  enlacesRelacionados,
  faqDatos,
  fechaCorta,
  getDatosCategoria,
  resumenDatos,
  type Enlace,
} from '@/lib/datoscategoria'
import { conOficial, linkOficial } from '@/lib/links-oficiales'
import { SIN_LINK } from '@/lib/afiliado'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const TELEGRAM_URL = 'https://t.me/cazadordeofertasar'
const WHATSAPP_URL = 'https://whatsapp.com/channel/0029Vb9CICi7DAWspd4ius2Z'
// Tarjetas completas (componente cliente: cada una viaja dos veces, en el HTML y
// en el payload de React). /categoria/celulares pesaba 3,5 MB y notebooks 2,4 MB
// (auditoría SEO 13/11): el resto va como lista de links liviana, sin perder ofertas.
const GRILLA_MAX = 48

export function generateStaticParams() {
  return CATEGORIAS.map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCategoria((await params).slug)
  if (!c) return {}
  const url = `${DEALS_URL}/categoria/${c.slug}`
  const titulo = tituloSeo(c.titulo, [n => `${n} — Cazador de Ofertas AR`, n => n])
  const descripcion = descripcionSeo(c.descripcion)
  return {
    title: titulo,
    description: descripcion,
    metadataBase: new globalThis.URL(DEALS_URL),
    alternates: { canonical: url },
    ...(categoriaIndexable(c) ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: titulo,
      description: descripcion,
      url,
      type: 'website',
      locale: 'es_AR',
      siteName: 'Cazador de Ofertas AR',
    },
  }
}

export default async function CategoriaPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCategoria((await params).slug)
  if (!c) notFound()

  const url = `${DEALS_URL}/categoria/${c.slug}`
  const ofertas = ofertasDeCategoria(c)
  const scrapedAt = getScrapedAt().toISOString()
  // Datos propios del rubro (ver lib/datoscategoria): el resumen y la pregunta
  // calculada cambian en cada corrida del bot; el resto del texto es fijo.
  const datos = getDatosCategoria(c)
  const resumen = resumenDatos(c, datos)
  const faqCalculada = faqDatos(c, datos)
  const contenido = getContenidoCategoria(c.slug)
  const faqsBase = faqCalculada ? [faqCalculada, ...c.faqs] : c.faqs
  // Preguntas extra del contenido propio (sin repetir ninguna ya existente)
  const faqs = [
    ...faqsBase,
    ...(contenido?.faqs ?? []).filter(f => !faqsBase.some(b => b.q.toLowerCase() === f.q.toLowerCase())),
  ]
  const mejoresCat = COMPARATIVAS.filter(x => x.categoria === c.slug && indexable(x))
  const ofertasCat = LANDINGS.filter(x => x.categoria === c.slug && indexableLanding(x))
  const relacionados = enlacesRelacionados(c)
  // Tabla de precios de referencia: solo productos con ≥1 día de historia
  // propia (el dato que nadie más tiene y que buscadores/IAs pueden citar).
  const conHistoria = ofertas
    .filter(o => o.precio_minimo_registrado && o.seguimiento_desde && o.seguimiento_desde < scrapedAt.slice(0, 10))
    .slice(0, 15)

  const historial = slugPorId()
  // Primero las que tienen link generado a mano: las demás no muestran botón de compra.
  const conBoton = (o: { url_producto: string }) => Number(conOficial(o.url_producto) !== SIN_LINK)
  const ofertasLight: OfertaLight[] = [...ticketAltoPrimero(ofertas)].sort((a, b) => conBoton(b) - conBoton(a)).map(o => ({
    id_ml: o.id_ml,
    titulo: o.titulo,
    precio_actual: o.precio_actual,
    precio_anterior: o.precio_anterior,
    descuento_pct: o.descuento_pct,
    minimo_historico: o.minimo_historico,
    relampago: o.relampago,
    url_producto: o.url_producto,
    url_imagen: o.url_imagen,
    historial: historial[o.id_ml],
  }))

  // Clarity 27-29/12: en smart-tv se tocaban con bronca tarjetas sin link. Destacado y top 3, solo con link.
  const comprables = ofertasLight.filter(o => linkOficial(o.url_producto))
  const destacado = elegirDestacado(comprables)
  const top3 = topDescuento(comprables, 3)
  // Categoría con 0-2 ofertas hoy (carga manual): se completa con las mejores
  // del día para que el que llega desde Google tenga algo para comprar.
  const idsCat = new Set(ofertasLight.map(o => o.id_ml))
  const respaldo = ofertasLight.length < 3 ? ofertasHoyLight().filter(o => !idsCat.has(o.id_ml)) : []
  // El destacado solo va aparte si no está ya entre las 3 de arriba (no duplicar)
  const destacadoAparte = destacado && !top3.some(o => o.id_ml === destacado.id_ml)

  // Igual que /hoy: página estática, build + 7 días; precio de más de 7 días no declara Offer
  const validUntil = new Date()
  validUntil.setDate(validUntil.getDate() + 7)
  const priceValidUntil = validUntil.toISOString().slice(0, 10)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
        { '@type': 'ListItem', position: 2, name: c.nombre, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    ...(ofertas.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: c.titulo,
            url,
            numberOfItems: ofertas.length,
            dateModified: scrapedAt,
            itemListElement: ofertas.slice(0, 20).map((o, i) => (edadVieja(diasDesde(o.precio_visto)) || precioLD(o.precio_actual) === null)
              ? { '@type': 'ListItem', position: i + 1, name: o.titulo, url: conEtiqueta(o.url_producto, ETIQUETA_JSONLD) }
              : {
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'Product',
                name: o.titulo,
                description: `${o.titulo} en oferta en Mercado Libre Argentina.`,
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
          },
        ]
      : []),
  ]

  return (
    <main className={destacado ? 'min-h-screen pb-20 sm:pb-0' : 'min-h-screen'}>
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <header className="sticky top-0 z-10 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <a href={DEALS_URL} className="font-display text-lg font-extrabold tracking-tight">
            🎯 <span className="text-yellow-400">Cazador de Ofertas</span>
          </a>
          <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-black bg-green-500 hover:bg-green-400 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
          >
            WhatsApp 💬
          </a>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-black bg-yellow-400 hover:bg-yellow-300 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
          >
            Unite al canal ✈️
          </a>
          </div>
        </div>
      </header>

      <section className="border-b border-zinc-900 px-4 py-5 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Ruta" className="text-xs text-zinc-500 mb-3">
            <a href={DEALS_URL} className="hover:text-yellow-400">Ofertas de hoy</a> <span aria-hidden="true">/</span>{' '}
            <span className="text-zinc-300">{c.nombre}</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-4 [text-wrap:balance]">
            {c.titulo}
          </h1>
          <p className="text-zinc-400 leading-relaxed [text-wrap:pretty]">
            {c.intro}{' '}
            <a href="#que-mirar" className="text-yellow-400/90 hover:text-yellow-400 whitespace-nowrap">
              Qué mirar antes de comprar ↓
            </a>
          </p>
          {RUBROS_REGALO.has(c.slug) && (
            <p className="mt-3 text-sm">
              <Link href="/regalos-navidad" data-evento="navidad_enlace" className="font-bold text-green-300 hover:underline">
                Regalos de Navidad 2026 por presupuesto →
              </Link>
            </p>
          )}
          {/* Clarity 21-23/10: esta píldora parecía un botón (16 clics muertos en
              notebooks). Ahora lleva a las ofertas. */}
          <a
            href="#ofertas-categoria"
            className="mt-4 inline-flex flex-wrap items-center gap-x-2 text-[11px] sm:text-xs font-semibold text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 hover:border-yellow-400/60 rounded-full px-4 py-1.5 transition-colors"
          >
            <LastUpdated scrapedAt={scrapedAt} /> · {ofertas.length} {ofertas.length === 1 ? 'oferta' : 'ofertas'}
            {ofertas.length > 0 && <span aria-hidden="true">· Ver ↓</span>}
          </a>
          {COMPARATIVAS.some(x => x.categoria === c.slug && indexable(x)) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {COMPARATIVAS.filter(x => x.categoria === c.slug && indexable(x)).slice(0, 4).map(x => (
                <Link
                  key={x.slug}
                  href={`/mejores/${x.slug}`}
                  className="text-xs sm:text-sm font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-full px-3 py-1.5 transition-colors"
                >
                  🏆 Comparativa: {x.nombre}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <TopOfertasHoy
        ofertas={top3}
        titulo={`🔥 Las 3 ofertas con más descuento en ${c.nombre.toLowerCase()}`}
        seccion={`cat_${c.slug}_top3`}
        id="top3-categoria"
      />

      <TopOfertasHoy
        ofertas={respaldo}
        titulo="🔥 Mientras tanto, las mejores ofertas de hoy"
        seccion={`cat_${c.slug}_respaldo`}
        id="respaldo-hoy"
      />

      <section id="ofertas-categoria" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 scroll-mt-20">
        {ofertas.length === 0 ? (
          <SinOfertas que={`de ${enFrase(c)}`} enlaces={enlacesAfines({ categoria: c.slug })} />
        ) : (
          <>
          {destacado && destacadoAparte && (
            <div className="max-w-3xl mx-auto">
              <DestacadoML producto={destacado} lista={ofertasLight} rotulo={`Destacado de ${c.nombre.toLowerCase()} hoy`} />
            </div>
          )}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {ofertasLight.slice(0, GRILLA_MAX).map((o, i) => (
              <OfertaCard key={o.id_ml} producto={o} priority={i < 4} />
            ))}
          </div>
          {ofertasLight.length > GRILLA_MAX && (
            <details className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3">
              <summary className="cursor-pointer text-sm font-bold text-zinc-100">
                Ver {ofertasLight.length - GRILLA_MAX} ofertas más de {c.nombre.toLowerCase()}
              </summary>
              <ul className="mt-3 divide-y divide-zinc-800 text-sm">
                {ofertasLight.slice(GRILLA_MAX).map(o => (
                  <li key={o.id_ml} className="py-2 flex items-baseline justify-between gap-3">
                    <a
                      href={conOficial(o.url_producto)}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="text-zinc-300 hover:text-yellow-400"
                    >
                      {o.titulo}
                    </a>
                    <span className="shrink-0 font-semibold text-zinc-100">
                      {precio(o.precio_actual)}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          )}
          </>
        )}

        <div className="mt-6 text-center">
          <a
            href={busquedaML(c.keywords[0])}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-block text-sm font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-6 py-2.5 transition-colors"
          >
            Ver todos los modelos de {c.nombre.toLowerCase()} en Mercado Libre ↗
          </a>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 pb-10">
        {GUIAS.filter(g => g.categoria?.slug === c.slug).map(g => (
          <Link
            key={g.slug}
            href={`/guias/${g.slug}`}
            className="mb-6 block rounded-2xl border border-yellow-400/30 bg-yellow-400/5 p-4 hover:border-yellow-400/60 transition-colors"
          >
            <p className="text-xs font-bold uppercase tracking-wide text-yellow-400/80 mb-1">📘 Guía de compra</p>
            <p className="font-bold text-zinc-100">{g.titulo}</p>
            <p className="text-sm text-zinc-400 mt-1">{g.descripcion}</p>
          </Link>
        ))}
        {contenido && (
          <section className="mb-10" aria-labelledby="comprar-mejor">
            <h2 id="comprar-mejor" className="font-display text-xl sm:text-2xl font-black mb-3">
              Cómo comprar {enFrase(c)} sin equivocarte
            </h2>
            <p className="text-zinc-400 leading-relaxed [text-wrap:pretty]">{contenido.intro}</p>
            <h3 className="font-bold text-zinc-200 mt-5 mb-2">Criterios para decidir</h3>
            <ol className="space-y-3 text-zinc-400 leading-relaxed list-decimal pl-5 marker:text-yellow-400">
              {contenido.criterios.map(k => (
                <li key={k.t}>
                  <strong className="text-zinc-200">{k.t}.</strong> {k.d}
                </li>
              ))}
            </ol>
            {(mejoresCat.length > 0 || ofertasCat.length > 0) && (
              <p className="mt-4 text-sm text-zinc-500">
                Para pasar a la práctica:{' '}
                {[
                  ...mejoresCat.slice(0, 3).map(x => ({ href: `/mejores/${x.slug}`, texto: `comparativa de ${x.nombre}` })),
                  ...ofertasCat.slice(0, 2).map(x => ({ href: `/ofertas/${x.slug}`, texto: x.titulo })),
                ].map((e, i, arr) => (
                  <span key={e.href}>
                    <Link href={e.href} className="text-yellow-400/80 hover:text-yellow-400">{e.texto}</Link>
                    {i < arr.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </p>
            )}
          </section>
        )}

        <section className="mb-10" aria-labelledby="datos-historial">
          <h2 id="datos-historial" className="font-display text-xl sm:text-2xl font-black mb-4">
            Datos del historial: {c.nombre.toLowerCase()}
          </h2>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <Dato valor={String(datos.ofertas)} texto="ofertas hoy, sin descuentos inflados" />
            <Dato
              valor={String(datos.seguidos)}
              texto={
                datos.seguidosDesde
                  ? `productos con historial propio, desde el ${fechaCorta(datos.seguidosDesde)}`
                  : 'productos con historial propio'
              }
            />
          </div>
          <div className="space-y-3 text-zinc-400 leading-relaxed">
            {resumen.map(t => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            Cómo lo medimos: <Link href="/metodologia" className="text-yellow-400/80 hover:text-yellow-400">metodología</Link>
            {' · '}
            <Link href="/guias/que-es-el-minimo-historico-en-mercado-libre" className="text-yellow-400/80 hover:text-yellow-400">
              qué significa «bajó respecto de su precio habitual»
            </Link>
            {' · '}
            <Link href="/descuentos-inflados" className="text-yellow-400/80 hover:text-yellow-400">descuentos inflados de hoy</Link>
          </p>
        </section>

        {conHistoria.length > 0 && (
          <section className="mb-10">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-2">
              Precios de referencia: {c.nombre.toLowerCase()}
            </h2>
            <p className="text-sm text-zinc-500 mb-4">
              Precio de hoy contra su precio habitual desde que seguimos cada producto
              (revisamos a mano las ofertas de Mercado Libre). Los precios pueden
              cambiar en cualquier momento.
            </p>
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-sm">
                <thead className="bg-zinc-900 text-zinc-400 text-left">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Producto</th>
                    <th className="px-3 py-2 font-semibold whitespace-nowrap">Hoy</th>
                    <th className="px-3 py-2 font-semibold whitespace-nowrap">Precio de referencia</th>
                    <th className="px-3 py-2 font-semibold whitespace-nowrap">Seguido desde</th>
                  </tr>
                </thead>
                <tbody>
                  {conHistoria.map(o => (
                    <tr key={o.id_ml} className="border-t border-zinc-800">
                      <td className="px-3 py-2 text-zinc-300">
                        <a href={conOficial(o.url_producto)} rel="sponsored nofollow" target="_blank" className="hover:text-yellow-400">
                          {o.titulo}
                        </a>
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap text-zinc-100 font-semibold">{precio(o.precio_actual)}</td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        {precio(o.precio_minimo_registrado!)}
                        {o.precio_actual <= o.precio_minimo_registrado! && (
                          <span className="ml-1 text-emerald-400 text-xs font-bold">← hoy</span>
                        )}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap text-zinc-500">{fecha(o.seguimiento_desde!)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {(() => {
          const ls = LANDINGS.filter(x => (!x.categoria || x.categoria === c.slug) && indexableLanding(x))
          return ls.length > 0 ? (
            <section className="mb-10">
              <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Listas de ofertas relacionadas</h2>
              <ul className="space-y-2 text-sm">
                {[...ls].sort((a, b) => Number(b.categoria === c.slug) - Number(a.categoria === c.slug)).map(x => (
                  <li key={x.slug}>
                    <a href={`/ofertas/${x.slug}`} className="text-yellow-400/80 hover:text-yellow-400">{x.titulo} →</a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null
        })()}

        {relacionados.length > 0 && (
          <section className="mb-10">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-3">
              Para comparar antes de comprar
            </h2>
            <ul className="space-y-2 text-sm">
              {relacionados.map(e => (
                <li key={e.href}>
                  <a
                    href={e.href}
                    className={
                      e.tipo === 'nicho' || e.tipo === 'comparativa'
                        ? 'font-bold text-yellow-400 hover:underline'
                        : 'text-yellow-400/80 hover:text-yellow-400'
                    }
                  >
                    {ICONO[e.tipo]}
                    {e.texto} →
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {seguidosDeCategoria(c.slug).length > 0 && (
          <section className="mb-10">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-3">
              Historial de precios: {c.nombre.toLowerCase()}
            </h2>
            <ul className="space-y-1.5 text-sm">
              {seguidosDeCategoria(c.slug).slice(0, 30).map(s => (
                <li key={s.id}>
                  <a href={`/precio/${s.slug}`} className="text-yellow-400/80 hover:text-yellow-400">
                    {s.titulo}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {c.guia.map((s, i) => (
          <section key={s.h} id={i === 0 ? 'que-mirar' : undefined} className="mb-8 scroll-mt-24">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-3">{s.h}</h2>
            <div className="space-y-3 text-zinc-400 leading-relaxed">
              {s.p.map(t => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </section>
        ))}

        {cursosDeCategoria(c.slug).length > 0 && (
          <section className="mb-10" aria-labelledby="cursos-categoria">
            <h2 id="cursos-categoria" className="font-display text-xl sm:text-2xl font-black mb-2">
              Para sacarle más provecho
            </h2>
            <p className="text-sm text-zinc-400 mb-4">
              Cursos online en Hotmart. Son links de afiliado: si comprás, nos pagan una comisión y a vos no te cuesta más.{' '}
              <Link href="/cursos" className="underline text-yellow-400/90 hover:text-yellow-400">Ver todos los cursos</Link>
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {cursosDeCategoria(c.slug).map(curso => (
                <TarjetaCurso key={curso.url} curso={curso} seccion={`cat_${c.slug}_cursos`} />
              ))}
            </div>
          </section>
        )}

        <section className="mb-8">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-4">Preguntas frecuentes</h2>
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
              </details>
            ))}
          </div>
        </section>

        <nav className="text-sm">
          <p className="font-bold text-zinc-300 mb-2">Más categorías</p>
          <ul className="flex flex-wrap gap-2 mb-6">
            {CATEGORIAS.filter(x => x.slug !== c.slug).map(x => (
              <li key={x.slug}>
                <a
                  href={`/categoria/${x.slug}`}
                  className="block rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1.5 text-xs font-bold text-zinc-300 hover:border-yellow-400/40 hover:text-yellow-300 transition-colors"
                >
                  {x.nombre}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-bold text-zinc-300 mb-2">Guías para comprar mejor</p>
          <ul className="space-y-1.5">
            {GUIAS.map(g => (
              <li key={g.slug}>
                <a href={`/guias/${g.slug}`} className="text-yellow-400/80 hover:text-yellow-400">
                  {g.titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </article>

      <Footer brand="ofertas" />
      {destacado && <CtaFijoML titulo={destacado.titulo} precio={precio(destacado.precio_actual)} url={destacado.url_producto} />}
    </main>
  )
}

const ICONO: Record<Enlace['tipo'], string> = { nicho: '', comparativa: '📊 ', precio: '💲 ', guia: '📘 ' }

function Dato({ valor, texto, destacado = false }: { valor: string; texto: string; destacado?: boolean }) {
  return (
    <div
      className={
        destacado
          ? 'rounded-xl border border-yellow-400/30 bg-yellow-400/10 p-3 sm:p-4'
          : 'rounded-xl border border-zinc-800 bg-zinc-900 p-3 sm:p-4'
      }
    >
      <p className={destacado ? 'text-2xl sm:text-3xl font-black text-yellow-300' : 'text-2xl sm:text-3xl font-black'}>
        {valor}
      </p>
      <p className="text-xs text-zinc-400 mt-1 leading-snug">{texto}</p>
    </div>
  )
}

function precio(n: number) {
  return '$' + Math.round(n).toLocaleString('es-AR')
}

function fecha(iso: string) {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}
