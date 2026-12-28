// «Hasta cuándo comprar para que llegue antes de Navidad». NO inventa fechas límite: cita solo lo que Mercado Libre
// mostraba en las publicaciones el día y la hora de la lectura (lib/hasta-cuando-navidad.ts) y explica cómo mirar la
// entrega para tu código postal. URL, título, H1 y descripción son fijos.
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import { LEYENDAS, LECTURA } from '@/lib/hasta-cuando-navidad'
import { jsonLdColeccion, jsonLdFaq, jsonLdMigas } from '@/lib/jsonld-top'
import { DEALS_URL } from '@/lib/marca'
import { descripcionSeo, tituloSeo } from '@/lib/seo'
import { conOficial } from '@/lib/links-oficiales'

const URL = `${DEALS_URL}/hasta-cuando-comprar-para-navidad`
const TITULO = 'Hasta cuándo comprar para que llegue antes de Navidad'
const H1 = 'Hasta cuándo comprar para que llegue antes de Navidad: qué muestra Mercado Libre'
const DESCRIPCION =
  'No hay una fecha única: depende del producto, el vendedor y tu código postal. Qué leyendas de entrega mostraban publicaciones de Mercado Libre y cómo comprobarlo antes de pagar.'
const VISTO = `leído el ${LECTURA.dia} a las ${LECTURA.hora} en Mercado Libre`

export const metadata: Metadata = {
  title: tituloSeo(TITULO, [t => `${t} — Cazador de Ofertas AR`, t => t]),
  description: descripcionSeo(DESCRIPCION),
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: descripcionSeo(DESCRIPCION), url: URL, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const FAQS = [
  {
    q: '¿Hay una fecha límite para comprar y que llegue antes del 24?',
    a: 'No encontramos una fecha límite única publicada por Mercado Libre. La entrega depende del producto, del vendedor y de tu código postal: la publicación muestra la fecha estimada para tu domicilio antes de pagar.',
  },
  {
    q: '¿Cómo sé si va a llegar a tiempo?',
    a: 'Abrí la publicación, ingresá o confirmá tu código postal y leé la leyenda de entrega (por ejemplo «Llega gratis mañana» o «Llega el miércoles»). Esa fecha es la que cuenta, no la de otra persona ni la de otro día.',
  },
  {
    q: '¿Las leyendas de esta página siguen valiendo?',
    a: `Son las que mostraban las publicaciones el ${LECTURA.dia} a las ${LECTURA.hora}, con un domicilio de la Ciudad de Buenos Aires (la publicación no mostraba el código postal). Pueden haber cambiado: la fecha de tu compra es la que muestre la publicación al pagar.`,
  },
]

export default function HastaCuandoPage() {
  const a = 'text-yellow-400 hover:underline'
  const jsonLd: object[] = [
    jsonLdMigas([
      { name: 'Inicio', item: DEALS_URL },
      { name: 'Regalos de Navidad', item: `${DEALS_URL}/regalos-navidad` },
      { name: TITULO, item: URL },
    ]),
    jsonLdColeccion({ url: URL, nombre: TITULO, descripcion: DESCRIPCION, actualizado: LECTURA.iso }),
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

      <article data-seccion="hasta_cuando_pagina" className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <nav aria-label="Migas de pan" className="mb-3 text-xs text-zinc-400">
          <Link href="/regalos-navidad" className="hover:text-yellow-400">Regalos de Navidad</Link> <span aria-hidden="true">/</span> Hasta cuándo comprar
        </nav>
        <p className="text-xs font-bold tracking-widest text-yellow-400 mb-3">
          ENTREGAS LEÍDAS EL <time dateTime={LECTURA.iso}>{LECTURA.dia}/2026 A LAS {LECTURA.hora}</time>
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-black leading-[1.08] tracking-tight mb-5 [text-wrap:balance]">{H1}</h1>

        <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4 mb-8">
          <p className="text-xs font-bold text-yellow-400 mb-1">RESPUESTA CORTA</p>
          <p className="text-zinc-200 leading-relaxed">
            No hay una fecha única: depende del producto, del vendedor y de tu código postal, y no encontramos una fecha de corte publicada por Mercado Libre.
            Lo que sí podemos citar es lo que mostraban las publicaciones el {LECTURA.dia} a las {LECTURA.hora} (por ejemplo el cartel «Llega antes de Navidad», «Llega gratis hoy» o «Llega gratis mañana», con una cuenta regresiva en horas).
            Para saber si tu compra llega antes del 24, mirá la fecha que muestra la publicación para tu código postal justo antes de pagar.
          </p>
        </div>

        <section aria-labelledby="leyendas" className="mb-10">
          <h2 id="leyendas" className="font-display text-xl sm:text-2xl font-black mb-3">Qué decían las publicaciones el {LECTURA.dia} a las {LECTURA.hora}</h2>
          <p className="mb-3 text-sm text-zinc-400 leading-relaxed">
            Son leyendas textuales, leídas con un domicilio de la Ciudad de Buenos Aires; la publicación muestra siempre el del comprador, así que para el tuyo pueden ser otras. Los cuatro modelos Lenovo IdeaPad y Yoga decían «Llega gratis el sábado 26 de diciembre», es decir, después de Navidad.
          </p>
          <div className="overflow-x-auto rounded-xl border border-zinc-800">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="bg-zinc-900 text-zinc-300">
                <tr>
                  <th scope="col" className="px-3 py-2 font-bold">Publicación</th>
                  <th scope="col" className="px-3 py-2 font-bold">Leyenda de entrega ({VISTO})</th>
                  <th scope="col" className="px-3 py-2 font-bold">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {LEYENDAS.map(l => (
                  <tr key={conOficial(l.url) + l.url.match(/MLA\d+/)?.[0]}>
                    <td className="px-3 py-2">{l.producto}</td>
                    <td className="px-3 py-2">«{l.leyenda}»</td>
                    <td className="px-3 py-2">
                      <a href={conOficial(l.url)} target="_blank" rel="sponsored nofollow noopener" className={a}>
                        Ver publicación
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
            Las leyendas pueden cambiar durante el día. Podemos cobrar comisión por estos links: no cambia tu precio.
          </p>
        </section>

        <section aria-labelledby="como-mirar" className="mb-10 text-zinc-400 leading-relaxed">
          <h2 id="como-mirar" className="font-display text-xl sm:text-2xl font-black mb-3 text-zinc-100">Cómo comprobar que llega a tiempo</h2>
          <ol className="space-y-2 list-decimal pl-5">
            <li>Abrí la publicación y confirmá tu código postal: la fecha de entrega cambia según el domicilio.</li>
            <li>Leé la leyenda de entrega que muestra la publicación y el medio de envío (envío a domicilio o retiro).</li>
            <li>Si hay dos opciones de entrega, comparalas: algunas cuestan más y llegan antes.</li>
            <li>Mirá quién vende y despacha: la fecha estimada la calcula la publicación, no nosotros.</li>
            <li>Antes de pagar, volvé a mirar la fecha en el resumen de la compra: es la última confirmación.</li>
          </ol>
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
          <h2 id="mas" className="font-display text-lg font-black mb-2 text-zinc-100">Para elegir el regalo</h2>
          <ul className="space-y-1 list-disc pl-5 text-sm">
            <li><Link href="/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia" className={a}>Regalos caros de Navidad 2026, con precio y entrega de cada ficha</Link></li>
            <li><Link href="/lo-mas-vendido" className={a}>Lo más vendido y regalos top con precio de hoy</Link></li>
            <li><Link href="/notebooks-para-regalar-segun-presupuesto" className={a}>Notebooks para regalar según presupuesto</Link></li>
            <li><Link href="/regalos-navidad" className={a}>Regalos de Navidad por presupuesto y destinatario</Link></li>
          </ul>
        </section>
      </article>
      <Footer brand="ofertas" />
    </main>
  )
}
