// Ofertas de la semana: fichas /precio/ destacadas para regalar (lib/mas-elegidos-regalar.ts).
// Se arma sola: si una ficha ya no existe no se lista. Monto solo si la ficha tiene serie con
// valor; sin precio registrado, ningún número. Imagen OG: la que ya genera /hoy.
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import { MAS_ELEGIDOS_REGALAR } from '@/lib/mas-elegidos-regalar'
import { getSeguido, precioActual } from '@/lib/seguimiento'
import { esMarcaExcluida } from '@/lib/prioridades'

const DEALS_URL = 'https://cazadordeofertas.com.ar'
const URL = `${DEALS_URL}/ofertas-de-la-semana`
const TITULO = 'Ofertas de la semana en Mercado Libre | Cazador de Ofertas AR'
const DESCRIPCION = 'Los productos más elegidos para regalar esta semana: consolas, celulares, auriculares y más. Mirá el precio de hoy en Mercado Libre.'
const IMAGEN = [{ url: `${DEALS_URL}/hoy/opengraph-image`, alt: 'Ofertas de la semana — Cazador de Ofertas AR' }]

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  metadataBase: new globalThis.URL(DEALS_URL),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: DESCRIPCION, url: URL, locale: 'es_AR', siteName: 'Cazador de Ofertas AR', images: IMAGEN },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION, images: IMAGEN.map(i => i.url) },
}

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`

export default function OfertasDeLaSemanaPage() {
  const items = MAS_ELEGIDOS_REGALAR.flatMap(e => {
    const s = getSeguido(e.slug)
    if (!s || esMarcaExcluida(s.titulo) || esMarcaExcluida(e.etiqueta)) return []
    const p = s.sinPrecioRegistrado ? 0 : precioActual(s)
    return [{ slug: s.slug, etiqueta: e.etiqueta, img: s.img, precio: p > 0 ? p : 0 }]
  })

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 text-zinc-100">
      <h1 className="font-display text-3xl font-black sm:text-4xl">Ofertas de la semana</h1>
      <p className="mt-2 text-zinc-300">
        Los regalos más elegidos de la semana. Tocá uno para ver el precio de hoy en Mercado Libre.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map(i => (
          <li key={i.slug} className="rounded-2xl border border-zinc-700 bg-zinc-900 p-4">
            <Link href={`/precio/${i.slug}`} data-evento="semana_ficha" className="block hover:opacity-90">
              <span className="block font-display text-base font-black">{i.etiqueta}</span>
              {i.precio > 0 && <span className="mt-1 block text-sm text-zinc-300">Último precio visto: {pesos(i.precio)}</span>}
              <span className="mt-2 inline-block rounded-full bg-green-500/20 px-3 py-1.5 text-sm font-bold text-green-200">
                Ver el precio de hoy →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-zinc-400">
        Más ideas en <Link href="/regalos-navidad" className="underline">Regalos de Navidad</Link>.
      </p>
      <Footer brand="ofertas" />
    </main>
  )
}
