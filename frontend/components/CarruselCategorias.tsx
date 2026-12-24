'use client'

// Carrusel de categorías del celular (24/12/2026): tarjetas que se deslizan con el dedo (scroll-snap, no gira solo).
// La del medio se agranda y se pinta en amarillo de marca. Sin JS siguen andando los links (cada tarjeta tiene href).
// «Precio histórico más bajo» usa el filtro que ya existe (minimo_historico del historial real del bot).
import { useEffect, useRef, useState } from 'react'
import { aplicarFiltro } from '@/components/ChipsHero'
import type { DetalleFiltro } from '@/lib/rubros-filtro'

type Item = { emoji: string; nombre: string; href: string; filtro?: DetalleFiltro }

const ITEMS: Item[] = [
  { emoji: '🔥', nombre: 'Más vendidos', href: '/lo-mas-vendido' },
  { emoji: '📉', nombre: 'Precio histórico más bajo', href: '?minimos=1#ofertas', filtro: { minimos: true } },
  { emoji: '💻', nombre: 'Notebooks', href: '?categoria=notebooks#ofertas', filtro: { rubro: 'notebooks' } },
  { emoji: '📱', nombre: 'Celulares', href: '?categoria=celulares#ofertas', filtro: { rubro: 'celulares' } },
  { emoji: '🎮', nombre: 'Consolas', href: '/consolas-para-regalar-en-navidad' },
  { emoji: '📺', nombre: 'TVs', href: '?categoria=smart-tv#ofertas', filtro: { rubro: 'smart-tv' } },
  { emoji: '🎁', nombre: 'Reyes', href: '/regalos-navidad' },
  { emoji: '🏠', nombre: 'Hogar', href: '/hogar' },
  { emoji: '🛠️', nombre: 'Herramientas', href: '?categoria=herramientas-electricas#ofertas', filtro: { rubro: 'herramientas-electricas' } },
  { emoji: '☀️', nombre: 'Verano', href: '/verano' },
]

export default function CarruselCategorias() {
  const caja = useRef<HTMLUListElement>(null)
  const [activo, setActivo] = useState(0)

  useEffect(() => {
    const el = caja.current
    if (!el) return
    let raf = 0
    const medir = () => {
      raf = 0
      const centro = el.scrollLeft + el.clientWidth / 2
      let mejor = 0
      let dist = Infinity
      Array.from(el.children).forEach((c, i) => {
        const h = c as HTMLElement
        const d = Math.abs(h.offsetLeft + h.offsetWidth / 2 - centro)
        if (d < dist) { dist = d; mejor = i }
      })
      setActivo(mejor)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(medir) }
    medir()
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => { el.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  return (
    <nav aria-label="Categorías" className="xl:hidden">
      <ul
        ref={caja}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[30%] py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {ITEMS.map((it, i) => {
          const on = i === activo
          return (
            <li key={it.nombre} className="shrink-0 snap-center">
              <a
                href={it.href}
                onClick={it.filtro ? e => aplicarFiltro(e, it.filtro!) : undefined}
                className={`flex h-24 w-28 flex-col items-center justify-center gap-1 rounded-2xl border px-2 text-center text-sm font-bold leading-tight transition-[transform,background-color,color] duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                  on ? 'scale-110 border-yellow-300 bg-[#FACC15] text-black' : 'scale-95 border-zinc-700 bg-zinc-900 text-zinc-200'
                }`}
              >
                <span aria-hidden="true" className="text-3xl">{it.emoji}</span>
                <span>{it.nombre}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
