'use client'
import { useEffect, useRef, useState } from 'react'

// Buscador de la portada a mano (31/12; Clarity: era lo más tocado de la portada y el 28/12 quedó afuera).
// Filtra las tarjetas que ya están en la página: no descarga nada ni repite la lista en el bundle.
const limpiar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const SINONIMOS: Record<string, string> = { televisor: 'tv', tele: 'tv', telefono: 'celular', compu: 'notebook', computadora: 'notebook', bici: 'bicicleta' }

function filtrar(texto: string): number {
  const terminos = limpiar(texto).split(/\s+/).filter(Boolean).map(t => SINONIMOS[t] ?? t)
  let total = 0
  for (const seccion of document.querySelectorAll<HTMLElement>('#ofertas > section')) {
    const rubro = (seccion.querySelector('h2')?.textContent ?? '').replace('aire libre', '') // «aire» no trae todo Verano
    let visibles = 0
    for (const li of seccion.querySelectorAll('li')) {
      // Coincide desde el comienzo de una palabra, en el nombre o en el título del rubro.
      const donde = ' ' + limpiar(`${li.textContent} ${rubro}`).replace(/[^a-z0-9]+/g, ' ')
      const ok = terminos.every(t => donde.includes(' ' + t))
      li.hidden = !ok
      if (ok) visibles++
    }
    seccion.hidden = terminos.length > 0 && visibles === 0
    for (const d of seccion.querySelectorAll('details')) {
      d.open = terminos.length > 0
      const boton = d.querySelector('summary')
      if (boton) boton.hidden = terminos.length > 0
    }
    total += visibles
  }
  return total
}

export default function BuscadorAMano() {
  const [hay, setHay] = useState<number | null>(null)
  const ref = useRef<HTMLInputElement>(null)
  const buscar = (v: string) => {
    const n = filtrar(v)
    setHay(v.trim() ? n : null)
  }

  // ?q=aire en la URL: búsquedas que se pueden compartir.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q')
    if (!q || !ref.current) return
    ref.current.value = q
    // eslint-disable-next-line react-hooks/set-state-in-effect -- leer la URL solo existe en el cliente
    buscar(q)
  }, [])

  return (
    <form role="search" data-seccion="hoy_buscador" className="mt-3" onSubmit={e => { e.preventDefault(); ref.current?.blur() }}>
      <label htmlFor="buscar-oferta" className="sr-only">Buscar ofertas</label>
      <input
        ref={ref}
        id="buscar-oferta"
        type="search"
        enterKeyHint="search"
        placeholder="Buscá: aire, iphone, notebook…"
        onChange={e => buscar(e.target.value)}
        className="h-12 w-full rounded-full border border-zinc-700 bg-zinc-900 px-4 text-base text-zinc-100 placeholder:text-zinc-400 focus:border-yellow-400 focus:outline-none"
      />
      <p role="status" className="mt-1 text-sm text-zinc-400">
        {hay === null ? '' : hay ? `${hay} ${hay === 1 ? 'producto' : 'productos'}` : 'No tenemos ese producto en la lista. Probá con otra palabra.'}
      </p>
    </form>
  )
}
