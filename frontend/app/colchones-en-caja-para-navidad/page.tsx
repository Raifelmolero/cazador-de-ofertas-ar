// «Colchones en caja para Navidad»: Suavestar Zen, Calm, Fika Pocket y Norden Essence, con el precio
// PÚBLICO leído en la ficha de Mercado Libre y el día y la hora de la lectura. Datos: data/lo-mas-vendido.json (de `main`).
// Sin accesorios (no hay lectura confirmada en ficha). Cuotas, vendedor y entrega salen de la `nota` del JSON (redacción de la ficha, con la hora de `leido_en`);
// no se hardcodea ninguna lectura acá. Ninguna fecha límite inventada.
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import TarjetaTop from '@/components/TarjetaTop'
import RespuestaDirecta from '@/components/RespuestaDirecta'
import { faqHastaCuando, respuestaConviene, ultimaLectura } from '@/lib/respuesta-directa'
import { DEALS_URL } from '@/lib/marca'
import { jsonLdColeccion, jsonLdFaq, jsonLdLista, jsonLdMigas } from '@/lib/jsonld-top'
import { cargarColchonesEnCaja } from '@/lib/lo-mas-vendido-datos'
import { diaCompleto, diaHora, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { descripcionSeo, tituloSeo } from '@/lib/seo'

export const revalidate = 3600 // = REVALIDAR_SEGUNDOS (Next exige literal)

const URL = `${DEALS_URL}/colchones-en-caja-para-navidad`
const TITULO = 'Colchones en caja: precio hoy y cuotas en Mercado Libre'
const H1 = 'Colchones en caja para regalar o renovar: precio de hoy y cuotas en Mercado Libre'
const DESCRIPCION =
  'Colchón en caja Suavestar Zen, Calm, Fika Pocket y Norden Essence: precio hoy y cuotas leídos en la ficha de Mercado Libre, con tienda oficial y fecha y hora de lectura.'

export const metadata: Metadata = {
  title: tituloSeo(TITULO, [t => `${t} — Cazador de Ofertas AR`, t => t]),
  description: descripcionSeo(DESCRIPCION),
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: descripcionSeo(DESCRIPCION), url: URL, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const IDS = ['MLA34015798', 'MLAU5253251899', 'MLA63548072', 'MLA78194759']

/** Qué incluye cada publicación (de su título). Precio, cuotas, vendedor, entrega y hora de lectura salen del JSON de datos (`nota` y `leido_en`), no se repiten acá. */
const INCLUYE: Record<string, string> = {
  MLA34015798: 'Colchón de espuma de 2 plazas (140x190), en caja.',
  MLAU5253251899: 'Colchón Calm de espuma de 2 plazas (140x190), en caja.',
  MLA63548072: 'Colchón de 1 plaza (80x190) de 20 cm, espuma y resortes, en caja.',
  MLA78194759: 'Colchón de 1 plaza (80x190), firme, espuma premium 28D, en caja.',
}

/** «Llegaba gratis hoy según la publicación», tal cual está en la nota del JSON. */
const entregaDeNota = (p: ProductoTop): string => p.nota?.match(/Llegaba[^.]*/)?.[0] ?? ''

const FAQS = [
  {
    q: '¿Los precios son los de hoy?',
    a: 'Son los que mostraba cada ficha de Mercado Libre en el día y la hora que figuran debajo del precio, sin cupones personales. Pueden haber cambiado: confirmalos antes de pagar.',
  },
  {
    q: '¿Qué es un colchón en caja?',
    a: 'Es un colchón comprimido y enrollado dentro de una caja, así entra por puertas y escaleras angostas. Al abrirlo recupera su forma; cada publicación indica cuántas horas conviene esperar antes de usarlo.',
  },
  {
    q: '¿Qué medida elijo: 1 plaza o 2 plazas?',
    a: 'Las medidas más comunes son 80x190 (1 plaza) y 140x190 (2 plazas). Medí la base de tu cama y confirmá la medida exacta en la ficha antes de comprar.',
  },
  {
    q: '¿Las cuotas son las mismas con todas las tarjetas?',
    a: 'No necesariamente. Cada ficha muestra las cuotas con Mercado Crédito y, en medios de pago, las de cada banco y tarjeta: confirmá las de tu tarjeta en la publicación antes de pagar.',
  },
]

export default async function ColchonesEnCajaPage() {
  const { actualizado, productos: todos } = await cargarColchonesEnCaja()
  const productos = IDS.map(id => todos.find(p => p.id === id)).filter((p): p is ProductoTop => Boolean(p))
  const a = 'text-yellow-400 hover:underline'
  const fecha = ultimaLectura(productos) || actualizado
    const entregas = productos
    .filter(p => entregaDeNota(p))
    .map(p => `${p.titulo.length > 40 ? `${p.titulo.slice(0, 38).trim()}…` : p.titulo}: ${entregaDeNota(p).toLowerCase()} (leída el ${diaHora(p.leido_en)})`)
  const hasta = faqHastaCuando(productos.map(p => p.id), 'un colchón')
  const faqs = [
    ...(productos.length
      ? [{ q: '¿Cuánto sale un colchón en caja hoy?', a: respuestaConviene(productos) }]
      : []),
    { ...hasta, a: `${hasta.a}${entregas.length ? ` Lo que decían estas fichas: ${entregas.join('; ')}.` : ''}` },
    ...FAQS,
  ]

  const jsonLd: object[] = [
    jsonLdMigas([
      { name: 'Inicio', item: DEALS_URL },
      { name: 'Regalos de Navidad', item: `${DEALS_URL}/regalos-navidad` },
      { name: TITULO, item: URL },
    ]),
    jsonLdColeccion({ url: URL, nombre: TITULO, descripcion: DESCRIPCION, actualizado: fecha }),
    ...(productos.length ? [jsonLdLista({ url: URL, nombre: TITULO, productos })] : []),
    jsonLdFaq(faqs),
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

      <article data-seccion="colchones_caja_pagina" className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <nav aria-label="Migas de pan" className="mb-3 text-xs text-zinc-400">
          <Link href="/regalos-navidad" className="hover:text-yellow-400">Regalos de Navidad</Link> <span aria-hidden="true">/</span> Colchones en caja
        </nav>
        {fecha && (
          <p className="text-xs font-bold tracking-widest text-yellow-400 mb-3">
            PRECIOS LEÍDOS HASTA EL <time dateTime={fecha}>{diaCompleto(fecha)} A LAS {diaHora(fecha).split(' a las ')[1]}</time>
          </p>
        )}
        <h1 className="font-display text-3xl sm:text-4xl font-black leading-[1.08] tracking-tight mb-5 [text-wrap:balance]">{H1}</h1>

        <RespuestaDirecta
          intro="Los colchones en caja con precio público leído hoy en Mercado Libre, de tiendas oficiales:"
          items={productos.map(p => ({ p }))}
          actualizado={fecha}
          vacio={
            <>
              Hoy no tenemos precios de colchones leídos hace pocos días, así que no mostramos ninguno. Mirá los{' '}
              <Link href="/lo-mas-vendido" className={a}>regalos top con precio</Link> o las{' '}
              <a href={DEALS_URL} className={a}>ofertas de hoy</a>.
            </>
          }
        />

        {productos.length > 0 && (
          <section aria-labelledby="colchones" className="mb-8">
            <h2 id="colchones" className="font-display text-xl sm:text-2xl font-black mb-3">Colchones en caja, con precio leído</h2>
            <div data-seccion="colchones_caja_lista" className="space-y-4">
              {productos.map(p => (
                <div key={p.id}>
                  <ol>
                    <TarjetaTop p={p} />
                  </ol>
                  {INCLUYE[p.id] && <p className="mt-1 px-1 text-sm leading-relaxed text-zinc-400">{INCLUYE[p.id]}</p>}
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              Cada precio es el que mostraba la publicación en el día y la hora indicados y puede cambiar. Podemos cobrar comisión por estos links: no cambia tu precio.
            </p>
          </section>
        )}

        <section aria-labelledby="elegir" className="mb-10 text-zinc-400 leading-relaxed">
          <h2 id="elegir" className="font-display text-xl sm:text-2xl font-black mb-3 text-zinc-100">Cómo elegir un colchón en caja</h2>
          <ul className="space-y-2 list-disc pl-5">
            <li>Medida: 1 plaza (80x190) o 2 plazas (140x190). Medí tu base antes de comprar.</li>
            <li>Firmeza y material: espuma, espuma con resortes, 28D; cada ficha lo detalla.</li>
            <li>Vendedor: acá solo mostramos tiendas oficiales o MercadoLíder con stock en la lectura.</li>
            <li>Confirmá la fecha de entrega para tu código postal antes de pagar.</li>
          </ul>
        </section>

        <section aria-labelledby="faq" className="mb-10">
          <h2 id="faq" className="font-display text-xl sm:text-2xl font-black mb-4">Preguntas frecuentes</h2>
          <div className="space-y-5">
            {faqs.map(f => (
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
            <li><Link href="/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia" className={a}>Regalos caros de Navidad 2026</Link></li>
            <li><Link href="/regalos-navidad" className={a}>Regalos de Navidad con precio de hoy</Link></li>
            <li><Link href="/consolas-para-regalar-en-navidad" className={a}>Consolas para regalar en Navidad</Link></li>
            <li><Link href="/notebooks-para-regalar-segun-presupuesto" className={a}>Notebooks para regalar según presupuesto</Link></li>
            <li><Link href="/lo-mas-vendido" className={a}>Lo más vendido y regalos top con precio de hoy</Link></li>
            <li><Link href="/hasta-cuando-comprar-para-navidad" className={a}>Hasta cuándo comprar para que llegue antes de Navidad</Link></li>
          </ul>
        </section>
      </article>
      <Footer brand="ofertas" />
    </main>
  )
}
