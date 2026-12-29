// Portada (28/12): solo productos con el link que Raifel generó a mano. Sin precios: el precio se ve en Mercado Libre.
// Las fotos (data/fotos-manuales.json) se leyeron de cada ficha el 28/12; ahí no entran los que no tenían oferta.
import manuales from '@/data/links-manuales.json'
import fotos from '@/data/fotos-manuales.json'

export interface Destacado { id: string; nombre: string; link: string; foto: string }

const FOTOS = (fotos as { fotos: Record<string, string> }).fotos
export const DESTACADOS: Destacado[] = (manuales as { productos: { id: string; nombre: string; link: string }[] }).productos
  .filter(p => FOTOS[p.id])
  // un mismo producto puede tener dos números de ML con el mismo link: una sola tarjeta
  .filter((p, i, a) => a.findIndex(q => q.link === p.link) === i)
  .map(p => ({ ...p, foto: FOTOS[p.id] }))

const GRUPOS: [string, string, RegExp][] = [
  ['celulares', '📱 Celulares', /iphone|galaxy s\d|motorola|redmi|realme|infinix|poco|celular|móvil/i],
  ['notebooks', '💻 Notebooks y PC', /notebook|macbook|mini pc|^pc /i],
  ['tv', '📺 Smart TV y monitores', /smart tv|monitor/i],
  ['aires', '❄️ Aires y electro', /aire|lavarropas|freezer|heladera/i],
  ['tablets', '🎮 Consolas y tablets', /consola|switch|ps5|playstation|xbox|tablet/i],
  ['hogar', '🛋️ Hogar, deportes y más', /(?:)/], // el resto: lo que no entra en los rubros de arriba
]

export default function PortadaAMano() {
  const grupos = GRUPOS.map(([id, titulo, re]) => ({ id, titulo, items: DESTACADOS.filter(p => id === 'hogar'
    ? !GRUPOS.some(([g, , r]) => g !== 'hogar' && r.test(p.nombre))
    : re.test(p.nombre)) })).filter(g => g.items.length)
  return (
    <div id="ofertas" className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 pb-8 scroll-mt-20">
      <h1 className="font-display text-2xl sm:text-4xl font-black leading-tight tracking-tight [text-wrap:balance]">
        Lo que más compran en <span className="text-yellow-400">tecnología, electro y hogar</span>
      </h1>
      <p className="mt-1.5 text-sm text-zinc-400">Tocá un producto para ver el precio de hoy en Mercado Libre.</p>
      <nav aria-label="Rubros destacados" className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {grupos.map(g => (
          <a key={g.id} href={`#${g.id}`} className="chip presionable flex min-h-11 shrink-0 items-center rounded-full border border-yellow-400/50 bg-yellow-400/10 px-4 text-sm font-bold text-yellow-100">
            {g.titulo}
          </a>
        ))}
      </nav>
      {grupos.map(g => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-titulo`} data-seccion={`hoy_mano_${g.id}`} className="mt-6 scroll-mt-16">
          <h2 id={`${g.id}-titulo`} className="font-display text-lg sm:text-2xl font-black mb-3">{g.titulo}</h2>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {g.items.map(p => (
              <li key={p.id}>
                <a href={p.link} target="_blank" rel="sponsored noopener noreferrer" className="presionable flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-2 hover:border-yellow-400">
                  <span className="block aspect-square overflow-hidden rounded-xl bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.foto} alt="" loading="lazy" width={300} height={300} className="h-full w-full object-contain p-2" />
                  </span>
                  <span className="mt-2 line-clamp-3 flex-1 text-[13px] font-semibold leading-snug text-zinc-100">{p.nombre}</span>
                  <span className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-yellow-400 text-sm font-black text-black">Ver precio</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="mt-4 text-xs text-zinc-500">Podemos cobrar comisión por estos links: no cambia tu precio.</p>
    </div>
  )
}
