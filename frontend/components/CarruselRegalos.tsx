import Image from 'next/image'
import Link from 'next/link'
import { miniaturaML } from '@/lib/imagenml'
import { tarjetasRegalo, type TarjetaRegalo } from '@/lib/carrusel-regalos'

/** Fila de tarjetas, compartida con LoMasVendido. */
export function FilaTarjetas({ items }: { items: TarjetaRegalo[] }) {
  return (
    <ul className="mt-2 -mx-4 flex snap-x gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 lg:grid-cols-6">
      {items.map(r => (
        <li key={r.nombre} className="w-[42vw] shrink-0 snap-start sm:w-auto">
          <Link
            href={r.href}
            className="group flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-2 transition-colors hover:border-yellow-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
          >
            <span className="relative block aspect-square overflow-hidden rounded-xl bg-white">
              {r.img ? (
                <Image src={miniaturaML(r.img, 'chica')} alt={r.nombre} fill unoptimized loading="lazy" sizes="(min-width: 1024px) 16vw, (min-width: 640px) 25vw, 44vw" className="object-contain p-1.5" />
              ) : (
                <span className="flex h-full items-center justify-center text-3xl" aria-hidden="true">🎁</span>
              )}
            </span>
            <span className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-zinc-100 group-hover:text-yellow-300">{r.nombre}</span>
            <span className="mt-auto pt-1.5 text-sm font-black tabular-nums text-yellow-400">
              {r.precio ? `$${Math.round(r.precio).toLocaleString('es-AR')}` : 'Ver precio de hoy →'}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** «Los más elegidos para regalar» (lib/carrusel-regalos.ts). Server component, sin JS: en el
 *  celular es una fila con scroll lateral; desde sm, grilla. Todos los links son internos. */
export default function CarruselRegalos({ seccion = 'carrusel_regalos_home' }: { seccion?: string }) {
  const items = tarjetasRegalo()
  if (items.length === 0) return null
  return (
    <section aria-labelledby="regalos-elegidos" data-seccion={seccion} className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
      <h2 id="regalos-elegidos" className="font-display text-lg sm:text-xl font-black">🎁 Los más elegidos para regalar</h2>
      <p className="mt-0.5 text-base text-zinc-400">Celulares, notebooks y regalos grandes. Tocá uno para ver el precio de hoy y su historial.</p>
      <FilaTarjetas items={items} />
      <p className="mt-1 flex flex-wrap gap-x-4 text-sm font-bold">
        <Link href="/guias/iphone-17-pro-max-vs-17-pro-vs-17-cual-regalar" className="inline-flex min-h-11 items-center text-yellow-400 hover:text-yellow-300">Qué iPhone 17 regalar →</Link>
        <Link href="/guias/mejores-notebooks-para-regalar-navidad" className="inline-flex min-h-11 items-center text-yellow-400 hover:text-yellow-300">Qué notebook regalar →</Link>
        <Link href="/regalos-navidad" className="inline-flex min-h-11 items-center text-yellow-400 hover:text-yellow-300">Más regalos de Navidad →</Link>
      </p>
    </section>
  )
}
