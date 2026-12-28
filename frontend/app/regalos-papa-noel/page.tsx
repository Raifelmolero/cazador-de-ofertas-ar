// «Regalos de Papá Noel»: regalos de ticket alto (notebooks, celulares, consolas, AirPods, TV QLED) con el precio PÚBLICO
// leído en la ficha de Mercado Libre y el día y la hora de la lectura, armados por destinatario. URL, título, H1 y descripción
// son FIJOS. Los productos salen de los JSON de `main` (lo-mas-vendido, notebooks-regalo, celulares-regalo) sin deploy; la
// asignación a cada destinatario es de esta página. Un producto sin precio reciente NO se muestra. La sección «hasta cuándo
// comprar» solo cita lo que mostraban las publicaciones (lib/hasta-cuando-navidad.ts): ninguna fecha inventada.
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import TarjetaTop from '@/components/TarjetaTop'
import RespuestaDirecta from '@/components/RespuestaDirecta'
import { faqHastaCuando, quienConviene, respuestaConviene } from '@/lib/respuesta-directa'
import { LEYENDAS, LECTURA } from '@/lib/hasta-cuando-navidad'
import { DEALS_URL } from '@/lib/marca'
import { jsonLdColeccion, jsonLdFaq, jsonLdLista, jsonLdMigas } from '@/lib/jsonld-top'
import { cargarCelularesRegalo, cargarLoMasVendido, cargarNotebooksRegalo } from '@/lib/lo-mas-vendido-datos'
import { diaCompleto, diaHora, pesos, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { nombreCorto } from '@/lib/nombrecorto'
import { descripcionSeo, tituloSeo } from '@/lib/seo'
import { conOficial } from '@/lib/links-oficiales'

export const revalidate = 3600 // = REVALIDAR_SEGUNDOS (Next exige literal)

const URL = `${DEALS_URL}/regalos-papa-noel`
const TITULO = 'Regalos de Papá Noel 2026: ideas caras con precio de hoy'
const H1 = 'Regalos de Papá Noel: notebooks, celulares, consolas y más con el precio de hoy'
const DESCRIPCION =
  'Regalos grandes para Papá Noel por destinatario: para él, para ella y para chicos y gamers, con el precio leído en Mercado Libre y su fecha y hora.'

export const metadata: Metadata = {
  title: tituloSeo(TITULO, [t => `${t} — Cazador de Ofertas AR`, t => t]),
  description: descripcionSeo(DESCRIPCION),
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: descripcionSeo(DESCRIPCION), url: URL, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

/** Qué producto va en qué destinatario (por id de publicación). Si el producto no está vigente en los JSON, no aparece. */
const SECCIONES = [
  {
    id: 'para-el',
    titulo: 'Para él',
    intro: 'Pantalla grande para la tele del living y celulares de gama alta de 512 GB.',
    ids: ['MLA70269412', 'MLA45515203', 'MLA81055912'],
  },
  {
    id: 'para-ella',
    titulo: 'Para ella',
    intro: 'Una MacBook en color Rosa Rubor, auriculares AirPods Pro 3 y notebooks 2 en 1 con lápiz o de 24 GB de memoria.',
    ids: ['MLA1066172675', 'MLA54106888', 'MLA58745767', 'MLA80818979'],
  },
  {
    id: 'para-chicos-y-gamers',
    titulo: 'Para chicos y gamers',
    intro: 'Consolas con juego incluido y notebooks con placa de video dedicada.',
    ids: ['MLA80242025', 'MLA49200061', 'MLA78830231', 'MLA80705739', 'MLA63160585'],
  },
]

const FAQS = [
  {
    q: '¿Los precios son los de hoy?',
    a: 'Son los que leímos en la ficha de Mercado Libre en el día y la hora que figuran debajo de cada precio, sin cupones personales. Pueden haber cambiado: confirmalos en la publicación antes de pagar.',
  },
  {
    q: '¿Por qué solo hay regalos caros?',
    a: 'Esta página reúne regalos de ticket alto con un precio público que leímos nosotros en la ficha. Para otros presupuestos tenés la página de regalos de Navidad por precio.',
  },
  {
    q: '¿Cómo elegimos para quién va cada regalo?',
    a: 'Es una sugerencia nuestra según lo que dice cada publicación (color, uso, juego incluido). No probamos los productos: revisá las características en la ficha.',
  },
]

export default async function RegalosPapaNoelPage() {
  const [lmv, nb, cel] = await Promise.all([cargarLoMasVendido(), cargarNotebooksRegalo(), cargarCelularesRegalo()])
  const porId = new Map<string, ProductoTop>()
  for (const p of [...lmv.productos, ...nb.productos, ...cel.productos]) if (!porId.has(p.id)) porId.set(p.id, p)
  const secciones = SECCIONES.map(s => ({ ...s, items: s.ids.map(id => porId.get(id)).filter((p): p is ProductoTop => Boolean(p)) })).filter(s => s.items.length > 0)
  const productos = secciones.flatMap(s => s.items)
  const idsPagina = new Set(productos.map(p => p.id))
  const leyendas = LEYENDAS.filter(l => idsPagina.has(l.url.match(/MLA\d+/)?.[0] ?? ''))
  const actualizado = [lmv.actualizado, nb.actualizado, cel.actualizado].filter(Boolean).sort().at(-1) ?? ''
  const a = 'text-yellow-400 hover:underline'
  const precios = productos.map(p => p.precio)
  const DESTINATARIO: Record<string, string> = { 'para-el': 'él', 'para-ella': 'ella', 'para-chicos-y-gamers': 'chicos y gamers' }
  const destacados = secciones.map(s => ({ s, p: s.items[0] })).slice(0, 3)
  const faqs = [
    ...(destacados.length ? [{ q: '¿Qué regalo caro conviene para Papá Noel 2026 según para quién es?', a: respuestaConviene(destacados.map(d => d.p)) }] : []),
    faqHastaCuando(productos.map(p => p.id), 'un regalo caro'),
    ...FAQS,
  ]

  const jsonLd: object[] = [
    jsonLdMigas([
      { name: 'Inicio', item: DEALS_URL },
      { name: 'Regalos de Navidad', item: `${DEALS_URL}/regalos-navidad` },
      { name: 'Regalos de Papá Noel', item: URL },
    ]),
    jsonLdColeccion({ url: URL, nombre: TITULO, descripcion: DESCRIPCION, actualizado }),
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

      <article data-seccion="papa_noel_pagina" className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <nav aria-label="Migas de pan" className="mb-3 text-xs text-zinc-400">
          <Link href="/regalos-navidad" className="hover:text-yellow-400">Regalos de Navidad</Link> <span aria-hidden="true">/</span> Regalos de Papá Noel
        </nav>
        {actualizado && (
          <p className="text-xs font-bold tracking-widest text-yellow-400 mb-3">
            PRECIOS LEÍDOS HASTA EL <time dateTime={actualizado}>{diaCompleto(actualizado)} A LAS {diaHora(actualizado).split(' a las ')[1]}</time>
          </p>
        )}
        <h1 className="font-display text-3xl sm:text-4xl font-black leading-[1.08] tracking-tight mb-5 [text-wrap:balance]">{H1}</h1>

        <RespuestaDirecta
          intro={`Reunimos ${productos.length} regalos de ticket alto con precio público leído en Mercado Libre, desde ${pesos(Math.min(...precios))} hasta ${pesos(Math.max(...precios))}. Uno para cada destinatario:`}
          items={destacados.map(({ s, p }) => {
            const frase = quienConviene(p.id)
            const dest = DESTINATARIO[s.id] ?? s.titulo.toLowerCase()
            return { p, quien: frase ? `${dest}: ${frase}` : dest }
          })}
          actualizado={actualizado}
          vacio={
            <>
              Hoy no tenemos precios leídos hace pocos días, así que no mostramos ninguno. Mirá los{' '}
              <Link href="/regalos-navidad" className={a}>regalos de Navidad por presupuesto</Link> o las{' '}
              <a href={DEALS_URL} className={a}>ofertas de hoy</a>.
            </>
          }
        />

        {secciones.map(s => (
          <section key={s.id} aria-labelledby={s.id} className="mb-8">
            <h2 id={s.id} className="font-display text-xl sm:text-2xl font-black mb-1 scroll-mt-20">{s.titulo}</h2>
            <p className="mb-3 text-zinc-400 leading-relaxed">{s.intro}</p>
            <ol data-seccion={`papa_noel_${s.id}`} className="space-y-3">
              {s.items.map(p => (
                <TarjetaTop key={p.id} p={p} />
              ))}
            </ol>
          </section>
        ))}

        {productos.length > 0 && (
          <p className="mb-10 text-sm text-zinc-400 leading-relaxed">
            Cada precio es el que mostraba la publicación en el día y la hora indicados y puede cambiar. Podemos cobrar comisión por estos links: no cambia tu precio.
          </p>
        )}

        {leyendas.length > 0 && (
          <section aria-labelledby="hasta-cuando" className="mb-10">
            <h2 id="hasta-cuando" className="font-display text-xl sm:text-2xl font-black mb-3">Hasta cuándo comprar para que llegue</h2>
            <p className="mb-3 text-zinc-400 leading-relaxed">
              No hay una fecha única: depende del producto, del vendedor y de tu código postal. Esto es lo que mostraban estas publicaciones el {LECTURA.dia} a las {LECTURA.hora}, con un domicilio de la Ciudad de Buenos Aires:
            </p>
            <ul className="space-y-2 text-sm text-zinc-300">
              {leyendas.map(l => (
                <li key={l.url.match(/MLA\d+/)?.[0]} className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2">
                  <span className="font-bold text-zinc-100">{nombreCorto(l.producto, 60)}</span>: «{l.leyenda}»{' '}
                  <a href={conOficial(l.url)} target="_blank" rel="sponsored nofollow noopener" className={a}>Ver publicación</a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              Las leyendas pueden cambiar durante el día. Para tu zona, la fecha que cuenta es la que muestra la publicación antes de pagar. Más detalle en{' '}
              <Link href="/hasta-cuando-comprar-para-navidad" className={a}>hasta cuándo comprar para que llegue antes de Navidad</Link>.
            </p>
          </section>
        )}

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
            <li><Link href="/lo-mas-vendido" className={a}>Lo más vendido y regalos top con precio de hoy</Link></li>
            <li><Link href="/notebooks-para-regalar-segun-presupuesto" className={a}>Notebooks para regalar según presupuesto</Link></li>
            <li><Link href="/celulares-para-regalar-segun-presupuesto" className={a}>Celulares para regalar según presupuesto</Link></li>
            <li><Link href="/consolas-para-regalar-en-navidad" className={a}>Consolas para regalar en Navidad</Link></li>
            <li><Link href="/colchones-en-caja-para-navidad" className={a}>Colchones en caja para Navidad</Link></li>
            <li><Link href="/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia" className={a}>Regalos caros de Navidad 2026</Link></li>
            <li><Link href="/guias/ps5-o-nintendo-switch-2-cual-regalar" className={a}>PS5 o Nintendo Switch 2: cuál regalar</Link></li>
          </ul>
        </section>
      </article>
      <Footer brand="ofertas" />
    </main>
  )
}
