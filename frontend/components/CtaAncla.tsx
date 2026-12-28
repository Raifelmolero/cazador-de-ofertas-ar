import Link from 'next/link'
import { miniaturaML } from '@/lib/imagenml'
import { nombreCorto } from '@/lib/nombrecorto'
import { BOTON_ML } from '@/components/PartesTarjeta'
import type { OfertaLight } from '@/components/OfertaCard'
import { conOficial } from '@/lib/links-oficiales'

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`

/**
 * Primer producto, arriba del pliegue: foto, precio y botón de afiliado a la vista.
 * Si hay ficha /precio/, el enlace interno queda debajo del botón (no compite con el clic a ML).
 */
export default function CtaAncla({
  producto,
  seccion,
  titulo = 'Para comprar ahora',
}: {
  producto: OfertaLight
  seccion: string
  titulo?: string
}) {
  return (
    <div data-seccion={seccion} className="mt-4 rounded-2xl border border-[#FACC15]/50 bg-zinc-900 p-3">
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FACC15]">{titulo}</p>
      <a
        href={conOficial(producto.url_producto)}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="flex items-center gap-3"
      >
        {producto.url_imagen && (
          // eslint-disable-next-line @next/next/no-img-element -- foto del CDN de ML, sin optimizador
          <img
            src={miniaturaML(producto.url_imagen, 'chica')}
            alt=""
            width={80}
            height={80}
            fetchPriority="high"
            decoding="async"
            className="h-20 w-20 shrink-0 rounded-xl bg-white object-contain p-1"
          />
        )}
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 text-sm font-bold leading-snug text-zinc-100">{nombreCorto(producto.titulo)}</span>
          <span className="mt-1 block font-display text-2xl font-black leading-none tabular-nums text-[#FACC15]">
            {pesos(producto.precio_actual)}
          </span>
        </span>
      </a>
      <a
        href={conOficial(producto.url_producto)}
        target="_blank"
        rel="sponsored nofollow noopener"
        className={`${BOTON_ML} mt-3`}
      >
        Ver en Mercado Libre
      </a>
      {producto.historial && (
        <Link href={`/precio/${producto.historial}`} className="mt-2 block text-center text-sm font-bold text-zinc-300 hover:text-yellow-300">
          Ver historial de precio →
        </Link>
      )}
    </div>
  )
}
