// Cupón de Afiliados ML para Nintendo (mail del 11/12/2026): NAVIDADNINTENDO, $25.000 OFF,
// solo 30 cupones, válido hasta el 19/12. Productos Nintendo con 12 cuotas y 15 % OFF en un pago.
// Se oculta solo el 20/12 sin rebuild (mismo mecanismo que VentanaRally). Sin precios: los
// precios del día están en las fichas. Sin rallies ni premios en el texto.
import Link from 'next/link'
import VentanaRally from '@/components/VentanaRally'
import { BOTON_ML } from '@/components/PartesTarjeta'
import { busquedaML } from '@/lib/afiliado'

export const CUPON_NINTENDO = {
  codigo: 'NAVIDADNINTENDO',
  descuento: 25000,
  cantidad: 30,
  hasta: '2026-12-19',
} as const

const FIN = new Date(`${CUPON_NINTENDO.hasta}T23:59:59.999-03:00`).getTime()
/** Vigencia a la hora del build; en el navegador VentanaRally decide con la hora real. */
function vigente(ahora = new Date()) {
  return ahora.getTime() <= FIN
}

const FICHAS = [
  ['consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025', 'Nintendo Switch 2'],
  ['consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132', 'Switch OLED'],
] as const

export default function CuponNintendo({ className = '' }: { className?: string }) {
  return (
    <VentanaRally
      inicio={0}
      fin={FIN}
      visibleAlBuild={vigente()}
      data-seccion="cupon_nintendo"
      className={className}
    >
      <section className="rounded-2xl border border-red-500/40 bg-zinc-900 p-5">
        <h2 className="font-display text-xl font-black">🎮 Cupón Nintendo: ${CUPON_NINTENDO.descuento.toLocaleString('es-AR')} OFF</h2>
        <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
          Código <strong className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-yellow-300">{CUPON_NINTENDO.codigo}</strong>.
          Son solo {CUPON_NINTENDO.cantidad} cupones y valen hasta el 19/12. Los productos Nintendo también tienen 12 cuotas
          y 15 % OFF pagando en un solo pago. Las condiciones del cupón (monto mínimo, qué productos entran) figuran en la
          publicación: leelas antes de pagar y confirmá el precio ese día.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {FICHAS.map(([slug, nombre]) => (
            <Link
              key={slug}
              href={`/precio/${slug}`}
              data-evento="cupon_nintendo_ficha"
              className="inline-flex min-h-11 items-center rounded-full border border-zinc-700 px-3 text-sm font-bold text-zinc-200 hover:border-yellow-400/50"
            >
              {nombre}: ver el precio de hoy
            </Link>
          ))}
        </div>
        <a
          href={busquedaML('nintendo switch')}
          target="_blank"
          rel="sponsored nofollow noopener"
          data-evento="cupon_nintendo_ml"
          className={`${BOTON_ML} mt-3`}
        >
          Ver Nintendo en Mercado Libre
        </a>
      </section>
    </VentanaRally>
  )
}
