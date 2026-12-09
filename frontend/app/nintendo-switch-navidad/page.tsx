// Landing del Rally Nintendo (5 al 19/12/2026) para compradores. Precios de la Switch 2 vistos en ML el 4/12
// (los mismos de components/HeroRallyNintendo.tsx); la OLED y los links de afiliado salen del catálogo
// (lib/seguidos-manuales.ts). Accesorios: precios del 4/12 sin link, porque no tienen ficha ni URL en el catálogo.
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import { SEGUIDOS_MANUALES } from '@/lib/seguidos-manuales'
import { getGuia } from '@/lib/guias'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const URL = `${DEALS_URL}/nintendo-switch-navidad`
const TITULO = 'Nintendo Switch 2: el regalo ideal para Navidad'
const TITULO_SEO = 'Switch 2, el regalo ideal para Navidad 2026'
const DESCRIPCION =
  'Switch 2 con FC 27 o Mario Kart, de la Tienda oficial Nintendo: precio verificado el 4/12 y 12 cuotas sin interés. Confirmá el precio en la publicación.'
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
  sello: string
  cuotas?: string
  detalle: string[]
  url: string
  ficha: string
}

const CONSOLAS: Consola[] = ([] as (Consola | undefined)[]).concat(
  fc27 && {
    id: 'fc27',
    nombre: 'Switch 2 + EA Sports FC 27',
    img: '/img/nintendo-switch-navidad/switch2-fc27.webp',
    precio: 1599999,
    antes: 1869999,
    visto: '8/12',
    sello: 'Incluye el juego EA Sports FC 27',
    cuotas: '12 cuotas sin interés de $133.333 con Mastercard, Cabal, Argencard o Diners',
    detalle: ['Tienda oficial Nintendo.', 'También 9 cuotas con Mercado Crédito, que tienen interés.'],
    url: fc27.url,
    ficha: fc27.slug,
  },
  mk && {
    id: 'mario-kart',
    nombre: 'Switch 2 + Mario Kart World',
    img: '/img/nintendo-switch-navidad/switch2-mario-kart.webp',
    precio: 1599999,
    antes: 1869999,
    visto: '8/12',
    sello: 'Incluye Mario Kart World + 3 meses de Switch Online',
    detalle: ['Incluye Mario Kart World y 3 meses de Nintendo Switch Online.'],
    url: mk.url,
    ficha: mk.slug,
  },
  oled && {
    id: 'oled',
    nombre: 'Switch OLED + Super Mario Bros. Wonder',
    img: '/img/nintendo-switch-navidad/switch-oled-mario-wonder.webp',
    precio: oled.serie.at(-1)![1],
    antes: oled.precio_lista,
    visto: oled.ultimo_visto.split('-').reverse().slice(0, 2).join('/'),
    sello: 'Incluye el juego Super Mario Bros. Wonder',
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
    a: 'En Mercado Libre, el 8/12/2026, la Switch 2 con EA Sports FC 27 de la Tienda oficial Nintendo estaba a $1.599.999 y la Switch 2 con Mario Kart World y 3 meses de Nintendo Switch Online también a $1.599.999. Los precios cambian: confirmalos en la publicación antes de pagar.',
  },
  {
    q: '¿Se puede comprar la Switch 2 en cuotas sin interés?',
    a: 'Sí. La Switch 2 con EA Sports FC 27 tenía, el 4/12, 12 cuotas sin interés de $133.333 con Mastercard, Cabal, Argencard o Diners. Con Mercado Crédito eran 9 cuotas, con interés.',
  },
  {
    q: '¿La microSD común sirve para la Switch 2?',
    a: 'No para guardar juegos: la Switch 2 solo usa tarjetas microSD Express. El 4/12, una microSD Express SanDisk de 256 GB estaba a $183.800 en Mercado Libre.',
  },
]

// Solo hechos de esta página y de la guía de compatibilidad: nada de stock, envíos ni «mejor precio».
const POR_QUE = [
  ['Viene con un juego', 'Cada pack de Switch 2 incluye su juego: EA Sports FC 27 o Mario Kart World. Lo vende la Tienda oficial Nintendo en Mercado Libre.'],
  ['12 cuotas sin interés', 'Con Mastercard, Cabal, Argencard o Diners en el pack con EA Sports FC 27 (visto el 4/12).'],
  ['Para jugar en el living y de a varios', 'Se juega en la tele con toda la familia, y si ya tienen una Switch 1 u OLED, la guía te dice qué les sirve.'],
]

const COMPARA = [
  ['Generación', 'Nueva', 'Anterior'],
  ['Juegos de Switch 2', 'Sí', 'No'],
  ['En la tele', 'Hasta 4K en juegos compatibles y con TV compatible', 'Con su dock, que trae puerto LAN'],
]

function Tarjeta({ c, destacada = false }: { c: Consola; destacada?: boolean }) {
  return (
    <article
      className={`flex h-full flex-col rounded-3xl border-4 border-[#FFD400] bg-white p-4 text-zinc-900 ${destacada ? 'shadow-[0_8px_0_#9b000c]' : ''}`}
    >
      <Image
        src={c.img}
        alt={c.nombre}
        width={821}
        height={721}
        priority={destacada}
        sizes={destacada ? '(min-width: 640px) 34rem, 92vw' : '(min-width: 768px) 30rem, 90vw'}
        className="mx-auto h-auto w-full max-w-sm"
      />
      <h2 className={`mt-3 font-display text-2xl font-black leading-tight ${destacada ? 'sm:text-3xl' : ''}`}>{c.nombre}</h2>
      <p className="mt-2 self-start rounded-lg bg-[#E60012] px-2 py-0.5 text-sm font-bold text-white">{c.sello}</p>
      <p className="mt-2 text-base text-zinc-700">
        Antes <span className="line-through tabular-nums">{pesos(c.antes)}</span>
      </p>
      <p className="font-display text-4xl font-black tabular-nums text-[#B8000E] sm:text-5xl">{pesos(c.precio)}</p>
      {c.cuotas && (
        <p className="mt-2 self-start rounded-2xl bg-[#0058D6] px-3 py-1.5 text-base font-bold leading-snug text-white">{c.cuotas}</p>
      )}
      <p className="mt-2 self-start rounded-full border-2 border-emerald-600 px-2.5 py-0.5 text-sm font-bold text-emerald-700">
        Precio verificado el {c.visto}
      </p>
      <ul className="mt-2 space-y-1 text-base leading-snug text-zinc-800">
        {c.detalle.map(d => <li key={d}>{d}</li>)}
        <li className="text-zinc-700">Los precios pueden cambiar: confirmalos en la publicación.</li>
      </ul>
      <div className="mt-auto space-y-2 pt-4">
        <a href={c.url} target="_blank" rel={REL} data-seccion={`nintendo-switch-navidad-cta-${c.id}`} className={CTA}>
          Ver precio y cuotas en Mercado Libre
        </a>
        <Link
          href={`/precio/${c.ficha}`}
          data-seccion={`nintendo-switch-navidad-ficha-${c.id}`}
          className="flex min-h-12 items-center justify-center text-base font-bold text-[#B8000E] underline underline-offset-4"
        >
          Ver el historial de precio →
        </Link>
      </div>
    </article>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: TITULO_SEO,
    description: DESCRIPCION,
    metadataBase: new globalThis.URL(DEALS_URL),
    alternates: { canonical: URL },
    openGraph: {
      title: TITULO_SEO,
      description: DESCRIPCION,
      url: URL,
      type: 'website',
      locale: 'es_AR',
      siteName: 'Cazador de Ofertas AR',
      images: [{ url: '/img/nintendo-switch-navidad/switch2-fc27.webp', width: 821, height: 721 }],
    },
  }
}

export default function NintendoNavidadPage() {
  const guia = getGuia(GUIA_COMPAT)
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

  const [principal, ...resto] = CONSOLAS

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#E60012] pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-base text-white md:pb-0">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <section className="mx-auto max-w-3xl px-4 pt-6 pb-4">
        <nav aria-label="Ruta" className="text-base text-white">
          <a href={DEALS_URL} className="underline">Ofertas de hoy</a> <span aria-hidden="true">/</span> Nintendo Switch 2
        </nav>
        <p className="mt-3 inline-block rounded-full bg-[#FFD400] px-3 py-1 text-base font-black text-zinc-950">
          Tienda oficial Nintendo en Mercado Libre
        </p>
        <h1 className="mt-3 font-display text-3xl font-black leading-tight [text-shadow:0_3px_0_#9b000c] sm:text-5xl">
          <span className="whitespace-nowrap">Nintendo Switch 2:</span>{' '}
          <span className="text-[#FFD400]">el regalo ideal para Navidad</span>
        </h1>
      </section>

      {principal && (
        <section aria-label="Pack recomendado" className="mx-auto max-w-xl px-4 pb-6">
          <Tarjeta c={principal} destacada />
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 pb-6">
        <p className="text-lg leading-relaxed [text-wrap:pretty]">
          La Switch 2 con EA Sports FC 27 de la Tienda oficial Nintendo sale <strong>$1.599.999</strong> en Mercado Libre,
          en 12 cuotas sin interés de $133.333 con Mastercard, Cabal, Argencard o Diners. Con Mario Kart World y 3 meses de
          Nintendo Switch Online sale <strong>$1.599.999</strong>. Precios vistos el 8/12; confirmalos en la publicación.
        </p>

        <h2 className="mt-8 font-display text-2xl font-black sm:text-3xl">¿Por qué es el regalo ideal?</h2>
        <ul className="mt-4 space-y-3">
          {POR_QUE.map(([t, d]) => (
            <li key={t} className="rounded-2xl border-4 border-[#FFD400] bg-white p-4 text-zinc-900 shadow-[0_6px_0_#9b000c]">
              <p className="font-display text-xl font-black leading-tight">{t}</p>
              <p className="mt-1 text-base leading-snug text-zinc-800">{d}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-8 font-display text-2xl font-black sm:text-3xl">¿Switch 2 u OLED?</h2>
        <table className="mt-4 w-full overflow-hidden rounded-2xl bg-white text-left text-base text-zinc-900">
          <thead className="bg-[#FFD400] font-display font-black">
            <tr>
              <th scope="col" className="px-3 py-2"><span className="sr-only">Diferencia</span></th>
              <th scope="col" className="px-3 py-2">Switch 2</th>
              <th scope="col" className="px-3 py-2">Switch OLED</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            {COMPARA.map(([fila, s2, o]) => (
              <tr key={fila}>
                <th scope="row" className="px-3 py-2 font-bold">{fila}</th>
                <td className="px-3 py-2">{s2}</td>
                <td className="px-3 py-2">{o}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-base leading-relaxed [text-wrap:pretty]">
          La Switch OLED es de la generación anterior y tiene pantalla OLED. Los juegos hechos para Switch 2 solo se juegan en Switch 2.
        </p>
        {guia && (
          <p className="mt-3 text-base">
            <Link href={`/guias/${GUIA_COMPAT}`} data-seccion="nintendo-switch-navidad-guia-compat-comparador" className="font-bold text-white underline underline-offset-4">
              Qué te sirve de la Switch 1 u OLED en la Switch 2 →
            </Link>
          </p>
        )}
      </section>

      {resto.length > 0 && (
        <section aria-label="Otras consolas" className="mx-auto grid max-w-5xl gap-5 px-4 pb-8 md:grid-cols-2">
          {resto.map(c => <Tarjeta key={c.id} c={c} />)}
        </section>
      )}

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
              <Link href={`/guias/${GUIA_COMPAT}`} data-seccion="nintendo-switch-navidad-guia-compat" className="font-bold text-[#B8000E] underline underline-offset-4">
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
            <Link href="/navidad-mercado-libre" data-seccion="nintendo-switch-navidad-a-navidad" className="font-bold text-[#B8000E] underline underline-offset-4">
              Más regalos de Navidad en Mercado Libre →
            </Link>
          </p>
        </div>
      </section>

      <Footer brand="ofertas" />

      {/* Celular: compra del pack principal a un toque. Sticky CSS, sin JS; el pb del <main> evita que tape el footer. */}
      {principal?.id === 'fc27' && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t-4 border-[#FFD400] bg-[#E60012] px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden">
          <div className="flex items-center gap-3">
            <p className="shrink-0 leading-tight">
              <span className="block font-display text-xl font-black tabular-nums">{pesos(principal.precio)}</span>
              <span className="block text-xs font-bold text-[#FFD400]">12 cuotas sin interés</span>
            </p>
            <a
              href={principal.url}
              target="_blank"
              rel={REL}
              data-seccion="nintendo-switch-navidad-cta-sticky-fc27"
              className="presionable flex min-h-14 flex-1 items-center justify-center rounded-full bg-[#FFD400] px-3 text-center font-display text-base font-black leading-tight text-zinc-950 shadow-[0_4px_0_#9b000c]"
            >
              Ver precio y cuotas en Mercado Libre
            </a>
          </div>
        </div>
      )}
    </main>
  )
}
