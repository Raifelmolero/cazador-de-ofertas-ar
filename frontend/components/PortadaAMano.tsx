// Portada (28/12): solo productos con el link que Raifel generó a mano. Sin precios: el precio se ve en Mercado Libre.
// Las fotos (data/fotos-manuales.json) se leyeron de cada ficha el 28/12; ahí no entran los que no tenían oferta.
import Link from 'next/link'
import manuales from '@/data/links-manuales.json'
import fotos from '@/data/fotos-manuales.json'
import BuscadorAMano from '@/components/BuscadorAMano'

export interface Destacado { id: string; nombre: string; link: string; foto: string }

const FOTOS = (fotos as { fotos: Record<string, string> }).fotos
export const DESTACADOS: Destacado[] = (manuales as { productos: { id: string; nombre: string; link: string }[] }).productos
  .filter(p => FOTOS[p.id])
  // un mismo producto puede tener dos números de ML con el mismo link: una sola tarjeta
  .filter((p, i, a) => a.findIndex(q => q.link === p.link) === i)
  .map(p => ({ ...p, foto: FOTOS[p.id] }))

// El orden es el de la portada y también el de prioridad: cada producto entra en el primer rubro que coincide.
const GRUPOS: [string, string, RegExp][] = [
  ['verano', '☀️ Verano y aire libre', /pileta|parrilla|paddle|el[aá]stica|carpa|generador|desmalezadora|heladera port[aá]til/i],
  ['aires', '❄️ Aires, heladeras y lavado', /aire acondicionado|^aire |lavarropas|lavasecarropas|freezer|heladera|termotanque/i],
  ['celulares', '📱 Celulares', /iphone|galaxy s\d|motorola|redmi|realme|infinix|poco|celular|móvil/i],
  ['notebooks', '💻 Notebooks y PC', /notebook|macbook|mini pc|^pc /i],
  ['tv', '📺 Smart TV y monitores', /smart tv|monitor/i],
  ['deportes', '🚲 Bicis, monopatines y gimnasio', /bicicleta|monopat[ií]n|gimnasio|cinta de correr/i],
  ['camaras', '📷 Cámaras, drones y relojes', /c[aá]mara|drone|proyector|reloj|smartwatch/i],
  ['tablets', '🎮 Consolas y tablets', /consola|switch|ps5|playstation|xbox|tablet/i],
  ['hogar', '🛋️ Hogar y más', /(?:)/], // el resto: lo que no entra en los rubros de arriba
]

// Orden en pantalla (31/12): primero los regalos caros, que fueron lo que más se vendió el 18/12.
const ORDEN = ['celulares', 'notebooks', 'tablets', 'tv', 'verano', 'aires', 'deportes', 'camaras', 'hogar']

// Tarjetas visibles por rubro (31/12): con los 831 abiertos la portada medía 190 pantallas de celular.
const A_LA_VISTA = 8

export const rubroDe = (nombre: string) => (GRUPOS.find(([, , re]) => re.test(nombre)) as [string, string, RegExp])[0]

export function TarjetasDestacadas({ items }: { items: Destacado[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
      {items.map(p => (
        <li key={p.id}>
          <a href={p.link} target="_blank" rel="sponsored noopener noreferrer" className="presionable flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-2 hover:border-yellow-400">
            <span className="block aspect-square overflow-hidden rounded-xl bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.foto} alt={p.nombre} loading="lazy" width={300} height={300} className="h-full w-full object-contain p-2" />
            </span>
            <span className="mt-2 line-clamp-3 flex-1 text-[13px] font-semibold leading-snug text-zinc-100">{p.nombre}</span>
            <span className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-yellow-400 text-sm font-black text-black">Ver precio</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function PortadaAMano() {
  const grupos = ORDEN.map(o => GRUPOS.find(([id]) => id === o) as [string, string, RegExp])
    .map(([id, titulo]) => ({ id, titulo, items: DESTACADOS.filter(p => rubroDe(p.nombre) === id) }))
    .filter(g => g.items.length)
  return (
    <div id="ofertas" className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 pb-8 scroll-mt-20">
      <h1 className="font-display text-2xl sm:text-4xl font-black leading-tight tracking-tight [text-wrap:balance]">
        Ofertas en <span className="text-yellow-400">tecnología, verano y hogar</span>
      </h1>
      <p className="mt-1.5 text-sm text-zinc-400">Tocá un producto para ver el precio de hoy en Mercado Libre.</p>
      <BuscadorAMano />
      <nav aria-label="Rubros destacados" className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {/* Reyes: hasta el 6/1. */}
        <Link href="/guias/regalos-de-reyes-2027-segun-presupuesto" data-seccion="hoy_chip_reyes" className="presionable flex min-h-11 shrink-0 items-center rounded-full bg-yellow-400 px-4 text-sm font-black text-black">
          🎁 Reyes
        </Link>
        {grupos.map(g => (
          <a key={g.id} href={`#${g.id}`} className="chip presionable flex min-h-11 shrink-0 items-center rounded-full border border-yellow-400/50 bg-yellow-400/10 px-4 text-sm font-bold text-yellow-100">
            {g.titulo}
          </a>
        ))}
      </nav>
      {grupos.map(g => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-titulo`} data-seccion={`hoy_mano_${g.id}`} className="mt-6 scroll-mt-16">
          <h2 id={`${g.id}-titulo`} className="font-display text-lg sm:text-2xl font-black mb-3">{g.titulo}</h2>
          <TarjetasDestacadas items={g.items.slice(0, A_LA_VISTA)} />
          {g.items.length > A_LA_VISTA && (
            <details className="mt-2.5">
              <summary className="presionable mb-2.5 flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-yellow-400/50 text-sm font-bold text-yellow-100">
                Ver {g.items.length - A_LA_VISTA} más
              </summary>
              <TarjetasDestacadas items={g.items.slice(A_LA_VISTA)} />
            </details>
          )}
        </section>
      ))}
      <p className="mt-4 text-xs text-zinc-500">Podemos cobrar comisión por estos links: no cambia tu precio.</p>
    </div>
  )
}
