// Guías de electro sin productos con botón (31/12, Search Console: mucha vista y pocas entradas):
// un camino directo a productos caros relacionados que sí tienen link propio.
import { DESTACADOS, TarjetasDestacadas } from '@/components/PortadaAMano'

const RUBROS: [RegExp, string, RegExp][] = [
  [/frigorias|aire-acondicionado|calor-sin-aire/, 'Aires acondicionados', /^aire acondicionado|^aire /i],
  [/heladera/, 'Heladeras', /^heladera(?! port)/i],
  [/lavarropas/, 'Lavarropas', /lavarropas|lavasecarropas/i],
  [/switch|consola/, 'Consolas', /^consola|^ps5|playstation 5|xbox series/i],
  [/smart-tv/, 'Smart TV', /smart tv/i],
]

export default function ProductosConLink({ slug, seccion }: { slug: string; seccion?: string }) {
  const r = RUBROS.find(([s]) => s.test(slug))
  const items = r ? DESTACADOS.filter(p => r[2].test(p.nombre)).slice(0, 4) : []
  if (!r || !items.length) return null
  return (
    <section aria-label={r[1]} data-seccion={seccion ?? `guia_${slug}_con_link`} className="mb-8">
      <h2 className="font-display text-xl sm:text-2xl font-black mb-3">{r[1]} para mirar hoy</h2>
      <TarjetasDestacadas items={items} />
      <p className="mt-2 text-xs text-zinc-500">Podemos cobrar comisión por estos links: no cambia tu precio.</p>
    </section>
  )
}
