import Image from 'next/image'
import { BOTON_ML } from '@/components/PartesTarjeta'
import { paginaProducto } from '@/lib/links-oficiales'
import { miniaturaML } from '@/lib/imagenml'
import { descuentoPct, pesos, textoVisto, type ListaLlega } from '@/lib/lo-mas-vendido-lista'

/** «Llegan antes del 24»: ticket alto en oferta verificada, con FULL y la entrega que mostraba la ficha hoy. Los links llevan
 *  la etiqueta de afiliado de siempre (paginaML) y rel sponsored. Server component; la portada ya decidió si hay ≥ 2 vigentes. */
export default function LleganAntes({ lista, seccion = 'llegan_antes_home' }: { lista: ListaLlega; seccion?: string }) {
  return (
    <section aria-labelledby="llegan-antes" data-seccion={seccion} className="mt-4">
      <h2 id="llegan-antes" className="font-display text-lg sm:text-xl font-black">🚚 Llegan antes del 24</h2>
      <p className="mt-0.5 text-base text-zinc-400">Con envío Full y en oferta. La entrega es la que mostraba la publicación hoy y puede cambiar según tu código postal.</p>
      <ul className="mt-3 grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2">
        {lista.productos.map(p => {
          const href = paginaProducto(p.url)
          const pct = descuentoPct(p)
          return (
            <li key={p.id} id={`llega-${p.id}`} className="min-w-0 overflow-hidden rounded-2xl border border-yellow-400/30 bg-zinc-900">
              <a href={href} target="_blank" rel="sponsored nofollow noopener" aria-label={`Ver ${p.titulo} en Mercado Libre`} className="relative block h-40 w-full bg-white">
                {p.imagen && <Image src={miniaturaML(p.imagen, 'media')} alt={p.titulo} fill unoptimized sizes="(min-width: 480px) 50vw, 100vw" className="object-contain p-3" />}
              </a>
              <div className="min-w-0 p-3">
                <p className="text-xs font-bold tracking-wide text-yellow-400">{p.categoria.toUpperCase()} · FULL</p>
                <h3 className="mt-0.5 line-clamp-2 break-words text-base font-bold leading-snug text-zinc-100">{p.titulo}</h3>
                <p className="mt-1 font-display text-2xl font-black tabular-nums text-yellow-400">{pesos(p.precio)}</p>
                {p.precio_tachado && (
                  <p className="text-sm leading-snug text-zinc-400">
                    Antes <s>{pesos(p.precio_tachado)}</s>{pct ? ` · ${pct}% menos según la publicación` : ''}
                  </p>
                )}
                {p.cuotas_sin_interes && <p className="text-sm font-extrabold leading-snug text-emerald-400">{p.cuotas_sin_interes} cuotas sin interés</p>}
                <p className="mt-1 text-sm font-bold leading-snug text-zinc-100">🚚 {p.entrega}</p>
                <p className="mt-1 text-xs leading-snug text-zinc-400">Precio y entrega {textoVisto(p.leido_en)}; pueden cambiar.</p>
                <a href={href} target="_blank" rel="sponsored nofollow noopener" className={`${BOTON_ML} mt-2`}>
                  Ver oferta en Mercado Libre →
                </a>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
