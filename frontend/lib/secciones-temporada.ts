// Vidrieras de temporada (1/12/2026): Navidad y Verano arriba de /hoy y en el hub /verano.
// Lógica pura sobre la lista de ofertas que se le pasa (por defecto getOfertas(), que se rearma en cada
// build): nada de precios fijos. Las referencias de Raifel (combo de árbol, Avenli, Liliana 28",
// Gadnic AIRCON, Philco inverter) solo suben de lugar si ya pasaron todos los filtros.
import { normalizar } from '@/lib/categorias'
import { getOfertas, type ProductWithMargins } from '@/lib/productos'
import { claveModelo, esMarcaExcluida } from '@/lib/prioridades'
import { diasDesde, edadVieja } from '@/lib/frescura'
import { TICKET_ALTO_DESDE } from '@/lib/ticketalto'
import { COMBO_ARBOL_PREFERIDO, NO_DECO, alturaArbol, esArbol, esCombo, esLucesAdornos } from '@/lib/decoracion-navidad'

export interface GrupoTemporada {
  id: string
  titulo: string
  emoji: string
  href?: string
  productos: ProductWithMargins[]
}

interface Regla {
  id: string
  titulo: string
  emoji: string
  href?: string
  es: (t: string, p: ProductWithMargins) => boolean
  /** referencias que van primero (solo si ya pasaron el filtro) */
  pref?: (t: string, p: ProductWithMargins) => boolean
}

const USADO = /\b(usad[oa]s?|reacondicionad[oa]s?|refurbished|outlet)\b/
const BASURA = /repuesto|para reparar|no funciona|leer descripcion|consultar stock|\bcanje\b/

/** Vigente para estas vidrieras: precio visto hace DIAS_PRECIO_VIEJO (7) días o menos. Sin fecha → no
 *  (no hay forma de saber si sigue a ese precio). getOfertas() corta a 14 días: acá el corte es más duro. */
export function vigente7(p: { precio_visto?: string }, hoy?: string): boolean {
  const d = diasDesde(p.precio_visto, hoy)
  return d !== null && !edadVieja(d)
}

export function apta(p: ProductWithMargins, hoy?: string): boolean {
  const t = normalizar(p.titulo)
  return t.length >= 12 && vigente7(p, hoy) && !esMarcaExcluida(p.titulo) && !USADO.test(t) && !BASURA.test(t)
}

// --- Verano: filtros estrictos (cada uno probado en bot/tests/test_secciones_temporada_0112.py) ---
const ACC_PILETA = /bomba|filtr|cobertor|cubre|climatizador|limpia|barrefondo|aspiradora|cloro|pastilla|escalera|inflador|colchon|flotador|parche|manta|robot|skimmer|lona de repuesto|kit de mantenimiento/
export const esPileta = (t: string) =>
  /\bpileta\b/.test(t) && !ACC_PILETA.test(t) && (!/inflable/.test(t) || /estructural/.test(t))

export const esVentilador = (t: string) =>
  /\bventilador/.test(t) && !/cooler|\bpc\b|gabinete|\bcpu\b|notebook|procesador|disipador|\bauto\b|repuesto|aspa|\bfan\b|rgb|consola|celular/.test(t)

export const esAire = (t: string) =>
  /aire acondicionado|aire portatil|acondicionador de aire|\bsplit\b.*(inverter|frio|frigorias)/.test(t) &&
  !/ozon|soporte|control remoto|\bcano|kit de instalacion|instalacion|repuesto|filtro|purificador|deshumidificador|cortina de aire|compresor de aire|limpi|vapor|inflador|freidora|\bauto\b|camion|gas refrigerante/.test(t)

export const esJardin = (t: string) =>
  /\b(gazebo|reposera|sombrilla|camastro|tumbona)|juego de jardin|set de jardin|sillon de jardin/.test(t) && !/funda|cubre|lona de repuesto|para auto/.test(t)

/** Pistola de agua DE JUGUETE: nada de hidrolavadoras, lavado de auto ni riego. */
export const esPistolaAgua = (t: string) =>
  /pistola (de )?agua|lanzador de agua|water ?gun/.test(t) &&
  !/alta presion|presion|hidrolavadora|para auto|auto y jardin|jardin|manguera|riego|lavado|lavar|limpieza|\bbar\b|\bpsi\b/.test(t)

/** Inflables de pileta / playa. Nada de colchones de dormir (sommier, 2 plazas) ni bañeras de crioterapia. */
export const esInflableVerano = (t: string) =>
  (/flotador|salvavidas|colchoneta|isla inflable|tobogan inflable|\bmanguitos?\b/.test(t) || (/inflable/.test(t) && /pileta|agua|playa|verano|pool/.test(t))) &&
  !/\bcolchon\b|sommier|crioterapia|banera|\bplazas?\b|cama|sillon|puff|navid|papa noel|reno\b|inflador|bomba|kayak|cloro|dosificador|camping|autoinflable/.test(t)

export const esConservadora = (t: string) =>
  /conservadora|heladerita|bolso termico|mochila termica|caja termica/.test(t) && !/no ?frost|freezer|sillon|silla|reposera|vino|dispenser/.test(t)

export const esProtectorSolar = (t: string) =>
  /protector solar|fotoprotector|bloqueador solar|anthelios|\bsun\b.*\bfps|\bfps\b.*\bsun\b/.test(t) &&
  !/para auto|parabrisas|parasol|celular|vidrio|film|pantalla de|serum|rutina|antiedad|hyaluron|despigment|crema de dia/.test(t)

const VERANO: Regla[] = [
  {
    id: 'verano-piletas', titulo: 'Piletas estructurales', emoji: '🏊', href: '/mejores/mejores-piletas', es: esPileta,
    pref: t => /avenli|pelopincho|bestway/.test(t),
  },
  {
    id: 'verano-ventiladores', titulo: 'Ventiladores', emoji: '🌀', href: '/mejores/mejores-ventiladores', es: esVentilador,
    pref: t => /liliana/.test(t) && /\b28\b/.test(t),
  },
  {
    id: 'verano-aires', titulo: 'Aires portátiles y split inverter', emoji: '❄️', href: '/mejores/mejores-aires-acondicionados', es: esAire,
    pref: t => /gadnic.*aircon|aircon/.test(t) || (/philco/.test(t) && /inverter/.test(t)),
  },
  { id: 'verano-jardin', titulo: 'Gazebos y reposeras', emoji: '🪑', href: '/mejores/mejores-muebles-de-jardin', es: esJardin },
  { id: 'verano-pistolas', titulo: 'Pistolas de agua', emoji: '🔫', es: esPistolaAgua },
  { id: 'verano-inflables', titulo: 'Inflables para la pileta', emoji: '🦩', es: esInflableVerano },
  { id: 'verano-conservadoras', titulo: 'Conservadoras y heladeritas', emoji: '🧊', es: esConservadora },
  { id: 'verano-protector', titulo: 'Protector solar', emoji: '🧴', es: esProtectorSolar },
]

const NAVIDAD: Regla[] = [
  {
    id: 'navidad-combos', titulo: 'Combos árbol + luces + adornos', emoji: '🎁', href: '/regalos-navidad#deco-combos',
    es: t => !NO_DECO.test(t) && esCombo(t),
    pref: (_t, p) => p.id_ml === COMBO_ARBOL_PREFERIDO,
  },
  {
    id: 'navidad-arboles', titulo: 'Árboles de 1,80 a 2,40 m', emoji: '🎄', href: '/regalos-navidad#deco-arboles',
    es: (t, p) => {
      const h = alturaArbol(p.titulo)
      return !NO_DECO.test(t) && esArbol(t) && !esCombo(t) && h !== undefined && h >= 1.8 && h <= 2.4
    },
  },
  {
    id: 'navidad-luces', titulo: 'Luces, guirnaldas y adornos', emoji: '✨', href: '/regalos-navidad#deco-luces',
    es: t => !NO_DECO.test(t) && esLucesAdornos(t),
  },
  {
    // Misma idea que bloquesTicketAlto (/regalos-navidad): notebooks, celulares y TV caros. Acá son
    // otra página, así que no le sacan nada a los bloques de /regalos-navidad.
    id: 'navidad-ticket-alto', titulo: 'Regalos grandes', emoji: '🎁', href: '/regalos-navidad',
    es: (t, p) => p.precio_actual >= TICKET_ALTO_DESDE && /^(notebook|celular|smartphone|smart tv|televisor|tv\b|samsung galaxy|iphone|motorola)/.test(t) &&
      !/funda|templado|cargador|soporte|repuesto|bateria/.test(t),
  },
]

/** Arma los grupos: cada producto en un solo grupo, el mismo título de varios vendedores queda una vez
 *  (el más barato); referencias primero, después mínimos históricos y del más caro al más barato. */
export function armarGrupos(reglas: Regla[], ofertas: ProductWithMargins[], por = 4, hoy?: string): GrupoTemporada[] {
  const vistos = new Set<string>()
  const aptas = ofertas.filter(p => apta(p, hoy))
  const out: GrupoTemporada[] = []
  for (const r of reglas) {
    const porTitulo = new Map<string, ProductWithMargins>()
    for (const p of aptas) {
      const t = normalizar(p.titulo)
      if (vistos.has(p.id_ml) || !r.es(t, p)) continue
      const clave = t.replace(/\s+/g, ' ').trim()
      const otro = porTitulo.get(clave)
      if (!otro || p.precio_actual < otro.precio_actual) porTitulo.set(clave, p)
    }
    const pref = (p: ProductWithMargins) => Number(r.pref?.(normalizar(p.titulo), p) ?? false)
    const todos = [...porTitulo.values()].sort(
      (a, b) => pref(b) - pref(a) || Number(b.minimo_historico ?? false) - Number(a.minimo_historico ?? false) || b.precio_actual - a.precio_actual,
    )
    // Un modelo por tarjeta (mismo modelo en otro color o vendedor con título apenas distinto).
    const modelos = new Set<string>()
    const productos = todos.filter(p => !modelos.has(claveModelo(p.titulo)) && !!modelos.add(claveModelo(p.titulo))).slice(0, por)
    for (const p of productos) vistos.add(p.id_ml)
    if (productos.length >= 1) out.push({ id: r.id, titulo: r.titulo, emoji: r.emoji, href: r.href, productos })
  }
  return out
}

export const seccionNavidad = (ofertas: ProductWithMargins[] = getOfertas(), por = 4, hoy?: string) => armarGrupos(NAVIDAD, ofertas, por, hoy)
export const seccionVerano = (ofertas: ProductWithMargins[] = getOfertas(), por = 4, hoy?: string) => armarGrupos(VERANO, ofertas, por, hoy)
