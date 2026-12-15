// Banner «Regalos de Navidad» (pedido del 27/11/2026: que el tráfico del Black Friday pase a
// Navidad). Va arriba en /hoy (la home de cazadordeofertas.com.ar), /mejores, /black-friday y guías
// de rubros regalables. Se muestra desde el día del Black Friday hasta Reyes (lib/navidad-post-bf.ts);
// fuera de esa ventana no va al HTML. Enlaza a /regalos-navidad y a las dos guías de diciembre.
import Link from 'next/link'
import { enlaceNavidadVigente } from '@/lib/navidad-post-bf'
import { ralliesNoTerminados, ralliesVigentes, ventanaRally } from '@/lib/rallies-navidad'
import VentanaRally from '@/components/VentanaRally'

export const GUIAS_BANNER_NAVIDAD = [
  { href: '/guias/regalos-de-navidad-por-presupuesto', texto: 'Regalos por presupuesto' },
  { href: '/guias/mejores-regalos-tech-para-navidad-2026', texto: 'Mejores regalos tech' },
] as const

export default function EnlaceNavidad({ seccion, className = '' }: { seccion: string; className?: string }) {
  if (!enlaceNavidadVigente()) return null
  return (
    <div
      data-seccion={seccion}
      className={`rounded-2xl border border-green-400/40 bg-green-500/10 px-4 py-3 ${className}`}
    >
      <Link href="/regalos-navidad" data-evento="navidad_enlace" className="block hover:opacity-90">
        <span className="block font-display text-sm font-black text-green-200 sm:text-base">
          🎄 Regalos de Navidad: tecno, árboles y combos por presupuesto →
        </span>
        <span className="mt-0.5 block text-xs text-zinc-300 sm:text-sm">
          Ideas de regalo con precio revisado. Para que llegue antes del 24/12, revisá la fecha de entrega en la publicación.
        </span>
      </Link>
      <div className="mt-2 flex flex-wrap gap-2">
        {GUIAS_BANNER_NAVIDAD.map(g => (
          <Link
            key={g.href}
            href={g.href}
            data-evento="navidad_enlace"
            className="rounded-full border border-green-400/40 bg-zinc-950/60 px-3 py-1.5 text-xs font-bold text-green-100 hover:border-green-300 sm:text-sm"
          >
            📘 {g.texto}
          </Link>
        ))}
        {ralliesNoTerminados().filter(r => r.id !== 'nintendo-switch-navidad').map(r => (
          <VentanaRally key={r.id} {...ventanaRally(r)} visibleAlBuild={ralliesVigentes().some(v => v.id === r.id)}>
            <Link
              href={`/regalos-navidad#${r.id}`}
              data-evento="navidad_enlace_rally"
              className="inline-block rounded-full border border-yellow-400/50 bg-yellow-400/10 px-3 py-1.5 text-xs font-bold text-yellow-200 hover:border-yellow-300 sm:text-sm"
            >
              {r.chip}
            </Link>
          </VentanaRally>
        ))}
        <Link
          href="/ofertas-de-la-semana"
          data-evento="navidad_enlace"
          className="rounded-full border border-green-400/40 bg-zinc-950/60 px-3 py-1.5 text-xs font-bold text-green-100 hover:border-green-300 sm:text-sm"
        >
          🗓️ Ofertas de la semana
        </Link>
      </div>
    </div>
  )
}
