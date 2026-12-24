'use client'

import { useEffect } from 'react'
import { track } from '@/lib/evento'
import { enModoApp } from '@/components/AppInstalable'
import { aEtiquetaSitio, ETIQUETA_CALC, ETIQUETA_META, ETIQUETA_SITIO, ETIQUETAS_REDES } from '@/lib/afiliado'

// Evento "clic_ml" en Vercel Analytics por cada clic que sale a Mercado Libre:
// muestra qué página y qué tipo de link llevan gente a comprar.
const ML = /(^|\.)(mercadolibre\.com(\.ar)?|meli\.la)$/
const ALIEXPRESS = /(^|\.)(aliexpress\.com|s\.click\.aliexpress\.com)$/

// Mismo deploy, dos dominios: los clics hechos en calculadoraml.com.ar llevan su
// propia etiqueta (lib/afiliado: `sitio` hasta que se cree la del panel).
const CALCULADORA = /(^|\.)calculadoraml\.com\.ar$/

// La visita vino de un anuncio de Meta o de una red (link de la bio o del post con
// `?utm_source=instagram`, etc.): se recuerda en la pestaña para que los clics de
// las páginas siguientes salgan con la etiqueta de esa red y el panel de ML
// muestre qué red vende. Todas estas etiquetas existen en el panel (19/11),
// salvo `meta`, que se crea al arrancar los anuncios.
// `utm_source=calcml` (links de la calculadora al sitio de ofertas) NO está acá a propósito: sirve
// para medir el origen en Analytics, pero los clics a ML salen con `sitio` (calcml: 0 ventas).
const ORIGENES = new Set([ETIQUETA_META, ...ETIQUETAS_REDES])

function etiquetaVisita(): string {
  const propia = CALCULADORA.test(window.location.hostname) ? ETIQUETA_CALC : ETIQUETA_SITIO
  try {
    const utm = (new URLSearchParams(window.location.search).get('utm_source') ?? '').toLowerCase()
    if (ORIGENES.has(utm)) sessionStorage.setItem('cz_origen', utm)
    const origen = sessionStorage.getItem('cz_origen')
    return origen && ORIGENES.has(origen) ? origen : propia
  } catch {
    return propia
  }
}

export default function ClicsML() {
  useVistasSeccion()
  useEffect(() => {
    // Antes de que el navegador siga el link (clic, rueda, mantener apretado en
    // el celular, «abrir en pestaña nueva»): web → sitio (o meta). Ver lib/afiliado.
    const etiqueta = etiquetaVisita()
    const marcarSitio = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || !ML.test(a.hostname)) return
      const nuevo = aEtiquetaSitio(a.href, etiqueta)
      if (nuevo) a.href = nuevo
    }
    // Barrido (27/11): además del evento, los <a> visibles pasan a `sitio` apenas hidrata la página.
    // Cubre lo que no dispara clic/puntero: «copiar dirección del link», compartir desde el menú del
    // navegador, arrastrar, lectores de pantalla. Solo `<a>` del DOM; JSON-LD y /ofertas-hoy.json no se tocan.
    const barrer = () => {
      document.querySelectorAll<HTMLAnchorElement>('a[href*="matt_word="]').forEach(a => {
        if (!ML.test(a.hostname)) return
        const nuevo = aEtiquetaSitio(a.href, etiqueta)
        if (nuevo) a.href = nuevo
      })
    }
    // Calculadora (22/12): sin barrido. El panel contaba miles de clics `calcml` y 0 ventas, y en
    // Analytics casi no había toques: los links se marcaban solos al cargar y los seguía cualquier
    // robot. Ahí `calcml` sale solo cuando alguien toca el link (marcarSitio); si no, queda `web`.
    const conBarrido = !(CALCULADORA.test(window.location.hostname) && etiqueta === ETIQUETA_CALC)
    if (conBarrido) barrer()
    let pendiente = 0
    const mo = new MutationObserver(() => {
      if (pendiente) return
      pendiente = window.setTimeout(() => {
        pendiente = 0
        barrer()
      }, 300)
    })
    if (conBarrido) mo.observe(document.body, { childList: true, subtree: true })
    const eventos = ['pointerdown', 'touchstart', 'mousedown', 'click', 'auxclick', 'contextmenu', 'keydown'] as const
    for (const ev of eventos) document.addEventListener(ev, marcarSitio, { capture: true, passive: true })
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      // Botones con evento propio (ej. `calcml_oferta_boton`, cuadro de las calculadoras, lib/calc-ofertas.ts):
      // se mide además del clic_ml de abajo.
      const evento = a.dataset.evento
      if (evento && /^[a-z0-9_]{1,40}$/.test(evento)) {
        track(evento, { pagina: window.location.pathname, mla: a.dataset.mla ?? '' })
      }
      let url: URL
      try {
        url = new URL(a.href, window.location.href)
      } catch {
        return
      }
      if (url.pathname.endsWith('.ics')) {
        track('agenda_click', { pagina: window.location.pathname })
        return
      }
      if (url.hostname === 't.me' && url.searchParams.get('start')?.startsWith('MLA')) {
        track('alerta_click', { pagina: window.location.pathname })
        return
      }
      if (ALIEXPRESS.test(url.hostname)) {
        track('clic_aliexpress', { pagina: window.location.pathname })
        return
      }
      if (!ML.test(url.hostname) || url.pathname.startsWith('/ayuda')) return
      track('clic_ml', {
        pagina: window.location.pathname,
        destino: url.hostname + url.pathname.slice(0, 40),
        etiqueta: url.searchParams.get('matt_word') ?? 'sin_etiqueta',
        ticket_alto: a.closest('[data-ticket-alto]') ? 'si' : 'no',
        seccion: a.closest('[data-seccion]')?.getAttribute('data-seccion') ?? 'grilla',
        // Abierto como app instalada o en el navegador: ¿los que instalan compran más?
        modo: enModoApp() ? 'app' : 'web',
      })
      // Aviso de «Seguinos» (components/AvisoSeguir.tsx): se entera del clic, no lo toca.
      window.dispatchEvent(new Event('cz:clic-ml'))
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => {
      mo.disconnect()
      if (pendiente) window.clearTimeout(pendiente)
      document.removeEventListener('click', onClick, { capture: true })
      for (const ev of eventos) document.removeEventListener(ev, marcarSitio, { capture: true })
    }
  }, [])
  return null
}

// Vistas de sección: una vez por sección y página, para comparar vistas vs clics
// (ej. destacado visto N veces, M clics). Solo mide secciones marcadas con data-seccion.
export function useVistasSeccion() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const vistas = new Set<string>()
    const io = new IntersectionObserver(
      entries => {
        for (const en of entries) {
          if (!en.isIntersecting) continue
          const s = (en.target as HTMLElement).dataset.seccion
          if (!s || vistas.has(s)) continue
          vistas.add(s)
          io.unobserve(en.target)
          track('vista_seccion', { pagina: window.location.pathname, seccion: s })
        }
      },
      { threshold: 0.5 },
    )
    document.querySelectorAll('[data-seccion]').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}
