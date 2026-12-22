// Landing de Navidad (25/12) y Reyes (6/1) en Argentina. Regalos en oferta HOY
// por rango de precio y por destinatario, cuenta regresiva, aviso de que los
// precios de hoy no son los de diciembre, cómo detectar descuentos inflados y
// links a Black Friday, Cyber Monday, nichos y comparativas.
//
// Nada inventado: los productos salen de la comparativa /mejores/regalos-de-navidad
// más categorías regalables (juguetes, gamer, perfumes, electro de cocina,
// herramientas, bicicletas); el destinatario se deriva de la categoría.
// Sin JSON-LD de Event: Navidad no es un evento con organizador.
import Link from 'next/link'
import type { Metadata } from 'next'
import { tituloSeo, descripcionSeo, urlInternaPrecio } from '@/lib/seo'
import Footer from '@/components/Footer'
import VidrieraTecno from '@/components/VidrieraTecno'
import { ATAJOS_BUSCADO, loMasBuscado } from '@/lib/lomasbuscado'
import LoMasVendido from '@/components/LoMasVendido'
import EnlacesVerano from '@/components/EnlacesVerano'
import LastUpdated from '@/components/LastUpdated'
import ExtensionCTA from '@/components/ExtensionCTA'
import OfertaCard, { type OfertaLight } from '@/components/OfertaCard'
import { getScrapedAt, type ProductWithMargins } from '@/lib/productos'
import { getComparativa, productosDe } from '@/lib/comparativas'
import { getCategoria, ofertasDeCategoria } from '@/lib/categorias'
import { BLACK_FRIDAY, modoBF } from '@/lib/cybermonday'
import { FAQ_ENVIO_NAVIDAD } from '@/lib/navidad-post-bf'
import { bloquesTicketAlto, NOTEBOOK_CARA_DESDE } from '@/lib/regalos-ticket-alto'
import RegalosTicketAlto from '@/components/RegalosTicketAlto'
import CuponNintendo from '@/components/CuponNintendo'
import { getEstudio } from '@/lib/estudio'
import { getInfladas } from '@/lib/infladas'
import { slugPorId, slugsSeguidos } from '@/lib/seguimiento'
import { esMarcaExcluida, porGanancia } from '@/lib/prioridades'
import { diasDesde, tramoEdad } from '@/lib/frescura'
import { GUIAS_DICIEMBRE_2026 } from '@/lib/guias-diciembre-2026'
import { GUIAS_DIC_0912 } from '@/lib/guias-dic-0912'
import { GUIAS_NAVIDAD_1313 } from '@/lib/guias-navidad-1313'
import { GUIAS_REGALOS_1219 } from '@/lib/guias-regalos-1219'
import { gruposDecoracion } from '@/lib/decoracion-navidad'
import { fichasPublicables, MIN_FICHAS_RALLY, ralliesNoTerminados, ralliesVigentes, ventanaRally } from '@/lib/rallies-navidad'
import VentanaRally from '@/components/VentanaRally'
import CtaAncla from '@/components/CtaAncla'
import CtaFijoML from '@/components/CtaFijoML'
import PuentesNavidad from '@/components/PuentesNavidad'
import RegalosPorPrecio from '@/components/RegalosPorPrecio'
import RallyNavidad from '@/components/RallyNavidad'
import { elegirAncla } from '@/lib/ancla-oferta'
import { busquedaML } from '@/lib/afiliado'
import { BOTON_ML } from '@/components/PartesTarjeta'
import { X_URL } from '@/lib/marca'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const URL = `${DEALS_URL}/regalos-navidad`
const TELEGRAM_URL = 'https://t.me/cazadordeofertasar'
const WHATSAPP_URL = 'https://whatsapp.com/channel/0029Vb9CICi7DAWspd4ius2Z'
const AÑO = 2026
const NAVIDAD = '2026-12-25'
/** Reyes Magos: 6 de enero del año siguiente. */
const REYES = '2027-01-06'
const POR_RANGO = 8
const POR_DESTINATARIO = 4

const RANGOS = [
  { id: 'hasta-50000', titulo: 'Hasta $50.000', min: 0, max: 50000 },
  { id: '50000-a-150000', titulo: 'De $50.000 a $150.000', min: 50000, max: 150000 },
  { id: 'mas-de-150000', titulo: 'Más de $150.000', min: 150000, max: Infinity },
] as const

/** Destinatario derivado de la categoría del producto (sin adivinar por título). */
// 28/11: para él, para ella, tech y verano (ticket-alto.md «Regalos de Navidad»). Las anclas (#para-el…)
// las usa el buscador de regalos de la home (/hoy); no cambiar los id sin cambiar app/hoy/page.tsx.
// Chicos sin bicicletas: esa categoría trae e-bikes de adulto (van en «Para él»).
// 30/11: colchones en «Para la casa» (comisión 15 %); las hidrolavadoras ya entran por herramientas-electricas.
const DESTINATARIOS: { id: string; titulo: string; emoji: string; categorias: string[] }[] = [
  { id: 'para-el', titulo: 'Para él', emoji: '🧔', categorias: ['herramientas-electricas', 'parrillas', 'bicicletas'] },
  { id: 'para-ella', titulo: 'Para ella', emoji: '💐', categorias: ['perfumes', 'aspiradoras'] },
  { id: 'para-chicos', titulo: 'Para chicos', emoji: '🧸', categorias: ['bebes-y-jugueteria'] },
  { id: 'para-tech', titulo: 'Tech', emoji: '💻', categorias: ['notebooks', 'celulares', 'monitores'] },
  { id: 'para-gamers', titulo: 'Para gamers', emoji: '🎮', categorias: ['gamer'] },
  { id: 'para-verano', titulo: 'Para el verano', emoji: '☀️', categorias: ['piletas', 'muebles-de-jardin', 'ventiladores'] },
  { id: 'para-la-casa', titulo: 'Para la casa', emoji: '🏠', categorias: ['colchones', 'electro-de-cocina', 'freidoras-de-aire'] },
]

const LINKS_RUBROS = [
  { href: '/bebes-y-jugueteria', nombre: 'Bebés y juguetería' },
  { href: '/gamer', nombre: 'Gamer' },
  { href: '/tecno', nombre: 'Tecno' },
  { href: '/herramientas', nombre: 'Herramientas' },
  { href: '/pequenos-electrodomesticos', nombre: 'Pequeños electrodomésticos' },
  { href: '/hogar', nombre: 'Hogar' },
  { href: '/categoria/perfumes', nombre: 'Perfumes' },
  { href: '/categoria/bicicletas', nombre: 'Bicicletas' },
  { href: '/categoria/colchones', nombre: 'Colchones' },
  { href: '/categoria/herramientas-electricas', nombre: 'Herramientas eléctricas' },
]

const COMPARATIVAS_REL = [
  'regalos-de-navidad',
  'mejores-notebooks',
  'mejores-celulares-gama-alta',
  'mejores-tv-55-65-pulgadas',
  'mejores-colchones',
  'mejores-hidrolavadoras',
  'mejores-bicicletas',
  'mejores-perfumes',
  'mejores-monitores-gamer',
  'mejores-freidoras-de-aire',
  'mejores-taladros',
  'mejores-auriculares',
  'bicicletas-electricas',
  'monopatines-electricos',
]

const TITULO = `Regalos de Navidad ${AÑO} por presupuesto`
const DESCRIPCION = `Regalos de Navidad ${AÑO} en Mercado Libre: qué regalar por presupuesto, con el precio de hoy. Para él, ella y chicos: colchones, bicicletas, celulares y más.`

export const metadata: Metadata = {
  title: tituloSeo(TITULO, [t => `${t} — Cazador de Ofertas AR`, t => t]),
  description: descripcionSeo(DESCRIPCION),
  keywords: [
    `regalos de navidad ${AÑO}`,
    'regalos para navidad',
    'ofertas regalos navidad',
    'regalos navidad mercado libre',
    'árbol de navidad oferta',
    'combo árbol navidad luces',
    'regalos de reyes',
    'ofertas navidad argentina',
    'regalos para chicos navidad',
  ],
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: DESCRIPCION, url: URL, type: 'website', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const fechaAR = (iso: string) => iso.split('-').reverse().join('/')
const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`

/** Días hasta una fecha (hora argentina; el sitio se rebuildea 3×/día). */
function diasHasta(fecha: string, ahora = new Date()): number {
  return Math.ceil((new Date(`${fecha}T00:00:00-03:00`).getTime() - ahora.getTime()) / 86_400_000)
}

export default function RegalosNavidadPage() {
  const scrapedAt = getScrapedAt().toISOString()
  const estudio = getEstudio()
  const infladas = getInfladas()
  const historial = slugPorId()
  const dias = diasHasta(NAVIDAD)
  const diasReyes = diasHasta(REYES)

  const comp = getComparativa('regalos-de-navidad')
  const deCategoria = new Map<string, string>() // id_ml → slug de categoría
  const porCategoria = DESTINATARIOS.flatMap(d => d.categorias).flatMap(s => {
    const c = getCategoria(s)
    const ofertas = c ? ofertasDeCategoria(c) : []
    for (const o of ofertas) if (!deCategoria.has(o.id_ml)) deCategoria.set(o.id_ml, s)
    return ofertas
  })
  const vistos = new Set<string>()
  // Sin HP/OMEN/Victus/Omnibook, BGH, Vivobook ni Likon (esMarcaExcluida: «1 hp» de una bomba no es la marca).
  // Plan 10M #5: por ganancia esperada (precio × tasa), no por el orden de llegada de cada categoría.
  // Los precios de la última semana siguen primero (sort estable: adentro de cada tramo manda la ganancia).
  const tramo = (p: ProductWithMargins) => tramoEdad(diasDesde(p.precio_visto))
  const notebookCara = (p: ProductWithMargins) => /notebook/i.test(p.titulo) && p.precio_actual >= NOTEBOOK_CARA_DESDE
  const regalos: ProductWithMargins[] = porGanancia(
    [...(comp ? productosDe(comp) : []), ...porCategoria].filter(p =>
      vistos.has(p.id_ml) || esMarcaExcluida(p.titulo) ? false : (vistos.add(p.id_ml), true),
    ),
  )
    // 9/12: notebooks de 9 millones o más al final (primero las de regalo, menos de 3 millones); sort estable.
    .sort((a, b) => tramo(a) - tramo(b) || Number(notebookCara(a)) - Number(notebookCara(b)))
  const light = (o: ProductWithMargins): OfertaLight => ({
    id_ml: o.id_ml,
    titulo: o.titulo,
    precio_actual: o.precio_actual,
    precio_anterior: o.precio_anterior,
    descuento_pct: o.descuento_pct,
    minimo_historico: o.minimo_historico,
    relampago: o.relampago,
    url_producto: o.url_producto,
    url_imagen: o.url_imagen,
    historial: historial[o.id_ml],
  })
  // Ya vienen ordenados por ganancia esperada (porGanancia, arriba).
  const rangos = RANGOS.map(r => {
    const todos = regalos.filter(p => p.precio_actual >= r.min && p.precio_actual < r.max)
    return { ...r, total: todos.length, productos: todos.slice(0, POR_RANGO) }
  })
  const destinatarios = DESTINATARIOS.map(d => {
    const todos = regalos.filter(p => d.categorias.includes(deCategoria.get(p.id_ml) ?? ''))
    return { ...d, total: todos.length, productos: todos.slice(0, POR_DESTINATARIO) }
  })
  const slugsPrecio = slugsSeguidos()
  const decoracion = gruposDecoracion(4)
  const hayDecoracion = decoracion.some(g => g.productos.length > 0)
  // Para chicos va arriba (con más productos) y no se repite abajo.
  const chicos = (() => {
    const d = destinatarios.find(x => x.id === 'para-chicos')
    if (!d) return undefined
    const todos = regalos.filter(p => d.categorias.includes(deCategoria.get(p.id_ml) ?? ''))
    return { ...d, productos: todos.slice(0, POR_RANGO) }
  })()
  const mostrados = rangos.flatMap(r => r.productos)
  const comparativas = COMPARATIVAS_REL.map(s => getComparativa(s)).filter(c => c !== undefined)
  // Regalos caros arriba (pedido del 27/11): notebooks, celulares y TV de mayor precio que hay hoy en los datos.
  const ticketAlto = bloquesTicketAlto(4)
  const ancla = elegirAncla(
    ticketAlto.flatMap(b => b.productos).map(light),
    rangos.flatMap(r => r.productos).map(light),
  )
  // Antes del Black Friday se lo menciona como evento que viene; después, como algo que ya pasó.
  const bfPasado = modoBF() === 'ultimas' || modoBF() === 'termino'

  const faqs = [
    {
      q: `¿Cuándo conviene comprar los regalos de Navidad ${AÑO}?`,
      a: `Navidad es el viernes 25 de diciembre de ${AÑO} (los regalos se abren a la medianoche del 24) y Reyes el miércoles 6 de enero de ${AÑO + 1}. Conviene comprar con margen: revisá la fecha de entrega en la publicación antes de pagar y elegí una que llegue antes del 24/12.`,
    },
    {
      q: '¿Qué regalar en Navidad 2026?',
      a: `En la guía https://cazadordeofertas.com.ar/guias/que-regalar-en-navidad-segun-presupuesto hay ideas por presupuesto. En esta página están las ofertas de hoy, con el descuento comparado contra su precio habitual.`,
    },
    {
      q: '¿Tienen árboles de Navidad, combos de luces y decoración?',
      a: 'Sí: más abajo hay un bloque de decoración con árboles, combos árbol + luces + adornos, inflables y guirnaldas, tomados de las ofertas de hoy. Si un combo tiene historial, el enlace te lleva a su ficha en este sitio para ver su precio habitual. No son los precios de diciembre: verificá el día que compres.',
    },
    ...FAQ_ENVIO_NAVIDAD,
    {
      q: '¿Qué categorías hay en las ofertas de Navidad del 14 al 23 de diciembre?',
      a: 'Del 14 al 23 de diciembre: tecnología (teles y notebooks), verano, climatización, herramientas, colchones, hogar, belleza y juguetes, con un destacado distinto cada día.',
    },
    bfPasado
      ? {
          q: '¿Ya pasó el Black Friday? ¿Conviene esperar otra oferta?',
          a: `El Black Friday ${BLACK_FRIDAY.año} fue el ${BLACK_FRIDAY.fechasTexto}. Que haya pasado no quiere decir que hoy esté caro: cada regalo de esta página está comparado contra su precio habitual. Si el precio te cierra y llega a tiempo, comprá; si no, anotá el precio y compará antes de comprar.`,
        }
      : {
          q: '¿Conviene comprar en Black Friday para Navidad?',
          a: `Puede convenir, pero no siempre. El Black Friday ${BLACK_FRIDAY.año} es el ${BLACK_FRIDAY.fechasTexto}: comprar ahí te da margen para que llegue. Pero que haya evento no garantiza que el precio sea el más bajo: algunas publicaciones suben el precio antes para mostrar un descuento mayor. Lo prudente es anotar hoy el precio del regalo que te interesa, compararlo con el del evento y con el de diciembre, y revisar la política de cambios, porque comprás con más de un mes de anticipación.`,
        },
    {
      q: '¿Cómo sé si el descuento de un regalo es real?',
      a: `Comparando el precio de hoy contra lo que el producto costó antes, no contra el precio tachado. En nuestro registro encontramos ofertas de mercadolibre.com.ar/ofertas con el precio tachado inflado: el producto ya se había vendido más barato antes. Si un regalo tiene historial de precios, podés mirarlo en su ficha.`,
    },
    {
      q: '¿Los precios de esta página son los de diciembre?',
      a: 'No. Son las ofertas de hoy, actualizadas a medida que cargamos ofertas. Los precios cambian y una oferta de hoy puede no estar en diciembre: usá la página para ver qué hay en cada presupuesto y comparar, y verificá el precio el día que compres.',
    },
    {
      q: `¿Qué regalar en Navidad ${AÑO} con poco presupuesto?`,
      a: 'El rango hasta $50.000 junta las ofertas de hoy más baratas. Para ideas por tipo de regalo, la guía de qué regalar según presupuesto separa regalos chicos, medianos y grandes.',
    },
    {
      q: '¿Dónde veo el precio de hoy de un regalo?',
      a: 'El botón de cada tarjeta abre la publicación en Mercado Libre, que es donde se paga. Si el producto tiene historial en este sitio, el enlace «Ver historial» muestra su precio habitual.',
    },
  ]

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
        { '@type': 'ListItem', position: 2, name: `Regalos de Navidad ${AÑO}`, item: URL },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    ...(mostrados.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: `Regalos de Navidad ${AÑO} en oferta`,
            itemListElement: mostrados.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.titulo, url: urlInternaPrecio(p.id_ml, historial, URL) })),
          },
        ]
      : []),
  ]

  const estado =
    dias > 1 ? `Faltan ${dias} días` : dias === 1 ? 'Es mañana' : dias === 0 ? 'Es hoy' : diasReyes >= 0 ? 'Se vienen los Reyes' : 'Ya pasó'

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
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-black bg-yellow-400 hover:bg-yellow-300 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
          >
            Alertas gratis
          </a>
        </div>
      </header>

      <section
        className="border-b border-zinc-900 px-4 py-8 sm:py-12"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% -20%, rgba(34,197,94,0.08) 0%, transparent 70%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Ruta" className="text-xs text-zinc-500 mb-3">
            <a href={DEALS_URL} className="hover:text-yellow-400">Ofertas de hoy</a> <span aria-hidden="true">/</span>{' '}
            <span className="text-zinc-300">Regalos de Navidad {AÑO}</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-4 [text-wrap:balance]">
            {TITULO}
          </h1>
          <p className="mb-3 text-zinc-200 leading-relaxed [text-wrap:pretty]">
            <strong>¿Qué regalar en Navidad {AÑO}?</strong> Según cuánto quieras gastar: algo chico hasta $50.000, perfumes,
            herramientas o electro de cocina entre $50.000 y $150.000, y tele, notebook, aire o colchón para el regalo grande.
          </p>
          <p className="text-sm font-bold text-green-300">Navidad · {estado} · viernes 25/12{diasReyes > 0 ? ` · Reyes en ${diasReyes} días` : ''}</p>
          <p className="mt-2 text-zinc-400 leading-relaxed [text-wrap:pretty]">
            Por presupuesto y para quién. Los precios cambian seguido: confirmalo en Mercado Libre antes de pagar,
            y si lo querés para el 24 mirá la fecha de entrega.
          </p>
          {ancla ? (
            <CtaAncla producto={ancla} seccion="navidad_ancla" titulo="Un regalo para ver ahora" />
          ) : (
            <a href={busquedaML('regalos navidad')} target="_blank" rel="sponsored nofollow noopener" className={`${BOTON_ML} mt-4`}>
              Ver regalos en Mercado Libre
            </a>
          )}
          <VidrieraTecno
            items={loMasBuscado()}
            titulo="🔎 Lo más buscado en tecnología"
            seccion="navidad_lo_mas_buscado"
            id="lo-mas-buscado"
            atajos={ATAJOS_BUSCADO}
            columnas="sm:grid-cols-3 lg:grid-cols-4"
            className="mt-4 mb-4"
          />
          <RegalosPorPrecio seccion="regalos_por_precio_navidad" className="mt-5" />
          <div className="mt-4 flex flex-wrap gap-2" data-seccion="navidad_botones_rally">
            {ralliesNoTerminados().map(r => (
              <VentanaRally key={r.id} {...ventanaRally(r)} visibleAlBuild={ralliesVigentes().some(v => v.id === r.id)}>
                <a
                  href={`#${r.id}`}
                  data-evento="navidad_rally_boton"
                  className="inline-block rounded-full bg-yellow-400 px-4 py-3 text-sm font-black text-zinc-950 hover:bg-yellow-300"
                >
                  {r.chip} →
                </a>
              </VentanaRally>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {ticketAlto.some(b => b.productos.length > 0) && (
              <a href="#ticket-alto" className="inline-flex min-h-11 items-center rounded-full border border-yellow-400/50 px-3 text-sm font-bold text-yellow-200">
                Notebooks, celulares y TV
              </a>
            )}
            {rangos.filter(r => r.total > 0).map(r => (
              <a key={r.id} href={`#${r.id}`} className="inline-flex min-h-11 items-center rounded-full border border-green-400/30 px-3 text-sm font-bold text-green-200">
                {r.titulo}
              </a>
            ))}
            {destinatarios.filter(d => d.total > 0).map(d => (
              <a key={d.id} href={`#${d.id}`} className="inline-flex min-h-11 items-center rounded-full border border-zinc-700 px-3 text-sm font-bold text-zinc-300">
                {d.emoji} {d.titulo}
              </a>
            ))}
            {hayDecoracion && (
              <a href="#decoracion-navidad" className="inline-flex min-h-11 items-center rounded-full border border-red-400/40 px-3 text-sm font-bold text-red-200">
                Decoración
              </a>
            )}
          </div>
          <PuentesNavidad seccion="navidad_puentes" ocultar="/regalos-navidad" />
        </div>
      </section>

      <RallyNavidad light={light} />

      <LoMasVendido seccion="lo_mas_vendido_navidad" />

      {ralliesNoTerminados().map(r => {
        const fichas = fichasPublicables(r, slugsPrecio)
        if (fichas.length < MIN_FICHAS_RALLY) return null
        return (
        <VentanaRally key={r.id} {...ventanaRally(r)} visibleAlBuild={ralliesVigentes().some(v => v.id === r.id)}>
        <section id={r.id} data-seccion={`navidad_${r.id}`} className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 scroll-mt-20">
          <div className="max-w-3xl mb-4">
            <h2 className="font-display text-xl sm:text-2xl font-black">🎁 {r.titulo}</h2>
            <p className="mt-1 text-sm text-zinc-400">{r.intro}</p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {fichas.map(f => (
              <li key={f.slug}>
                <Link
                  href={`/precio/${f.slug}`}
                  data-evento="navidad_rally_ficha"
                  className="presionable flex min-h-12 items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-bold text-zinc-100 hover:border-yellow-400/50"
                >
                  <span>{f.nombre}</span>
                  <span className="shrink-0 text-xs font-bold text-yellow-400">Ver el precio de hoy →</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            <Link href={`/guias/${r.guia.slug}`} data-evento="navidad_rally_guia" className="font-bold text-yellow-400 hover:underline">
              📘 {r.guia.texto} →
            </Link>
          </p>
        </section>
        </VentanaRally>
        )
      })}

      {/* Estratega: juguetes primero; es la categoría que más crece en ML en diciembre. */}
      {chicos && chicos.productos.length > 0 && (
        <section id={chicos.id} data-seccion="navidad_chicos_arriba" className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 scroll-mt-20">
          <div className="max-w-3xl mb-4">
            <h2 className="font-display text-xl sm:text-2xl font-black">
              {chicos.emoji} Juguetes y regalos para chicos en oferta hoy
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              {chicos.total > chicos.productos.length
                ? `Las ${chicos.productos.length} mejores de ${chicos.total} ofertas de hoy. `
                : `${chicos.total} ${chicos.total === 1 ? 'oferta' : 'ofertas'} de hoy. `}
              Desde {pesos(Math.min(...chicos.productos.map(p => p.precio_actual)))}. Revisá para qué edad es y la
              fecha de entrega antes del 24/12.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {chicos.productos.map((o, i) => (
              <OfertaCard key={o.id_ml} producto={light(o)} priority={i < 4} />
            ))}
          </div>
          <Link href="/bebes-y-jugueteria" className="mt-3 inline-block text-sm font-bold text-yellow-400 hover:text-yellow-300">
            Ver todas las ofertas de juguetería →
          </Link>
        </section>
      )}

      <RegalosTicketAlto bloques={ticketAlto} seccion="navidad_ticket_alto" />

      <CuponNintendo className="max-w-7xl mx-auto px-4 sm:px-6 pt-8" />

      {rangos.filter(r => r.productos.length > 0).map(r => (
        <section key={r.id} id={r.id} data-seccion={`navidad_rango_${r.id}`} className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 scroll-mt-20">
          <div className="max-w-3xl mb-4">
            <h2 className="font-display text-xl sm:text-2xl font-black">🎄 Regalos {r.titulo.toLowerCase()}</h2>
            <p className="mt-1 text-sm text-zinc-400">
              {r.total === 0
                ? 'Hoy no hay ofertas regalables en este rango. Volvé en unas horas: cargamos ofertas nuevas seguido.'
                : r.total > r.productos.length
                  ? `Las ${r.productos.length} mejores de ${r.total} ofertas de hoy en este rango.`
                  : `${r.total} ${r.total === 1 ? 'oferta' : 'ofertas'} de hoy en este rango.`}{' '}
              {r.productos.length > 0 && <>Desde {pesos(Math.min(...r.productos.map(p => p.precio_actual)))}. </>}
              <span className="text-zinc-500">
                <LastUpdated scrapedAt={scrapedAt} />.
              </span>
            </p>
          </div>
          {r.productos.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {r.productos.map((o, i) => (
                <OfertaCard key={o.id_ml} producto={light(o)} priority={r.id === 'hasta-50000' && i < 4} />
              ))}
            </div>
          )}
        </section>
      ))}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <h2 className="font-display text-xl sm:text-2xl font-black mb-1">Regalos según para quién es</h2>
        <p className="text-sm text-zinc-400">Agrupados por la categoría del producto: las mejores ofertas de hoy de cada grupo.</p>
        {destinatarios.filter(d => !(d.id === 'para-chicos' && chicos && chicos.productos.length > 0)).map(d => (
          <div key={d.id} id={d.id} data-seccion={`navidad_${d.id.replace(/-/g, '_')}`} className="pt-6 scroll-mt-20">
            <h3 className="font-display text-lg font-black mb-3">
              {d.emoji} {d.titulo} <span className="text-sm font-semibold text-zinc-500">({d.total} hoy)</span>
            </h3>
            {d.productos.length === 0 ? (
              <div>
                <p className="text-sm text-zinc-500">Hoy no tenemos ofertas verificadas en este grupo. Mirá las de Mercado Libre y compará el precio antes de pagar.</p>
                <a
                  href={busquedaML(`regalos ${d.titulo.toLowerCase()}`)}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  data-evento="navidad_grupo_vacio_ml"
                  className={`${BOTON_ML} mt-3`}
                >
                  Ver {d.titulo.toLowerCase()} en Mercado Libre
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {d.productos.map(o => (
                  <OfertaCard key={o.id_ml} producto={light(o)} />
                ))}
              </div>
            )}
          </div>
        ))}
      </section>

      {hayDecoracion && (
        <section id="decoracion-navidad" data-seccion="navidad_decoracion" className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 scroll-mt-20">
          <div className="max-w-3xl">
            <h2 className="font-display text-xl sm:text-2xl font-black mb-1">🎄 Decoración de Navidad</h2>
            <p className="text-sm text-zinc-400">
              Árboles, combos con luces y adornos, inflables y guirnaldas en oferta hoy. Los que bajaron respecto de su precio
              habitual van primero y lo dicen en la tarjeta. Si lo querés para el 24, mirá la fecha de entrega antes de pagar.
            </p>
          </div>
          {decoracion
            .filter(g => g.productos.length > 0)
            .map(g => (
              <div key={g.id} id={g.id} className="pt-6 scroll-mt-20">
                <h3 className="font-display text-lg font-black mb-3">
                  {g.emoji} {g.titulo} <span className="text-sm font-semibold text-zinc-500">({g.total} hoy)</span>
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                  {g.productos.map(o => (
                    <OfertaCard key={o.id_ml} producto={light(o)} />
                  ))}
                </div>
              </div>
            ))}
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-2">
        <p className="text-sm text-zinc-400 mb-2">Regalos caros por presupuesto:</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {[['hasta-300000', 'Hasta $300 mil'], ['300000-a-700000', '$300 a $700 mil'], ['700000-a-1500000', '$700 mil a $1,5 M'], ['mas-de-1500000', 'Más de $1,5 M']].map(([s, n]) => (
            <Link key={s} href={`/regalos-navidad/${s}`} className="text-sm font-semibold rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-200 hover:border-yellow-400/40 hover:text-yellow-300">{n}</Link>
          ))}
        </div>
        <Link href="/mejores/regalos-de-navidad" className="text-sm font-bold text-yellow-400 hover:text-yellow-300">
          Ver la comparativa completa de regalos de Navidad, con el historial de precios de cada uno →
        </Link>
      </div>

      <article className="max-w-3xl mx-auto px-4 pb-10">
        <nav className="mb-10 text-sm" aria-label="Fichas de regalos">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Fichas con historial de precio</h2>
          <p className="mb-4 text-sm text-zinc-400 leading-relaxed">
            Si todavía no sabés qué elegir, leé{' '}
            <Link href="/guias/que-regalar-en-navidad-segun-presupuesto" className="font-semibold text-yellow-400 hover:underline">
              qué regalar en Navidad según el presupuesto
            </Link>
            {' '}o la guía{' '}
            <Link href="/guias/que-regalarle-a-un-chico-en-navidad" className="font-semibold text-yellow-400 hover:underline">
              qué regalarle a un chico
            </Link>
            . El historial de cada ficha está en{' '}
            <Link href="/precio" className="font-semibold text-yellow-400 hover:underline">
              /precio
            </Link>
            .
          </p>
          <ul className="flex flex-wrap gap-2">
            {[
              ['consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025', 'Nintendo Switch 2'],
              ['consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132', 'Switch OLED'],
              ['sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777', 'PS5 Slim'],
              ['joystick-inalambrico-sony-dualsense-para-playstation-5-color-mla33997846', 'joystick DualSense'],
              ['auriculares-inalambricos-jbl-live-beam-3-true-color-con-mla39428903', 'JBL Live Beam 3'],
              ['auriculares-inalambricos-bluetooth-sony-wf-c710n-azul-noise-mla48785783', 'Sony WF-C710N'],
              ['auriculares-inalambricos-bluetooth-negros-jbl-tune-730bt-mla63948159', 'JBL Tune 730BT'],
              ['perfume-amaderado-floral-hombre-yves-saint-laurent-myslf-mla45600512', 'perfume YSL MYSLF'],
              ['giorgio-armani-code-eau-de-toilette-15ml-travel-size-para-mla36428179', 'Armani Code'],
              ['kit-loreal-absolut-repair-molecular-shampoo-mascara-serum-mla66686778', 'kit L’Oréal Absolut Repair'],
              ['shampoo-l-oreal-x-1500-serie-expert-absolut-repair-p-secos-mla46498757', 'shampoo L’Oréal Série Expert'],
              ['crema-redensificante-de-dia-vichy-neovadiol-dia-para-piel-mla21459156', 'Vichy Neovadiol'],
              ['la-roche-posay-retinol-b3-serum-facial-antiarrugas-profundas-mla73447678', 'La Roche-Posay Retinol B3'],
              ['crema-hidratante-cerave-rostro-y-cuerpo-piel-seca-454g-mla19309318', 'CeraVe'],
            ].map(([slug, nombre]) => (
              <li key={slug}>
                <Link href={`/precio/${slug}`} className="inline-flex min-h-11 items-center rounded-full border border-zinc-700 px-3 text-sm font-bold text-zinc-200 hover:border-yellow-400/50 hover:text-yellow-300">
                  {nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <section className="mb-10" data-seccion="navidad_guias_diciembre">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Guías para elegir el regalo grande</h2>
          <ul className="space-y-2">
            {GUIAS_DICIEMBRE_2026.map(g => (
              <li key={g.slug}>
                <Link href={`/guias/${g.slug}`} className="font-bold text-yellow-400 hover:underline">📘 {g.titulo} →</Link>
              </li>
            ))}
            {GUIAS_DIC_0912.map(g => (
              <li key={g.slug}>
                <Link href={`/guias/${g.slug}`} className="font-bold text-yellow-400 hover:underline">📘 {g.titulo} →</Link>
              </li>
            ))}
            {GUIAS_NAVIDAD_1313.map(g => (
              <li key={g.slug}>
                <Link href={`/guias/${g.slug}`} className="font-bold text-yellow-400 hover:underline">📘 {g.titulo} →</Link>
              </li>
            ))}
            {GUIAS_REGALOS_1219.map(g => (
              <li key={g.slug}>
                <Link href={`/guias/${g.slug}`} className="font-bold text-yellow-400 hover:underline">📘 {g.titulo} →</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">{bfPasado ? 'Después del Black Friday' : '¿Black Friday o diciembre?'}</h2>
          {bfPasado ? (
            <p className="text-zinc-400 leading-relaxed mb-4 [text-wrap:pretty]">
              El <strong className="text-zinc-200">Black Friday</strong> fue el {BLACK_FRIDAY.fechasTexto}. Muchas de sus
              ofertas siguen con buen precio: compará cada regalo contra su historial de precios y comprá con margen para que
              llegue antes del 24/12 (la fecha de entrega está en la publicación).
            </p>
          ) : (
            <p className="text-zinc-400 leading-relaxed mb-4 [text-wrap:pretty]">
              El evento grande que queda antes de Navidad es el <strong className="text-zinc-200">Black Friday</strong> ({BLACK_FRIDAY.fechasTexto}).
              Comprar ahí te da margen de envío, pero un evento no garantiza el mejor precio: anotá hoy lo que cuesta el
              regalo que te interesa y comparalo después.
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <Link href="/black-friday" className="inline-block text-sm font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-5 py-2.5 transition-colors">
              {bfPasado ? `Lo que sigue del Black Friday ${BLACK_FRIDAY.año} →` : `Black Friday ${BLACK_FRIDAY.año} →`}
            </Link>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Cómo no caer en un descuento inflado</h2>
          <p className="text-zinc-400 leading-relaxed mb-4 [text-wrap:pretty]">
            En las {estudio.revisadas.toLocaleString('es-AR')} ofertas de mercadolibre.com.ar/ofertas que revisamos desde el{' '}
            {fechaAR(estudio.desde)} encontramos precios tachados inflados:
            el producto ya se había vendido más barato antes. En las fiestas, con más carteles de
            descuento, vale la pena mirar dos veces.
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-zinc-400 leading-relaxed mb-5">
            <li>
              <strong className="text-zinc-200">Ignorá el precio tachado.</strong> Lo pone quien vende; lo que importa es
              cuánto costó de verdad las semanas previas.
            </li>
            <li>
              <strong className="text-zinc-200">Mirá el historial.</strong> Si ya estuvo igual o más barato en un día
              común, el descuento no te ahorra nada.
            </li>
            <li>
              <strong className="text-zinc-200">Consolas y tecno, de tienda oficial.</strong> Revisá la garantía antes de
              pagar.
            </li>
            <li>
              <strong className="text-zinc-200">Juguetes y bicis: edad y rodado.</strong> Chequeá la edad recomendada y el
              rodado según quién lo va a usar.
            </li>
            <li>
              <strong className="text-zinc-200">Hacé la cuenta final.</strong> Envío, cuotas sin interés de verdad y
              reintegros con tope.
            </li>
          </ol>
          <div className="flex flex-wrap gap-3">
            {/* Celular: el bloque #verificador está oculto; ir directo a #verificador-movil evita esperar al script que lo redirige (clics muertos en Clarity) */}
            <a
              href={`${DEALS_URL}/#verificador-movil`}
              className="sm:hidden inline-block text-sm font-bold bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl px-5 py-2.5 transition-colors"
            >
              Verificar un descuento
            </a>
            <a
              href={`${DEALS_URL}/#verificador`}
              className="hidden sm:inline-block text-sm font-bold bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl px-5 py-2.5 transition-colors"
            >
              Verificar un descuento
            </a>
            <Link
              href="/descuentos-inflados"
              className="inline-block text-sm font-bold border border-red-500/40 hover:border-red-400 text-red-300 rounded-xl px-5 py-2.5 transition-colors"
            >
              {infladas.casos.length > 0 ? `Los descuentos inflados de hoy (${infladas.casos.length})` : 'Los descuentos inflados de hoy'}
            </Link>
            <Link
              href="/metodologia"
              className="inline-block text-sm font-bold border border-zinc-700 hover:border-yellow-400 text-zinc-200 rounded-xl px-5 py-2.5 transition-colors"
            >
              Cómo lo medimos
            </Link>
          </div>
          <ExtensionCTA className="mt-5" />
        </section>

        {/* Verano ticket alto (27/11): después de Navidad viene el verano; regalos grandes para la casa. */}
        <EnlacesVerano titulo="Regalos grandes para la casa: el verano" seccion="navidad_verano" className="mb-10" />

        <section className="mb-10">
          <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Más para elegir el regalo</h2>
          <ul className="space-y-2">
            {comparativas.map(c => (
              <li key={c.slug}>
                <a href={`/mejores/${c.slug}`} className="font-bold text-yellow-400 hover:underline">📊 {c.titulo} →</a>
              </li>
            ))}
          </ul>
          <p className="mt-4 mb-2 text-sm text-zinc-400">Ofertas por rubro:</p>
          <div className="flex flex-wrap gap-2">
            {LINKS_RUBROS.map(n => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-semibold rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-200 hover:border-yellow-400/40 hover:text-yellow-300"
              >
                {n.nombre}
              </a>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900 px-6 py-8 text-center mb-10">
          <h2 className="font-display text-xl font-black mb-2">¿Querés los regalos que bajan de verdad?</h2>
          <p className="text-sm text-zinc-400 mb-5">Publicamos las ofertas verificadas todos los días en WhatsApp, X y Telegram.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-bold bg-green-500 hover:bg-green-400 text-black rounded-xl px-6 py-2.5 transition-colors"
            >
              Seguir en WhatsApp 💬
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-bold bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl px-6 py-2.5 transition-colors"
            >
              Unirme al canal ✈️
            </a>
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-bold bg-white hover:bg-zinc-200 text-black rounded-xl px-6 py-2.5 transition-colors"
            >
              Seguirnos en X
            </a>
          </div>
        </section>

        <section>
          <h2 className="font-display text-xl sm:text-2xl font-black mb-4">Preguntas frecuentes</h2>
          <div className="space-y-3">
            {faqs.map(f => (
              <details key={f.q} className="group bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3">
                <summary className="cursor-pointer text-sm font-bold text-zinc-100 list-none flex items-center justify-between gap-3">
                  {f.q}
                  <span className="text-yellow-400 shrink-0 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </article>

      <Footer brand="ofertas" />
      {ancla && (
        <CtaFijoML
          titulo={ancla.titulo}
          precio={pesos(ancla.precio_actual)}
          url={ancla.url_producto}
          desde={420}
          seccion="navidad_barra_fija"
        />
      )}
    </main>
  )
}
