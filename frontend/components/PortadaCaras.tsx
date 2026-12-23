import Image from 'next/image'
import Link from 'next/link'
import caras from '@/data/portada-caras.json'
import { diaAR } from '@/lib/destacado-portada'
import { miniaturaML } from '@/lib/imagenml'
import { paginaProducto } from '@/lib/links-oficiales'
import { pesos } from '@/lib/lo-mas-vendido-lista'
import { presupuestosConEquipos } from '@/lib/presupuesto'

const ATAJOS: [slug: string, texto: string][] = [
  ['celular-hasta-400-mil', 'Celular hasta $400 mil'],
  ['celular-hasta-1-millon', 'Celular hasta $1 millón'],
  ['notebook-hasta-1-millon', 'Notebook hasta $1 millón'],
  ['notebook-hasta-2-millones', 'Notebook hasta $2 millones'],
  ['smart-tv-hasta-600-mil', 'TV hasta $600 mil'],
  ['smart-tv-hasta-1-5-millones', 'TV hasta $1,5 millones'],
]

/** Seis productos caros arriba de la portada y atajos por presupuesto (22/12: la portada muestra poco ticket alto).
 *  El precio es el público de la ficha viva (data/portada-caras.json) y solo se muestra el día en que se leyó. */
export default function PortadaCaras() {
  const hoy = diaAR(new Date())
  const vigentes = new Set(presupuestosConEquipos().map(x => x.p.slug))
  const atajos = ATAJOS.filter(([slug]) => vigentes.has(slug))
  return (
    <section data-seccion="hoy_caras" aria-labelledby="hoy-caras" className="mt-4">
      <h2 id="hoy-caras" className="font-display text-lg font-black">Lo que más vale la pena mirar</h2>
      <ul className="mt-2 flex gap-2 overflow-x-auto pb-1">
        {atajos.map(([slug, texto]) => (
          <li key={slug} className="shrink-0">
            <Link href={`/mejor/${slug}`} className="presionable inline-flex min-h-11 items-center rounded-full border border-zinc-700 px-3 text-sm font-bold text-zinc-200 hover:border-yellow-400">
              {texto}
            </Link>
          </li>
        ))}
      </ul>
      <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {caras.map(p => (
          <li key={p.id}>
            <a
              href={paginaProducto(p.url)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="presionable flex h-full flex-col rounded-2xl border border-yellow-400/30 bg-zinc-900 p-2 hover:border-yellow-400"
            >
              <span className="relative block h-28 w-full rounded-xl bg-white">
                <Image src={miniaturaML(p.imagen, 'media')} alt="" fill unoptimized sizes="200px" className="object-contain p-2" />
              </span>
              <span className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-zinc-100">{p.titulo}</span>
              <span className="mt-auto pt-1">
                {diaAR(new Date(p.leido_en)) === hoy && (
                  <span className="block font-display text-xl font-black tabular-nums text-yellow-400">{pesos(p.precio)}</span>
                )}
                <span className="block text-sm font-bold text-emerald-400">Ver oferta →</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-1 text-xs text-zinc-400">
        {caras.some(p => diaAR(new Date(p.leido_en)) === hoy)
          ? 'Precio público leído hoy en cada publicación. Puede cambiar: confirmalo antes de comprar.'
          : 'El precio puede cambiar: miralo en la publicación.'}
      </p>
    </section>
  )
}
