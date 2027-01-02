// «Ofertín vuela» (2/1/2027): juego de 45 segundos para el celular. El juego vive en public/juego/
// (reglas y ajustes arriba de juego.js); esta página lo muestra y explica cómo se juega.
// Los premios son del juego, sin valor en plata: las reglas del programa de afiliados de Mercado Libre
// no dejan ofrecer recompensas a cambio de una condición. No sumar cupones, sorteos ni plata acá.
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import JuegoOfertin from '@/components/JuegoOfertin'
import { DEALS_URL, MARCA } from '@/lib/marca'

const URL = `${DEALS_URL}/juego`
const TITULO = 'Ofertín vuela: el juego del Cazador de Ofertas'
const DESCRIPCION =
  'Juego gratis para el celular: volá con Ofertín en su avión de cartón, cazá ofertas y esquivá los precios inflados. 45 segundos por partida, sin instalar nada.'

export const metadata: Metadata = {
  metadataBase: new globalThis.URL(DEALS_URL),
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: DESCRIPCION, url: URL, type: 'website', locale: 'es_AR', siteName: MARCA },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION },
}

const COMO = [
  ['👆', 'Deslizá el dedo', 'El avión va para donde lo llevás. En la compu, usá el mouse o las flechas.'],
  ['🏷️', 'Cazá ofertas', 'Cada producto que tocás suma uno. Si cazás 20 seguidos o pasás por un aro, vas con turbo.'],
  ['🎈', 'Esquivá los globos rojos', 'Son precios inflados: tenés 3 vidas y cada choque te saca una.'],
  ['🐶', 'Ganá compañía', 'Con 50 ofertas en una partida se sube Changuito, y con 100 tu avión pasa a ser dorado.'],
] as const

const RUBROS = [
  ['celulares', '📱 Celulares'],
  ['notebooks', '💻 Notebooks'],
  ['tv', '📺 Smart TV'],
  ['aires', '❄️ Aires'],
] as const

export default function JuegoPage() {
  return (
    <main className="min-h-screen">
      <JuegoOfertin />

      <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
        <a href={DEALS_URL} className="font-display text-lg font-extrabold tracking-tight">
          🎯 <span className="text-yellow-400">Cazador de Ofertas</span>
        </a>
        <h1 className="mt-4 font-display text-2xl font-black sm:text-4xl">Ofertín vuela: cómo se juega</h1>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {COMO.map(([icono, titulo, texto]) => (
            <li key={titulo} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="font-display text-lg font-black">
                {icono} {titulo}
              </p>
              <p className="mt-1 text-base text-zinc-300">{texto}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-zinc-400">
          Es gratis y no pide datos. Los premios son del juego: no hay sorteos, cupones ni plata. Tu récord queda guardado en tu celular.
        </p>

        <h2 className="mt-10 font-display text-xl font-black">Ahora, las ofertas de verdad</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {RUBROS.map(([id, texto]) => (
            <a
              key={id}
              href={`${DEALS_URL}/#${id}`}
              className="flex min-h-11 items-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-base font-semibold text-zinc-100 hover:border-yellow-400/50"
            >
              {texto}
            </a>
          ))}
        </div>
      </div>

      <Footer brand="ofertas" />
    </main>
  )
}
