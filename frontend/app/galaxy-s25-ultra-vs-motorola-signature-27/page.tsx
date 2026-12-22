// Comparativa «Galaxy S25 Ultra vs Motorola Signature 27» con SOLO lo leído en la ficha de Mercado Libre: precio público,
// almacenamiento, vendedor, cuotas y entrega, cada uno con el día y la hora de la lectura. No se comparan cámara, batería
// ni pantalla porque no las leímos en ficha. Datos: data/celulares-regalo.json (de `main`, sin deploy).
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import TarjetaTop from '@/components/TarjetaTop'
import { DEALS_URL } from '@/lib/marca'
import { jsonLdColeccion, jsonLdFaq, jsonLdLista, jsonLdMigas } from '@/lib/jsonld-top'
import { cargarCelularesRegalo } from '@/lib/lo-mas-vendido-datos'
import { diaCompleto, diaHora, pesos, textoVisto } from '@/lib/lo-mas-vendido-lista'
import { descripcionSeo, tituloSeo } from '@/lib/seo'

export const revalidate = 3600 // = REVALIDAR_SEGUNDOS (Next exige literal)

const URL = `${DEALS_URL}/galaxy-s25-ultra-vs-motorola-signature-27`
const TITULO = 'Galaxy S25 Ultra vs Motorola Signature 27: precios hoy'
const H1 = 'Galaxy S25 Ultra vs Motorola Signature 27: precio, vendedor y cuotas hoy en Mercado Libre'
const DESCRIPCION =
  'Comparativa del Galaxy S25 Ultra y el Motorola Signature 27 de 512 GB con lo que leímos en cada ficha de Mercado Libre: precio, vendedor, cuotas y entrega.'
const ID_S25 = 'MLA45515203'
const ID_MOTO = 'MLA81055912'

export const metadata: Metadata = {
  title: tituloSeo(TITULO, [t => `${t} — Cazador de Ofertas AR`, t => t]),
  description: descripcionSeo(DESCRIPCION),
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: descripcionSeo(DESCRIPCION), url: URL, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const FAQS = [
  {
    q: '¿Cuál es más barato, el Galaxy S25 Ultra o el Motorola Signature 27?',
    a: 'En nuestra lectura de Mercado Libre, el Galaxy S25 Ultra de 512 GB costaba menos que el Motorola Signature 27 de 512 GB. La diferencia exacta y el día y la hora de cada precio están en la tabla.',
  },
  {
    q: '¿Los precios son los de ahora?',
    a: 'Son los que mostraba la ficha en el día y la hora indicados, sin cupones personales. Pueden haber cambiado: confirmá el precio y la entrega en la publicación antes de pagar.',
  },
  {
    q: '¿Por qué no comparan cámara, batería o pantalla?',
    a: 'Porque esta comparativa solo usa datos que leímos nosotros en la ficha de Mercado Libre. Esas especificaciones las ves en cada publicación, en la sección de características.',
  },
  {
    q: '¿Llegan antes de Navidad?',
    a: 'Depende de tu código postal. En la lectura, las dos fichas prometían envío gratis con llegada el mismo día a CABA, pero la fecha para tu zona la ves en la publicación antes de pagar.',
  },
]

export default async function ComparativaCelularesPage() {
  const { actualizado, productos, fichas } = await cargarCelularesRegalo()
  const s25 = productos.find(p => p.id === ID_S25)
  const moto = productos.find(p => p.id === ID_MOTO)
  const fs25 = fichas[ID_S25]
  const fmoto = fichas[ID_MOTO]
  const hay = Boolean(s25 && moto && fs25 && fmoto)
  const a = 'text-yellow-400 hover:underline'
  const par = hay && s25 && moto ? [s25, moto] : []
  const dif = hay && s25 && moto ? Math.abs(moto.precio - s25.precio) : 0
  const masBarato = hay && s25 && moto ? (s25.precio <= moto.precio ? s25 : moto) : undefined
  const masCaro = hay && s25 && moto ? (masBarato === s25 ? moto : s25) : undefined
  const nombre = (id: string) => (id === ID_S25 ? 'Galaxy S25 Ultra' : 'Motorola Signature 27')

  const jsonLd: object[] = [
    jsonLdMigas([
      { name: 'Inicio', item: DEALS_URL },
      { name: 'Celulares según presupuesto', item: `${DEALS_URL}/celulares-para-regalar-segun-presupuesto` },
      { name: TITULO, item: URL },
    ]),
    jsonLdColeccion({ url: URL, nombre: TITULO, descripcion: DESCRIPCION, actualizado }),
    ...(par.length ? [jsonLdLista({ url: URL, nombre: TITULO, productos: par })] : []),
    jsonLdFaq(FAQS),
  ]

  const filas: [string, string, string][] =
    hay && s25 && moto && fs25 && fmoto
      ? [
          ['Precio', `${pesos(s25.precio)} (${textoVisto(s25.leido_en)})`, `${pesos(moto.precio)} (${textoVisto(moto.leido_en)})`],
          ['Almacenamiento', fs25.almacenamiento, fmoto.almacenamiento],
          ['Color de la publicación', fs25.color, fmoto.color],
          ['Vendedor', fs25.vendedor, fmoto.vendedor],
          ['Cuotas', fs25.cuotas, fmoto.cuotas],
          ['Entrega', fs25.entrega, fmoto.entrega],
        ]
      : []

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

      <article data-seccion="comparativa_celulares_pagina" className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <nav aria-label="Migas de pan" className="mb-3 text-xs text-zinc-400">
          <Link href="/celulares-para-regalar-segun-presupuesto" className="hover:text-yellow-400">Celulares según presupuesto</Link> <span aria-hidden="true">/</span> Galaxy S25 Ultra vs Motorola Signature 27
        </nav>
        {actualizado && (
          <p className="text-xs font-bold tracking-widest text-yellow-400 mb-3">
            DATOS LEÍDOS EL <time dateTime={actualizado}>{diaCompleto(actualizado)}</time>
          </p>
        )}
        <h1 className="font-display text-3xl sm:text-4xl font-black leading-[1.08] tracking-tight mb-5 [text-wrap:balance]">{H1}</h1>

        <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4 mb-6">
          <p className="text-xs font-bold text-yellow-400 mb-1">RESPUESTA CORTA</p>
          {hay && masBarato && masCaro ? (
            <p className="text-zinc-200 leading-relaxed">
              El {nombre(masBarato.id)} de 512 GB costaba {pesos(dif)} menos que el {nombre(masCaro.id)} de 512 GB: {pesos(masBarato.precio)} contra {pesos(masCaro.precio)} ({textoVisto(masBarato.leido_en)} y {textoVisto(masCaro.leido_en)}). Los precios pueden cambiar: confirmalos en cada publicación.
            </p>
          ) : (
            <p className="text-zinc-200 leading-relaxed">
              Hoy no tenemos las dos lecturas recientes que hacen falta para comparar, así que no mostramos la tabla. Mirá los{' '}
              <Link href="/celulares-para-regalar-segun-presupuesto" className={a}>celulares para regalar según presupuesto</Link>.
            </p>
          )}
        </div>

        {hay && (
          <>
            <section aria-labelledby="publicaciones" className="mb-8">
              <h2 id="publicaciones" className="font-display text-xl sm:text-2xl font-black mb-3">Las dos publicaciones</h2>
              <ol data-seccion="comparativa_celulares_fichas" className="space-y-3">
                {par.map(p => (
                  <TarjetaTop key={p.id} p={p} />
                ))}
              </ol>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                Cada precio es el que mostraba la publicación en el día y la hora indicados y puede cambiar. Podemos cobrar comisión por estos links: no cambia tu precio.
              </p>
            </section>

            <section aria-labelledby="tabla" className="mb-8">
              <h2 id="tabla" className="font-display text-xl sm:text-2xl font-black mb-3">Lo que leímos en cada ficha</h2>
              <div className="overflow-x-auto rounded-2xl border border-zinc-800">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Comparación de datos de ficha entre el Galaxy S25 Ultra y el Motorola Signature 27</caption>
                  <thead className="bg-zinc-900 text-zinc-200">
                    <tr>
                      <th scope="col" className="px-3 py-2 font-bold">Dato</th>
                      <th scope="col" className="px-3 py-2 font-bold">Galaxy S25 Ultra</th>
                      <th scope="col" className="px-3 py-2 font-bold">Motorola Signature 27</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 text-zinc-300">
                    {filas.map(([k, x, y]) => (
                      <tr key={k} className="align-top">
                        <th scope="row" className="px-3 py-2 font-bold text-zinc-200">{k}</th>
                        <td className="px-3 py-2">{x}</td>
                        <td className="px-3 py-2">{y}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-sm text-zinc-400">No comparamos cámara, batería ni pantalla: no las leímos en ficha. Miralas en cada publicación.</p>
            </section>

            <section aria-labelledby="veredicto" className="mb-10">
              <h2 id="veredicto" className="font-display text-xl sm:text-2xl font-black mb-3">Cuál conviene según tu caso</h2>
              <ul className="space-y-3 text-zinc-300 leading-relaxed">
                <li><strong className="text-zinc-100">Si lo que más pesa es el precio:</strong> el {nombre(masBarato?.id ?? ID_S25)}, que costaba {pesos(dif)} menos en la lectura.</li>
                <li><strong className="text-zinc-100">Si querés pagar en cuotas largas:</strong> el Motorola Signature 27 mostraba 18 cuotas al mismo precio total. Del Galaxy S25 Ultra no confirmamos las cuotas con el precio público: mirá la ficha.</li>
                <li><strong className="text-zinc-100">Si preferís que lo venda Mercado Libre directamente:</strong> el Motorola Signature 27 figuraba con vendedor Mercado Libre (Full); el Galaxy S25 Ultra, con una tienda oficial.</li>
                <li><strong className="text-zinc-100">Si elegís por cámara, batería o pantalla:</strong> abrí las dos publicaciones y compará esas características, que acá no medimos.</li>
              </ul>
            </section>
          </>
        )}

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
            <li><Link href="/celulares-para-regalar-segun-presupuesto" className={a}>Celulares para regalar según presupuesto</Link></li>
            <li><Link href="/vs/samsung-galaxy-s25-ultra-vs-iphone-17-pro" className={a}>Galaxy S25 Ultra vs iPhone 17 Pro</Link></li>
            <li><Link href="/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia" className={a}>Regalos caros de Navidad 2026</Link></li>
            <li><Link href="/lo-mas-vendido" className={a}>Lo más vendido y regalos top con precio de hoy</Link></li>
            <li><Link href="/hasta-cuando-comprar-para-navidad" className={a}>Hasta cuándo comprar para que llegue antes de Navidad</Link></li>
          </ul>
        </section>
      </article>
      <Footer brand="ofertas" />
    </main>
  )
}
