import Image from 'next/image'
import { BOTON_ML } from '@/components/PartesTarjeta'
import { miniaturaML } from '@/lib/imagenml'
import { diaHora, pesos } from '@/lib/lo-mas-vendido-lista'
import { AVISO_PRECIOS } from '@/lib/respuesta-directa'
import type { BloqueRegalos } from '@/lib/guias-regalos-1219'

/** Regalos de las guías «para él» / «para ella» (lib/guias-regalos-1219.ts): precio PÚBLICO con fecha y hora de lectura, cuotas tal
 *  como las mostraba la ficha y la entrega leída (solo si la lectura tiene menos de 24 h). Links oficiales (meli.la) con rel sponsored.
 *  Server component. */
export default function GuiaRegalosBloque({ b, urlGuia }: { b: BloqueRegalos; urlGuia: string }) {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Regalos con el precio leído en Mercado Libre',
    numberOfItems: b.productos.length,
    itemListElement: b.productos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.titulo, url: `${urlGuia}#regalo-${p.id}` })),
  }
  return (
    <section className="mb-8" aria-labelledby="regalos-lista" data-seccion="guia_regalos_1219">
      <h2 id="regalos-lista" className="mb-1 scroll-mt-20 font-display text-xl font-black sm:text-2xl">
        {b.productos.length} ideas con el precio leído el {diaHora(b.lecturaMasVieja).split(' a las ')[0]}
      </h2>
      <p className="mb-3 text-sm leading-relaxed text-zinc-400">
        Precio público de cada publicación en Mercado Libre, con la fecha y la hora en que lo leímos. {AVISO_PRECIOS}
        {b.hayEntrega && ' Entrega: la leyenda que mostraba la ficha en esa lectura, con un domicilio de la Ciudad de Buenos Aires; puede cambiar.'}
      </p>
      <ul className="grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2">
        {b.productos.map(p => (
          <li key={p.id} id={`regalo-${p.id}`} className="min-w-0 scroll-mt-20 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
            <a href={p.link} target="_blank" rel="sponsored nofollow noopener" aria-label={`Ver ${p.titulo} en Mercado Libre`} className="relative block h-40 w-full bg-white">
              {p.imagen && <Image src={miniaturaML(p.imagen, 'media')} alt={p.titulo} fill unoptimized sizes="(min-width: 480px) 50vw, 100vw" className="object-contain p-3" />}
            </a>
            <div className="min-w-0 p-3">
              <p className="text-xs font-bold tracking-wide text-yellow-400">{p.uso.toUpperCase()}</p>
              <h3 className="mt-0.5 break-words text-base font-bold leading-snug text-zinc-100">{p.titulo}</h3>
              <p className="mt-1 font-display text-2xl font-black tabular-nums text-yellow-400">{pesos(p.precio)}</p>
              <p className="text-xs leading-snug text-zinc-400">Precio visto el {diaHora(p.leido_en)} en Mercado Libre, puede cambiar.</p>
              {p.cuotas && <p className="mt-1 text-sm leading-snug text-zinc-300">{p.cuotas}</p>}
              {p.entrega ? (
                <p className="mt-1 text-sm font-bold leading-snug text-zinc-100">
                  🚚 Entrega leída el {diaHora(p.leido_en)}: «{p.entrega}»{p.full ? ' (Full)' : ''}; puede cambiar.
                </p>
              ) : (
                <p className="mt-1 text-sm leading-snug text-zinc-400">Mirá la entrega en la publicación para tu código postal.</p>
              )}
              {p.vendedor && <p className="mt-1 text-xs leading-snug text-zinc-400">Vendedor: {p.vendedor}</p>}
              <a href={p.link} target="_blank" rel="sponsored nofollow noopener" className={`${BOTON_ML} mt-2`}>
                Ver en Mercado Libre →
              </a>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
        Podemos cobrar comisión por estos links: no cambia tu precio. Son sugerencias nuestras según lo que dice cada publicación; no probamos los equipos.
      </p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
    </section>
  )
}
