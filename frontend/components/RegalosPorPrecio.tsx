import { enlaceNavidadVigente } from '@/lib/navidad-post-bf'

// Topes, cada uno a una página o filtro que ya existe. <a> a propósito: la grilla de /hoy lee
// ?presupuesto al cargar.
const ACCESOS = [
  { href: '/regalos-navidad/hasta-50000', texto: 'Hasta $50.000' },
  { href: '/guias/regalos-de-navidad-hasta-100000-pesos', texto: 'Hasta $100.000' },
  { href: '/regalos-navidad/hasta-300000', texto: 'Hasta $300.000' },
  { href: '/hoy?presupuesto=hasta-1000000#ofertas', texto: 'Hasta $1.000.000' },
]

export default function RegalosPorPrecio({ seccion, className = '' }: { seccion: string; className?: string }) {
  if (!enlaceNavidadVigente()) return null
  return (
    <nav aria-label="Regalos por precio" data-seccion={seccion} className={className}>
      <h2 className="font-display text-lg sm:text-xl font-black">🎁 Regalos por precio</h2>
      <ul className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {ACCESOS.map(a => (
          <li key={a.href}>
            <a
              href={a.href}
              data-evento="navidad_enlace"
              className="presionable flex min-h-12 items-center justify-between rounded-xl border border-green-400/40 bg-green-500/[0.07] px-4 text-base font-bold text-green-100 hover:border-green-300"
            >
              {a.texto} <span aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
