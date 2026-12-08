import Link from 'next/link'
import type { ReactNode } from 'react'
import OfertaCard, { type OfertaLight } from '@/components/OfertaCard'
import type { ProductWithMargins } from '@/lib/productos'
import type { GrupoTemporada } from '@/lib/secciones-temporada'
import { slugPorId } from '@/lib/seguimiento'

/** Vidriera de temporada (Navidad / Verano, lib/secciones-temporada): un renglón por grupo, con
 *  OfertaCard (mismo link de afiliado y conteo de clics que la grilla). Server component; en el
 *  celular cada grupo es una fila con scroll lateral para no empujar el resto de la página.
 *  Sin grupos no renderiza nada. */
export default function SeccionTemporada({
  grupos,
  id,
  titulo,
  bajada,
  seccion,
  verMas,
  children,
  className = 'max-w-7xl mx-auto px-4 sm:px-6 pt-6 scroll-mt-20',
}: {
  grupos: GrupoTemporada[]
  /** ancla (#navidad-hoy, #verano-hoy) */
  id: string
  titulo: string
  bajada?: string
  /** data-seccion (lo cuenta app/clics-ml.tsx) */
  seccion: string
  verMas: { href: string; texto: string }
  /** atajos internos debajo de la vidriera */
  children?: ReactNode
  className?: string
}) {
  if (!grupos.length) return null
  const historial = slugPorId()
  const light = (o: ProductWithMargins): OfertaLight => ({
    id_ml: o.id_ml,
    titulo: o.titulo,
    precio_actual: o.precio_actual,
    precio_anterior: o.precio_anterior,
    descuento_pct: o.descuento_pct,
    minimo_historico: o.minimo_historico,
    relampago: o.relampago,
    url_producto: o.url_producto,
    url_imagen: o.url_imagen,
    precio_visto: o.precio_visto,
    historial: historial[o.id_ml],
  })
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} data-seccion={seccion} className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 id={`${id}-titulo`} className="font-display text-xl sm:text-2xl font-black">
          {titulo}
        </h2>
        <Link href={verMas.href} className="shrink-0 text-sm font-bold text-yellow-400 hover:text-yellow-300">
          {verMas.texto} →
        </Link>
      </div>
      {bajada && <p className="mt-0.5 text-base text-zinc-400">{bajada}</p>}
      {grupos.map(g => (
        <div key={g.id} data-seccion={`${seccion}_${g.id}`} className="pt-4">
          <h3 className="mb-2 flex items-baseline justify-between gap-3 font-display text-lg font-black">
            <span>
              {g.emoji} {g.titulo}
            </span>
            {g.href && (
              <Link href={g.href} className="shrink-0 text-sm font-semibold text-zinc-400 hover:text-yellow-300">
                Ver más
              </Link>
            )}
          </h3>
          <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-4">
            {g.productos.map((o, i) => (
              <li key={o.id_ml} className="w-[46%] shrink-0 snap-start sm:w-auto">
                <OfertaCard producto={light(o)} posicion={i + 1} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      {children}
      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
        Precios vistos en los últimos 7 días: pueden cambiar. Podemos cobrar comisión; pagás lo mismo que entrando directo a Mercado Libre.
      </p>
    </section>
  )
}
