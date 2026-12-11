import Link from 'next/link'
import { GUIAS_PUENTE_NAVIDAD, PERSONAS_NAVIDAD, RANGOS_NAVIDAD, RUBROS_PUENTE_NAVIDAD } from '@/lib/puentes-navidad'

const chip = 'inline-flex min-h-11 items-center rounded-full border px-3 text-sm font-bold'

/**
 * Cruces entre el hub, los rangos de precio, las guías y los rubros.
 * `ocultar` es el href de la página actual, para no enlazarse a sí misma.
 */
export default function PuentesNavidad({
  seccion,
  ocultar,
  className = '',
}: {
  seccion: string
  ocultar?: string
  className?: string
}) {
  const rangos = [...PERSONAS_NAVIDAD, ...RANGOS_NAVIDAD].filter(x => x.href !== ocultar)
  const guias = GUIAS_PUENTE_NAVIDAD.filter(x => x.href !== ocultar)
  const rubros = RUBROS_PUENTE_NAVIDAD.filter(x => x.href !== ocultar)
  return (
    <nav aria-label="Más regalos de Navidad" data-seccion={seccion} className={`mt-4 space-y-3 ${className}`}>
      {ocultar !== '/regalos-navidad' && (
        <Link href="/regalos-navidad" data-evento="navidad_enlace" className={`${chip} border-[#FACC15]/60 bg-[#FACC15] text-black`}>
          Todos los regalos de Navidad →
        </Link>
      )}
      <div>
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">Por presupuesto y para quién</p>
        <ul className="flex flex-wrap gap-2">
          {rangos.map(x => (
            <li key={x.href}>
              <Link href={x.href} data-evento="navidad_enlace" className={`${chip} border-green-400/40 text-green-100 hover:border-green-300`}>
                {x.texto}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">Guías</p>
        <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap">
          {guias.map(x => (
            <li key={x.href} className="shrink-0">
              <Link href={x.href} data-evento="navidad_enlace" className={`${chip} border-zinc-700 text-zinc-200 hover:border-yellow-400/50`}>
                {x.texto}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">Por rubro</p>
        <ul className="flex flex-wrap gap-2">
          {rubros.map(x => (
            <li key={x.href}>
              <Link href={x.href} data-evento="navidad_enlace" className={`${chip} border-zinc-700 text-zinc-200 hover:border-yellow-400/50`}>
                {x.texto}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
