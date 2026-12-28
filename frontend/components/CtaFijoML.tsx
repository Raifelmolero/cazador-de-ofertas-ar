'use client'

import { useEffect, useRef, useState } from 'react'
// Cliente: los datos llegan ya convertidos del servidor; así el mapa de links no viaja al navegador.
import { paginaML as conOficial } from '@/lib/afiliado'

/**
 * Barra fija en celular: aparece al scrollear (el destacado de arriba ya es el
 * CTA mientras se ve) y deja el botón a mano durante toda la lectura.
 * El clic sale como link a ML normal: lo cuentan clarity.tsx y clics-ml.tsx.
 */
export default function CtaFijoML({
  titulo,
  precio,
  url,
  desde = 380,
  seccion = 'cta-fijo',
  sobreNav = false,
}: {
  titulo: string
  precio: string
  url: string
  desde?: number
  seccion?: string
  /** hay barra inferior (components/NavInferior): la barra se apoya encima en vez de taparla */
  sobreNav?: boolean
}) {
  const [visible, setVisible] = useState(false)
  const barra = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // Se esconde ANTES de que el footer entre en pantalla: así la barra nunca tapa el último contenido ni los links del footer.
    const onScroll = () => {
      const footer = document.querySelector('footer')
      const alto = (barra.current?.offsetHeight ?? 80) + (sobreNav ? 56 : 0)
      const cercaFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight + alto : false
      setVisible(window.scrollY > desde && !cercaFooter)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [desde, sobreNav])

  return (
    <div
      ref={barra}
      data-seccion={seccion}
      aria-hidden={!visible}
      className={`sm:hidden fixed inset-x-0 ${sobreNav ? 'bottom-[calc(3.5rem+env(safe-area-inset-bottom))]' : 'bottom-0'} z-20 border-t border-zinc-800 bg-zinc-950/95 backdrop-blur-md px-4 py-3 flex items-center gap-3 transition-transform duration-200 ${visible ? 'translate-y-0' : sobreNav ? 'pointer-events-none translate-y-[calc(100%+3.5rem)]' : 'translate-y-full'}`}
    >
      <div className="min-w-0 flex-1">
        <p className="text-base text-zinc-300 truncate">{titulo}</p>
        <p className="font-display text-lg font-black text-yellow-400 leading-tight">{precio}</p>
      </div>
      <a
        href={conOficial(url)}
        target="_blank"
        rel="sponsored nofollow noopener"
        tabIndex={visible ? 0 : -1}
        className="flex min-h-12 w-[46%] shrink-0 items-center justify-center rounded-xl bg-[#FACC15] px-2 text-center text-base font-black leading-tight text-black presionable"
      >
        Ver en Mercado Libre
      </a>
    </div>
  )
}
