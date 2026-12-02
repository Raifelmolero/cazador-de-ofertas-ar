import Image from 'next/image'
import Link from 'next/link'
import { miniaturaML } from '@/lib/imagenml'
import { nombreCorto } from '@/lib/nombrecorto'
import { UltVerificacion } from '@/components/PartesTarjeta'
import type { Accesorio } from '@/lib/bundles-notebook'

const precio = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`

/** «Completá tu compra»: accesorios de notebook (lib/bundles-notebook). Server component, sin JS.
 *  Los links son internos (ficha /precio o búsqueda del sitio); el clic a ML vive en la ficha. */
export default function CompletaTuCompra({ items, className = 'max-w-7xl mx-auto px-4 sm:px-6 pt-4' }: { items: Accesorio[]; className?: string }) {
  if (items.length < 2) return null
  return (
    <section aria-labelledby="completa-tu-compra" data-seccion="completa_tu_compra" className={className}>
      <h2 id="completa-tu-compra" className="font-display text-lg sm:text-xl font-black">
        🎒 Completá tu compra
      </h2>
      <p className="mt-0.5 text-base text-zinc-400">Funda, mochila y mouse para la notebook, con el precio que vimos.</p>
      <ul className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {items.map(a => (
          <li key={a.id_ml}>
            <Link
              href={a.href}
              className="flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-2.5 transition-colors hover:border-yellow-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            >
              <span className="relative block h-28 overflow-hidden rounded-xl bg-white">
                {a.url_imagen && (
                  <Image src={miniaturaML(a.url_imagen, 'chica')} alt="" fill unoptimized sizes="(min-width: 640px) 25vw, 50vw" className="object-contain p-1.5" />
                )}
              </span>
              <span className="mt-2 line-clamp-2 text-sm font-medium leading-snug text-zinc-100">{nombreCorto(a.titulo)}</span>
              <span className="mt-1 font-display text-lg font-black tabular-nums text-yellow-400">{precio(a.precio_actual)}</span>
              <UltVerificacion fecha={a.precio_visto} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
