// "Mejor celular / notebook / smart TV hasta $X" con los equipos de hoy (lib/presupuesto.ts).
// Arriba la respuesta corta en HTML plano (la que citan Google y las IAs),
// después lo mejor en la parte alta del presupuesto y la lista completa.
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { tituloSeo, descripcionSeo } from '@/lib/seo'
import Footer from '@/components/Footer'
import LastUpdated from '@/components/LastUpdated'
import { getScrapedAt } from '@/lib/productos'
import { getComparador, type Equipo } from '@/lib/comparador'
import { armarPresupuesto, getPresupuesto, presupuestosConEquipos, type PresupuestoArmado } from '@/lib/presupuesto'
import { duelosConPrecio } from '@/lib/vs'
import { etiquetaEdad } from '@/lib/frescura'
import EnlaceNavidad from '@/components/EnlaceNavidad'
import RegaloNavidadPresupuesto from '@/components/RegaloNavidadPresupuesto'
import { enlaceNavidadVigente, FAQ_ENVIO_NAVIDAD } from '@/lib/navidad-post-bf'
import { conOficial } from '@/lib/links-oficiales'
import { SIN_LINK } from '@/lib/afiliado'
import { MARCAS_EXCLUIDAS_CTA } from '@/lib/cta-destacados'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const TELEGRAM_URL = 'https://t.me/cazadordeofertasar'

export const generateStaticParams = () => presupuestosConEquipos().map(x => ({ slug: x.p.slug }))
export const dynamicParams = false

const pesos = (n: number) => `$${n.toLocaleString('es-AR')}`
const fechaAR = (iso: string) => iso.split('-').reverse().join('/')
const nombre = (x: PresupuestoArmado) => getComparador(x.p.comparador)?.nombre ?? x.p.comparador
/** "celulares", "notebooks", "smart TV" (para textos y migas). */
const plural = (x: PresupuestoArmado) => getComparador(x.p.comparador)?.plural ?? x.p.comparador
const esFem = (x: PresupuestoArmado) => getComparador(x.p.comparador)?.fem ?? false
const COMO_ELEGIMOS: Record<PresupuestoArmado['p']['comparador'], string> = {
  celulares:
    'Sumamos lo que dice el título de cada publicación: memoria interna, RAM (hasta 8 GB, porque los números más altos suelen incluir memoria virtual) y si tiene 5G. Si el título no lo dice, no suma. Recomendamos solo marcas conocidas.',
  notebooks:
    'Sumamos lo que dice el título de cada publicación: procesador (pesa más), memoria RAM hasta 16 GB, tamaño del disco SSD y si es gamer. Si el título no lo dice, no suma. Recomendamos solo marcas conocidas.',
  'smart-tv':
    'Sumamos lo que dice el título de cada publicación: las pulgadas (pesan más), la resolución (4K suma mucho más que Full HD o HD) y el tipo de panel (QLED, Mini LED u OLED suman sobre un LED común). Si el título no lo dice, no suma. Recomendamos solo marcas conocidas.',
}
// Cómo se busca cada rubro, para la meta description.
const BUSCAN: Record<PresupuestoArmado['p']['comparador'], string> = {
  celulares: 'por memoria y RAM',
  notebooks: 'por procesador, RAM y SSD',
  'smart-tv': 'por pulgadas y 4K',
}
const titulo = (x: PresupuestoArmado) => `Mejor ${nombre(x)} hasta $${x.p.texto} hoy en Mercado Libre`
const specsDe = (e: Equipo) => Object.values(e.specs).join(' · ')
/** 31/12: solo los equipos con link propio tienen botón. */
const conBoton = (e: Equipo) => conOficial(e.url) !== SIN_LINK

function resumen(x: PresupuestoArmado, hoy: string): string {
  const r = x.recomendado
  const fem = esFem(x)
  const s = specsDe(r)
  return `Hoy (${hoy}), con hasta $${x.p.texto} ${fem ? 'la' : 'el'} ${nombre(x)} que más trae por su precio es ${r.titulo} (${s ? s + ', ' : ''}${pesos(r.precio)}). ${fem ? 'La de menor precio' : 'El de menor precio'} que entra es ${x.masBarato.titulo}, a ${pesos(x.masBarato.precio)}.`
}

/** Misma respuesta que resumen(), con los nombres de los equipos como link a ML
 * (Clarity 30/11-2/12: /mejor/notebook-hasta-600-mil con 3 clics muertos y scroll 18 %;
 * los nombres de «Respuesta rápida» eran texto plano). */
function ResumenConLinks({ x, hoy }: { x: PresupuestoArmado; hoy: string }) {
  const r = x.recomendado
  const fem = esFem(x)
  const s = specsDe(r)
  const link = (e: Equipo, seccion: string) => (
    <a href={conOficial(e.url)} target="_blank" rel="noopener noreferrer sponsored" data-seccion={seccion} className="font-semibold text-yellow-300 underline decoration-yellow-400/50 underline-offset-2 hover:text-yellow-200">
      {e.titulo}
    </a>
  )
  return (
    <>
      Hoy ({hoy}), con hasta ${x.p.texto} {fem ? 'la' : 'el'} {nombre(x)} que más trae por su precio es {link(r, 'mejor_resumen_recomendado')} ({s ? s + ', ' : ''}{pesos(r.precio)}). {fem ? 'La de menor precio' : 'El de menor precio'} que entra es {link(x.masBarato, 'mejor_resumen_barato')}, a {pesos(x.masBarato.precio)}.
    </>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPresupuesto((await params).slug)
  const x = p && armarPresupuesto(p)
  if (!x) return {}
  const url = `${DEALS_URL}/mejor/${x.p.slug}`
  const t = titulo(x)
  // La búsqueda primero y el recomendado de hoy, sin fecha: en Google se lee completa (~155 caracteres).
  const r = x.recomendado
  const corto = r.titulo.split(' ').slice(0, 5).join(' ')
  // Hasta Reyes, la búsqueda de regalo («… para Navidad 2026») también entra; el año queda igual.
  const navidad = enlaceNavidadVigente()
  const desc = `¿Qué ${nombre(x)} comprar${navidad ? ' o regalar en Navidad' : ''} con hasta $${x.p.texto}? Comparamos ${x.equipos.length} ${plural(x)} de Mercado Libre ${BUSCAN[x.p.comparador]}. Hoy: ${corto}, a ${pesos(r.precio)}.`
  const anio = new Date().getFullYear()
  return {
    // Con el año y «ranking»: así se busca («mejor celular hasta 300 mil 2026»). El sitio se arma todos los días.
    title: tituloSeo(`Mejor ${nombre(x)} hasta $${x.p.texto} (${navidad ? `Navidad ${anio}` : anio})`, [s => `${s}: ranking de hoy`, s => s]),
    description: descripcionSeo(desc),
    metadataBase: new globalThis.URL(DEALS_URL),
    alternates: { canonical: url },
    openGraph: { title: t, description: desc, url, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
  }
}

function Tarjeta({ e, destacado }: { e: Equipo; destacado?: string }) {
  return (
    // Toda la tarjeta es el link (Clarity 16-18/11: se tocaba el precio y el
    // «bajó respecto de su precio habitual» y no pasaba nada; la tarjeta no tenía botón).
    <li>
      <a href={conOficial(e.url)} target="_blank" rel="noopener noreferrer sponsored" className="group flex h-full gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 hover:border-yellow-400/50 transition-colors">
      {e.img && <Image src={e.img} alt="" width={64} height={64} className="h-16 w-16 shrink-0 rounded-lg bg-white object-contain" />}
      <div className="min-w-0 flex-1 text-sm">
        {destacado && <p className="text-xs font-bold uppercase tracking-wide text-yellow-400">{destacado}</p>}
        <span className="font-semibold text-zinc-100 group-hover:text-yellow-400 line-clamp-2">
          {e.titulo}
        </span>
        {specsDe(e) && <p className="text-xs text-zinc-400">{specsDe(e)}</p>}
        {e.tienda_oficial === true && <p><span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[11px] text-emerald-300">Tienda oficial</span></p>}
        <p>
          <strong className="text-yellow-400">{pesos(e.precio)}</strong>
        </p>
        {etiquetaEdad(e.dias) && <p className="text-xs text-amber-300/90">{etiquetaEdad(e.dias)}</p>}
        {e.minimo ? <p className="text-xs text-zinc-500">Precio de referencia: {pesos(e.minimo)}</p> : null}
        <span className="mt-2 inline-block rounded-lg bg-yellow-400 px-3 py-1.5 text-xs font-black text-black group-hover:bg-yellow-300">Ver en Mercado Libre ↗</span>
      </div>
      </a>
    </li>
  )
}

export default async function PresupuestoPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPresupuesto((await params).slug)
  const x = p && armarPresupuesto(p)
  if (!x) notFound()
  const url = `${DEALS_URL}/mejor/${x.p.slug}`
  const hoy = fechaAR(getScrapedAt().toISOString().slice(0, 10))
  const fem = esFem(x)
  const publicados = presupuestosConEquipos()
  const otros = publicados.filter(o => o.p.comparador === x.p.comparador && o.p.slug !== x.p.slug)
  // Cruce notebooks ↔ celulares ↔ TV: de cada otro rubro, el presupuesto más parecido a este.
  const cruzados = (['notebooks', 'celulares', 'smart-tv'] as const)
    .filter(c => c !== x.p.comparador)
    .map(c => publicados.filter(o => o.p.comparador === c).sort((a, b) => Math.abs(a.p.hasta - x.p.hasta) - Math.abs(b.p.hasta - x.p.hasta))[0])
    .filter(o => o !== undefined)
  const duelos = duelosConPrecio().filter(d => d.duelo.comparador === x.p.comparador && Math.min(d.a.desde, d.b.desde) <= x.p.hasta).slice(0, 5)
  // 31/12 (Clarity: tarjetas sin botón en la primera pantalla): si el recomendado no tiene link propio,
  // los botones van al que más trae entre los que sí lo tienen, con su nombre.
  const paraComprar = conBoton(x.recomendado)
    ? x.recomendado
    : x.equipos.find(e => conBoton(e) && e.marca !== 'Otra' && !MARCAS_EXCLUIDAS_CTA.test(e.titulo))
  const textoBoton = !paraComprar
    ? ''
    : paraComprar === x.recomendado
    ? `Ver ${fem ? 'la' : 'el'} que más trae a ${pesos(paraComprar.precio)} en Mercado Libre 🛒`
    : `Ver ${paraComprar.titulo.split(' ').slice(0, 4).join(' ')} a ${pesos(paraComprar.precio)} 🛒`
  // Franja alta: primero los que se pueden comprar desde acá.
  const altaConBoton = x.equipos.filter(e => conBoton(e) && e.precio >= x.p.hasta * 0.6 && e.marca !== 'Otra' && !MARCAS_EXCLUIDAS_CTA.test(e.titulo))
  const alta = [...new Set([...altaConBoton, ...x.franjaAlta])].filter(e => e !== x.recomendado && e !== paraComprar).slice(0, 3)

  const faqs = [
    { q: `¿Cuál es ${fem ? 'la mejor' : 'el mejor'} ${nombre(x)} hasta $${x.p.texto}?`, a: resumen(x, hoy) },
    { q: `¿Cómo elegimos ${fem ? 'la que más trae' : 'el que más trae'}?`, a: COMO_ELEGIMOS[x.p.comparador] },
    { q: '¿De dónde salen los precios?', a: `Son los ${plural(x)} en oferta hoy en Mercado Libre Argentina y los que seguimos día por día (vistos en la última semana). Guardamos el precio de cada uno para mostrar su precio habitual. Los precios cambian todos los días: confirmalo en Mercado Libre antes de comprar.` },
    // Navidad: la misma FAQ de envíos en la página y en el JSON-LD (genérica, sin fechas de ML).
    ...(enlaceNavidadVigente() ? FAQ_ENVIO_NAVIDAD : []),
  ]

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
        { '@type': 'ListItem', position: 2, name: `Comparador de ${plural(x)}`, item: `${DEALS_URL}/comparador/${x.p.comparador}` },
        { '@type': 'ListItem', position: 3, name: `Hasta $${x.p.texto}`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: titulo(x),
      itemListElement: x.equipos.slice(0, 20).map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.titulo, url: e.url })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]

  return (
    <main className="min-h-screen">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      <header className="sticky top-0 z-10 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <a href={DEALS_URL} className="font-display text-lg font-extrabold tracking-tight">
            🎯 <span className="text-yellow-400">Cazador de Ofertas</span>
          </a>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-black bg-yellow-400 hover:bg-yellow-300 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap">
            Alertas gratis
          </a>
        </div>
      </header>

      <section className="border-b border-zinc-900 px-4 py-8 sm:py-10">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Ruta" className="text-xs text-zinc-500 mb-3">
            <a href={DEALS_URL} className="hover:text-yellow-400">Ofertas de hoy</a> <span aria-hidden="true">/</span>{' '}
            <Link href={`/comparador/${x.p.comparador}`} className="hover:text-yellow-400">Comparador de {plural(x)}</Link> <span aria-hidden="true">/</span>{' '}
            <span className="text-zinc-300">Hasta ${x.p.texto}</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-4 [text-wrap:balance]">{titulo(x)}</h1>
          {/* La respuesta antes del texto: foto, nombre, precio y botón en la primera pantalla del celular
              (Clarity 24-26/12: scroll promedio 26 % y el botón no decía qué equipo era). */}
          {paraComprar && <div data-seccion="mejor_arriba" className="mb-5">
            <a
              href={conOficial(paraComprar.url)}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="group block rounded-2xl border border-yellow-400/30 bg-yellow-400/5 p-3 sm:max-w-xl"
            >
              <span className="flex items-center gap-3">
                {paraComprar.img && <Image src={paraComprar.img} alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-lg bg-white object-contain" />}
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wide text-yellow-400">{paraComprar !== x.recomendado ? 'Con compra directa' : fem ? 'La que más trae' : 'El que más trae'}</span>
                  <span className="line-clamp-2 text-sm font-semibold text-zinc-100">{paraComprar.titulo}</span>
                </span>
              </span>
              <span className="mt-3 flex w-full items-center justify-center rounded-xl bg-yellow-400 group-hover:bg-yellow-300 px-5 py-3 text-center font-black text-black transition-colors">
                Ver a {pesos(paraComprar.precio)} en Mercado Libre 🛒
              </span>
            </a>
          </div>}
          <p className="max-w-3xl text-zinc-400 leading-relaxed [text-wrap:pretty]">
            {x.equipos.length} {plural(x)} que hoy cuestan hasta ${x.p.texto} en Mercado Libre Argentina, ordenados por lo que trae cada {fem ? 'una' : 'uno'} según su publicación, con su precio habitual.
          </p>
          <p className="mt-3 text-sm text-zinc-500">
            <LastUpdated scrapedAt={getScrapedAt().toISOString()} />.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <section className="mb-8 rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-2">Respuesta rápida</h2>
          <p className="text-zinc-200 leading-relaxed [text-wrap:pretty]"><ResumenConLinks x={x} hoy={hoy} /></p>
          {paraComprar && <a
            href={conOficial(paraComprar.url)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="mt-3 inline-flex items-center justify-center rounded-xl bg-yellow-400 hover:bg-yellow-300 px-5 py-3 font-black text-black transition-colors"
          >
            {textoBoton}
          </a>}
        </section>

        {/* Del Black Friday a Navidad: debajo del CTA principal, para no taparlo */}
        <EnlaceNavidad seccion={`navidad_mejor_${x.p.slug}`} className="mb-8" />
        <RegaloNavidadPresupuesto rubro={x.p.comparador} seccion={`navidad_presupuesto_${x.p.slug}`} className="mb-8" />

        <section className="mb-8">
          <ul className="grid gap-3 sm:grid-cols-2">
            <Tarjeta e={x.recomendado} destacado={fem ? 'La que más trae' : 'El que más trae'} />
            {paraComprar && paraComprar !== x.recomendado && <Tarjeta e={paraComprar} destacado="Con compra directa" />}
            {x.masBarato !== x.recomendado && x.masBarato !== paraComprar && <Tarjeta e={x.masBarato} destacado="Menor precio de la lista" />}
          </ul>
        </section>

        {alta.length > 0 && (
          <section className="mb-8">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Si querés aprovechar todo el presupuesto</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {alta.map(e => (
                <Tarjeta key={e.id} e={e} />
              ))}
            </ul>
          </section>
        )}

        <section className="mb-10">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">
            Todos hasta ${x.p.texto} ({x.equipos.length})
          </h2>
          <ol className="divide-y divide-zinc-900 text-sm">
            {x.equipos.slice(0, 30).map((e, i) => (
              <li key={e.id} className="flex items-baseline gap-3 py-2">
                <span className="w-6 shrink-0 text-right text-zinc-500">{i + 1}.</span>
                <a href={conOficial(e.url)} target="_blank" rel="noopener noreferrer sponsored" className="min-w-0 flex-1 text-zinc-200 hover:text-yellow-400">
                  {e.titulo}
                  {specsDe(e) && <span className="block text-xs text-zinc-500">{specsDe(e)}</span>}
                </a>
                {/* El precio también lleva a ML (antes quedaba fuera del link: toque muerto). */}
                <a href={conOficial(e.url)} target="_blank" rel="noopener noreferrer sponsored" data-seccion="mejor_lista_precio" className="whitespace-nowrap text-right">
                  <strong className="text-yellow-400">{pesos(e.precio)}</strong>
                  {e.dias != null && e.dias >= 2 && <span className="block text-[11px] text-amber-300/90">hace {e.dias} días</span>}
                </a>
              </li>
            ))}
          </ol>
          {x.equipos.length > 30 && (
            <p className="mt-2 text-xs text-zinc-500">
              Ves los 30 que más traen. El resto, con filtros, en el <Link href={`/comparador/${x.p.comparador}`} className="text-yellow-400 hover:underline">comparador</Link>.
            </p>
          )}
        </section>

        <section className="mb-10 max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Seguí comparando</h2>
          <ul className="space-y-1.5">
            {otros.map(o => (
              <li key={o.p.slug}>
                <Link href={`/mejor/${o.p.slug}`} className="font-bold text-yellow-400 hover:underline">💲 Mejor {nombre(x)} hasta ${o.p.texto} →</Link>
              </li>
            ))}
            {cruzados.map(o => (
              <li key={o.p.slug}>
                <Link href={`/mejor/${o.p.slug}`} className="font-bold text-yellow-400 hover:underline">
                  {o.p.comparador === 'notebooks' ? '💻' : o.p.comparador === 'celulares' ? '📱' : '📺'} Mejor {nombre(o)} hasta ${o.p.texto} →
                </Link>
              </li>
            ))}
            {duelos.map(d => (
              <li key={d.duelo.slug}>
                <Link href={`/vs/${d.duelo.slug}`} className="font-bold text-yellow-400 hover:underline">⚔️ {d.a.modelo.nombre} vs {d.b.modelo.nombre} →</Link>
              </li>
            ))}
            <li>
              <Link href={`/comparador/${x.p.comparador}`} className="font-bold text-yellow-400 hover:underline">🔎 Comparador de {plural(x)} con filtros →</Link>
            </li>
          </ul>
        </section>

        <section className="max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-4">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {faqs.map(f => (
              <div key={f.q}>
                <h3 className="font-bold text-zinc-100 mb-1">{f.q}</h3>
                <p className="text-zinc-400 leading-relaxed [text-wrap:pretty]">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer brand="ofertas" />
    </main>
  )
}
