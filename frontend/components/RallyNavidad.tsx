// Sección del Gran Rally Navideño en /regalos-navidad: destacado del día por categoría (14 al 23/12),
// regalos de último momento (desde el 20/12) y las mejores ofertas de cada categoría.
import Link from 'next/link'
import OfertaCard, { type OfertaLight } from '@/components/OfertaCard'
import VentanaRally from '@/components/VentanaRally'
import { getCategoria, ofertasDeCategoria } from '@/lib/categorias'
import type { ProductWithMargins } from '@/lib/productos'
import { esMarcaExcluida, porGanancia } from '@/lib/prioridades'
import { diasDesde, tramoEdad } from '@/lib/frescura'
import { CATEGORIAS_RALLY, TOPE_TECNOLOGIA, ULTIMO_MOMENTO, diasRally, enVentana, ventana } from '@/lib/rally-ml'
import { conOficial } from '@/lib/links-oficiales'

const POR_CATEGORIA = 4
const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const fechaCorta = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`

function ofertasDe(id: string, slugs: string[]): ProductWithMargins[] {
  const vistos = new Set<string>()
  const todas = slugs.flatMap(s => {
    const c = getCategoria(s)
    return c ? ofertasDeCategoria(c) : []
  })
  const unicas = todas.filter(p => !vistos.has(p.id_ml) && !esMarcaExcluida(p.titulo) && !!vistos.add(p.id_ml))
  const cara = (p: ProductWithMargins) => Number(id === 'rally-tecnologia' && p.precio_actual >= TOPE_TECNOLOGIA)
  // sort estable: precios recientes primero, después lo de menos de $3M; adentro manda la ganancia.
  return porGanancia(unicas).sort(
    (a, b) => tramoEdad(diasDesde(a.precio_visto)) - tramoEdad(diasDesde(b.precio_visto)) || cara(a) - cara(b),
  )
}

export default function RallyNavidad({ light }: { light: (p: ProductWithMargins) => OfertaLight }) {
  const categorias = CATEGORIAS_RALLY.map(c => ({ ...c, ofertas: ofertasDe(c.id, c.slugs) })).filter(c => c.ofertas.length > 0)
  const ultimos = porGanancia(
    categorias.flatMap(c => c.ofertas.slice(0, 6)).filter(p => p.precio_actual <= 150_000),
  ).slice(0, 8)
  const vUltimo = ventana(ULTIMO_MOMENTO.desde, ULTIMO_MOMENTO.hasta)

  return (
    <section id="rally" data-seccion="navidad_rally_ml" className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 scroll-mt-20">
      <h2 className="font-display text-xl sm:text-2xl font-black">🎁 Ofertas de Navidad: del 14 al 23 de diciembre</h2>
      <p className="mt-1 max-w-3xl text-sm text-zinc-400">
        Regalos por categoría con el último precio que vimos. Confirmalo en Mercado Libre antes de pagar y mirá la fecha de entrega.
      </p>
      <nav aria-label="Categorías de regalos" className="mt-3 flex flex-wrap gap-2">
        {categorias.map(c => (
          <a key={c.id} href={`#${c.id}`} className="inline-flex min-h-11 items-center rounded-full border border-zinc-700 px-3 text-sm font-bold text-zinc-200">
            {c.nombre}
          </a>
        ))}
      </nav>

      <VentanaRally {...vUltimo} visibleAlBuild={enVentana(vUltimo)} id="ultimo-momento" data-seccion="navidad_ultimo_momento" className="pt-6">
        <h3 className="font-display text-lg font-black">⏰ Regalos de último momento</h3>
        <p className="mt-1 mb-3 text-sm text-zinc-400">
          Antes de pagar, mirá en la publicación si llega antes del 24/12.{' '}
          <Link href="/regalos-navidad/ultimo-momento" className="font-bold text-yellow-400 hover:underline">Ver la guía de último momento →</Link>
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {ultimos.map(p => <OfertaCard key={p.id_ml} producto={light(p)} />)}
        </div>
      </VentanaRally>

      {diasRally().map((dia, i) => {
        const v = ventana(dia)
        return (
          <VentanaRally key={dia} {...v} visibleAlBuild={enVentana(v)} data-seccion="navidad_destacado_dia" className="pt-6">
            <h3 className="font-display text-lg font-black mb-3">⭐ Destacados de hoy, {fechaCorta(dia)}</h3>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {categorias.map(c => {
                const p = c.ofertas[i % c.ofertas.length]
                return (
                  <li key={c.id}>
                    <a href={conOficial(p.url_producto)} target="_blank" rel="sponsored nofollow noopener" className="block h-full rounded-xl border border-yellow-400/30 bg-zinc-900 px-4 py-3 text-sm hover:border-yellow-400">
                      <span className="block text-xs font-bold text-zinc-500">{c.nombre}</span>
                      <span className="line-clamp-2 font-semibold text-zinc-100">{p.titulo}</span>
                      <strong className="text-yellow-400">{pesos(p.precio_actual)} ↗</strong>
                    </a>
                  </li>
                )
              })}
            </ul>
          </VentanaRally>
        )
      })}

      {categorias.map(c => (
        <div key={c.id} id={c.id} data-seccion={c.id.replace(/-/g, '_')} className="pt-6 scroll-mt-20">
          <h3 className="font-display text-lg font-black mb-3">{c.nombre}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {c.ofertas.slice(0, POR_CATEGORIA).map(p => <OfertaCard key={p.id_ml} producto={light(p)} />)}
          </div>
        </div>
      ))}
    </section>
  )
}
