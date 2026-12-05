// Landing del Rally Nintendo (5 al 19/12/2026) para compradores. Precios de la Switch 2 vistos en ML el 4/12
// (los mismos de components/HeroRallyNintendo.tsx); la OLED y los links de afiliado salen del catálogo
// (lib/seguidos-manuales.ts). Accesorios: precios del 4/12 sin link, porque no tienen ficha ni URL en el catálogo.
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import VentanaRally from '@/components/VentanaRally'
import { SEGUIDOS_MANUALES } from '@/lib/seguidos-manuales'
import { getGuia } from '@/lib/guias'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const URL = `${DEALS_URL}/rally-nintendo`
const TITULO = 'Nintendo Switch 2 en Navidad 2026: precios hoy en Argentina'
const DESCRIPCION =
  'Switch 2 con EA Sports FC 27 o Mario Kart World de la Tienda oficial Nintendo en Mercado Libre: precio de hoy, cuotas y qué accesorios sumar para Navidad.'
// Hora argentina (UTC-3): del 5/12 00:00 al 19/12 23:59.
const INICIO = Date.parse('2026-12-05T03:00:00Z')
const FIN = Date.parse('2026-12-20T03:00:00Z') - 1
const GUIA_COMPAT = 'guia-compatibilidad-nintendo-switch-2'

const pesos = (n: number) => '$' + n.toLocaleString('es-AR')
const catalogo = (id: string) => SEGUIDOS_MANUALES.find(s => s.id === id)
const REL = 'nofollow sponsored noopener noreferrer'
const CTA =
  'presionable flex min-h-14 w-full items-center justify-center rounded-full bg-[#FFD400] px-4 text-center font-display text-lg font-black leading-tight text-zinc-950 hover:bg-[#ffe14d] sm:text-xl'

const fc27 = catalogo('MLA80242009')
const mk = catalogo('MLA80242025')
const oled = catalogo('MLA31000132')

type Consola = {
  id: string
  nombre: string
  img: string
  precio: number
  antes: number
  visto: string
  detalle: string[]
  url: string
  ficha: string
}

const CONSOLAS: Consola[] = ([] as (Consola | undefined)[]).concat(
  fc27 && {
    id: 'fc27',
    nombre: 'Switch 2 + EA Sports FC 27',
    img: '/img/rally-nintendo/switch2-fc27.webp',
    precio: 1599999,
    antes: 1869999,
    visto: '4/12',
    detalle: [
      'Tienda oficial Nintendo. Incluye el juego EA Sports FC 27.',
      '12 cuotas sin interés de $133.333 con Mastercard, Cabal, Argencard o Diners.',
      'También 9 cuotas con Mercado Crédito, que tienen interés.',
    ],
    url: fc27.url,
    ficha: fc27.slug,
  },
  mk && {
    id: 'mario-kart',
    nombre: 'Switch 2 + Mario Kart World',
    img: '/img/rally-nintendo/switch2-mario-kart.webp',
    precio: 1536267,
    antes: 1869999,
    visto: '4/12',
    detalle: ['Incluye Mario Kart World y 3 meses de Nintendo Switch Online.'],
    url: mk.url,
    ficha: mk.slug,
  },
  oled && {
    id: 'oled',
    nombre: 'Switch OLED + Super Mario Bros. Wonder',
    img: '/img/rally-nintendo/switch-oled-mario-wonder.webp',
    precio: oled.serie.at(-1)![1],
    antes: oled.precio_lista,
    visto: oled.ultimo_visto.split('-').reverse().slice(0, 2).join('/'),
    detalle: ['Incluye Super Mario Bros. Wonder y 3 meses de Nintendo Switch Online.'],
    url: oled.url,
    ficha: oled.slug,
  },
).filter((c): c is Consola => !!c)

// Vistos en ML el 4/12 (vlogs-accesorios/plan.md). Sin ficha ni URL en el catálogo: van sin link.
const ACCESORIOS = [
  { nombre: 'Joy-Con 2 (par)', precio: 239999 },
  { nombre: 'Pro Controller 2', precio: 229999 },
  { nombre: 'microSD Express 256 GB (SanDisk)', precio: 183800 },
]

const FAQS = [
  {
    q: '¿Cuánto sale la Nintendo Switch 2 en Argentina?',
    a: 'En Mercado Libre, el 4/12/2026, la Switch 2 con EA Sports FC 27 de la Tienda oficial Nintendo estaba a $1.599.999 y la Switch 2 con Mario Kart World y 3 meses de Nintendo Switch Online a $1.536.267. Los precios cambian: confirmalos en la publicación antes de pagar.',
  },
  {
    q: '¿Se puede comprar la Switch 2 en cuotas sin interés?',
    a: 'Sí. La Switch 2 con EA Sports FC 27 tenía, el 4/12, 12 cuotas sin interés de $133.333 con Mastercard, Cabal, Argencard o Diners. Con Mercado Crédito eran 9 cuotas, con interés.',
  },
  {
    q: '¿Qué es el Rally Nintendo?',
    a: 'Es el período del 5 al 19 de diciembre de 2026 en el que esta página junta las consolas de Nintendo de la Tienda oficial en Mercado Libre, con el precio y las cuotas vistos en la publicación.',
  },
  {
    q: '¿La microSD común sirve para la Switch 2?',
    a: 'No para guardar juegos: la Switch 2 solo usa tarjetas microSD Express. El 4/12, una microSD Express SanDisk de 256 GB estaba a $183.800 en Mercado Libre.',
  },
]

export function generateMetadata(): Metadata {
  return {
    title: TITULO,
    description: DESCRIPCION,
    metadataBase: new globalThis.URL(DEALS_URL),
    alternates: { canonical: URL },
    openGraph: {
      title: TITULO,
      description: DESCRIPCION,
      url: URL,
      type: 'website',
      locale: 'es_AR',
      siteName: 'Cazador de Ofertas AR',
      images: [{ url: '/img/rally-nintendo/switch2-fc27.webp', width: 821, height: 721 }],
    },
  }
}

export default function RallyNintendoPage() {
  const guia = getGuia(GUIA_COMPAT)
  // Página estática: se evalúa en cada deploy; VentanaRally corrige con la hora real en el navegador.
  // eslint-disable-next-line react-hooks/purity -- corte de fecha intencional en página estática
  const ahora = Date.now()
  const enRally = ahora >= INICIO && ahora <= FIN

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: TITULO,
      itemListElement: CONSOLAS.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: c.nombre,
          image: `${DEALS_URL}${c.img}`,
          brand: { '@type': 'Brand', name: 'Nintendo' },
          url: `${DEALS_URL}/precio/${c.ficha}`,
          offers: { '@type': 'Offer', price: c.precio, priceCurrency: 'ARS', url: c.url },
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#E60012] text-base text-white">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <section className="mx-auto max-w-3xl px-4 pt-6 pb-4">
        <nav aria-label="Ruta" className="text-base text-white">
          <a href={DEALS_URL} className="underline">Ofertas de hoy</a> <span aria-hidden="true">/</span> Nintendo Switch 2
        </nav>
        <VentanaRally inicio={INICIO} fin={FIN} visibleAlBuild={enRally}>
          <p className="mt-3 inline-block rounded-full bg-[#FFD400] px-3 py-1 text-base font-black text-zinc-950">
            Rally Nintendo · del 5 al 19 de diciembre
          </p>
        </VentanaRally>
        <h1 className="mt-3 font-display text-3xl font-black leading-tight [text-wrap:balance] sm:text-5xl">{TITULO}</h1>
        <p className="mt-3 text-lg leading-relaxed [text-wrap:pretty]">
          La Switch 2 con EA Sports FC 27 de la Tienda oficial Nintendo sale <strong>$1.599.999</strong> en Mercado Libre,
          en 12 cuotas sin interés de $133.333 con Mastercard, Cabal, Argencard o Diners. Con Mario Kart World y 3 meses de
          Nintendo Switch Online sale <strong>$1.536.267</strong>. Precios vistos el 4/12; confirmalos en la publicación.
        </p>
      </section>

      <section aria-label="Consolas" className="mx-auto grid max-w-5xl gap-5 px-4 pb-8 md:grid-cols-2">
        {CONSOLAS.map((c, i) => (
          <article key={c.id} className="flex flex-col rounded-3xl border-4 border-[#FFD400] bg-white p-4 text-zinc-900">
            <Image
              src={c.img}
              alt={c.nombre}
              width={821}
              height={721}
              priority={i === 0}
              sizes="(min-width: 768px) 30rem, 90vw"
              className="mx-auto h-auto w-full max-w-sm"
            />
            <h2 className="mt-3 font-display text-2xl font-black leading-tight">{c.nombre}</h2>
            <p className="mt-2 text-base text-zinc-700">
              Antes <span className="line-through tabular-nums">{pesos(c.antes)}</span>
            </p>
            <p className="font-display text-4xl font-black tabular-nums text-[#B8000E] sm:text-5xl">{pesos(c.precio)}</p>
            <ul className="mt-2 space-y-1 text-base leading-snug text-zinc-800">
              {c.detalle.map(d => <li key={d}>{d}</li>)}
              <li className="text-zinc-700">Precio visto el {c.visto}; puede cambiar.</li>
            </ul>
            <div className="mt-auto space-y-2 pt-4">
              <a href={c.url} target="_blank" rel={REL} data-seccion={`rally-nintendo-cta-${c.id}`} className={CTA}>
                Ver precio y cuotas en Mercado Libre
              </a>
              <Link
                href={`/precio/${c.ficha}`}
                data-seccion={`rally-nintendo-ficha-${c.id}`}
                className="flex min-h-12 items-center justify-center text-base font-bold text-[#B8000E] underline underline-offset-4"
              >
                Ver el historial de precio →
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-white px-4 py-8 text-zinc-900">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-black">Accesorios para sumar</h2>
          <p className="mt-1 text-base text-zinc-700">Precios vistos en Mercado Libre el 4/12; pueden cambiar.</p>
          <ul className="mt-4 divide-y divide-zinc-200 rounded-2xl border border-zinc-200">
            {ACCESORIOS.map(a => (
              <li key={a.nombre} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-base">
                <span className="font-bold">{a.nombre}</span>
                <span className="font-display text-xl font-black tabular-nums">{pesos(a.precio)}</span>
              </li>
            ))}
          </ul>
          {guia && (
            <p className="mt-4 text-base">
              ¿Te sirven los controles y la memoria de la Switch 1?{' '}
              <Link href={`/guias/${GUIA_COMPAT}`} data-seccion="rally-nintendo-guia-compat" className="font-bold text-[#B8000E] underline underline-offset-4">
                Guía de compatibilidad Switch 1, OLED y Switch 2 →
              </Link>
            </p>
          )}
        </div>
      </section>

      <section className="bg-white px-4 pb-10 text-zinc-900">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-black">Preguntas frecuentes</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map(f => (
              <details key={f.q} className="rounded-xl border border-zinc-200 px-4 py-3">
                <summary className="cursor-pointer text-base font-bold">{f.q}</summary>
                <p className="mt-2 text-base leading-relaxed text-zinc-800">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-base">
            <Link href="/navidad-mercado-libre" data-seccion="rally-nintendo-a-navidad" className="font-bold text-[#B8000E] underline underline-offset-4">
              Más regalos de Navidad en Mercado Libre →
            </Link>
          </p>
        </div>
      </section>

      <Footer brand="ofertas" />
    </main>
  )
}
