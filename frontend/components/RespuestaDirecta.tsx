import type { ReactNode } from 'react'
import { diaCompleto, diaHora, pesos, textoVisto, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { AVISO_PRECIOS, quienConviene } from '@/lib/respuesta-directa'
import { nombreCorto } from '@/lib/nombrecorto'

export interface ItemRespuesta {
  p: ProductoTop
  /** Para quién conviene; si falta, sale de lib/para-quien-regalo.ts y, si tampoco está, no se muestra. */
  quien?: string
}

/** «Respuesta directa» arriba de la página: modelo(s), precio leído con día y hora, para quién conviene y la fecha de la
 *  última lectura. Todo sale de los productos que recibe (los mismos JSON que la lista de abajo). Server component. */
export default function RespuestaDirecta({
  intro,
  items,
  actualizado,
  vacio,
}: {
  intro: string
  items: ItemRespuesta[]
  /** ISO de la última lectura mostrada. */
  actualizado: string
  /** Qué mostrar cuando no hay productos con precio reciente. */
  vacio: ReactNode
}) {
  return (
    <section aria-label="Respuesta directa" data-seccion="respuesta_directa" className="rounded-2xl border border-yellow-400/30 bg-yellow-400/5 px-5 py-4 mb-6">
      <p className="text-xs font-bold text-yellow-400 mb-1">RESPUESTA DIRECTA</p>
      {items.length ? (
        <>
          <p className="text-sm text-zinc-200 leading-snug">{intro}</p>
          <ul className="mt-2 space-y-2 text-sm text-zinc-200 leading-snug">
            {items.map(({ p, quien }) => {
              const para = quien ?? quienConviene(p.id)
              return (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="font-bold text-yellow-400 hover:underline">{nombreCorto(p.titulo, 48)}</a>
                  {': '}
                  <span className="font-bold">{pesos(p.precio)}</span> <span className="text-zinc-300">({textoVisto(p.leido_en)})</span>
                  {para && <> Conviene para {para}.</>}
                </li>
              )
            })}
          </ul>
          <p className="mt-2 text-xs text-zinc-300 leading-snug">
            {AVISO_PRECIOS} Última actualización: <time dateTime={actualizado}>{diaCompleto(actualizado)}, {diaHora(actualizado).split(' a las ')[1]}</time>.
          </p>
        </>
      ) : (
        <p className="text-zinc-200 leading-relaxed">{vacio}</p>
      )}
    </section>
  )
}
