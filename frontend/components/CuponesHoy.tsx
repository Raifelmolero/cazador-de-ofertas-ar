'use client'
// «Cupones de Mercado Libre hoy»: muestra SOLO cupones confirmados hoy en Mercado Libre.
// Arranca con lo que trae el build (ya filtrado) y, al cargar, baja el JSON del repo
// público para actualizarse sin deploy. Si el fetch falla o el JSON no valida, queda
// lo del build. Todo el texto se renderiza como texto (React lo escapa).
import { useEffect, useState } from 'react'
import { paginaML, SIN_LINK } from '@/lib/afiliado'
import { cuponesConfirmadosHoy, hoyAR, textoCupon, textoConfirmado, validarListaCupones, type CuponDelDia } from '@/lib/cuponesCore'

const FUENTE_JSON = 'https://raw.githubusercontent.com/Raifelmolero/cazador-de-ofertas-ar/main/frontend/data/cupones-del-dia.json'
const CUPONES_OFICIAL = 'https://www.mercadolibre.com.ar/cupones'

export default function CuponesHoy({ inicial }: { inicial: CuponDelDia[] }) {
  const [todos, setTodos] = useState<CuponDelDia[]>(inicial)
  const [ahora, setAhora] = useState<Date | null>(null)

  useEffect(() => {
    // La hora del navegador recién después de montar (evita desajuste de hidratación).
    Promise.resolve().then(() => setAhora(new Date()))
    const ctl = new AbortController()
    fetch(FUENTE_JSON, { cache: 'no-store', signal: ctl.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(new Error('http'))))
      .then(raw => {
        const lista = validarListaCupones(raw)
        if (lista) {
          setTodos(lista)
          setAhora(new Date())
        }
      })
      .catch(() => {
        /* sin red o JSON inválido: queda lo del build */
      })
    return () => ctl.abort()
  }, [])

  // Antes de montar se muestra lo que vino del build (evita desajuste de hidratación);
  // después se vuelve a filtrar con la hora del navegador convertida a hora argentina.
  const lista = ahora ? cuponesConfirmadosHoy(ahora, todos) : inicial
  const fecha = ahora
    ? (([y, m, d]) => `${d}/${m}/${y}`)(hoyAR(ahora).split('-'))
    : null

  const linkCupones = paginaML(CUPONES_OFICIAL)

  return (
    <section data-seccion="cupones_hoy" className="mb-6">
      <h2 className="font-display text-2xl sm:text-3xl font-black mb-3 text-zinc-50">
        🎟️ Cupones de Mercado Libre hoy{fecha ? <span className="text-yellow-400"> · {fecha}</span> : null}
      </h2>

      {lista.map(c => (
        <div key={c.codigo} data-seccion="cupon_del_dia" className="rounded-2xl border-2 border-green-400/50 bg-green-500/10 px-5 py-4 mb-4">
          <p className="text-xs font-bold text-green-300 mb-2">CONFIRMADO HOY{c.campania ? ` · ${c.campania.toUpperCase()}` : ''}</p>
          <p className="font-display text-3xl sm:text-4xl font-black tracking-wider text-zinc-50 select-all">{c.codigo}</p>
          <p className="text-zinc-200 mt-2">{textoCupon(c)}</p>
          {textoConfirmado(c) && <p className="text-xs text-green-300/80 mt-1">{textoConfirmado(c)}</p>}
          <p className="text-xs text-zinc-500 mt-1">
            Se carga en el carrito antes de pagar; si el descuento no aparece en el resumen, no aplica a esa compra.
          </p>
          {c.link && (
            <a
              href={paginaML(c.link)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="mt-3 flex items-center justify-center rounded-xl bg-green-400 px-4 py-3 font-black text-black hover:bg-green-300 transition-colors"
            >
              Ver las ofertas donde usarlo ↗
            </a>
          )}
        </div>
      ))}

      {lista.length === 0 && (
        <div data-seccion="cupones_hoy_vacio" className="rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4">
          <p className="font-bold text-zinc-100">Hoy todavía no confirmamos ningún cupón en Mercado Libre.</p>
          <p className="text-sm text-zinc-400 mt-1">
            Solo mostramos cupones que vimos funcionando en Mercado Libre el mismo día. Mientras tanto, podés ver los que
            tenés disponibles en tu cuenta (los cupones son por usuario).
          </p>
          {/* Sin link a mano a la página de cupones, ese botón quedaba oculto: el paso siguiente son las ofertas. */}
          {linkCupones === SIN_LINK ? (
            <a
              href="#ofertas-arriba"
              data-seccion="cupones_vacio_ofertas"
              className="mt-3 flex items-center justify-center rounded-xl bg-yellow-400 px-4 py-3 font-black text-black hover:bg-yellow-300 transition-colors"
            >
              🔥 Ver productos en oferta ↓
            </a>
          ) : (
            <a
              href={paginaML(CUPONES_OFICIAL)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="mt-3 flex items-center justify-center rounded-xl bg-yellow-400 px-4 py-3 font-black text-black hover:bg-yellow-300 transition-colors"
            >
              Ver mis cupones en Mercado Libre ↗
            </a>
          )}
          <p className="text-xs text-zinc-500 mt-2">Página oficial: mercadolibre.com.ar/cupones (pide iniciar sesión).</p>
        </div>
      )}
    </section>
  )
}
