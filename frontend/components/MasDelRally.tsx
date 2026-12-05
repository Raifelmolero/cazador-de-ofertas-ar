import Link from 'next/link'
import { rallyDeFicha } from '@/lib/rallies-navidad'

/**
 * En la ficha de un producto de un rally (Nintendo o L’Oréal): las otras fichas del mismo grupo y la guía.
 * Enlaces internos, sin montos: el precio vive en cada ficha. No depende de la fecha, así que sigue
 * enlazando después del rally.
 */
export default function MasDelRally({ slug }: { slug: string }) {
  const r = rallyDeFicha(slug)
  if (!r) return null
  const otras = r.fichas.filter(f => f.slug !== slug)
  if (otras.length === 0) return null
  return (
    <nav aria-label={r.masDe} data-seccion={`mas_del_${r.id}`} className="text-sm">
      <p className="font-bold text-zinc-300 mb-2">{r.masDe}</p>
      <ul className="flex flex-wrap gap-2">
        {otras.map(f => (
          <li key={f.slug}>
            <Link
              href={`/precio/${f.slug}`}
              data-evento="ficha_mas_del_rally"
              className="inline-block rounded-full border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-bold text-zinc-200 hover:border-yellow-400/50 hover:text-yellow-300"
            >
              {f.nombre}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3">
        <Link href={`/guias/${r.guia.slug}`} data-evento="ficha_guia_rally" className="font-bold text-yellow-400 hover:underline">
          📘 {r.guia.texto} →
        </Link>
      </p>
    </nav>
  )
}
