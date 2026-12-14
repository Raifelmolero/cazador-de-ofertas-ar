// «Consolas para regalar en Navidad»: Switch 2 (con Mario Kart World y sola) y PS5 Slim con Astro Bot y GT7, con el precio
// PÚBLICO leído en la ficha de Mercado Libre y el día y la hora de la lectura. Datos: data/lo-mas-vendido.json (de `main`).
// Sin accesorios (no hay lectura confirmada en ficha) y sin cuotas (la ficha de Nintendo no confirma «sin interés»).
// La leyenda de entrega es textual de la ficha, con su propia hora de lectura; ninguna fecha límite inventada.
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import TarjetaTop from '@/components/TarjetaTop'
import { DEALS_URL } from '@/lib/marca'
import { jsonLdColeccion, jsonLdFaq, jsonLdLista, jsonLdMigas } from '@/lib/jsonld-top'
import { cargarLoMasVendido } from '@/lib/lo-mas-vendido-datos'
import { diaCompleto, diaHora, pesos, textoVisto, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { descripcionSeo, tituloSeo } from '@/lib/seo'

export const revalidate = 3600 // = REVALIDAR_SEGUNDOS (Next exige literal)

const URL = `${DEALS_URL}/consolas-para-regalar-en-navidad`
const TITULO = 'Consolas para regalar en Navidad: Switch 2 y PS5 hoy'
const H1 = 'Consolas para regalar en Navidad: Nintendo Switch 2 y PS5 con el precio de hoy'
const DESCRIPCION =
  'Switch 2 (con Mario Kart World y sola) y PS5 Slim con Astro Bot y GT7: precio leído en Mercado Libre con fecha y hora, y qué incluye cada una.'

export const metadata: Metadata = {
  title: tituloSeo(TITULO, [t => `${t} — Cazador de Ofertas AR`, t => t]),
  description: descripcionSeo(DESCRIPCION),
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: descripcionSeo(DESCRIPCION), url: URL, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const IDS = ['MLA80242025', 'MLA49200061', 'MLA63094251']

/** Qué incluye cada publicación (de su título) y la leyenda de entrega que mostraba la ficha, con la hora de esa lectura. */
const FICHA: Record<string, { incluye: string; entrega: string; leida: string; cuotas?: string }> = {
  MLA80242025: {
    incluye: 'Consola Switch 2 de 256 GB con Mario Kart World (descargable) y 3 meses de Switch Online. Vendedor: Nintendo, tienda oficial.',
    entrega: 'Llega gratis hoy',
    leida: '14/12 a las 09:16',
    cuotas:
      'La ficha mostraba «9x $249.175,31 con Mercado Crédito» (el detalle de medios de pago, leído el 14/12 a las 11:34, indicaba 18 cuotas al mismo precio con Mastercard y Cabal; con otras tarjetas, 12 o 6).',
  },
  MLA49200061: {
    incluye: 'Consola Switch 2 de 256 GB, negra, sin juego incluido. Vendedor: Nintendo, tienda oficial.',
    entrega: 'Llega gratis hoy',
    leida: '14/12 a las 09:10',
  },
  MLA63094251: {
    incluye: 'PlayStation 5 Slim Standard con los juegos Astro Bot y Gran Turismo 7.',
    entrega: 'LLEGA ANTES DE NAVIDAD · Llega gratis hoy',
    leida: '14/12 a las 07:35',
  },
}

const FAQS = [
  {
    q: '¿Qué consola conviene regalar, la Switch 2 o la PS5?',
    a: 'Depende de a quién y de qué juegos. La Switch 2 de esta página viene con Mario Kart World en una de las dos publicaciones; la PS5 Slim, con Astro Bot y Gran Turismo 7. Mirá la guía para elegir por tipo de juego.',
  },
  {
    q: '¿Los precios son los de hoy?',
    a: 'Son los que mostraba cada ficha de Mercado Libre en el día y la hora que figuran debajo del precio, sin cupones personales. Pueden haber cambiado: confirmalos antes de pagar.',
  },
  {
    q: '¿Llegan antes de Navidad?',
    a: 'Las fichas mostraban envío gratis con llegada el mismo día a la Ciudad de Buenos Aires cuando las leímos, pero la fecha para tu código postal la ves en la publicación antes de pagar.',
  },
  {
    q: '¿Se puede pagar la Switch 2 con Mario Kart en cuotas?',
    a: 'La ficha mostraba 9 cuotas de $249.175,31 con Mercado Crédito y, en el detalle de medios de pago (leído el 14/12 a las 11:34), 18 cuotas al mismo precio con Mastercard y Cabal. Confirmá las cuotas de tu tarjeta en la publicación.',
  },
  {
    q: '¿Hay accesorios o juegos sueltos en esta página?',
    a: 'No. Solo incluimos productos con un precio público que leímos nosotros en la ficha, y de los accesorios no tenemos una lectura confirmada.',
  },
]

export default async function ConsolasRegaloPage() {
  const { actualizado, productos: todos } = await cargarLoMasVendido()
  const productos = IDS.map(id => todos.find(p => p.id === id)).filter((p): p is ProductoTop => Boolean(p))
  const a = 'text-yellow-400 hover:underline'
  const fecha = productos.map(p => p.leido_en).sort().at(-1) ?? actualizado

  const jsonLd: object[] = [
    jsonLdMigas([
      { name: 'Inicio', item: DEALS_URL },
      { name: 'Regalos de Navidad', item: `${DEALS_URL}/regalos-navidad` },
      { name: TITULO, item: URL },
    ]),
    jsonLdColeccion({ url: URL, nombre: TITULO, descripcion: DESCRIPCION, actualizado: fecha }),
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

      <article data-seccion="consolas_regalo_pagina" className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <nav aria-label="Migas de pan" className="mb-3 text-xs text-zinc-400">
          <Link href="/regalos-navidad" className="hover:text-yellow-400">Regalos de Navidad</Link> <span aria-hidden="true">/</span> Consolas para regalar
        </nav>
        {fecha && (
          <p className="text-xs font-bold tracking-widest text-yellow-400 mb-3">
            PRECIOS LEÍDOS HASTA EL <time dateTime={fecha}>{diaCompleto(fecha)} A LAS {diaHora(fecha).split(' a las ')[1]}</time>
          </p>
        )}
        <h1 className="font-display text-3xl sm:text-4xl font-black leading-[1.08] tracking-tight mb-5 [text-wrap:balance]">{H1}</h1>

        <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4 mb-6">
          <p className="text-xs font-bold text-yellow-400 mb-1">RESPUESTA CORTA</p>
          {productos.length ? (
            <p className="text-zinc-200 leading-relaxed">
              Estas son las consolas que leímos:{' '}
              {productos.map((p, i) => (
                <span key={p.id}>
                  {i > 0 && (i === productos.length - 1 ? ' y ' : ', ')}
                  <a href={`#${p.id}`} className={a}>{p.titulo.length > 52 ? `${p.titulo.slice(0, 50).trim()}…` : p.titulo}</a> a {pesos(p.precio)} ({textoVisto(p.leido_en)})
                </span>
              ))}
              . Los precios pueden cambiar: confirmalos en la publicación.
            </p>
          ) : (
            <p className="text-zinc-200 leading-relaxed">
              Hoy no tenemos precios de consolas leídos hace pocos días, así que no mostramos ninguno. Mirá los{' '}
              <Link href="/lo-mas-vendido" className={a}>regalos top con precio</Link> o las{' '}
              <a href={DEALS_URL} className={a}>ofertas de hoy</a>.
            </p>
          )}
        </div>

        {productos.length > 0 && (
          <section aria-labelledby="consolas" className="mb-8">
            <h2 id="consolas" className="font-display text-xl sm:text-2xl font-black mb-3">Switch 2 y PS5, con precio leído</h2>
            <div data-seccion="consolas_regalo_lista" className="space-y-4">
              {productos.map(p => (
                <div key={p.id}>
                  <ol>
                    <TarjetaTop p={p} />
                  </ol>
                  {FICHA[p.id] && (
                    <p className="mt-1 px-1 text-sm leading-relaxed text-zinc-400">
                      {FICHA[p.id].incluye} La ficha decía «{FICHA[p.id].entrega}» (leída el {FICHA[p.id].leida}, domicilio en CABA).{FICHA[p.id].cuotas ? ` ${FICHA[p.id].cuotas}` : ''}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              Cada precio es el que mostraba la publicación en el día y la hora indicados y puede cambiar. Podemos cobrar comisión por estos links: no cambia tu precio.
            </p>
          </section>
        )}

        <section aria-labelledby="elegir" className="mb-10 text-zinc-400 leading-relaxed">
          <h2 id="elegir" className="font-display text-xl sm:text-2xl font-black mb-3 text-zinc-100">Cómo elegir entre las dos</h2>
          <ul className="space-y-2 list-disc pl-5">
            <li>Si ya tiene una consola, regalá la otra o los juegos que le falten: la compatibilidad depende de cada juego.</li>
            <li>Mirá qué incluye la publicación: la de Switch 2 con Mario Kart World trae juego y 3 meses de Switch Online; la PS5 Slim trae Astro Bot y Gran Turismo 7.</li>
            <li>Confirmá la fecha de entrega para tu código postal antes de pagar.</li>
          </ul>
          <p className="mt-3">
            Para decidir por tipo de juego, mirá la guía{' '}
            <Link href="/guias/ps5-o-nintendo-switch-2-cual-regalar" className={a}>PS5 o Nintendo Switch 2: cuál regalar</Link>.
          </p>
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
            <li><Link href="/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia" className={a}>Regalos caros de Navidad 2026</Link></li>
            <li><Link href="/regalos-papa-noel" className={a}>Regalos de Papá Noel por destinatario</Link></li>
            <li><Link href="/lo-mas-vendido" className={a}>Lo más vendido y regalos top con precio de hoy</Link></li>
            <li><Link href="/guias/guia-compatibilidad-nintendo-switch-2" className={a}>Qué es compatible con Switch 2</Link></li>
            <li><Link href="/hasta-cuando-comprar-para-navidad" className={a}>Hasta cuándo comprar para que llegue antes de Navidad</Link></li>
          </ul>
        </section>
      </article>
      <Footer brand="ofertas" />
    </main>
  )
}
