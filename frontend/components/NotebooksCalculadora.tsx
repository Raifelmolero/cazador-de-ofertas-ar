import TarjetaTop from '@/components/TarjetaTop'
import { cargarCalculadoraNotebooks } from '@/lib/lo-mas-vendido-datos'

/** «Notebooks que te recomendamos para este resultado»: 2 o 3 notebooks por perfil, con el precio PÚBLICO leído en la
 *  ficha de Mercado Libre (día y hora) y botón directo a la ficha. Lee data/calculadora-notebooks-ofertas.json (de `main`,
 *  rota sin deploy). Un perfil sin 2 precios de los últimos 7 días no se muestra; sin perfiles, no muestra nada. */
export default async function NotebooksCalculadora({ className = '' }: { className?: string }) {
  const { perfiles } = await cargarCalculadoraNotebooks()
  if (perfiles.length === 0) return null
  return (
    <section aria-labelledby="notebooks-calc" data-seccion="calc_notebooks_resultado" className={className}>
      <h2 id="notebooks-calc" className="font-display text-lg font-black leading-tight text-yellow-400">Notebooks que te recomendamos para este resultado</h2>
      <p className="mt-1 text-sm text-zinc-400">Elegí el perfil que más se parece al tuyo. Cada notebook va con el precio de lista que leímos en Mercado Libre.</p>
      {perfiles.map(pf => (
        <div key={pf.id} data-perfil={pf.id} className="mt-4">
          <h3 className="text-base font-bold text-zinc-100">{pf.titulo}</h3>
          {pf.detalle && <p className="text-sm text-zinc-400">{pf.detalle}</p>}
          <ul className="mt-2 grid gap-3">
            {pf.productos.map(p => <TarjetaTop key={`${pf.id}-${p.id}`} p={p} />)}
          </ul>
        </div>
      ))}
      <p className="mt-3 text-xs text-zinc-400">Cada precio lleva la fecha y la hora en que se vio en Mercado Libre y puede cambiar: confirmalo en la publicación. Podemos cobrar comisión por estos links: no cambia tu precio.</p>
    </section>
  )
}
