'use client'

import { useEffect, useRef } from 'react'
import { track } from '@/lib/evento'

// Lo que avisa el juego (public/juego/juego.js) → evento de Clarity.
const EVENTOS: Record<string, string> = {
  empezar: 'juego_empezar',
  fin: 'juego_fin',
  ofertas: 'juego_ver_ofertas',
  compartir: 'juego_compartir',
}

/**
 * «Ofertín vuela» a pantalla completa. El juego es un archivo aparte (public/juego/vuela.html)
 * metido en un marco: así three.js no entra en el JavaScript del resto del sitio.
 * z-30: tapa el aviso «Instalá la app» (z-20, AppInstalable) para que no caiga arriba del juego.
 */
export default function JuegoOfertin() {
  const caja = useRef<HTMLElement>(null)

  useEffect(() => {
    const alMensaje = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return
      const que: unknown = (e.data as { ofertin?: unknown } | null)?.ofertin
      if (typeof que !== 'string' || !EVENTOS[que]) return
      track(EVENTOS[que])
      if (que === 'empezar') caja.current?.scrollIntoView()
    }
    window.addEventListener('message', alMensaje)
    return () => window.removeEventListener('message', alMensaje)
  }, [])

  return (
    <section ref={caja} className="relative z-30 h-screen w-full bg-sky-500" style={{ height: '100svh' }}>
      <iframe
        src="/juego/vuela.html"
        title="Ofertín vuela, el juego"
        allow="autoplay; web-share; clipboard-write"
        className="block h-full w-full border-0"
      />
    </section>
  )
}
