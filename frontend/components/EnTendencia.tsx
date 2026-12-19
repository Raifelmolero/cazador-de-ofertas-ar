import Image from 'next/image'
import { BOTON_ML } from '@/components/PartesTarjeta'
import { paginaProducto } from '@/lib/links-oficiales'
import { miniaturaML } from '@/lib/imagenml'
import { pesos, textoVisto, type ListaTop } from '@/lib/lo-mas-vendido-lista'

/** «En tendencia hoy»: grilla compacta de productos de ticket alto con precio leído en Mercado Libre (día y hora). Los links
 *  llevan la etiqueta de afiliado de siempre (paginaML) y rel sponsored. Server component; la portada ya decidió si hay ≥ 3. */
export default function EnTendencia({ lista, seccion = 'en_tendencia_home' }: { lista: ListaTop; seccion?: string }) {
  return (
    <section aria-labelledby="en-tendencia" data-seccion={seccion} className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
      <h2 id="en-tendencia" className="font-display text-lg sm:text-xl font-black">📈 En tendencia hoy en Mercado Libre</h2>
      <p className="mt-0.5 text-base text-zinc-400">Celulares y notebooks de tienda oficial que Mercado Libre marca como «Más vendido». Precio leído en la publicación.</p>
      <ul className="mt-3 grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3">
        {lista.productos.map(p => {
          const href = paginaProducto(p.url)
          return (
            <li key={p.id} id={`tendencia-${p.id}`} className="min-w-0 overflow-hidden rounded-2xl border border-yellow-400/30 bg-zinc-900">
              <a href={href} target="_blank" rel="sponsored nofollow noopener" aria-label={`Ver ${p.titulo} en Mercado Libre`} className="relative block h-40 w-full bg-white">
                {p.imagen && <Image src={miniaturaML(p.imagen, 'media')} alt={p.titulo} fill unoptimized sizes="(min-width: 1024px) 33vw, (min-width: 480px) 50vw, 100vw" className="object-contain p-3" />}
              </a>
              <div className="min-w-0 p-3">
                <p className="text-xs font-bold tracking-wide text-yellow-400">{p.categoria.toUpperCase()}</p>
                <h3 className="mt-0.5 line-clamp-2 break-words text-base font-bold leading-snug text-zinc-100">{p.titulo}</h3>
                <p className="mt-1 font-display text-2xl font-black tabular-nums text-yellow-400">{pesos(p.precio)}</p>
                {p.cuotas_sin_interes && <p className="text-sm font-extrabold leading-snug text-emerald-400">{p.cuotas_sin_interes} cuotas sin interés</p>}
                <p className="mt-1 text-xs leading-snug text-zinc-400">Precio {textoVisto(p.leido_en)}; puede cambiar.</p>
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
