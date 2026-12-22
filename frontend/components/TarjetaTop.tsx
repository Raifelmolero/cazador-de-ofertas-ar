import Image from 'next/image'
import { BOTON_ML } from '@/components/PartesTarjeta'
import { paginaProducto } from '@/lib/links-oficiales'
import { miniaturaML } from '@/lib/imagenml'
import { descuentoPct, pesos, textoVisto, type ProductoTop } from '@/lib/lo-mas-vendido-lista'

/** Ícono de respaldo cuando el producto todavía no tiene foto (la relectura nocturna la trae de la ficha). */
function iconoCategoria(categoria: string): string {
  const c = categoria.toLowerCase()
  if (c.includes('consola')) return '🎮'
  if (c.includes('notebook')) return '💻'
  if (c.includes('celular')) return '📱'
  if (c.includes('tv') || c.includes('televisor')) return '📺'
  if (c.includes('auricular')) return '🎧'
  return '🎁'
}

/** Tarjeta de un producto con precio leído en Mercado Libre, armada para invitar a comprar como en Mercado Libre:
 *  foto grande, precio tachado y descuento (solo si la misma lectura trajo el precio anterior), cuotas sin interés
 *  (solo si la misma lectura las trajo) y botón «Ver oferta». Siempre con la fecha y hora de la lectura y el aviso de
 *  que puede cambiar. Solo recibe campos públicos (ProductoTop). Los links llevan la etiqueta de afiliado y rel
 *  sponsored. Server component. */
export default function TarjetaTop({
  p,
  n,
  kicker,
  sinPrecio = false,
  cuotasVisto,
}: {
  p: ProductoTop
  n?: number
  kicker?: string
  /** true: el precio no se leyó hoy; la tarjeta va sin precio (bloque destacado de la portada, que además llega sin
   *  precio tachado, así que tampoco hay %). */
  sinPrecio?: boolean
  /** YYYY-MM-DD en que se vieron las cuotas, cuando no salen de la misma lectura del precio. */
  cuotasVisto?: string
}) {
  const off = descuentoPct(p)
  const href = paginaProducto(p.url)
  return (
    <li id={p.id} className="scroll-mt-20 overflow-hidden rounded-2xl border border-yellow-400/30 bg-zinc-900">
      <div className="sm:flex">
        <a
          href={href}
          target="_blank"
          rel="sponsored nofollow noopener"
          aria-label={`Ver ${p.titulo} en Mercado Libre`}
          className="relative block h-56 w-full shrink-0 bg-white sm:h-auto sm:min-h-52 sm:w-52"
        >
          {p.imagen ? (
            <Image src={miniaturaML(p.imagen, 'media')} alt={p.titulo} fill unoptimized sizes="(min-width: 640px) 208px, 100vw" className="object-contain p-3" />
          ) : (
            <span aria-hidden="true" className="flex h-full min-h-52 items-center justify-center text-6xl text-zinc-300">
              {iconoCategoria(p.categoria)}
            </span>
          )}
          {off !== null && (
            <span className="absolute left-2 top-2 rounded-lg bg-[#FACC15] px-2.5 py-1 font-display text-base font-black leading-none text-black shadow-md">
              -{off}%
            </span>
          )}
        </a>
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <p className="text-xs font-bold tracking-wide text-yellow-400">
            {n ? `${n}. ` : ''}{(kicker ?? p.categoria).toUpperCase()}
          </p>
          <h3 className="mt-0.5 line-clamp-2 text-base font-bold leading-snug text-zinc-100">{p.titulo}</h3>
          {p.precio_tachado && off !== null && (
            <p className="mt-2 text-sm leading-none text-zinc-400">
              <s>{pesos(p.precio_tachado)}</s>
            </p>
          )}
          {!sinPrecio && (
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2 leading-tight">
              <span className="font-display text-3xl font-black tabular-nums text-yellow-400">{pesos(p.precio)}</span>
              {off !== null && <span className="text-lg font-extrabold text-emerald-400">{off}% OFF</span>}
            </p>
          )}
          {p.cuotas_sin_interes && (
            <p className="mt-1 text-base font-extrabold leading-snug text-emerald-400">
              {p.cuotas_sin_interes} cuotas sin interés
              {cuotasVisto && (
                <span className="block text-xs font-normal text-zinc-400">
                  Según la publicación, visto el {cuotasVisto.slice(8, 10)}/{cuotasVisto.slice(5, 7)}.
                </span>
              )}
            </p>
          )}
          {p.nota && <p className="mt-1 text-sm leading-snug text-zinc-300">{p.nota}</p>}
          <p className="mt-1 text-xs leading-snug text-zinc-400">
            {sinPrecio ? 'Mirá el precio de hoy en la publicación; puede cambiar.' : `Precio ${textoVisto(p.leido_en)}; puede cambiar.`}
          </p>
          <a href={href} target="_blank" rel="sponsored nofollow noopener" className={`${BOTON_ML} mt-3`}>
            Ver oferta en Mercado Libre →
          </a>
        </div>
      </div>
    </li>
  )
}
