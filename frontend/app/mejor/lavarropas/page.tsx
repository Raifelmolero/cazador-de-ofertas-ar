// "Mejor lavarropas": guía de compra + ofertas del feed (lib/mejor-lavarropas.ts).
// Misma estructura que /mejor/heladeras-no-frost-inverter: respuesta corta arriba (la que citan Google y las IAs),
// tabla, lista, enlaces internos, FAQ y JSON-LD. Ruta estática: tiene prioridad sobre /mejor/[slug].
import Link from 'next/link'
import type { Metadata } from 'next'
import { tituloSeo, descripcionSeo } from '@/lib/seo'
import Footer from '@/components/Footer'
import { getLavarropas } from '@/lib/mejor-lavarropas'
import { conOficial } from '@/lib/links-oficiales'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const TELEGRAM_URL = 'https://t.me/cazadordeofertasar'
const URL_PAGINA = `${DEALS_URL}/mejor/lavarropas`

const pesos = (n: number) => `$${n.toLocaleString('es-AR')}`
const fechaAR = (iso: string) => iso.split('-').reverse().join('/')

const LAVARROPAS = getLavarropas()
const visibles = LAVARROPAS.slice(0, 12)
const fechas = LAVARROPAS.map(h => h.visto).filter((f): f is string => !!f).sort()
const actualizado = fechas.length ? fechaAR(fechas[fechas.length - 1]) : null
const masBarato = LAVARROPAS[0]
const ACTUALIZADO_ISO = '2026-11-30'
const TITULO = 'Mejor lavarropas: cuál comprar, cuántos kilos y precios de hoy'

const DESC = descripcionSeo(
  masBarato
    ? `Cómo elegir un lavarropas: kilos según tu hogar, carga frontal o superior, inverter y lavasecarropas. ${LAVARROPAS.length} modelos desde ${pesos(masBarato.precio)}, con la fecha en que vimos cada precio.`
    : 'Cómo elegir un lavarropas: kilos según tu hogar, carga frontal o superior, inverter y cómo detectar un descuento inflado.'
)

export const metadata: Metadata = {
  title: tituloSeo(`Mejor lavarropas (${new Date().getFullYear()}): cuál comprar`, [s => `${s} y precios`, s => s]),
  description: DESC,
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL_PAGINA },
  openGraph: { title: TITULO, description: DESC, url: URL_PAGINA, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const RESUMEN = `Para 1 o 2 personas alcanzan 5 a 6 kg; para una familia de 3 o 4, entre 8 y 10 kg; si lavás frazadas y acolchados seguido, 11 kg o más. Conviene que sea automático e inverter (consume menos luz y hace menos ruido); el semiautomático es el de menor precio pero hay que pasar la ropa a mano a la centrifugadora.${
  masBarato ? ` Hoy el modelo más barato del listado es ${masBarato.titulo}, a ${pesos(masBarato.precio)}${actualizado ? ` (visto el ${actualizado})` : ''}.` : ''
} Si comprás en Cyber Monday o justo después, ignorá el porcentaje anunciado: mirá el precio final y compará el mismo modelo entre vendedores.`

const KILOS = [
  { hogar: '1 a 2 personas', kilos: '5 a 6 kg', tipo: 'Carga frontal o superior, automático' },
  { hogar: '3 a 4 personas', kilos: '7 a 9 kg', tipo: 'Carga frontal inverter' },
  { hogar: '5 o más / frazadas seguido', kilos: '10 a 13 kg', tipo: 'Carga frontal inverter, o lavasecarropas' },
  { hogar: 'Poco espacio o presupuesto', kilos: '4 a 5 kg', tipo: 'Semiautomático o automático chico' },
]

const FAQS = [
  { q: '¿Cuántos kilos de lavarropas necesito?', a: 'Como regla práctica, 1,5 a 2 kg de capacidad por persona del hogar. Para una pareja alcanzan 5 o 6 kg; para una familia de 4, entre 8 y 10 kg. Si lavás seguido frazadas, acolchados o ropa de cama grande, sumá capacidad: un lavarropas muy justo trabaja siempre al límite y se desgasta más.' },
  { q: '¿Carga frontal o carga superior?', a: 'La frontal suele lavar mejor, usa menos agua y se puede apilar con un secarropas, pero necesita lugar para abrir la puerta. La superior ocupa menos de frente, permite agregar ropa a mitad del lavado y es más cómoda si tenés problemas de espalda; suele gastar más agua. Medí el espacio y la puerta de entrada antes de comprar.' },
  { q: '¿Vale la pena el motor inverter en un lavarropas?', a: 'El inverter regula la velocidad del motor en vez de prenderlo a pleno: consume menos energía, hace menos ruido y tiene menos desgaste mecánico. Cuesta algo más, pero se nota si lavás varias veces por semana. Podés calcular el consumo con la calculadora de consumo eléctrico del sitio.' },
  { q: '¿Qué diferencia hay entre automático y semiautomático?', a: 'En el automático cargás la ropa, elegís el programa y el equipo lava, enjuaga y centrifuga solo. El semiautomático tiene dos tambores: lavás en uno y pasás la ropa a mano a la centrifugadora. Es más barato, pero requiere estar pendiente.' },
  { q: '¿Conviene un lavasecarropas?', a: 'Si no tenés lugar para tender, sí: lava y seca en un mismo equipo. Pero seca menos kilos de los que lava (por ejemplo, lava 8 y seca 5), tarda más y consume más luz. Si tenés patio o terraza, un lavarropas común es más barato y más rápido.' },
  { q: '¿Cómo sé si el descuento de un lavarropas es real?', a: 'Anotá el precio final (no el porcentaje), compará el mismo modelo con otros vendedores y mirá el historial: si el «antes» tachado nunca se cobró, el porcentaje no significa nada. Por eso acá mostramos el precio que vimos y la fecha, sin porcentaje. Podés ver casos reales en la página de descuentos inflados.' },
  { q: '¿Cuándo conviene comprar un lavarropas?', a: 'Los eventos como Black Friday, Cyber Monday y Hot Sale traen cuotas sin interés y envío gratis, que a veces pesan más que el descuento. Fuera de eventos los precios se mueven poco: comprá cuando lo necesites y no esperes un porcentaje enorme. Fijate si el envío incluye la entrega en tu domicilio y recordá que la conexión de agua y desagote suele correr por tu cuenta.' },
  { q: '¿De dónde salen los precios?', a: `Del listado de ofertas que revisa el sitio en Mercado Libre Argentina${actualizado ? `; el más reciente es del ${actualizado}` : ''}. Cada ficha muestra la fecha en que vimos el precio. Pueden haber cambiado: confirmalo en Mercado Libre antes de comprar.` },
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITULO,
    inLanguage: 'es-AR',
    dateModified: ACTUALIZADO_ISO,
    mainEntityOfPage: URL_PAGINA,
    author: { '@type': 'Organization', name: 'Cazador de Ofertas AR', url: DEALS_URL },
    publisher: { '@type': 'Organization', name: 'Cazador de Ofertas AR', url: DEALS_URL },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
      { '@type': 'ListItem', position: 2, name: 'Mejores en oferta', item: `${DEALS_URL}/mejores` },
      { '@type': 'ListItem', position: 3, name: 'Lavarropas', item: URL_PAGINA },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: TITULO,
    itemListElement: visibles.map((h, i) => ({ '@type': 'ListItem', position: i + 1, name: h.titulo, url: h.url })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

export default function MejorLavarropasPage() {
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
            <Link href="/mejores" className="hover:text-yellow-400">Mejores en oferta</Link> <span aria-hidden="true">/</span>{' '}
            <span className="text-zinc-300">Lavarropas</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-4 [text-wrap:balance]">{TITULO}</h1>
          <p className="max-w-3xl text-zinc-400 leading-relaxed [text-wrap:pretty]">
            Cuántos kilos necesitás, si te conviene carga frontal o superior, qué aporta el inverter y cómo no caer en un descuento inflado. Más {visibles.length} modelos con su precio y la fecha en que lo vimos en Mercado Libre Argentina.
          </p>
          <p className="mt-3 text-sm text-zinc-500">Guía actualizada el {fechaAR(ACTUALIZADO_ISO)}.{actualizado ? ` Último precio visto: ${actualizado}.` : ''}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <section className="mb-8 rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-2">Respuesta rápida</h2>
          <p className="text-zinc-200 leading-relaxed [text-wrap:pretty]">{RESUMEN}</p>
        </section>

        <section className="mb-10 max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Cuántos kilos según tu hogar (orientativo)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-left text-zinc-400">
                  <th className="py-2 pr-4 font-semibold">Hogar</th>
                  <th className="py-2 pr-4 font-semibold">Capacidad</th>
                  <th className="py-2 font-semibold">Tipo recomendado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 text-zinc-200">
                {KILOS.map(l => (
                  <tr key={l.hogar}><td className="py-2 pr-4">{l.hogar}</td><td className="pr-4">{l.kilos}</td><td>{l.tipo}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-zinc-500">Sumá capacidad si lavás frazadas o ropa de cama seguido. Medí el hueco, la puerta de entrada y la conexión de agua y desagote antes de comprar.</p>
        </section>

        {visibles.length > 0 && (
          <section className="mb-10">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-1">Lavarropas en oferta hoy ({visibles.length})</h2>
            <p className="mb-3 text-xs text-zinc-500">Ordenadas de menor a mayor precio. Cada ficha dice cuándo vimos el precio; confirmalo en Mercado Libre antes de comprar.</p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 text-left text-zinc-400">
                    <th className="py-2 pr-4 font-semibold">Modelo</th>
                    <th className="py-2 pr-4 font-semibold">Tipo</th>
                    <th className="py-2 pr-4 font-semibold">Kilos</th>
                    <th className="py-2 font-semibold">Precio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900 text-zinc-200">
                  {visibles.map(h => (
                    <tr key={h.id}>
                      <td className="py-2 pr-4">
                        <a href={conOficial(h.url)} target="_blank" rel="noopener noreferrer sponsored" className="hover:text-yellow-400 line-clamp-2">{h.titulo}</a>
                      </td>
                      <td className="pr-4 whitespace-nowrap">{h.carga}{h.inverter ? ' · inverter' : ''}{h.secado ? ' · seca' : ''}</td>
                      <td className="pr-4 whitespace-nowrap">{h.kilos ? `${h.kilos} kg` : '—'}</td>
                      <td className="whitespace-nowrap font-bold text-yellow-400">{pesos(h.precio)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {visibles.slice(0, 6).map(h => (
                <li key={h.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-sm">
                  <a href={conOficial(h.url)} target="_blank" rel="noopener noreferrer sponsored" className="font-semibold text-zinc-100 hover:text-yellow-400 line-clamp-2">{h.titulo}</a>
                  <p className="text-xs text-zinc-400">{h.carga}{h.kilos ? ` · ${h.kilos} kg` : ''}{h.inverter ? ' · inverter' : ''}{h.secado ? ' · lava y seca' : ''}</p>
                  <p>
                    <strong className="text-yellow-400">{pesos(h.precio)}</strong>
                    {h.visto && <span className="ml-1 text-xs text-zinc-500">(visto el {fechaAR(h.visto)})</span>}
                  </p>
                  {h.minimoRegistrado && <p className="text-xs text-zinc-500">Bajó respecto de su precio habitual.</p>}
                  <a href={conOficial(h.url)} target="_blank" rel="noopener noreferrer sponsored" className="mt-2 inline-block text-xs font-bold text-black bg-yellow-400 hover:bg-yellow-300 px-3 py-1.5 rounded-full">Ver en Mercado Libre</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mb-10 max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Seguí mirando</h2>
          <ul className="space-y-1.5">
            <li><Link href="/mejores/black-friday-lavarropas" className="font-bold text-yellow-400 hover:underline">🧺 Lavarropas en oferta para Navidad →</Link></li>
            <li><Link href="/mejor/heladeras-no-frost-inverter" className="font-bold text-yellow-400 hover:underline">🧊 Mejor heladera no frost inverter →</Link></li>
            <li><Link href="/mejor/aires-acondicionados" className="font-bold text-yellow-400 hover:underline">❄️ Mejor aire acondicionado →</Link></li>
            <li><Link href="/descuentos-inflados" className="font-bold text-yellow-400 hover:underline">🚩 Descuentos inflados: cómo detectarlos →</Link></li>
            <li><Link href="/calculadora-consumo-electrico" className="font-bold text-yellow-400 hover:underline">⚡ Calculadora de consumo eléctrico →</Link></li>
            <li><Link href="/regalos-navidad" className="font-bold text-yellow-400 hover:underline">🎁 Regalos de Navidad →</Link></li>
          </ul>
        </section>

        <section className="max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-4">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {FAQS.map(f => (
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
