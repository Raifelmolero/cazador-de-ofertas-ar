// Caja de acción contextual: va justo debajo del resultado de una calculadora o
// dentro de una guía. Primero el sitio de ofertas y los enlaces internos; después, más
// chico, el botón a Mercado Libre (link de afiliado, con rel sponsored).
// El clic a ML lo mide Clarity solo (listener global en app/clarity.tsx).

import { TarjetaOfertasCalc } from '@/components/AvisoOfertasCalculadora'

export interface EnlaceCta {
  href: string
  texto: string
}

export default function CtaCalculadora({
  titulo,
  texto,
  ml,
  internos = [],
  nota,
  className = '',
}: {
  titulo: string
  texto?: string
  /** Botón secundario: link de afiliado de ML (busquedaML / url de producto). */
  ml: EnlaceCta
  /** Comparativas, landings o guías del sitio. */
  internos?: EnlaceCta[]
  nota?: string
  className?: string
}) {
  return (
    <aside className={`rounded-2xl border border-yellow-400/40 bg-yellow-400/5 p-4 sm:p-5 ${className}`}>
      <p className="font-display text-lg font-black text-zinc-50 [text-wrap:balance]">{titulo}</p>
      {texto && <p className="mt-1 text-sm text-zinc-400 [text-wrap:pretty]">{texto}</p>}
      <TarjetaOfertasCalc className="mt-3" />
      {internos.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {internos.map(e => (
            <li key={e.href}>
              <a
                href={e.href}
                className="flex min-h-11 items-center rounded-xl border border-yellow-400/60 px-3 text-sm font-bold text-zinc-100 hover:border-yellow-400"
              >
                {e.texto} →
              </a>
            </li>
          ))}
        </ul>
      )}
      <a
        href={ml.href}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="mt-3 flex min-h-11 items-center justify-center rounded-xl border border-zinc-700 px-4 text-center text-sm font-bold text-zinc-300 hover:border-yellow-400"
      >
        {ml.texto} ↗
      </a>
      <p className="mt-3 text-[11px] text-zinc-500">
        {nota ?? 'Link a Mercado Libre: si comprás, ganamos una comisión y el precio para vos es el mismo.'}
      </p>
    </aside>
  )
}
