// Leyenda de frescura del precio: «actualizado hoy» solo si la lectura es de hoy (ART); si no, «actualizado el DD/MM».

/** Fecha de hoy en Argentina (YYYY-MM-DD). */
export const hoyART = (): string => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' })

/** DD/MM en hora argentina; null si no es fecha. Las fechas solas (YYYY-MM-DD) ya son días ART: no se corren a UTC. */
export function diaMesART(fecha: string | null | undefined): string | null {
  if (!fecha) return null
  if (/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return `${fecha.slice(8, 10)}/${fecha.slice(5, 7)}`
  const d = new Date(fecha)
  return Number.isNaN(d.getTime()) ? null : d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', timeZone: 'America/Argentina/Buenos_Aires' })
}

/** `fecha` = precio_visto (YYYY-MM-DD…); null si no es una fecha válida. */
export function leyendaActualizado(fecha: string | null | undefined, hoy?: string): string | null {
  const m = fecha ? /^(\d{4})-(\d{2})-(\d{2})/.exec(fecha) : null
  if (!m) return null
  return hoy && `${m[1]}-${m[2]}-${m[3]}` === hoy ? 'actualizado hoy' : `actualizado el ${m[3]}/${m[2]}`
}
