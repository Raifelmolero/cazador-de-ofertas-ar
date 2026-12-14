import Image from 'next/image'
import { BOTON_ML } from '@/components/PartesTarjeta'
import { paginaML } from '@/lib/afiliado'
import { miniaturaML } from '@/lib/imagenml'
import { pesos, textoVisto, type ProductoTop } from '@/lib/lo-mas-vendido-lista'

/** Tarjeta de un producto con precio leído en Mercado Libre (fecha y hora de la lectura + aviso de que puede cambiar).
 *  Solo recibe campos públicos (ProductoTop). El link lleva la etiqueta de afiliado y rel sponsored. Server component. */
export default function TarjetaTop({ p, n, kicker }: { p: ProductoTop; n?: number; kicker?: string }) {
  return (
    <li id={p.id} className="scroll-mt-20 rounded-2xl border border-yellow-400/30 bg-zinc-900 p-3 sm:p-4">
      <div className="flex gap-3">
        <span className="relative block h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-white sm:h-32 sm:w-32">
          {p.imagen ? (
            <Image src={miniaturaML(p.imagen, 'chica')} alt={p.titulo} fill unoptimized sizes="128px" className="object-contain p-1.5" />
          ) : (
            <span aria-hidden="true" className="flex h-full items-center justify-center text-4xl text-zinc-300">🎁</span>
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-wide text-yellow-400">
            {n ? `${n}. ` : ''}{(kicker ?? p.categoria).toUpperCase()}
          </p>
          <h3 className="mt-0.5 line-clamp-3 text-base font-bold leading-snug text-zinc-100">{p.titulo}</h3>
          <p className="mt-1 font-display text-2xl font-black leading-tight tabular-nums text-yellow-400">{pesos(p.precio)}</p>
          {p.precio_tachado && <p className="text-sm text-zinc-400">La publicación mostraba <s>{pesos(p.precio_tachado)}</s> como precio anterior.</p>}
          {p.nota && <p className="mt-0.5 text-sm font-bold leading-snug text-zinc-200">{p.nota}</p>}
          <p className="mt-0.5 text-sm leading-snug text-zinc-300">Precio {textoVisto(p.leido_en)}; puede cambiar.</p>
        </div>
      </div>
      <a
        href={paginaML(p.url)}
        target="_blank"
        rel="sponsored nofollow noopener"
        className={`${BOTON_ML} mt-3`}
      >
        Ver en Mercado Libre
      </a>
    </li>
  )
}

