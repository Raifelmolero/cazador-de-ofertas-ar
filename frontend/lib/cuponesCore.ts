// Núcleo puro (sin importar el JSON) de los cupones de Mercado Libre: tipos,
// fecha argentina, filtros y validación del JSON que se baja en el navegador.
// Lo usan lib/cupones.ts (build) y components/CuponesHoy.tsx (cliente).

export interface CuponDelDia {
  codigo: string
  descuento: number
  minimo: number
  hasta: string
  condiciones?: string
  campania?: string
  link?: string
  /** Día argentino (YYYY-MM-DD) en que se VIO el cupón en Mercado Libre. Solo se carga si se vio ese día. */
  confirmado?: string
  /** Hora argentina (HH:MM) en que se vio. Opcional. */
  confirmadoHora?: string
}

const TZ = 'America/Argentina/Buenos_Aires'

/** Fecha de hoy (YYYY-MM-DD) en Argentina, sin importar la zona del servidor o del navegador. */
export function hoyAR(ahora: Date = new Date()): string {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(ahora)
  const g = (t: string) => p.find(x => x.type === t)?.value ?? ''
  return `${g('year')}-${g('month')}-${g('day')}`
}

export function cuponesVigentes(ahora: Date, cupones: CuponDelDia[]): CuponDelDia[] {
  return cupones.filter(c => new Date(c.hasta).getTime() > ahora.getTime())
}

/** Vigentes Y confirmados en Mercado Libre el día de hoy (hora argentina). Sin `confirmado` no cuentan. */
export function cuponesConfirmadosHoy(ahora: Date, cupones: CuponDelDia[]): CuponDelDia[] {
  const hoy = hoyAR(ahora)
  return cuponesVigentes(ahora, cupones).filter(c => c.confirmado === hoy)
}

const pesos = (n: number) => `$${n.toLocaleString('es-AR')}`

export function textoCupon(c: CuponDelDia): string {
  const d = new Date(c.hasta)
  const hora = d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: TZ })
  const dia = d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', timeZone: TZ })
  return `${pesos(c.descuento)} OFF en compras desde ${pesos(c.minimo)}. Vale hasta las ${hora} del ${dia}${c.condiciones ? ` · ${c.condiciones}` : ''}.`
}

/** «Confirmado en Mercado Libre el DD/MM a las HH:MM» (la hora solo si se cargó). */
export function textoConfirmado(c: CuponDelDia): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(c.confirmado ?? '')
  if (!m) return ''
  return `Confirmado en Mercado Libre el ${m[3]}/${m[2]}${c.confirmadoHora ? ` a las ${c.confirmadoHora}` : ''}`
}

const RE_CODIGO = /^[A-Z0-9_-]{3,30}$/
const RE_FECHA = /^\d{4}-\d{2}-\d{2}$/
const RE_HORA = /^([01]\d|2[0-3]):[0-5]\d$/
const MAX_TXT = 400

/** Solo https a mercadolibre.com.ar o un subdominio. */
export function linkMLValido(link: string): boolean {
  try {
    const u = new URL(link)
    return u.protocol === 'https:' && (u.hostname === 'mercadolibre.com.ar' || u.hostname.endsWith('.mercadolibre.com.ar'))
  } catch {
    return false
  }
}

const esObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
const numOk = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x) && x > 0
const txtOk = (x: unknown): x is string => typeof x === 'string' && x.length <= MAX_TXT

/** Valida UN cupón campo por campo. Devuelve null si algo no cierra (se descarta). */
export function validarCupon(raw: unknown): CuponDelDia | null {
  if (!esObj(raw)) return null
  const { codigo, descuento, minimo, hasta, condiciones, campania, link, confirmado, confirmadoHora } = raw
  if (typeof codigo !== 'string' || !RE_CODIGO.test(codigo)) return null
  if (!numOk(descuento) || !numOk(minimo)) return null
  if (typeof hasta !== 'string' || hasta.length > 40 || Number.isNaN(new Date(hasta).getTime())) return null
  const c: CuponDelDia = { codigo, descuento, minimo, hasta }
  if (condiciones !== undefined) {
    if (!txtOk(condiciones)) return null
    c.condiciones = condiciones
  }
  if (campania !== undefined) {
    if (!txtOk(campania)) return null
    c.campania = campania
  }
  if (link !== undefined) {
    if (typeof link !== 'string' || !linkMLValido(link)) return null
    c.link = link
  }
  if (confirmado !== undefined) {
    if (typeof confirmado !== 'string' || !RE_FECHA.test(confirmado)) return null
    c.confirmado = confirmado
  }
  if (confirmadoHora !== undefined) {
    if (typeof confirmadoHora !== 'string' || !RE_HORA.test(confirmadoHora)) return null
    c.confirmadoHora = confirmadoHora
  }
  return c
}

/** Valida el JSON completo bajado de la red. null = estructura inválida (se ignora todo). */
export function validarListaCupones(raw: unknown): CuponDelDia[] | null {
  if (!esObj(raw) || !Array.isArray(raw.cupones)) return null
  return raw.cupones.map(validarCupon).filter((c): c is CuponDelDia => c !== null)
}
