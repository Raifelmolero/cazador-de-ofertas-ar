import TarjetaTop from '@/components/TarjetaTop'
import { cargarLoMasVendido } from '@/lib/lo-mas-vendido-datos'

/** Fichas concretas (notebooks y celulares caros) con precio leído en Mercado Libre, para las calculadoras.
 *  Lee lo-mas-vendido.json (rota sin deploy). Si no hay productos vigentes (lectura de más de 7 días), no muestra nada. */
export default async function FichasTopCalculadora({ className = '' }: { className?: string }) {
  const { productos } = await cargarLoMasVendido()
  const fichas = productos.filter(p => /^(notebooks|celulares)$/i.test(p.categoria) && p.precio >= 1_000_000).slice(0, 3)
  if (fichas.length === 0) return null
  return (
    <section aria-label="Notebooks y celulares con precio de hoy" data-seccion="calc_fichas_top" className={className}>
      <h2 className="font-display text-lg font-black leading-tight text-yellow-400">Si además estás por comprar: notebooks y celulares con precio de hoy</h2>
      <ul className="mt-3 grid gap-3">
        {fichas.map(p => <TarjetaTop key={p.id} p={p} />)}
      </ul>
      <p className="mt-2 text-xs text-zinc-400">Cada precio lleva la fecha y la hora en que se vio en Mercado Libre y puede cambiar. Podemos cobrar comisión por estos links: no cambia tu precio.</p>
    </section>
  )
}
