// «Notebooks para regalar según presupuesto»: rangos de precio con modelos de marcas permitidas (Lenovo, Apple,
// ASUS...; nunca HP, Omen, Victus, Omnibook, BGH, Vivobook, Likon) y el precio leído en Mercado Libre con día y hora.
// URL, título, H1 y descripción son FIJOS. La lista sale de data/notebooks-regalo.json (de `main`, sin deploy);
// la página agrupa por precio. Un rango sin modelos con precio reciente NO se muestra.
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import TarjetaTop from '@/components/TarjetaTop'
import { DEALS_URL } from '@/lib/marca'
import { jsonLdColeccion, jsonLdFaq, jsonLdLista, jsonLdMigas } from '@/lib/jsonld-top'
import { cargarNotebooksRegalo, REVALIDAR_SEGUNDOS } from '@/lib/lo-mas-vendido-datos'
import { diaCompleto, diaHora, pesos, textoVisto, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { nombreCorto } from '@/lib/nombrecorto'
import { descripcionSeo, tituloSeo } from '@/lib/seo'

export const revalidate = 3600 // = REVALIDAR_SEGUNDOS (Next exige literal)

const URL = `${DEALS_URL}/notebooks-para-regalar-segun-presupuesto`
const TITULO = 'Notebooks para regalar según tu presupuesto'
const H1 = 'Notebooks para regalar según tu presupuesto: modelos y precios de hoy en Mercado Libre'
const DESCRIPCION =
  'Qué notebook regalar según tu presupuesto: modelos Lenovo, Apple y ASUS por rango de precio, con el precio leído en Mercado Libre y su fecha y hora.'

export const metadata: Metadata = {
  title: tituloSeo(TITULO, [t => `${t} — Cazador de Ofertas AR`, t => t]),
  description: descripcionSeo(DESCRIPCION),
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: descripcionSeo(DESCRIPCION), url: URL, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const RANGOS = [
  { id: 'hasta-800-mil', titulo: 'Hasta $800.000', desde: 0, hasta: 800_000 },
  { id: 'de-800-mil-a-1-5-millones', titulo: 'De $800.000 a $1.500.000', desde: 800_000, hasta: 1_500_000 },
  { id: 'de-1-5-a-2-5-millones', titulo: 'De $1.500.000 a $2.500.000', desde: 1_500_000, hasta: 2_500_000 },
  { id: 'mas-de-2-5-millones', titulo: 'Más de $2.500.000', desde: 2_500_000, hasta: Infinity },
]

const FAQS = [
  {
    q: '¿Los precios son los de ahora?',
    a: 'Son los que leímos en Mercado Libre en el día y la hora que figuran debajo de cada precio. Pueden haber cambiado: confirmá el precio y la entrega en la publicación antes de pagar.',
  },
  {
    q: '¿Qué notebook conviene según el presupuesto?',
    a: 'Esta página ordena modelos por rango de precio para que compares dentro de tu presupuesto; no las probamos. Antes de elegir, mirá en cada publicación el procesador, la memoria RAM, el almacenamiento y el tamaño de pantalla.',
  },
  {
    q: '¿Llegan antes de Navidad?',
    a: 'Depende de la publicación y de tu código postal. Algunas publicaciones mostraban entrega después de Navidad cuando las leímos: miralo en la nota de cada tarjeta y en la fecha de la ficha antes de pagar.',
  },
  {
    q: '¿Por qué no hay modelos en algún rango?',
    a: 'Solo mostramos modelos de marcas reconocidas con un precio que leímos nosotros hace pocos días. Si un rango no aparece, es que hoy no tenemos una lectura reciente para ese tramo.',
  },
]

const enRango = (p: ProductoTop, r: (typeof RANGOS)[number]) => p.precio > r.desde && p.precio <= r.hasta

export default async function NotebooksRegaloPage() {
  const { actualizado, productos } = await cargarNotebooksRegalo()
  const rangos = RANGOS.map(r => ({ ...r, items: productos.filter(p => enRango(p, r)) }))
  const conItems = rangos.filter(r => r.items.length > 0)
  const sinItems = rangos.filter(r => r.items.length === 0)
  const a = 'text-yellow-400 hover:underline'

  const jsonLd: object[] = [
    jsonLdMigas([
      { name: 'Inicio', item: DEALS_URL },
      { name: 'Regalos de Navidad', item: `${DEALS_URL}/regalos-navidad` },
      { name: TITULO, item: URL },
    ]),
    jsonLdColeccion({ url: URL, nombre: TITULO, descripcion: DESCRIPCION, actualizado }),
    ...(productos.length ? [jsonLdLista({ url: URL, nombre: TITULO, productos })] : []),
    jsonLdFaq(FAQS),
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
          <a href={DEALS_URL} className="text-xs font-bold text-black bg-yellow-400 hover:bg-yellow-300 px-3 py-1.5 rounded-full">
            Ver ofertas de hoy →
          </a>
        </div>
      </header>

      <article data-seccion="notebooks_regalo_pagina" className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <nav aria-label="Migas de pan" className="mb-3 text-xs text-zinc-400">
          <Link href="/regalos-navidad" className="hover:text-yellow-400">Regalos de Navidad</Link> <span aria-hidden="true">/</span> Notebooks según presupuesto
        </nav>
        {actualizado && (
          <p className="text-xs font-bold tracking-widest text-yellow-400 mb-3">
            PRECIOS LEÍDOS EL <time dateTime={actualizado}>{diaCompleto(actualizado)} A LAS {diaHora(actualizado).split(' a las ')[1]}</time>
          </p>
        )}
        <h1 className="font-display text-3xl sm:text-4xl font-black leading-[1.08] tracking-tight mb-5 [text-wrap:balance]">{H1}</h1>

        <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4 mb-6">
          <p className="text-xs font-bold text-yellow-400 mb-1">RESPUESTA CORTA</p>
          {conItems.length ? (
            <p className="text-zinc-200 leading-relaxed">
              Para regalar una notebook, elegí primero el tope de gasto y comparás dentro de ese rango.{' '}
              {conItems.map((r, i) => (
                <span key={r.id}>
                  {r.titulo === 'Más de $2.500.000' ? 'Por encima de $2.500.000' : `Entre ${r.titulo.replace('De ', '').replace(' a ', ' y ')}`}: {r.items.slice(0, 2).map((p, k) => (
                    <span key={p.id}>{k > 0 && ' y '}<a href={`#${p.id}`} className={a}>{nombreCorto(p.titulo, 40)}</a> a {pesos(p.precio)} ({textoVisto(p.leido_en)})</span>
                  ))}
                  {i < conItems.length - 1 ? '. ' : '. '}
                </span>
              ))}
              Los precios pueden cambiar: confirmalos en la publicación.
            </p>
          ) : (
            <p className="text-zinc-200 leading-relaxed">
              Hoy no tenemos precios de notebooks leídos hace pocos días, así que no mostramos ninguno. Mirá el{' '}
              <Link href="/comparador/notebooks" className={a}>comparador de notebooks</Link> o las{' '}
              <a href={DEALS_URL} className={a}>ofertas de hoy</a>.
            </p>
          )}
        </div>

        {conItems.map(r => (
          <section key={r.id} aria-labelledby={r.id} className="mb-8">
            <h2 id={r.id} className="font-display text-xl sm:text-2xl font-black mb-3 scroll-mt-20">{r.titulo}</h2>
            <ol data-seccion={`notebooks_regalo_${r.id}`} className="space-y-3">
              {r.items.map(p => (
                <TarjetaTop key={p.id} p={p} />
              ))}
            </ol>
          </section>
        ))}

        {sinItems.length > 0 && conItems.length > 0 && (
          <p className="mb-8 text-zinc-400 leading-relaxed">
            {sinItems.map(r => r.titulo).join(' y ')}: hoy no tenemos un modelo de una marca reconocida con precio leído hace pocos días para este tramo, así que no lo mostramos.
          </p>
        )}

        {productos.length > 0 && (
          <p className="mb-10 text-sm text-zinc-400 leading-relaxed">
            Cada precio es el que mostraba la publicación en el día y la hora indicados y puede cambiar. Podemos cobrar comisión por estos links: no cambia tu precio.
          </p>
        )}

        <section aria-labelledby="como-elegimos" className="mb-10 text-zinc-400 leading-relaxed">
          <h2 id="como-elegimos" className="font-display text-xl sm:text-2xl font-black mb-3 text-zinc-100">Cómo armamos la lista</h2>
          <ul className="space-y-2 list-disc pl-5">
            <li>Agrupamos por precio de publicación: tu presupuesto define el rango, no la marca.</li>
            <li>Solo entran marcas reconocidas y publicaciones con precio visible que leímos nosotros.</li>
            <li>No las probamos ni comparamos rendimiento: eso lo tenés que mirar en la ficha de cada modelo (procesador, RAM, almacenamiento, pantalla).</li>
            <li>Si no releemos un precio durante una semana, el modelo sale de la página.</li>
          </ul>
        </section>

        <section aria-labelledby="faq" className="mb-10">
          <h2 id="faq" className="font-display text-xl sm:text-2xl font-black mb-4">Preguntas frecuentes</h2>
          <div className="space-y-5">
            {FAQS.map(f => (
              <div key={f.q}>
                <h3 className="font-bold text-zinc-200 mb-1">{f.q}</h3>
                <p className="text-zinc-400 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="mas" className="text-zinc-400">
          <h2 id="mas" className="font-display text-lg font-black mb-2 text-zinc-100">Más para elegir</h2>
          <ul className="space-y-1 list-disc pl-5 text-sm">
            <li><Link href="/lo-mas-vendido" className={a}>Lo más vendido y regalos top con precio de hoy</Link></li>
            <li><Link href="/guias/mejores-notebooks-para-regalar-navidad" className={a}>Qué notebook regalar en Navidad</Link></li>
            <li><Link href="/comparador/notebooks" className={a}>Comparador de notebooks</Link></li>
            <li><Link href="/celulares-para-regalar-segun-presupuesto" className={a}>Celulares para regalar según presupuesto</Link></li>
            <li><Link href="/regalos-papa-noel" className={a}>Regalos de Papá Noel por destinatario</Link></li>
            <li><Link href="/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia" className={a}>Regalos caros de Navidad 2026</Link></li>
            <li><Link href="/hasta-cuando-comprar-para-navidad" className={a}>Hasta cuándo comprar para que llegue antes de Navidad</Link></li>
          </ul>
        </section>
      </article>
      <Footer brand="ofertas" />
    </main>
  )
}
