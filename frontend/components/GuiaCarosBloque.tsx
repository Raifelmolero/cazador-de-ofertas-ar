import Link from 'next/link'
import { paginaProducto } from '@/lib/links-oficiales'
import { entregaDe, vendedorDeNota, type BloqueCaros } from '@/lib/guia-caros-perfiles'
import { pesos, textoVisto, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { nombreCorto } from '@/lib/nombrecorto'
import { AVISO_PRECIOS, quienConviene } from '@/lib/respuesta-directa'

const A = 'text-yellow-400 hover:underline'

/** Una línea: modelo (ancla a la tabla), precio PÚBLICO, hora de lectura y «conviene para». */
function Linea({ p }: { p: ProductoTop }) {
  const para = quienConviene(p.id)
  return (
    <li className="text-sm leading-snug text-zinc-300">
      <a href={`#caro-${p.id}`} className={`${A} font-bold`}>{nombreCorto(p.titulo, 64)}</a>
      {': '}
      <strong className="text-zinc-100">{pesos(p.precio)}</strong> ({textoVisto(p.leido_en)}).
      {para && <> Conviene para {para}.</>}
    </li>
  )
}

/** Regalos caros por presupuesto y por perfil, tabla de productos con link de afiliado y entrega de cada ficha.
 *  Todo viene de los JSON de datos (lib/guia-caros-perfiles.ts). Server component. */
export default function GuiaCarosBloque({ b }: { b: BloqueCaros }) {
  const { entregas } = b
  return (
    <div data-seccion="guia_caros_bloque">
      <section className="mb-8" aria-labelledby="caros-presupuesto">
        <h2 id="caros-presupuesto" className="font-display text-xl sm:text-2xl font-black mb-1 scroll-mt-20">Por presupuesto</h2>
        <p className="mb-3 text-sm text-zinc-400 leading-relaxed">Precio público de cada publicación, leído en Mercado Libre; de menor a mayor. {AVISO_PRECIOS}</p>
        <div className="space-y-4">
          {b.franjas.map(f => (
            <div key={f.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
              <h3 className="font-bold text-zinc-100 mb-2">{f.titulo}</h3>
              <ul className="space-y-2">{f.items.map(p => <Linea key={p.id} p={p} />)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8" aria-labelledby="caros-perfil">
        <h2 id="caros-perfil" className="font-display text-xl sm:text-2xl font-black mb-1 scroll-mt-20">Por perfil de quien lo recibe</h2>
        <p className="mb-3 text-sm text-zinc-400 leading-relaxed">Es una sugerencia nuestra según lo que dice cada publicación; no probamos los equipos.</p>
        <div className="space-y-4">
          {b.perfiles.map(pf => (
            <div key={pf.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
              <h3 className="font-bold text-zinc-100">{pf.titulo}</h3>
              <p className="mb-2 text-sm text-zinc-400 leading-snug">{pf.intro}</p>
              <ul className="space-y-2">{pf.items.map(p => <Linea key={p.id} p={p} />)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8" aria-labelledby="caros-tabla">
        <h2 id="caros-tabla" className="font-display text-xl sm:text-2xl font-black mb-3 scroll-mt-20">Los {b.tabla.length} regalos caros con precio de hoy</h2>
        <div className="rounded-xl border border-zinc-800">
          <table className="w-full table-fixed text-left text-xs sm:text-sm">
            <thead className="bg-zinc-900 text-zinc-200">
              <tr>
                <th scope="col" className="w-[44%] px-2 py-2 font-bold sm:px-3">Producto</th>
                <th scope="col" className="w-[26%] px-2 py-2 font-bold sm:px-3">Precio</th>
                <th scope="col" className="w-[30%] px-2 py-2 font-bold sm:px-3">Entrega en la ficha</th>
              </tr>
            </thead>
            <tbody className="text-zinc-400">
              {b.tabla.map(p => {
                const e = entregaDe(p)
                const vend = vendedorDeNota(p)
                return (
                  <tr key={p.id} id={`caro-${p.id}`} className="scroll-mt-20 border-t border-zinc-800 align-top">
                    <th scope="row" className="px-2 py-2 font-semibold text-zinc-200 break-words sm:px-3">
                      {nombreCorto(p.titulo, 64)}
                      {vend && <span className="mt-0.5 block text-xs font-normal text-zinc-400">{vend}</span>}
                      <a href={paginaProducto(p.url)} target="_blank" rel="sponsored nofollow noopener" className="mt-1 inline-flex min-h-11 items-center font-bold text-yellow-400 hover:underline">
                        Ver en Mercado Libre ↗
                      </a>
                    </th>
                    <td className="px-2 py-2 break-words sm:px-3">
                      <strong className="text-zinc-100">{pesos(p.precio)}</strong>
                      <span className="block text-xs">{textoVisto(p.leido_en)}</span>
                    </td>
                    <td className="px-2 py-2 break-words sm:px-3">
                      {e ? e.texto : 'Mirala en la publicación'}
                      {e?.clase === 'despues' && <span className="block text-xs font-bold text-amber-300">Después de Navidad</span>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
          {AVISO_PRECIOS} Podemos cobrar comisión por estos links: no cambia tu precio. Vendedor y entrega son los que mostraba cada ficha cuando leímos el precio, con un domicilio de la Ciudad de Buenos Aires.
        </p>
      </section>

      {(entregas.pronto.length > 0 || entregas.otra.length > 0 || entregas.despues.length > 0) && (
        <section className="mb-8" aria-labelledby="caros-entrega">
          <h2 id="caros-entrega" className="font-display text-xl sm:text-2xl font-black mb-3 scroll-mt-20">Entrega antes de Navidad</h2>
          <div className="space-y-3 text-zinc-400 leading-relaxed">
            <p>Esto es lo que mostraban las publicaciones {entregas.lectura}. No hay una fecha de corte única: depende del producto, del vendedor y de tu código postal.</p>
            {entregas.pronto.length > 0 && <p><strong className="text-zinc-200">Hoy o mañana según la ficha:</strong> {entregas.pronto.join('; ')}.</p>}
            {entregas.otra.length > 0 && <p><strong className="text-zinc-200">Con otra fecha:</strong> {entregas.otra.join('; ')}.</p>}
            {entregas.despues.length > 0 && <p><strong className="text-amber-300">Después de Navidad:</strong> {entregas.despues.join('; ')}.</p>}
            <p>
              La fecha que vale es la que muestra la publicación para tu código postal antes de pagar.{' '}
              <Link href="/hasta-cuando-comprar-para-navidad" className={A}>Más sobre hasta cuándo comprar</Link>.
            </p>
          </div>
        </section>
      )}
    </div>
  )
}
