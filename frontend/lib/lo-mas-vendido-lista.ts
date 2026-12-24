// Núcleo puro de la página /lo-mas-vendido: tipos, validación del JSON (data/lo-mas-vendido.json) y
// fechas en hora argentina. El JSON lo reescribe cada noche bot/tools/actualizar_lo_mas_vendido.py
// (commit `datos:` a main, sin build) y la página lo baja de GitHub con revalidate.
//
// Los campos internos del script (`comision_pct`, `ganancia_estimada_por_clic`) NO se copian a
// `ProductoTop`: acá se arma un objeto nuevo con los campos públicos, así nunca llegan al HTML ni al JSON-LD.

// Mismas marcas que lib/prioridades.esMarcaExcluida y bot/marcas.py (HP, Hewlett, Omen, Victus, Omnibook, BGH, Vivobook, Likon).
// Copiada acá para que este módulo no importe nada con alias y los tests lo corran con node. «hp» después de un número
// es potencia (1 hp), no la marca.
// EXCEPCIÓN 17/12/2026 (pedido del dueño): HP, Hewlett, Omen, Victus, Omnibook y Vivobook YA PUEDEN aparecer. Siguen excluidas BGH y Likon.
const MARCAS_EXCLUIDAS = /\b(bgh|likon)\b/
const esMarcaExcluida = (titulo: string) => MARCAS_EXCLUIDAS.test(titulo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase())

export interface ProductoTop {
  id: string
  titulo: string
  categoria: string
  precio: number
  /** Precio «antes» (tachado) que mostraba la publicación en la misma lectura. El % de descuento sale solo de acá. */
  precio_tachado?: number
  /** Cuotas al mismo precio que mostraba la publicación en la misma lectura («Mismo precio en N cuotas»). */
  cuotas_sin_interes?: number
  /** Link de la publicación en mercadolibre.com.ar (sin etiqueta; la página la agrega). */
  url: string
  /** Foto de mlstatic.com; opcional (la página muestra un ícono si falta). */
  imagen?: string
  /** Aclaración pública y corta (p. ej. «oferta por tiempo limitado»). */
  nota?: string
  /** ISO con zona horaria: cuándo se leyó el precio en Mercado Libre. */
  leido_en: string
  orden: number
}

export interface ListaTop {
  /** ISO con zona: última corrida del script. */
  actualizado: string
  productos: ProductoTop[]
}

/** Campos que el script calcula y que NO se muestran nunca. */
export const CAMPOS_INTERNOS = ['comision_pct', 'ganancia_estimada_por_clic'] as const

/** Un precio más viejo que esto no se muestra (se cae solo si el script nocturno deja de correr). */
export const MAX_DIAS_PRECIO = 7
export const MAX_PRODUCTOS = 24

const TZ = 'America/Argentina/Buenos_Aires'
const RE_ID = /^MLA[U]?\d{5,14}$/
const RE_ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/

const esObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
const num = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x) && x > 0

function hostML(link: string): boolean {
  try {
    const u = new URL(link)
    return u.protocol === 'https:' && (u.hostname === 'mercadolibre.com.ar' || u.hostname.endsWith('.mercadolibre.com.ar'))
  } catch {
    return false
  }
}

function hostImagen(link: string): boolean {
  try {
    const u = new URL(link)
    return u.protocol === 'https:' && (u.hostname === 'mlstatic.com' || u.hostname.endsWith('.mlstatic.com'))
  } catch {
    return false
  }
}

const fechaOk = (s: unknown): s is string => typeof s === 'string' && RE_ISO.test(s) && !Number.isNaN(new Date(s).getTime())

/** Valida UN producto campo por campo y devuelve solo los campos públicos. null = se descarta. */
export function validarProducto(raw: unknown, ahora: Date = new Date()): ProductoTop | null {
  if (!esObj(raw)) return null
  const { id, titulo, categoria, precio, precio_tachado, cuotas_sin_interes, url, imagen, leido_en, orden, nota } = raw
  if (typeof id !== 'string' || !RE_ID.test(id)) return null
  if (typeof titulo !== 'string' || titulo.length < 5 || titulo.length > 200) return null
  if (esMarcaExcluida(titulo)) return null
  if (typeof categoria !== 'string' || categoria.length < 2 || categoria.length > 40) return null
  if (!num(precio)) return null
  if (typeof url !== 'string' || !hostML(url)) return null
  if (imagen !== undefined && imagen !== null && (typeof imagen !== 'string' || !hostImagen(imagen))) return null
  if (!fechaOk(leido_en)) return null
  if (typeof orden !== 'number' || !Number.isInteger(orden)) return null
  const t = new Date(leido_en).getTime()
  if (t > ahora.getTime() + 86_400_000) return null // fecha del futuro: dato roto
  if (ahora.getTime() - t > MAX_DIAS_PRECIO * 86_400_000) return null // precio viejo
  const p: ProductoTop = { id, titulo: titulo.trim(), categoria: categoria.trim(), precio: Math.round(precio), url, leido_en, orden }
  if (typeof imagen === 'string') p.imagen = imagen
  if (typeof nota === 'string' && nota.trim().length >= 5 && nota.length <= 200) p.nota = nota.trim()
  if (precio_tachado !== undefined && precio_tachado !== null) {
    if (!num(precio_tachado)) return null
    if (precio_tachado > precio) p.precio_tachado = Math.round(precio_tachado)
  }
  // Cuotas: solo un entero razonable (2 a 24). Cualquier otra cosa se ignora sin tirar el producto.
  if (typeof cuotas_sin_interes === 'number' && Number.isInteger(cuotas_sin_interes) && cuotas_sin_interes >= 2 && cuotas_sin_interes <= 24) {
    p.cuotas_sin_interes = cuotas_sin_interes
  }
  return p
}

/** Descuento entero contra el precio tachado de la misma lectura; null si no hay tachado o si da menos de 1. */
export function descuentoPct(p: Pick<ProductoTop, 'precio' | 'precio_tachado'>): number | null {
  if (!p.precio_tachado || p.precio_tachado <= p.precio) return null
  const pct = Math.round((1 - p.precio / p.precio_tachado) * 100)
  return pct >= 1 && pct < 100 ? pct : null
}

/** Valida el JSON completo: descarta lo inválido, sin repetidos, ordenado por `orden`. null = estructura rota. */
export function validarLista(raw: unknown, ahora: Date = new Date()): ListaTop | null {
  if (!esObj(raw) || !Array.isArray(raw.productos)) return null
  const vistos = new Set<string>()
  const productos = raw.productos
    .map(p => validarProducto(p, ahora))
    .filter((p): p is ProductoTop => p !== null)
    .sort((a, b) => a.orden - b.orden)
    .filter(p => (vistos.has(p.id) ? false : (vistos.add(p.id), true)))
    .slice(0, MAX_PRODUCTOS)
  const actualizado = fechaOk(raw.actualizado)
    ? raw.actualizado
    : productos.reduce((m, p) => (p.leido_en > m ? p.leido_en : m), '')
  return { actualizado, productos }
}

/** «En tendencia hoy» (portada): mínimo de productos con precio vigente (≤ MAX_DIAS_PRECIO) para mostrar la sección. */
export const MIN_TENDENCIA = 3
export const MAX_TENDENCIA = 8

/** Lista de la sección «En tendencia hoy»: valida igual que /lo-mas-vendido (precio de más de 7 días se oculta solo) y
 *  devuelve null si quedan menos de MIN_TENDENCIA vigentes (la sección no aparece). */
export function tendenciaVigente(raw: unknown, ahora: Date = new Date()): ListaTop | null {
  const l = validarLista(raw, ahora)
  if (!l || l.productos.length < MIN_TENDENCIA) return null
  return { ...l, productos: l.productos.slice(0, MAX_TENDENCIA) }
}

function partes(iso: string): Record<string, string> {
  const f = new Intl.DateTimeFormat('es-AR', { timeZone: TZ, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  return Object.fromEntries(f.formatToParts(new Date(iso)).map(x => [x.type, x.value]))
}

/** «14/12 a las 09:05» en hora argentina. */
export function diaHora(iso: string): string {
  const p = partes(iso)
  return `${p.day}/${p.month} a las ${p.hour}:${p.minute}`
}

/** «14/12/2026» en hora argentina. */
export function diaCompleto(iso: string): string {
  const p = partes(iso)
  return `${p.day}/${p.month}/${p.year}`
}

/** YYYY-MM-DD en hora argentina. */
export function diaISO(iso: string): string {
  const p = partes(iso)
  return `${p.year}-${p.month}-${p.day}`
}

/** Texto que acompaña a cada precio. */
export const textoVisto = (iso: string) => `visto el ${diaHora(iso)} en Mercado Libre`

export const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`

/** priceValidUntil: la fecha de lectura + 2 días (la lista se relee cada noche). */
export function validoHasta(iso: string): string {
  const t = new Date(new Date(iso).getTime() + 2 * 86_400_000).toISOString()
  return diaISO(t)
}

/** Datos de la ficha que se usan en las comparativas (solo textos públicos y cortos). */
export interface FichaCelular {
  almacenamiento: string
  color: string
  vendedor: string
  cuotas: string
  entrega: string
}

/** Valida el bloque `fichas` del JSON: descarta ids inválidos y fichas con campos que no son texto corto. */
export function validarFichas(raw: unknown): Record<string, FichaCelular> {
  const out: Record<string, FichaCelular> = {}
  if (!esObj(raw)) return out
  const txt = (x: unknown): x is string => typeof x === 'string' && x.trim().length >= 2 && x.length <= 200
  for (const [id, f] of Object.entries(raw)) {
    if (!RE_ID.test(id) || !esObj(f)) continue
    const { almacenamiento, color, vendedor, cuotas, entrega } = f
    if (txt(almacenamiento) && txt(color) && txt(vendedor) && txt(cuotas) && txt(entrega)) {
      out[id] = { almacenamiento: almacenamiento.trim(), color: color.trim(), vendedor: vendedor.trim(), cuotas: cuotas.trim(), entrega: entrega.trim() }
    }
  }
  return out
}

// ── «Llegan antes del 24» (portada, 19/12/2026) ─────────────────────────────────────────────────────────────
// Solo productos caros con oferta verificada (precio tachado en la misma lectura), con la insignia FULL y con el
// texto de entrega que mostraba la ficha EL MISMO DÍA. La entrega cambia con el día y con el código postal, así que
// una lectura de otro día no sirve: la sección se oculta sola (mismo patrón que «En tendencia»).
/** Desde este día (hora argentina) la sección ya no aparece: el título dice «antes del 24». */
export const FIN_LLEGAN_ANTES = '2026-12-24'
/** Solo ticket alto. */
export const PISO_LLEGAN_ANTES = 1_500_000
export const MIN_LLEGAN_ANTES = 2
export const MAX_LLEGAN_ANTES = 6

export interface ProductoLlega extends ProductoTop {
  /** Texto de entrega tal cual lo mostraba la ficha («Llega gratis mañana»). */
  entrega: string
}

export interface ListaLlega {
  actualizado: string
  productos: ProductoLlega[]
}

/** Lista de «Llegan antes del 24»: null si ya pasó el 23/12, si la lectura no es de hoy o si quedan menos de MIN. */
export function lleganAntesVigente(raw: unknown, ahora: Date = new Date()): ListaLlega | null {
  if (!esObj(raw) || !Array.isArray(raw.productos)) return null
  if (raw.retirado === true) return null // relectura del día: ya no prometen entrega antes del 24
  const hoy = diaISO(ahora.toISOString())
  if (hoy >= FIN_LLEGAN_ANTES) return null
  const vistos = new Set<string>()
  const productos: ProductoLlega[] = []
  for (const crudo of raw.productos) {
    const base = validarProducto(crudo, ahora)
    if (!base || !esObj(crudo)) continue
    const { full, entrega } = crudo
    if (full !== true) continue
    if (typeof entrega !== 'string' || entrega.trim().length < 5 || entrega.length > 80) continue
    if (base.precio < PISO_LLEGAN_ANTES) continue
    if (!base.precio_tachado) continue // sin precio anterior en la ficha no hay oferta verificada
    if (diaISO(base.leido_en) !== hoy) continue // la entrega solo vale el día en que se leyó
    if (vistos.has(base.id)) continue
    vistos.add(base.id)
    productos.push({ ...base, entrega: entrega.trim() })
  }
  productos.sort((a, b) => a.orden - b.orden)
  if (productos.length < MIN_LLEGAN_ANTES) return null
  const actualizado = fechaOk(raw.actualizado) ? raw.actualizado : productos.reduce((m, p) => (p.leido_en > m ? p.leido_en : m), '')
  return { actualizado, productos: productos.slice(0, MAX_LLEGAN_ANTES) }
}

// ── «Regalos caros para Reyes» (portada, desde el 25/12/2026) ───────────────────────────────────────────────
// Reemplaza a «Llegan antes del 24» cuando éste se apaga. Ticket alto con precio público leído hace ≤ MAX_DIAS_PRECIO
// días; el tachado solo si la ficha lo traía; sin promesa de entrega (no depende del día). Se oculta solo fuera de fecha.
export const INICIO_REYES = '2026-12-25'
export const FIN_REYES = '2027-01-05'
export const PISO_REYES = 800_000
export const MIN_REYES = 3
export const MAX_REYES = 6

export interface ProductoReyes extends ProductoTop {
  full: boolean
}

export interface ListaReyes {
  actualizado: string
  productos: ProductoReyes[]
}

export function reyesVigente(raw: unknown, ahora: Date = new Date()): ListaReyes | null {
  if (!esObj(raw) || !Array.isArray(raw.productos)) return null
  const hoy = diaISO(ahora.toISOString())
  if (hoy < INICIO_REYES || hoy > FIN_REYES) return null
  const vistos = new Set<string>()
  const productos: ProductoReyes[] = []
  for (const crudo of raw.productos) {
    const base = validarProducto(crudo, ahora)
    if (!base || !esObj(crudo)) continue
    if (base.precio < PISO_REYES) continue
    if (vistos.has(base.id)) continue
    vistos.add(base.id)
    productos.push({ ...base, full: crudo.full === true })
  }
  productos.sort((a, b) => a.orden - b.orden)
  if (productos.length < MIN_REYES) return null
  const actualizado = fechaOk(raw.actualizado) ? raw.actualizado : productos.reduce((m, p) => (p.leido_en > m ? p.leido_en : m), '')
  return { actualizado, productos: productos.slice(0, MAX_REYES) }
}
