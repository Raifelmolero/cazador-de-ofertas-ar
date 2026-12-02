// «Regalo de Navidad por presupuesto» (hasta $500 mil / $1 M / $1,5 M / más) para las páginas de
// notebooks, celulares y smart TV. Solo enlaza a páginas que ya existen: /mejor/<slug> (las que arma
// lib/presupuesto.ts, sin páginas nuevas) y la ficha /precio del recomendado si tiene historial.
// Se muestra hasta Reyes (enlaceNavidadVigente); fuera de esa ventana no va al HTML.
import Link from 'next/link'
import { presupuestosConEquipos, type PresupuestoArmado } from '@/lib/presupuesto'
import { slugPorId } from '@/lib/seguimiento'
import { enlaceNavidadVigente } from '@/lib/navidad-post-bf'

export type RubroNavidad = PresupuestoArmado['p']['comparador']

const TOPES = [
  { tope: 500_000, rotulo: 'Hasta $500 mil' },
  { tope: 1_000_000, rotulo: 'Hasta $1 millón' },
  { tope: 1_500_000, rotulo: 'Hasta $1,5 millones' },
  { tope: Infinity, rotulo: 'Más de $1,5 millones' },
]
const PLURAL: Record<RubroNavidad, string> = { notebooks: 'notebooks', celulares: 'celulares', 'smart-tv': 'smart TV' }
const pesos = (n: number) => `$${n.toLocaleString('es-AR')}`

/** Rubro de una landing BF (/mejores/black-friday-*); undefined si no es notebooks, celulares ni TV. */
export const rubroDeLanding = (slug: string): RubroNavidad | undefined =>
  ({ 'black-friday-notebooks': 'notebooks', 'black-friday-celulares': 'celulares', 'black-friday-smart-tv': 'smart-tv' } as const)[slug as 'black-friday-notebooks']

export default function RegaloNavidadPresupuesto({ rubro, seccion, className = '' }: { rubro: RubroNavidad; seccion: string; className?: string }) {
  if (!enlaceNavidadVigente()) return null
  const paginas = presupuestosConEquipos().filter(x => x.p.comparador === rubro).sort((a, b) => a.p.hasta - b.p.hasta)
  const historial = slugPorId()
  const usados = new Set<string>()
  // Por escalón: la página «hasta $X» más alta que no pasa del tope; en «más de 1,5 M», la más alta que existe.
  const filas = TOPES.flatMap(({ tope, rotulo }) => {
    const x = tope === Infinity ? paginas.filter(p => p.p.hasta > 1_500_000).pop() : paginas.filter(p => p.p.hasta <= tope).pop()
    if (!x || usados.has(x.p.slug)) return []
    usados.add(x.p.slug)
    return [{ rotulo, x, ficha: historial[x.recomendado.id] }]
  })
  if (filas.length === 0) return null
  return (
    <section aria-label="Regalo de Navidad por presupuesto" data-seccion={seccion} className={`rounded-2xl border border-green-400/40 bg-green-500/10 p-4 ${className}`}>
      <h2 className="font-display text-lg font-black text-green-200">🎁 Regalo de Navidad por presupuesto</h2>
      <p className="mt-1 text-sm text-zinc-300">
        Elegí cuánto querés gastar y mirá lo que más trae en {PLURAL[rubro]}. Los precios son los de la última carga y cambian: confirmalos en Mercado Libre.
      </p>
      <ul className="mt-3 space-y-2">
        {filas.map(({ rotulo, x, ficha }) => (
          <li key={x.p.slug} className="rounded-xl bg-black/40 px-3 py-2 text-sm">
            <span className="font-black text-yellow-400">{rotulo}</span>
            <span className="text-zinc-400"> · recomendado {pesos(x.recomendado.precio)}</span>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
              <Link href={`/mejor/${x.p.slug}`} data-evento="navidad_presupuesto" className="font-bold text-green-200 hover:underline">
                Mejores {PLURAL[rubro]} hasta ${x.p.texto} →
              </Link>
              {ficha && (
                <Link href={`/precio/${ficha}`} data-evento="navidad_presupuesto_ficha" className="font-bold text-zinc-200 hover:underline">
                  Historial de precio del recomendado →
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
      <Link href="/regalos-navidad" data-evento="navidad_presupuesto_todos" className="mt-3 inline-block text-sm font-bold text-green-200 hover:underline">
        Todos los regalos de Navidad por presupuesto →
      </Link>
      <p className="mt-2 text-xs text-zinc-400">Para que llegue antes del 24/12, revisá la fecha de entrega en cada publicación.</p>
    </section>
  )
}
