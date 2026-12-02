import Link from 'next/link'
import { masElegidosParaRegalar } from '@/lib/mas-elegidos-regalar'

/**
 * Enlaces internos a fichas /precio/ ya existentes. Sin precios en el bloque:
 * el monto vive en cada ficha (hay que reconfirmarlo en ML el día de publicar).
 */
export default function MasElegidosParaRegalar({
  exceptoSlug,
  seccion = 'mas_elegidos_regalar',
}: {
  exceptoSlug?: string
  seccion?: string
}) {
  const items = masElegidosParaRegalar(exceptoSlug)
  if (items.length === 0) return null
  return (
    <nav
      aria-label="Más elegidos para regalar"
      data-seccion={seccion}
      className="max-w-2xl mx-auto px-4 sm:px-6 py-8"
    >
      <h2 className="font-display text-lg font-black text-zinc-100">Más elegidos para regalar</h2>
      <p className="mt-1 text-sm text-zinc-400">
        Consolas y regalos de ticket alto con historial en el sitio. Entrá a la ficha para ver el precio de hoy.
      </p>
      <ul className="mt-4 space-y-2">
        {items.map(it => (
          <li key={it.slug}>
            <Link
              href={`/precio/${it.slug}`}
              className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm font-semibold text-zinc-200 hover:border-yellow-400/40 hover:text-yellow-300"
            >
              <span>{it.etiqueta}</span>
              <span className="shrink-0 text-yellow-400">Ver el precio de hoy →</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm">
        <Link href="/regalos-navidad" className="font-bold text-yellow-400 hover:underline">
          Ver más regalos de Navidad →
        </Link>
        {' · '}
        <Link href="/guias/mejores-regalos-tech-para-navidad-2026" className="font-bold text-yellow-400 hover:underline">
          Guía de regalos tech 2026 →
        </Link>
        {' · '}
        <Link href="/guias/rally-nintendo-que-consola-y-juegos-regalar-2026" className="font-bold text-yellow-400 hover:underline">
          Qué consola Nintendo regalar →
        </Link>
      </p>
    </nav>
  )
}
