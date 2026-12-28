// Recta final de Navidad (14 al 23/12/2026) para compradores: regalos del catálogo real por rango de precio.
// Misma fuente y orden que /regalos-navidad (comparativa de regalos + categorías regalables, por ganancia
// esperada) y sin las marcas excluidas (esMarcaExcluida: HP, OMEN, Victus, Omnibook, BGH, Vivobook, Likon).
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import VentanaRally from '@/components/VentanaRally'
import { type ProductWithMargins } from '@/lib/productos'
import { getComparativa, productosDe } from '@/lib/comparativas'
import { getCategoria, ofertasDeCategoria } from '@/lib/categorias'
import { esMarcaExcluida, porGanancia } from '@/lib/prioridades'
import { miniaturaML } from '@/lib/imagenml'
import { disponibilidadLD, precioLD, validoDesdeLD } from '@/lib/bf-jsonld'
import { nombreCorto } from '@/lib/nombrecorto'
import { conOficial } from '@/lib/links-oficiales'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const URL = `${DEALS_URL}/navidad-mercado-libre`
const TITULO = 'Regalos de Navidad 2026 en Mercado Libre: ofertas verificadas'
// El pedido tenía 61 caracteres; el <title> va sin «de» para entrar en 60. H1 y JSON-LD usan el completo.
const TITULO_SEO = 'Regalos Navidad 2026 en Mercado Libre: ofertas verificadas'
const DESCRIPCION =
  'Regalos de Navidad 2026 en Mercado Libre: qué regalar por presupuesto, con el precio de hoy de cada producto. Hasta $50.000, $150.000, $500.000 y más.'
// Hora argentina (UTC-3): del 14/12 00:00 al 23/12 23:59.
const INICIO = Date.parse('2026-12-14T03:00:00Z')
const FIN = Date.parse('2026-12-24T03:00:00Z') - 1
const POR_RANGO = 8
const CATEGORIAS = ['bebes-y-jugueteria', 'gamer', 'perfumes', 'celulares', 'notebooks', 'herramientas-electricas', 'electro-de-cocina', 'freidoras-de-aire', 'aspiradoras', 'parrillas', 'bicicletas']
const RANGOS = [
  { id: 'hasta-50000', titulo: 'Hasta $50.000', min: 0, max: 50000 },
  { id: 'hasta-150000', titulo: 'Hasta $150.000', min: 50000, max: 150000 },
  { id: 'hasta-500000', titulo: 'Hasta $500.000', min: 150000, max: 500000 },
  { id: 'mas-de-500000', titulo: 'Más de $500.000', min: 500000, max: Infinity },
]

const pesos = (n: number) => '$' + Math.round(n).toLocaleString('es-AR')
const REL = 'nofollow sponsored noopener noreferrer'

const FAQS = [
  {
    q: '¿Hasta cuándo compro para que el regalo llegue antes de Navidad?',
    a: 'Depende del envío de cada publicación. Antes de pagar, mirá la fecha de entrega que muestra Mercado Libre y elegí una que llegue antes del 24 de diciembre.',
  },
  {
    q: '¿Qué quiere decir «ofertas verificadas»?',
    a: 'Que comparamos el precio de hoy con el historial que registramos de cada producto, no con el precio tachado que pone quien vende.',
  },
  {
    q: '¿Qué regalar en Navidad 2026 según el presupuesto?',
    a: 'Esta página separa los regalos en cuatro rangos: hasta $50.000, hasta $150.000, hasta $500.000 y más de $500.000. Dentro de cada rango van primero los que más conviene mirar hoy.',
  },
  {
    q: '¿Los precios son los del día que compro?',
    a: 'No necesariamente. Son los precios que vimos en Mercado Libre y pueden cambiar. El precio final y las cuotas son los de la publicación al momento de pagar.',
  },
]

export function generateMetadata(): Metadata {
  return {
    title: TITULO_SEO,
    description: DESCRIPCION,
    metadataBase: new globalThis.URL(DEALS_URL),
    alternates: { canonical: URL },
    openGraph: { title: TITULO_SEO, description: DESCRIPCION, url: URL, type: 'website', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
  }
}

export default function NavidadMercadoLibrePage() {
  const comp = getComparativa('regalos-de-navidad')
  const vistos = new Set<string>()
  const regalos: ProductWithMargins[] = porGanancia(
    [
      ...(comp ? productosDe(comp) : []),
      ...CATEGORIAS.flatMap(s => {
        const c = getCategoria(s)
        return c ? ofertasDeCategoria(c) : []
      }),
    ].filter(p => (vistos.has(p.id_ml) || esMarcaExcluida(p.titulo) ? false : (vistos.add(p.id_ml), true))),
  )
  const rangos = RANGOS.map(r => ({
    ...r,
    productos: regalos.filter(p => p.precio_actual >= r.min && p.precio_actual < r.max).slice(0, POR_RANGO),
  })).filter(r => r.productos.length > 0)
  const mostrados = rangos.flatMap(r => r.productos)
  // Página estática: se evalúa en cada deploy; VentanaRally corrige con la hora real en el navegador.
  // eslint-disable-next-line react-hooks/purity -- corte de fecha intencional en página estática
  const ahora = Date.now()

  const jsonLd = [
    ...(mostrados.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: TITULO,
            itemListElement: mostrados.map((p, i) => precioLD(p.precio_actual) === null
              ? { '@type': 'ListItem', position: i + 1, name: p.titulo, url: p.url_producto }
              : {
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'Product',
                name: p.titulo,
                ...(p.url_imagen ? { image: p.url_imagen } : {}),
                offers: {
                  '@type': 'Offer',
                  price: precioLD(p.precio_actual),
                  priceCurrency: 'ARS',
                  availability: disponibilidadLD(p.precio_actual),
                  ...validoDesdeLD(p.precio_visto),
                  url: p.url_producto,
                },
              },
            }),
          },
        ]
      : []),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FBF6EA] text-base text-zinc-900">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <section className="border-b-4 border-[#F2B705] bg-[#C8102E] px-4 pt-6 pb-6 text-white">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Ruta" className="text-base">
            <a href={DEALS_URL} className="underline">Ofertas de hoy</a> <span aria-hidden="true">/</span> Navidad
          </nav>
          <VentanaRally inicio={INICIO} fin={FIN} visibleAlBuild={ahora >= INICIO && ahora <= FIN}>
            <p className="mt-3 inline-block rounded-full bg-[#F2B705] px-3 py-1 text-base font-black text-zinc-950">
              Recta final de Navidad · del 14 al 23 de diciembre
            </p>
          </VentanaRally>
          <h1 className="mt-3 font-display text-3xl font-black leading-tight [text-wrap:balance] sm:text-5xl">{TITULO}</h1>
          <p className="mt-3 text-lg leading-relaxed [text-wrap:pretty]">
            Acá están los regalos de Navidad en oferta hoy en Mercado Libre, separados por presupuesto: hasta $50.000, hasta
            $150.000, hasta $500.000 y más de $500.000. Cada precio está comparado con el historial que registramos del
            producto. Antes de pagar, confirmá el precio y que la fecha de entrega sea anterior al 24/12.
          </p>
          <nav aria-label="Rangos de precio" className="mt-4 flex flex-wrap gap-2">
            {rangos.map(r => (
              <a key={r.id} href={`#${r.id}`} className="inline-flex min-h-11 items-center rounded-full border-2 border-white px-3 text-base font-bold">
                {r.titulo}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {rangos.map(r => (
        <section key={r.id} id={r.id} className="mx-auto max-w-6xl scroll-mt-4 px-4 pt-8">
          <h2 className="font-display text-2xl font-black text-[#0B6E4F]">🎁 Regalos {r.titulo.toLowerCase()}</h2>
          <ul className="mt-4 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {r.productos.map((p, i) => (
              <li key={p.id_ml} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border-2 border-[#0B6E4F]/30 bg-white">
                <div className="relative aspect-square w-full bg-white">
                  {p.url_imagen && (
                    <Image
                      src={miniaturaML(p.url_imagen, 'chica')}
                      alt={p.titulo}
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 25vw, (min-width: 420px) 50vw, 100vw"
                      className="object-contain p-2"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-3">
                  <h3 className="line-clamp-2 text-base font-bold leading-snug">{nombreCorto(p.titulo)}</h3>
                  <p className="mt-1 font-display text-3xl font-black tabular-nums text-[#C8102E]">{pesos(p.precio_actual)}</p>
                  <a
                    href={conOficial(p.url_producto)}
                    target="_blank"
                    rel={REL}
                    data-seccion={`navidad-ml-${r.id}-${i + 1}`}
                    className="presionable mt-auto flex min-h-12 items-center justify-center rounded-full bg-[#F2B705] px-3 py-2 text-center font-display text-base font-black leading-tight text-zinc-950 hover:bg-[#ffc929]"
                  >
                    Ver precio y cuotas en Mercado Libre
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mx-auto max-w-3xl px-4 pt-10">
        <div className="rounded-3xl border-4 border-[#F2B705] bg-[#0B6E4F] p-5 text-white">
          <h2 className="font-display text-2xl font-black">Más ideas para regalar</h2>
          <ul className="mt-3 space-y-2 text-base font-bold">
            <li>
              <Link href="/guias/regalos-gamer-navidad-2026" data-seccion="navidad-ml-a-regalos-gamer" className="underline underline-offset-4">
                🎮 Regalos gamer: consolas y juegos →
              </Link>
            </li>
            <li>
              <Link href="/guias/regalos-para-la-casa-navidad-2026" data-seccion="navidad-ml-a-regalos-casa" className="underline underline-offset-4">
                🏠 Regalos para la casa: colchón, heladera y placard →
              </Link>
            </li>
            <li>
              <Link href="/guias/herramientas-para-regalar-en-navidad-2026" data-seccion="navidad-ml-a-herramientas" className="underline underline-offset-4">
                🔧 Herramientas para regalar →
              </Link>
            </li>
            <li>
              <Link href="/guias/colchon-o-sommier-por-medida-y-presupuesto-2026" data-seccion="navidad-ml-a-colchon" className="underline underline-offset-4">
                🛏️ Colchón o sommier: cuál comprar →
              </Link>
            </li>
            <li>
              <Link href="/regalos-navidad" data-seccion="navidad-ml-a-regalos-navidad" className="underline underline-offset-4">
                🎄 Regalos de Navidad por presupuesto y para quién →
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10">
        <h2 className="font-display text-2xl font-black text-[#0B6E4F]">Preguntas frecuentes</h2>
        <div className="mt-4 space-y-3">
          {FAQS.map(f => (
            <details key={f.q} className="rounded-xl border border-zinc-300 bg-white px-4 py-3">
              <summary className="cursor-pointer text-base font-bold">{f.q}</summary>
              <p className="mt-2 text-base leading-relaxed text-zinc-800">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Footer brand="ofertas" />
    </main>
  )
}
