// Bloque post Black Friday arriba de las páginas de calculadoraml.com.ar (30/11/2026). El aviso
// amarillo del BF (AvisoBFCalculadora) se apaga después del 30/11 y la calculadora se quedaba sin
// ningún link al sitio de ofertas, que es el que convierte (~6-7 %). Mismo estilo, sin precios:
// links absolutos al dominio de ofertas con ?utm_source=calcml (desdeCalculadora), nunca a ML.
// Se muestra solo cuando el aviso BF ya no está: nunca los dos juntos.
import { avisoBFVigente } from '@/lib/bf-enlaces'
import { DEALS_URL } from '@/lib/marca'
import { desdeCalculadora } from '@/lib/afiliado'

export const OFERTAS_HOY_CALC = desdeCalculadora(`${DEALS_URL}/hoy`)

export const LINKS_OFERTAS_CALCULADORA = [
  { href: desdeCalculadora(`${DEALS_URL}/mejores/mejores-notebooks`), texto: '💻 Notebooks' },
  { href: desdeCalculadora(`${DEALS_URL}/mejores/mejores-celulares`), texto: '📱 Celulares' },
  { href: desdeCalculadora(`${DEALS_URL}/regalos-navidad`), texto: '🎄 Regalos de Navidad' },
]

export default function AvisoOfertasCalculadora() {
  if (avisoBFVigente()) return null
  return (
    <aside aria-label="Ofertas de hoy" className="max-w-5xl mx-auto px-4 sm:px-6 pt-4" data-seccion="aviso_ofertas_calculadora">
      <div className="rounded-xl px-4 py-3 text-black" style={{ backgroundColor: '#FACC15' }}>
        {/* 7/12: notebooks es lo que se vende (1-6/12). */}
        <a href={LINKS_OFERTAS_CALCULADORA[0].href} className="flex min-h-[44px] items-center font-display text-lg font-black leading-tight sm:text-xl">
          💻 Ver ofertas de notebooks →
        </a>
        <ul className="mt-2 flex flex-wrap gap-2">
          {LINKS_OFERTAS_CALCULADORA.map(l => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex min-h-[44px] items-center rounded-full bg-black px-4 text-sm font-black text-yellow-400 hover:bg-zinc-900">
                {l.texto}
              </a>
            </li>
          ))}
          <li>
            <a href={OFERTAS_HOY_CALC} className="inline-flex min-h-[44px] items-center rounded-full border-2 border-black px-4 text-sm font-black text-black">
              Todas las ofertas de hoy
            </a>
          </li>
        </ul>
      </div>
    </aside>
  )
}
