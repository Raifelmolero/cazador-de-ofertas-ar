// 1 o 2 guías de regalos de Navidad en las páginas con muchas impresiones y poco CTR (9/12).
// Solo las rutas de la lista; se apaga con el resto de los enlaces de Navidad (lib/navidad-post-bf.ts).
import Link from 'next/link'
import { enlaceNavidadVigente } from '@/lib/navidad-post-bf'

const g = (slug: string, texto: string) => ({ href: `/guias/${slug}`, texto })
const CELULAR = g('celular-para-regalar-en-navidad-2026', 'Qué celular regalar')
const IPHONE = g('que-iphone-regalar-en-navidad', 'Qué iPhone regalar')
const GAMER = g('regalos-gamer-navidad-2026', 'Regalos gamer')
const TV = g('smart-tv-para-regalar-navidad', 'Smart TV para regalar')
const MAMA = g('regalos-para-mama-navidad-2026', 'Regalos para mamá')
const PRESUPUESTO = g('que-regalar-en-navidad-segun-presupuesto', 'Qué regalar según el presupuesto')

export const GUIAS_NAVIDAD_POR_RUTA: Record<string, { href: string; texto: string }[]> = {
  '/precio-hoy/iphone': [IPHONE, CELULAR],
  '/precio/apple-iphone-14-128-gb-medianoche-excelente-reacondicionado-mla2000081745': [IPHONE, CELULAR],
  '/vs/moto-g47-vs-moto-g67': [CELULAR, PRESUPUESTO],
  '/guias/mejor-celular-para-jugar': [GAMER, CELULAR],
  '/guias/samsung-galaxy-a-o-s-cual-conviene': [CELULAR, PRESUPUESTO],
  '/guias/que-xiaomi-redmi-comprar': [CELULAR, PRESUPUESTO],
  '/guias/que-motorola-comprar-moto-g-o-edge': [CELULAR, PRESUPUESTO],
  '/guias/google-tv-roku-tizen-o-webos-cual-conviene': [TV, PRESUPUESTO],
  '/guias/smart-tv-50-pulgadas-cual-comprar': [TV, PRESUPUESTO],
  '/guias/que-cocina-comprar': [MAMA, PRESUPUESTO],
  '/guias/freidora-de-aire-cuantos-litros-conviene': [MAMA, PRESUPUESTO],
  '/guias/heladera-cuantos-litros-necesito': [PRESUPUESTO],
  '/guias/que-freezer-comprar': [PRESUPUESTO],
  '/guias/cuanto-consume-un-aire-acondicionado': [PRESUPUESTO],
  '/guias/aire-acondicionado-solo-frio-o-frio-calor': [PRESUPUESTO],
  '/guias/ventilador-de-pie-de-techo-o-turbo': [PRESUPUESTO],
  '/calculadora-consumo-electrico': [PRESUPUESTO],
}

export default function GuiasNavidad({ ruta, className = '' }: { ruta: string; className?: string }) {
  const enlaces = GUIAS_NAVIDAD_POR_RUTA[ruta]
  if (!enlaces || !enlaceNavidadVigente()) return null
  return (
    <nav aria-label="Guías de regalos de Navidad" data-seccion="guias_navidad_ctr" className={className}>
      <p className="mb-2 text-sm font-bold text-zinc-300">🎄 ¿Es para regalar en Navidad?</p>
      <ul className="flex flex-wrap gap-2">
        {enlaces.map(e => (
          <li key={e.href}>
            <Link
              href={e.href}
              className="inline-flex min-h-11 items-center rounded-xl border border-green-400/40 bg-green-500/10 px-4 text-sm font-bold text-green-100 hover:border-green-300"
            >
              {e.texto} →
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
