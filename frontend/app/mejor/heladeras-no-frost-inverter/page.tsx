// "Mejor heladera no frost inverter": guía de compra + ofertas del feed (lib/mejor-heladeras.ts).
// Misma estructura que /mejor/aires-acondicionados: respuesta corta arriba (la que citan Google y las IAs),
// tabla, lista, enlaces internos, FAQ y JSON-LD. Ruta estática: tiene prioridad sobre /mejor/[slug].
import Link from 'next/link'
import type { Metadata } from 'next'
import { tituloSeo, descripcionSeo } from '@/lib/seo'
import Footer from '@/components/Footer'
import { getHeladerasInverter } from '@/lib/mejor-heladeras'
import { conOficial } from '@/lib/links-oficiales'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const TELEGRAM_URL = 'https://t.me/cazadordeofertasar'
const URL_PAGINA = `${DEALS_URL}/mejor/heladeras-no-frost-inverter`

const pesos = (n: number) => `$${n.toLocaleString('es-AR')}`
const fechaAR = (iso: string) => iso.split('-').reverse().join('/')

const HELADERAS = getHeladerasInverter()
const visibles = HELADERAS.slice(0, 12)
const fechas = HELADERAS.map(h => h.visto).filter((f): f is string => !!f).sort()
const actualizado = fechas.length ? fechaAR(fechas[fechas.length - 1]) : null
const masBarata = HELADERAS[0]
const TOPE = 1200000
const HASTA_TOPE = HELADERAS.filter(h => h.precio <= TOPE)
const conLitros = HASTA_TOPE.filter(h => h.litros)
const masLitrosPorPeso = [...conLitros].sort((a, b) => a.precio / (a.litros as number) - b.precio / (b.litros as number))[0]
const masGrande = [...conLitros].sort((a, b) => (b.litros as number) - (a.litros as number))[0]
const porLitro = (h: { precio: number; litros: number | null }) => (h.litros ? pesos(Math.round(h.precio / h.litros)) : '—')
const corto = (t: string) => t.replace(/^Heladera\s+/i, '').replace(/\s+/g, ' ').trim()
const TITULO = 'Mejor heladera no frost inverter: cuál comprar y precios de hoy'

const DESC = descripcionSeo(
  masBarata
    ? `Qué heladera no frost inverter comprar: ${HELADERAS.length} modelos desde ${pesos(masBarata.precio)}${actualizado ? ` (precios vistos hasta el ${actualizado})` : ''}, litros según tu hogar y consumo.`
    : 'Cómo elegir una heladera no frost inverter: litros según tu hogar, tipo, consumo y cómo detectar un descuento inflado.'
)

export const metadata: Metadata = {
  title: tituloSeo(`Mejor heladera no frost inverter (${new Date().getFullYear()}): cuál comprar`, [s => `${s} y precios`, s => s]),
  description: DESC,
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL_PAGINA },
  openGraph: { title: TITULO, description: DESC, url: URL_PAGINA, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const RESUMEN_TOPE = masLitrosPorPeso
  ? `Con hasta ${pesos(TOPE)} hoy hay ${HASTA_TOPE.length} heladeras no frost inverter en el listado. La más barata es ${corto(masBarata.titulo)}, a ${pesos(masBarata.precio)}${masBarata.visto ? ` (visto el ${fechaAR(masBarata.visto)})` : ''}. La que más litros da por peso es ${corto(masLitrosPorPeso.titulo)}: ${masLitrosPorPeso.litros} L a ${pesos(masLitrosPorPeso.precio)} (${porLitro(masLitrosPorPeso)} por litro)${masGrande && masGrande.id !== masLitrosPorPeso.id ? `, y la más grande dentro del tope es ${corto(masGrande.titulo)} (${masGrande.litros} L, ${pesos(masGrande.precio)})` : ''}. `
  : ''

const RESUMEN = `${RESUMEN_TOPE}Para una pareja o una familia de 3 alcanzan 250 a 350 litros; para 4 o más, de 350 a 450 litros o una side by side. Conviene que sea no frost (no hay que descongelar) e inverter (gasta menos luz y hace menos ruido). En Navidad y verano desconfiá del porcentaje anunciado: mirá el precio final y comparalo entre vendedores. Los precios se mueven de un día para otro: confirmalo en Mercado Libre antes de comprar.`

const LITROS = [
  { hogar: '1 a 2 personas', litros: '150 a 250 L', tipo: 'Freezer arriba, no frost' },
  { hogar: '3 personas', litros: '250 a 350 L', tipo: 'Freezer arriba o top mount' },
  { hogar: '4 o 5 personas', litros: '350 a 450 L', tipo: 'Top mount o french door' },
  { hogar: '5 o más / mucho freezer', litros: '450 L o más', tipo: 'Side by side o multi door' },
]

const FAQS = [
  ...(masLitrosPorPeso
    ? [{
        q: '¿Qué heladera no frost inverter conviene comprar?',
        a: `Según el listado${actualizado ? ` (precios vistos hasta el ${actualizado})` : ''}: para 2 o 3 personas, las de 244 a 334 L son las más baratas; para 4 o más, buscá 350 L o más. Dentro del tope, la de mejor relación litros/precio es ${corto(masLitrosPorPeso.titulo)} (${masLitrosPorPeso.litros} L, ${pesos(masLitrosPorPeso.precio)}). Antes de pagar, medí el hueco y la puerta de entrada, y comprobá el precio final y las cuotas en Mercado Libre.`,
      }]
    : []),
  { q: '¿Cuántos litros necesito en una heladera?', a: 'Como regla práctica, unos 100 a 120 litros por persona más un margen si comprás por mes o usás mucho freezer. Una pareja anda bien con 250 L; una familia de 4, con 350 a 450 L. Una heladera muy grande para pocas personas gasta luz de más.' },
  { q: '¿Qué significa no frost?', a: 'Que el freezer y la heladera se enfrían con aire circulando, así que no se forma hielo y no hay que descongelarla. Es la tecnología estándar hoy en las heladeras medianas y grandes.' },
  { q: '¿Vale la pena el inverter en una heladera?', a: 'El inverter regula la velocidad del compresor en lugar de prenderlo y apagarlo: consume menos, mantiene la temperatura más estable y suena menos. Suele costar algo más, pero se recupera en la factura de luz porque la heladera funciona las 24 horas. Podés hacer la cuenta con la calculadora de consumo eléctrico del sitio.' },
  { q: '¿Freezer arriba, side by side o french door?', a: 'El freezer arriba (top mount) es el más económico y aprovecha bien el espacio. La side by side tiene freezer y heladera lado a lado: es cómoda pero necesita más ancho y suele consumir más. La french door tiene dos puertas arriba y cajón de freezer abajo: la fruta y la verdura quedan a la altura de los ojos. Medí la puerta de entrada y el hueco antes de comprar.' },
  { q: '¿Cómo detecto un descuento inflado en Black Friday?', a: 'Comparás el precio final del mismo modelo en varios vendedores y mirás el historial: si el «antes» tachado nunca se cobró, el porcentaje no significa nada. Por eso acá mostramos el precio de hoy y la fecha en que lo vimos, sin porcentaje. Podés ver casos reales en la página de descuentos inflados.' },
  { q: '¿Cuándo conviene comprar una heladera?', a: 'Los eventos como Black Friday, Cyber Monday y Hot Sale suelen traer cuotas sin interés y envío gratis, que a veces pesan más que el descuento. Fuera de eventos, los precios se mueven poco: preferí comprar cuando la necesites y no esperar un porcentaje enorme.' },
  { q: '¿De dónde salen los precios?', a: `Del listado de ofertas que revisa el sitio en Mercado Libre Argentina${actualizado ? `; el más reciente es del ${actualizado}` : ''}. Cada ficha muestra la fecha en que vimos el precio. Pueden haber cambiado: confirmalo en Mercado Libre antes de comprar.` },
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
      { '@type': 'ListItem', position: 2, name: 'Mejores en oferta', item: `${DEALS_URL}/mejores` },
      { '@type': 'ListItem', position: 3, name: 'Heladeras no frost inverter', item: URL_PAGINA },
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

export default function MejorHeladerasPage() {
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
            <span className="text-zinc-300">Heladeras no frost inverter</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-4 [text-wrap:balance]">{TITULO}</h1>
          <p className="max-w-3xl text-zinc-400 leading-relaxed [text-wrap:pretty]">
            Cuántos litros necesitás, qué tipo de heladera te conviene, cuánto consume el inverter y cómo no caer en un descuento inflado. Más {visibles.length} modelos con su precio y la fecha en que lo vimos en Mercado Libre Argentina.
          </p>
          {actualizado && <p className="mt-3 text-sm text-zinc-500">Actualizado: {actualizado}.</p>}
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <section className="mb-8 rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-2">Respuesta rápida</h2>
          <p className="text-zinc-200 leading-relaxed [text-wrap:pretty]">{RESUMEN}</p>
        </section>

        <section className="mb-10 max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Cuántos litros según tu hogar (orientativo)</h2>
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
                {LITROS.map(l => (
                  <tr key={l.hogar}><td className="py-2 pr-4">{l.hogar}</td><td className="pr-4">{l.litros}</td><td>{l.tipo}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-zinc-500">Sumá capacidad si comprás por mes o usás mucho el freezer. Medí el hueco y la puerta de entrada antes de comprar.</p>
        </section>

        {visibles.length > 0 && (
          <section className="mb-10">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-1">Heladeras no frost inverter hoy ({visibles.length})</h2>
            <p className="mb-3 text-xs text-zinc-500">Ordenadas de menor a mayor precio; «Por litro» es el precio dividido los litros. Cada ficha dice cuándo vimos el precio; confirmalo en Mercado Libre antes de comprar.</p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 text-left text-zinc-400">
                    <th className="py-2 pr-4 font-semibold">Modelo</th>
                    <th className="py-2 pr-4 font-semibold">Tipo</th>
                    <th className="py-2 pr-4 font-semibold">Litros</th>
                    <th className="py-2 pr-4 font-semibold">Precio</th>
                    <th className="py-2 font-semibold">Por litro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900 text-zinc-200">
                  {visibles.map(h => (
                    <tr key={h.id}>
                      <td className="py-2 pr-4">
                        <a href={conOficial(h.url)} target="_blank" rel="noopener noreferrer sponsored" className="hover:text-yellow-400 line-clamp-2">{h.titulo}</a>
                      </td>
                      <td className="pr-4 whitespace-nowrap">{h.tipo}</td>
                      <td className="pr-4 whitespace-nowrap">{h.litros ? `${h.litros} L` : '—'}</td>
                      <td className="pr-4 whitespace-nowrap font-bold text-yellow-400">{pesos(h.precio)}</td>
                      <td className="whitespace-nowrap text-zinc-400">{porLitro(h)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {visibles.slice(0, 6).map(h => (
                <li key={h.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-sm">
                  <a href={conOficial(h.url)} target="_blank" rel="noopener noreferrer sponsored" className="font-semibold text-zinc-100 hover:text-yellow-400 line-clamp-2">{h.titulo}</a>
                  <p className="text-xs text-zinc-400">{h.tipo}{h.litros ? ` · ${h.litros} L` : ''}</p>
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
            <li><Link href="/mejor/lavarropas" className="font-bold text-yellow-400 hover:underline">🧺 Mejor lavarropas →</Link></li>
            <li><Link href="/guias/mejor-aire-acondicionado-2026" className="font-bold text-yellow-400 hover:underline">❄️ Qué aire acondicionado comprar →</Link></li>
            <li><Link href="/mejores/black-friday-heladeras" className="font-bold text-yellow-400 hover:underline">🧊 Heladeras en oferta para Navidad →</Link></li>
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
