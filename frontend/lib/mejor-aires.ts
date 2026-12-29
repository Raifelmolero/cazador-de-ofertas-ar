// Datos de /mejor/aires-acondicionados (T-010). Precios verificados a mano el 5 y 6/12/2026
// (informes de tendencias; cada aire lleva su fecha). Se actualizan editando este archivo; no se scrapea nada.
// No se muestra el % de descuento anunciado: en varios aires el "antes" estaba inflado.
import { conOficial } from '@/lib/links-oficiales'
import { getSeguidosPrincipales, precioActual } from '@/lib/seguimiento'
import { getProductos } from '@/lib/productos'
import { diasDesde, DIAS_PRECIO_VIEJO } from '@/lib/frescura'
import { MARCAS_EXCLUIDAS_CTA } from '@/lib/cta-destacados'

export const AIRES_VERIFICADO = '2026-12-23'
const TAG = 'matt_word=web&matt_tool=37267219'

export interface AireHoy {
  id: string
  titulo: string
  /** Capacidad tal como figura en el título de la publicación (no la inventamos). */
  capacidad: string
  precio: number
  url: string
  /** Día en que se vio ese precio (AAAA-MM-DD). */
  verificado: string
  nota?: string
}

const link = (id: string) => conOficial(`https://www.mercadolibre.com.ar/p/${id}?${TAG}`)

export const AIRES_HOY: AireHoy[] = [
  { id: 'MLA45670320', titulo: 'Aire Hyundai split inverter con wifi 3200W', capacidad: '3200 W', precio: 829999, url: link('MLA45670320'), verificado: '2026-12-23' },
  { id: 'MLA63226247', titulo: 'Aire Philco split inverter frío/calor 3225 fg', capacidad: '3225 frigorías', precio: 938899, url: link('MLA63226247'), verificado: '2026-12-23' },
  { id: 'MLA60932288', titulo: 'Aire Samsung split inverter frío/calor 2580F', capacidad: '2580 frigorías', precio: 1049999, url: link('MLA60932288'), verificado: '2026-12-23' },
  { id: 'MLA75793907', titulo: 'Aire Sansei split inverter frío/calor 3225F', capacidad: '3225 frigorías', precio: 1199999, url: link('MLA75793907'), verificado: '2026-12-23' },
  { id: 'MLA67586818', titulo: 'Aire Philco split inverter 4730F', capacidad: '4730 frigorías', precio: 1299999, url: link('MLA67586818'), verificado: '2026-12-23' },
  { id: 'MLA15316559', titulo: 'Aire LG DualCool 4500 frío/calor inverter', capacidad: '4500 frigorías', precio: 2056899, url: link('MLA15316559'), verificado: '2026-12-23' },
]

// ── Sin instalación de split (3/12): portátiles y de ventana salen de /precio (lib/seguimiento.ts) y
// los climatizadores evaporativos del feed del día (lib/productos.ts). Se calculan al armar el sitio:
// solo entran los que el bot vio en los últimos 7 días; si no hay ninguno, la sección no se muestra.

export type TipoSinInstalar = 'Portátil' | 'De ventana' | 'Climatizador evaporativo'

export interface AireSinInstalar {
  id: string
  tipo: TipoSinInstalar
  titulo: string
  precio: number
  visto: string
  url: string
  /** Ficha /precio/<slug> con el historial, si existe. */
  slug?: string
}

const fresco = (f?: string | null) => {
  const d = diasDesde(f)
  return d !== null && d <= DIAS_PRECIO_VIEJO
}

export function getAiresSinInstalar(): AireSinInstalar[] {
  const seguidos: AireSinInstalar[] = getSeguidosPrincipales()
    .filter(s => /^aire (acondicionado )?(port[aá]til|ventana)/i.test(s.titulo) && fresco(s.ultimo_visto) && !MARCAS_EXCLUIDAS_CTA.test(s.titulo))
    .map(s => ({
      id: s.id,
      tipo: /ventana/i.test(s.titulo) ? 'De ventana' : 'Portátil',
      titulo: s.titulo,
      precio: precioActual(s),
      visto: s.ultimo_visto,
      url: conOficial(s.url),
      slug: s.slug,
    }))
  const vistos = new Set<string>()
  const climatizadores: AireSinInstalar[] = getProductos()
    .filter(p => /^climatizador/i.test(p.titulo) && /evaporativ|port[aá]til|litros|\d+\s?l\b/i.test(p.titulo))
    .filter(p => !/encendido|repuesto|control|filtro/i.test(p.titulo) && fresco(p.precio_visto))
    .sort((a, b) => a.precio_actual - b.precio_actual)
    .filter(p => (vistos.has(p.id_ml) ? false : (vistos.add(p.id_ml), true)))
    .slice(0, 4)
    .map(p => ({
      id: p.id_ml,
      tipo: 'Climatizador evaporativo' as const,
      titulo: p.titulo,
      precio: p.precio_actual,
      visto: p.precio_visto as string,
      url: conOficial(p.url_producto),
    }))
  return [...seguidos, ...climatizadores].sort((a, b) => a.precio - b.precio)
}

/** El más barato de cada tipo, para la tabla comparativa. */
export function desdeSinInstalar(lista: AireSinInstalar[]) {
  const orden: TipoSinInstalar[] = ['De ventana', 'Portátil', 'Climatizador evaporativo']
  return Object.fromEntries(orden.map(t => [t, lista.find(a => a.tipo === t) ?? null])) as Record<TipoSinInstalar, AireSinInstalar | null>
}
