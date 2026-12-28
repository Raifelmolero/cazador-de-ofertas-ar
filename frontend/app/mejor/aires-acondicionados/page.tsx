// "Mejor aire acondicionado": guía de compra + ofertas verificadas (lib/mejor-aires.ts).
// Misma estructura que /mejor/[slug]: respuesta corta arriba (la que citan Google y las IAs),
// lista, enlaces internos, FAQ y JSON-LD. Esta ruta estática tiene prioridad sobre [slug].
import Link from 'next/link'
import type { Metadata } from 'next'
import { tituloSeo, descripcionSeo } from '@/lib/seo'
import Footer from '@/components/Footer'
import AvisoBFRubro from '@/components/AvisoBFRubro'
import { AIRES_HOY, getAiresSinInstalar, desdeSinInstalar } from '@/lib/mejor-aires'
import { conOficial } from '@/lib/links-oficiales'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const TELEGRAM_URL = 'https://t.me/cazadordeofertasar'
const URL_PAGINA = `${DEALS_URL}/mejor/aires-acondicionados`

const pesos = (n: number) => `$${n.toLocaleString('es-AR')}`
const fechaAR = (iso: string) => iso.split('-').reverse().join('/')
const ACTUALIZADO_ISO = '2026-12-10'
const actualizadoPagina = fechaAR(ACTUALIZADO_ISO)
const masBarato = AIRES_HOY.reduce((a, b) => (b.precio < a.precio ? b : a))
// Portátiles, de ventana y climatizadores: precios del feed/seguimiento del repo, vistos en los últimos 7 días.
const SIN_INSTALAR = getAiresSinInstalar()
const DESDE = desdeSinInstalar(SIN_INSTALAR)
const portatilODeVentana = [DESDE['Portátil'], DESDE['De ventana']]
  .filter((a): a is NonNullable<typeof a> => a !== null)
  .sort((a, b) => a.precio - b.precio)[0]
const TITULO = 'Mejor aire acondicionado split inverter: cuál comprar y ofertas de hoy'

const DESC = descripcionSeo(
  `Aire acondicionado split inverter: cuántas frigorías según los m², inverter vs on/off y consumo. Splits desde ${pesos(masBarato.precio)} (${fechaAR(masBarato.verificado)}).`
)

export const metadata: Metadata = {
  title: tituloSeo(`Mejor aire acondicionado split inverter (${new Date().getFullYear()})`, [s => `${s}: ofertas`, s => s]),
  description: DESC,
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL_PAGINA },
  openGraph: { title: TITULO, description: DESC, url: URL_PAGINA, type: 'article', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const RESUMEN = `Para un ambiente de hasta unos 20 m² alcanza un split de 2.500 a 3.000 frigorías; para 30 m², cerca de 4.500. El split de menor precio que verificamos es ${masBarato.titulo}, a ${pesos(masBarato.precio)} (visto el ${fechaAR(masBarato.verificado)}). Conviene que sea inverter: gasta menos luz que uno on/off y mantiene la temperatura más estable.${portatilODeVentana ? ` Si no podés instalar un split (alquilás o no hay lugar para la unidad exterior), un aire ${portatilODeVentana.tipo === 'Portátil' ? 'portátil' : 'de ventana'} arranca en ${pesos(portatilODeVentana.precio)} (visto el ${fechaAR(portatilODeVentana.visto)}), aunque gasta más y hace más ruido.` : ''} Ignorá el porcentaje anunciado: mirá el precio final y compará el mismo modelo entre vendedores. Cada precio lleva la fecha en que lo vimos y puede haber cambiado.`

const FAQS = [
  { q: '¿Cuántas frigorías necesito según los m²?', a: 'Como regla práctica, unas 100 a 150 frigorías por m², según cuánto sol recibe el ambiente, la altura del techo, cuántas personas lo usan y si hay cocina o equipos que dan calor. Orientativamente: hasta 15 m², 2.000 a 2.500 frigorías; hasta 20 m², 2.500 a 3.000; hasta 30 m², cerca de 4.500; más grande, 6.000 o más. Si dudás, es mejor pasarse un poco que quedarse corto: uno justo trabaja al máximo todo el día.' },
  { q: '¿Inverter o on/off?', a: 'El inverter regula la potencia del compresor en vez de prenderse y apagarse: consume menos, mantiene una temperatura más pareja y hace menos ruido. Cuesta más al comprarlo, pero se recupera con la factura de luz si lo usás muchas horas. El on/off es más barato y sirve para un uso ocasional.' },
  { q: '¿Cuánto consume un aire acondicionado?', a: 'Depende de la potencia (en watts) y de las horas de uso. Mirá la etiqueta de eficiencia (A o A++ es mejor) y calculá: potencia en kW × horas × precio del kWh. Podés hacer la cuenta con la calculadora de consumo eléctrico del sitio. El inverter suele gastar menos que el on/off de igual capacidad.' },
  { q: '¿Frío solo o frío/calor?', a: 'El frío/calor (bomba de calor) cuesta algo más pero te sirve también en invierno y suele ser más eficiente que una estufa eléctrica. Si vivís donde casi no hace frío, el de solo frío alcanza.' },
  { q: '¿Cuándo conviene comprar un aire acondicionado?', a: 'Antes de que arranque el calor fuerte: en diciembre todavía hay stock y turnos de instalación, que en enero se demoran semanas. En plena ola de calor los precios y los turnos empeoran. Pedí siempre la instalación aparte: no suele estar incluida.' },
  { q: '¿Aire portátil, de ventana o split?', a: 'El split inverter es el más eficiente y silencioso, pero necesita instalación profesional y lugar para la unidad exterior. El de ventana va en un hueco de la pared o de la ventana, se instala más fácil y enfría bien, pero hace más ruido y casi siempre es solo frío. El portátil no necesita instalación (saca el aire caliente con una manguera por la ventana), sirve si alquilás o lo querés mover, pero es el que más consume y más ruido hace por frigoría. Para usarlo muchas horas por día, conviene el split.' },
  { q: '¿Un climatizador evaporativo reemplaza a un aire acondicionado?', a: 'No. El climatizador evaporativo refresca soplando aire a través de agua: baja unos grados y funciona mejor en clima seco, pero en días húmedos (como en Buenos Aires o el Litoral) rinde poco y suma humedad. Consume mucho menos que un aire y no necesita instalación, así que sirve como complemento barato para un ambiente chico, no para enfriar un living en una ola de calor.' },
  { q: '¿Cómo sé si el descuento de un aire es real?', a: 'Tres pasos: 1) anotá el precio final, no el porcentaje; 2) buscá el historial del modelo para ver cuánto costó antes del evento; 3) compará el mismo modelo con otros vendedores. En el sitio publicamos casos reales en la página de descuentos inflados. Un ejemplo: el 13/10 un Philco inverter 3750 W anunciaba un súper descuento sobre $1.499.999, pero ya había estado a $667.399 el 2 de agosto, así que el «antes» no reflejaba un precio que se hubiera cobrado en las semanas previas.' },
  { q: '¿Por qué no muestran el porcentaje de descuento?', a: 'Porque en varios aires el precio "antes" que muestra la publicación está inflado. Preferimos mostrar el precio real de hoy y compararlo entre vendedores. Los precios cambian todos los días: confirmalo en Mercado Libre antes de comprar.' },
  { q: '¿Qué es un precio relámpago y cómo no caer?', a: 'Es una baja que dura un día o menos y después vuelve al valor normal. Caso real: un aire Hitachi inverter de 6400 W se vio a $849.999 el 5/12 y al día siguiente estaba otra vez en $1.514.460. Por eso mostramos el día en que vimos cada precio y no lo damos por vigente. Si ves una rebaja enorme, no esperes: confirmá el precio en la publicación, comprá solo si llegás a tiempo y fijate en las reseñas recientes del vendedor.' },
  { q: '¿De dónde salen los precios?', a: `Los de los split los tomamos de Mercado Libre Argentina y cada aire indica su fecha. Los de portátiles, de ventana y climatizadores salen del seguimiento diario del sitio y cada uno muestra el día en que lo vimos. Pueden haber cambiado desde entonces.` },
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
      { '@type': 'ListItem', position: 3, name: 'Aires acondicionados', item: URL_PAGINA },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: TITULO,
    itemListElement: [...AIRES_HOY, ...SIN_INSTALAR].map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.titulo, url: a.url })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

export default function MejorAiresPage() {
  const ordenados = [...AIRES_HOY].sort((a, b) => a.precio - b.precio)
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

      {/* Black Friday 27/11: link a la landing del rubro (lib/bf-enlaces.ts), se apaga tras el 30/11 */}
      <AvisoBFRubro ruta="/mejor/aires-acondicionados" />

      <section className="border-b border-zinc-900 px-4 py-8 sm:py-10">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Ruta" className="text-xs text-zinc-500 mb-3">
            <a href={DEALS_URL} className="hover:text-yellow-400">Ofertas de hoy</a> <span aria-hidden="true">/</span>{' '}
            <Link href="/mejores" className="hover:text-yellow-400">Mejores en oferta</Link> <span aria-hidden="true">/</span>{' '}
            <span className="text-zinc-300">Aires acondicionados</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-4 [text-wrap:balance]">{TITULO}</h1>
          <p className="max-w-3xl text-zinc-400 leading-relaxed [text-wrap:pretty]">
            Cuántas frigorías necesitás, si te conviene inverter, cuánto consumen y cuándo comprar. Más {AIRES_HOY.length} aires en oferta en Mercado Libre Argentina, con la fecha en que vimos cada precio.
          </p>
          <p className="mt-3 text-sm text-zinc-500">Guía actualizada el {actualizadoPagina}.</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <section className="mb-8 rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-2">Respuesta rápida</h2>
          <a href={conOficial(masBarato.url)} target="_blank" rel="noopener noreferrer sponsored" data-seccion="mejor_aires_arriba" className="mb-3 flex min-h-12 items-center justify-center rounded-xl bg-yellow-400 px-4 py-3 text-center font-black text-black hover:bg-yellow-300">
            Ver en Mercado Libre · {pesos(masBarato.precio)}
          </a>
          <p className="text-zinc-200 leading-relaxed [text-wrap:pretty]">{RESUMEN}</p>
        </section>

        <section className="mb-10 max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Frigorías según los m² (orientativo)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-left text-zinc-400">
                  <th className="py-2 pr-4 font-semibold">Ambiente</th>
                  <th className="py-2 font-semibold">Frigorías</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 text-zinc-200">
                <tr><td className="py-2 pr-4">Hasta 15 m²</td><td>2.000 a 2.500</td></tr>
                <tr><td className="py-2 pr-4">Hasta 20 m²</td><td>2.500 a 3.000</td></tr>
                <tr><td className="py-2 pr-4">Hasta 30 m²</td><td>unas 4.500</td></tr>
                <tr><td className="py-2 pr-4">Más de 30 m²</td><td>6.000 o más</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-zinc-500">Sumá capacidad si el ambiente recibe mucho sol, tiene techo alto o hay mucha gente o equipos prendidos.</p>
        </section>

        <section className="mb-10 max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Cómo no caer en un descuento inflado al comprar un aire</h2>
          <p className="mb-3 text-zinc-300 leading-relaxed [text-wrap:pretty]">
            En aires el porcentaje que ves en la publicación casi siempre se calcula sobre un «antes» alto. Lo que importa es el precio final y cuánto costó el mismo modelo en las semanas previas.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-left text-zinc-400">
                  <th className="py-2 pr-4 font-semibold">Qué mirar</th>
                  <th className="py-2 font-semibold">Cómo comprobarlo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 text-zinc-200">
                <tr><td className="py-2 pr-4">Precio final</td><td>El que pagás con envío y cuotas, no el porcentaje anunciado.</td></tr>
                <tr><td className="py-2 pr-4">Precio de referencia</td><td>Si hoy está cerca de su precio habitual, es buena señal; si está muy arriba, no es un piso.</td></tr>
                <tr><td className="py-2 pr-4">Mismo modelo, otro vendedor</td><td>Con el código del modelo (por ejemplo, 2580F) y no con la marca; a veces hay 20 % de diferencia.</td></tr>
                <tr><td className="py-2 pr-4">Instalación</td><td>Se paga aparte: pedí presupuesto antes de decidir.</td></tr>
                <tr><td className="py-2 pr-4">Frigorías</td><td>Que alcance para tus m² (tabla de arriba); un aire corto trabaja al máximo todo el día.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed [text-wrap:pretty]">
            Caso real de nuestro registro: el 13/10 un Philco inverter 3750 W figuraba con un súper descuento sobre $1.499.999; el 2 de agosto había estado a $667.399. Más ejemplos en{' '}
            <Link href="/descuentos-inflados" className="font-bold text-yellow-400 hover:underline">descuentos inflados</Link>.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-1">Aires en oferta hoy ({ordenados.length})</h2>
          <p className="mb-3 text-xs text-zinc-500">Ordenados de menor a mayor precio. Cada uno muestra el día en que lo verificamos; la capacidad es la que dice cada publicación.</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {ordenados.map(a => (
              <li key={a.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-sm">
                <a href={conOficial(a.url)} target="_blank" rel="noopener noreferrer sponsored" className="font-semibold text-zinc-100 hover:text-yellow-400 line-clamp-2">
                  {a.titulo}
                </a>
                <p className="text-xs text-zinc-400">{a.capacidad}</p>
                <p>
                  <strong className="text-yellow-400">{pesos(a.precio)}</strong>
                  <span className="ml-1 text-xs text-zinc-500">(visto el {fechaAR(a.verificado)})</span>
                </p>
                {a.nota && <p className="text-xs text-zinc-500">{a.nota}</p>}
              </li>
            ))}
          </ul>
        </section>

        {SIN_INSTALAR.length > 0 && (
          <section className="mb-10">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-2">¿No podés instalar un split? Portátil, de ventana o climatizador</h2>
            <p className="mb-3 max-w-3xl text-zinc-300 leading-relaxed [text-wrap:pretty]">
              Si alquilás o no hay lugar para la unidad exterior, hay tres alternativas sin instalador. Ninguna rinde como un split inverter: elegí según cuántas horas lo vas a usar.
            </p>
            <div className="mb-4 max-w-3xl overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 text-left text-zinc-400">
                    <th className="py-2 pr-4 font-semibold">Tipo</th>
                    <th className="py-2 pr-4 font-semibold">Instalación</th>
                    <th className="py-2 pr-4 font-semibold">Enfría</th>
                    <th className="py-2 font-semibold">Desde</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900 text-zinc-200">
                  <tr><td className="py-2 pr-4">Split inverter</td><td className="pr-4">Profesional (aparte)</td><td className="pr-4">Muy bien, el que menos gasta</td><td>{pesos(masBarato.precio)} <span className="text-xs text-zinc-500">({fechaAR(masBarato.verificado)})</span></td></tr>
                  <tr><td className="py-2 pr-4">De ventana</td><td className="pr-4">Hueco en pared o ventana</td><td className="pr-4">Bien, más ruidoso</td><td>{DESDE['De ventana'] ? <>{pesos(DESDE['De ventana'].precio)} <span className="text-xs text-zinc-500">({fechaAR(DESDE['De ventana'].visto)})</span></> : '—'}</td></tr>
                  <tr><td className="py-2 pr-4">Portátil</td><td className="pr-4">Ninguna (manguera a la ventana)</td><td className="pr-4">Regular, gasta más</td><td>{DESDE['Portátil'] ? <>{pesos(DESDE['Portátil'].precio)} <span className="text-xs text-zinc-500">({fechaAR(DESDE['Portátil'].visto)})</span></> : '—'}</td></tr>
                  <tr><td className="py-2 pr-4">Climatizador evaporativo</td><td className="pr-4">Ninguna (se carga agua)</td><td className="pr-4">Refresca unos grados, mejor en clima seco</td><td>{DESDE['Climatizador evaporativo'] ? <>{pesos(DESDE['Climatizador evaporativo'].precio)} <span className="text-xs text-zinc-500">({fechaAR(DESDE['Climatizador evaporativo'].visto)})</span></> : '—'}</td></tr>
                </tbody>
              </table>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {SIN_INSTALAR.map(a => (
                <li key={a.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{a.tipo}</p>
                  <a href={conOficial(a.url)} target="_blank" rel="noopener noreferrer sponsored" data-seccion="mejor_aires_sin_instalar" className="font-semibold text-zinc-100 hover:text-yellow-400 line-clamp-2">
                    {a.titulo}
                  </a>
                  <p>
                    <strong className="text-yellow-400">{pesos(a.precio)}</strong>
                    <span className="ml-1 text-xs text-zinc-500">(visto el {fechaAR(a.visto)})</span>
                  </p>
                  <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                    <a href={conOficial(a.url)} target="_blank" rel="noopener noreferrer sponsored" data-seccion="mejor_aires_sin_instalar_boton" className="font-bold text-black bg-yellow-400 hover:bg-yellow-300 px-2.5 py-1 rounded-full">
                      Ver en Mercado Libre
                    </a>
                    {a.slug && (
                      <Link href={`/precio/${a.slug}`} className="self-center font-semibold text-yellow-400 hover:underline">Historial de precio</Link>
                    )}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-zinc-500">Precio que vimos ese día; confirmalo en Mercado Libre antes de comprar.</p>
          </section>
        )}

        <section className="mb-10 max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Seguí mirando</h2>
          <ul className="space-y-1.5">
            <li>
              <Link href="/mejores/mejores-aires-acondicionados" className="font-bold text-yellow-400 hover:underline">❄️ Comparativa de aires con precio y historial de precios →</Link>
            </li>
            <li>
              <Link href="/mejores/black-friday-aires-acondicionados" className="font-bold text-yellow-400 hover:underline">🛒 Los aires que elegimos, con precio →</Link>
            </li>
            <li>
              <Link href="/descuentos-inflados" className="font-bold text-yellow-400 hover:underline">🚩 Descuentos inflados: cómo detectarlos →</Link>
            </li>
            <li>
              <Link href="/calculadora-consumo-electrico" className="font-bold text-yellow-400 hover:underline">⚡ Calculadora de consumo eléctrico →</Link>
            </li>
            <li>
              <Link href="/mejor/heladeras-no-frost-inverter" className="font-bold text-yellow-400 hover:underline">🧊 Heladeras no frost inverter para el verano →</Link>
            </li>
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
