// «Lo más vendido y regalos top»: consolas, notebooks, celulares, herramientas y cocina para regalar, con el
// precio leído en Mercado Libre y la fecha y hora de cada lectura. URL, título, H1 y descripción son FIJOS: lo
// que rota es la lista, que sale de data/lo-mas-vendido.json (de `main`, vía lib/lo-mas-vendido-datos) sin deploy.
// Es una selección nuestra, no la lista oficial de ventas de Mercado Libre: la sección «Cómo elegimos» lo dice.
// El orden lo calcula el script nocturno; la página solo respeta `orden`. Los campos internos del JSON no
// llegan acá (lib/lo-mas-vendido-lista.ts arma objetos nuevos con los campos públicos).
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import TarjetaTop from '@/components/TarjetaTop'
import RespuestaDirecta from '@/components/RespuestaDirecta'
import { faqHastaCuando, respuestaConviene, ultimaLectura } from '@/lib/respuesta-directa'
import { DEALS_URL } from '@/lib/marca'
import { jsonLdColeccion, jsonLdFaq, jsonLdLista, jsonLdMigas } from '@/lib/jsonld-top'
import { descripcionSeo, tituloSeo } from '@/lib/seo'
import { cargarLoMasVendido, REVALIDAR_SEGUNDOS } from '@/lib/lo-mas-vendido-datos'
import { diaCompleto, diaHora } from '@/lib/lo-mas-vendido-lista'

export const revalidate = 3600 // = REVALIDAR_SEGUNDOS (Next exige literal)

const URL = `${DEALS_URL}/lo-mas-vendido`
const TITULO = 'Lo más vendido y regalos top en Mercado Libre'
const H1 = 'Lo más vendido y regalos top: consolas, notebooks y tecnología con el precio de hoy'
const DESCRIPCION =
  'Consolas, notebooks, celulares, herramientas y cocina para regalar, con el precio leído en Mercado Libre y la fecha y hora de cada lectura. Lista actualizada cada noche.'

export const metadata: Metadata = {
  title: tituloSeo(TITULO, [t => `${t} — Cazador de Ofertas AR`, t => t]),
  description: descripcionSeo(DESCRIPCION),
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: descripcionSeo(DESCRIPCION), url: URL, type: 'website', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const FAQS = [
  {
    q: '¿Es la lista oficial de lo más vendido de Mercado Libre?',
    a: 'No. Es una selección nuestra de productos de categorías que se piden mucho para regalar en estas fechas. Mercado Libre muestra en cada publicación cuántas unidades se vendieron: mirá ese dato en la ficha.',
  },
  {
    q: '¿Los precios son los de ahora?',
    a: 'Son los que leímos en la ficha de Mercado Libre en el día y la hora que figuran debajo de cada precio. Pueden haber cambiado: confirmá el precio y la fecha de entrega en la publicación antes de pagar.',
  },
  {
    q: '¿Cada cuánto se actualiza la lista?',
    a: 'Una vez por noche releemos cada ficha. Si un producto deja de estar disponible, o si no logramos releer su precio durante una semana, sale de la lista.',
  },
]

export default async function LoMasVendidoPage() {
  const { actualizado, productos } = await cargarLoMasVendido()
  const hay = productos.length > 0
  const a = 'text-yellow-400 hover:underline'
  const top = productos.slice(0, 3)
  const faqs = [
    ...(hay ? [{ q: '¿Qué regalos caros conviene mirar hoy para Navidad 2026?', a: respuestaConviene(top) }] : []),
    ...(hay ? [faqHastaCuando(productos.map(p => p.id), 'un regalo caro')] : []),
    ...FAQS,
  ]

  const jsonLd: object[] = [
    jsonLdMigas([
      { name: 'Inicio', item: DEALS_URL },
      { name: 'Regalos de Navidad', item: `${DEALS_URL}/regalos-navidad` },
      { name: TITULO, item: URL },
    ]),
    jsonLdColeccion({ url: URL, nombre: TITULO, descripcion: DESCRIPCION, actualizado }),
    ...(hay ? [jsonLdLista({ url: URL, nombre: TITULO, productos })] : []),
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

      <article data-seccion="lo_mas_vendido_pagina" className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <nav aria-label="Migas de pan" className="mb-3 text-xs text-zinc-400">
          <Link href="/regalos-navidad" className="hover:text-yellow-400">Regalos de Navidad</Link> <span aria-hidden="true">/</span> Lo más vendido
        </nav>
        {actualizado && (
          <p className="text-xs font-bold tracking-widest text-yellow-400 mb-3">
            LISTA ACTUALIZADA EL <time dateTime={actualizado}>{diaCompleto(actualizado)} A LAS {diaHora(actualizado).split(' a las ')[1]}</time>
          </p>
        )}
        <h1 className="font-display text-3xl sm:text-4xl font-black leading-[1.08] tracking-tight mb-5 [text-wrap:balance]">{H1}</h1>

        <RespuestaDirecta
          intro="Estos son los regalos top que seguimos hoy en Mercado Libre, con el precio público leído en cada ficha:"
          items={top.map(p => ({ p }))}
          actualizado={actualizado || ultimaLectura(top)}
          vacio={
            <>
              Hoy no tenemos precios releídos recientemente, así que no mostramos ninguno. Mientras tanto, mirá los{' '}
              <Link href="/regalos-navidad" className={a}>regalos de Navidad por presupuesto</Link> o las{' '}
              <a href={DEALS_URL} className={a}>ofertas de hoy</a>.
            </>
          }
        />

        {hay && (
          <section aria-labelledby="lista-top" className="mb-10">
            <h2 id="lista-top" className="font-display text-xl sm:text-2xl font-black mb-3">Regalos top, con precio leído en Mercado Libre</h2>
            <ol data-seccion="lo_mas_vendido_lista" className="space-y-3">
              {productos.map((p, i) => (
                <TarjetaTop key={p.id} p={p} n={i + 1} />
              ))}
            </ol>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              Cada precio es el que mostraba la publicación en el día y la hora indicados y puede cambiar. Podemos cobrar comisión por estos links: no cambia tu precio.
            </p>
          </section>
        )}

        <section aria-labelledby="como-elegimos" className="mb-10 text-zinc-400 leading-relaxed">
          <h2 id="como-elegimos" className="font-display text-xl sm:text-2xl font-black mb-3 text-zinc-100">Cómo elegimos</h2>
          <ul className="space-y-2 list-disc pl-5">
            <li>Es una selección nuestra de categorías que se piden mucho para regalar en estas fechas: consolas, notebooks, celulares, herramientas y cocina. No es la lista oficial de ventas de Mercado Libre.</li>
            <li>Solo entran productos con la publicación activa, con precio visible y de marcas reconocidas.</li>
            <li>El precio lo leemos nosotros en la ficha de Mercado Libre y lo mostramos con el día y la hora de la lectura. Si no se puede releer durante una semana, el producto sale.</li>
            <li>Si una publicación pasa a estar no disponible, la sacamos en la corrida siguiente.</li>
            <li>El orden de la lista lo definimos nosotros y puede cambiar de un día para otro.</li>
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
          <h2 id="mas" className="font-display text-lg font-black mb-2 text-zinc-100">Más para elegir un regalo</h2>
          <ul className="space-y-1 list-disc pl-5 text-sm">
            <li><Link href="/regalos-navidad" className={a}>Regalos de Navidad por presupuesto y destinatario</Link></li>
            <li><Link href="/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia" className={a}>Regalos caros de Navidad 2026: opciones con precio</Link></li>
            <li><Link href="/guias/ps5-o-nintendo-switch-2-cual-regalar" className={a}>PS5 o Nintendo Switch 2: cuál regalar, con el precio del 14/12</Link></li>
            <li><Link href="/cupones-mercado-libre" className={a}>Cupones de Mercado Libre hoy</Link></li>
            <li><Link href="/notebooks-para-regalar-segun-presupuesto" className={a}>Notebooks para regalar según presupuesto</Link></li>
            <li><Link href="/celulares-para-regalar-segun-presupuesto" className={a}>Celulares para regalar según presupuesto</Link></li>
            <li><Link href="/regalos-papa-noel" className={a}>Regalos de Papá Noel por destinatario</Link></li>
            <li><Link href="/consolas-para-regalar-en-navidad" className={a}>Consolas para regalar en Navidad</Link></li>
            <li><Link href="/colchones-en-caja-para-navidad" className={a}>Colchones en caja para Navidad</Link></li>
            <li><Link href="/hasta-cuando-comprar-para-navidad" className={a}>Hasta cuándo comprar para que llegue antes de Navidad</Link></li>
            <li><Link href="/comparador/notebooks" className={a}>Comparador de notebooks</Link></li>
            <li><a href={DEALS_URL} className={a}>Ofertas de hoy en Mercado Libre</a></li>
          </ul>
        </section>
      </article>
      <Footer brand="ofertas" />
    </main>
  )
}
