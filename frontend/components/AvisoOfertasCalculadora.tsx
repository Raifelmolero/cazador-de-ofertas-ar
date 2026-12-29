// Enlaces de las calculadoras al sitio de ofertas, que es el que vende (panel ML 1-8/12: calcml
// 324 clics y 0 ventas). Sin precios: links absolutos con ?utm_source=calcml (desdeCalculadora),
// nunca a ML. El bloque de arriba se muestra solo cuando el aviso BF ya no está: nunca los dos
// juntos. TarjetaOfertasCalc va debajo del resultado de cada calculadora (sirve en cliente).
import { avisoBFVigente } from '@/lib/bf-enlaces'
import { enlaceNavidadVigente } from '@/lib/navidad-post-bf'
import { DEALS_URL } from '@/lib/marca'
import { desdeCalculadora } from '@/lib/afiliado'

export const OFERTAS_HOY_CALC = desdeCalculadora(`${DEALS_URL}/hoy`)

const GUIA_CASA = { href: desdeCalculadora(`${DEALS_URL}/guias/regalos-para-la-casa-navidad-2026`), texto: 'Guía de regalos para la casa' }
const GUIA_AMIGO = { href: desdeCalculadora(`${DEALS_URL}/guias/amigo-invisible-ideas-por-presupuesto-2026`), texto: 'Ideas para amigo invisible' }

/** Accesos al lado de «Ofertas de hoy». */
const PRINCIPALES = [
  enlaceNavidadVigente()
    ? { href: desdeCalculadora(`${DEALS_URL}/regalos-navidad`), texto: '🎄 Regalos de Navidad' }
    : { href: desdeCalculadora(`${DEALS_URL}/lo-mas-vendido`), texto: '🎁 Lo más vendido' },
  { href: desdeCalculadora(`${DEALS_URL}/verano`), texto: '☀️ Verano' },
]
const NAVIDAD = { href: desdeCalculadora(`${DEALS_URL}/navidad-mercado-libre`), texto: 'Navidad: qué comprar' }

/** Fila que se desliza en el celular: primero casa y electro. */
export const LINKS_OFERTAS_CALCULADORA = [
  { href: desdeCalculadora(`${DEALS_URL}/guias/colchon-o-sommier-por-medida-y-presupuesto-2026`), texto: 'Colchón o sommier' },
  { href: desdeCalculadora(`${DEALS_URL}/guias/placard-ropero-y-muebles-de-dormitorio-como-elegir-2026`), texto: 'Placard y muebles' },
  { href: desdeCalculadora(`${DEALS_URL}/guias/heladera-no-frost-o-ciclica-que-litros-elegir-2026`), texto: 'Qué heladera elegir' },
  { href: desdeCalculadora(`${DEALS_URL}/guias/aire-acondicionado-o-ventilador-verano-2026-que-conviene`), texto: 'Aire o ventilador' },
  { href: desdeCalculadora(`${DEALS_URL}/guias/herramientas-para-regalar-en-navidad-2026`), texto: 'Herramientas para regalar' },
  GUIA_AMIGO,
  { href: desdeCalculadora(`${DEALS_URL}/guias/que-bicicleta-regalar-navidad-2026`), texto: 'Qué bicicleta regalar' },
  { href: desdeCalculadora(`${DEALS_URL}/guias/preparar-la-casa-para-el-verano-2026`), texto: 'La casa lista para el verano' },
  { href: desdeCalculadora(`${DEALS_URL}/mejores/mejores-notebooks`), texto: '💻 Notebooks' },
  { href: desdeCalculadora(`${DEALS_URL}/mejores/mejores-celulares`), texto: '📱 Celulares' },
]

export default function AvisoOfertasCalculadora() {
  if (avisoBFVigente()) return null
  return (
    <aside aria-label="Ofertas de hoy" className="max-w-5xl mx-auto px-4 sm:px-6 pt-4" data-seccion="aviso_ofertas_calculadora">
      <div className="rounded-xl p-3 text-black" style={{ backgroundColor: '#FACC15' }}>
        <p className="font-display text-lg font-black leading-tight">{enlaceNavidadVigente() ? '¿Buscás regalo para Navidad?' : '¿Buscás un regalo?'}</p>
        <ul className="mt-2 flex gap-2">
          <li className="flex-1">
            <a href={OFERTAS_HOY_CALC} className="flex h-full min-h-[48px] items-center justify-center rounded-xl bg-black px-2 text-center text-sm font-black leading-tight text-yellow-400 hover:bg-zinc-900">
              Ofertas de hoy →
            </a>
          </li>
          {PRINCIPALES.map(l => (
            <li key={l.href} className="flex-1">
              <a href={l.href} className="flex h-full min-h-[48px] items-center justify-center rounded-xl border-2 border-black px-2 text-center text-sm font-black leading-tight">
                {l.texto}
              </a>
            </li>
          ))}
        </ul>
        {/* En el celular la fila llega al borde y se esfuma: se ve que desliza. */}
        <div className="relative -mr-3 mt-2">
          <ul aria-label="Más guías" className="flex gap-2 overflow-x-auto pr-10 sm:flex-wrap sm:pr-3">
            {[...LINKS_OFERTAS_CALCULADORA, ...(enlaceNavidadVigente() ? [NAVIDAD] : []), GUIA_CASA].map(l => (
              <li key={l.href} className="shrink-0">
                <a href={l.href} className="flex min-h-[44px] items-center rounded-full bg-black/10 px-3 text-sm font-bold hover:bg-black/20">
                  {l.texto}
                </a>
              </li>
            ))}
          </ul>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#FACC15] to-transparent sm:hidden" />
        </div>
      </div>
    </aside>
  )
}

export function TarjetaOfertasCalc({ className = 'mt-5' }: { className?: string }) {
  return (
    <div className={`rounded-xl border-2 border-[#FACC15] bg-zinc-950 p-3 ${className}`} data-seccion="tras_resultado_calculadora">
      <p className="font-display text-base font-black leading-tight text-zinc-50">{enlaceNavidadVigente() ? '¿Buscás regalo para Navidad?' : '¿Buscás un regalo?'}</p>
      <a href={OFERTAS_HOY_CALC} className="mt-2 flex min-h-[52px] items-center justify-center rounded-xl bg-[#FACC15] px-4 text-lg font-black text-black hover:bg-yellow-300">
        Ofertas de hoy →
      </a>
      <ul className="mt-2 grid gap-2">
        {[GUIA_CASA, GUIA_AMIGO].map(l => (
          <li key={l.href}>
            <a href={l.href} className="flex min-h-[44px] items-center justify-center rounded-xl border border-zinc-700 px-3 text-center text-sm font-bold text-zinc-100 hover:border-[#FACC15]">
              {l.texto}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
