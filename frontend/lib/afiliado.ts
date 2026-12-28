// Regla (28/12/2026, Rai): ningún link a Mercado Libre se arma a mano. Todos salen del generador de Afiliados.
// Productos: lib/links-oficiales.ts. Búsquedas y genérico: data/links-busqueda.json.
import generados from '@/data/links-busqueda.json'

const BUSQUEDAS: Record<string, string> = generados.busquedas
/** Link oficial para lo que no tiene uno propio (cupones, promos y búsquedas nuevas). */
export const LINK_GENERICO: string = generados.generico
/** ¿Es un link corto del generador de Afiliados? */
export const esLinkGenerado = (url: string) => /^https:\/\/meli\.la\/[A-Za-z0-9]{4,20}$/.test(url)

/** Clave de una búsqueda: la misma ruta que usa listado.mercadolibre.com.ar. */
export const claveBusqueda = (q: string) => normalizar(q.trim()).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function normalizar(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

/** Búsqueda de ML con link del generador: si esa búsqueda todavía no tiene el suyo, va el genérico.
 *  (La etiqueta por nicho se perdió: el link corto ya trae `web`.) */
export function busquedaML(q: string, _etiqueta = 'web') {
  return BUSQUEDAS[claveBusqueda(q)] ?? LINK_GENERICO
}

/** Experimento de atribución: los links salen del sitio (HTML, /ofertas-hoy.json,
 *  JSON-LD) con `matt_word=web`, y al hacer clic DENTRO del sitio se pasan a
 *  `sitio`. En el panel: `sitio` = clics nuestros; `web` = links copiados y
 *  usados afuera (docs/PLAN-REMONTAR-CLICS-2026-10-20.md, paso 3). Solo toca
 *  `web`; las etiquetas de nichos quedan como están. */
export const ETIQUETA_SITIO = 'sitio'

/** Test de Meta Ads: quien llega con `utm_source=meta` hace sus clics con
 *  `matt_word=meta`, así el panel separa los pedidos de los anuncios
 *  (docs/META-ADS-TEST-2026.md). Requiere la etiqueta `meta` creada en el panel. */
export const ETIQUETA_META = 'meta'

/** Redes: quien llega con `utm_source=<red>` (link de la bio o del post) hace sus
 *  clics con esa etiqueta. Todas creadas en el panel (facebook el 19/11). */
export const ETIQUETAS_REDES = ['instagram', 'facebook', 'tiktok', 'youtube', 'threads', 'telegram', 'whatsapp'] as const

/** Etiqueta configurable por env var (se inyecta en el build). Si no está o no
 *  parece una etiqueta, queda la de siempre. */
function etiquetaEnv(valor: string | undefined, porDefecto: string) {
  return valor && /^[a-z0-9_-]{1,30}$/i.test(valor) ? valor : porDefecto
}

/** De dónde salen los links copiados (paso 3 del plan de clics): cada fuente
 *  pública lleva su etiqueta para ver en el panel por dónde llegan los clics
 *  `web` que no vienen de visitas al sitio.
 *  - `/ofertas-hoy.json` (lo baja la grilla, pero cualquiera lo puede leer).
 *  - JSON-LD de productos (`offers.url`, lo leen buscadores e IAs).
 *  - calculadoraml.com.ar: los clics hechos ahí, en vez de `sitio`.
 *  Por defecto quedan como hoy (`web` / `sitio`): una etiqueta que no existe en
 *  el panel de ML podría no pagar comisión (docs/META-ADS-TEST-2026.md). Se
 *  prenden creando la etiqueta en Central de afiliados → Administrar etiquetas
 *  y cargando la env var en Vercel (y redeploy):
 *    NEXT_PUBLIC_ML_ETIQUETA_JSON=webjson
 *    NEXT_PUBLIC_ML_ETIQUETA_JSONLD=webld
 *    NEXT_PUBLIC_ML_ETIQUETA_CALC=calcml */
export const ETIQUETA_JSON = etiquetaEnv(process.env.NEXT_PUBLIC_ML_ETIQUETA_JSON, 'web')
export const ETIQUETA_JSONLD = etiquetaEnv(process.env.NEXT_PUBLIC_ML_ETIQUETA_JSONLD, 'web')
export const ETIQUETA_CALC = etiquetaEnv(process.env.NEXT_PUBLIC_ML_ETIQUETA_CALC, ETIQUETA_SITIO)

/** Visitas que pasan de la calculadora (calculadoraml.com.ar) al sitio de ofertas (26/11/2026):
 *  los links de la calculadora a /black-friday y a las landings llevan `?utm_source=calcml` y
 *  solo sirven para medir el origen (Clarity).
 *  Desde el 26/11 (tarde) NO cambian la etiqueta de afiliado: calcml absorbía 68 % de los clics
 *  con 0 ventas; quien llega a ofertas desde la calculadora compra con `sitio` (~8 %). */
export const UTM_CALC = 'calcml'

/** Link de ML sin parámetros de afiliado (`matt_word`, `matt_tool`): para vendedores que miran
 *  una publicación a analizar, no a comprar. Así el clic no cuenta en el panel de afiliados. */
export function sinAfiliado(url: string): string {
  try {
    const u = new URL(url)
    u.searchParams.delete('matt_word')
    u.searchParams.delete('matt_tool')
    return u.toString()
  } catch {
    return url
  }
}

/** Link de la calculadora al sitio de ofertas con el utm de la calculadora (respeta el #ancla). */
export function desdeCalculadora(href: string): string {
  const [base, ancla] = href.split('#')
  const utm = `utm_source=${UTM_CALC}&utm_medium=referral&utm_campaign=dic`
  return `${base}${base.includes('?') ? '&' : '?'}${utm}${ancla !== undefined ? `#${ancla}` : ''}`
}

/** Etiquetas de links públicos que, si el clic pasa DENTRO del sitio, se
 *  reescriben a `sitio` (la grilla de la home usa los links de /ofertas-hoy.json). */
const ETIQUETAS_PUBLICAS = new Set(['web', ETIQUETA_JSON, ETIQUETA_JSONLD])

/** Cambia `matt_word=web` por otra etiqueta (las de nichos u otras no se tocan).
 *  Devuelve null si no hay nada que cambiar. */
function reetiquetar(href: string, etiqueta: string, desde: ReadonlySet<string>): string | null {
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return null
  }
  const actual = url.searchParams.get('matt_word')
  if (actual === null || !desde.has(actual) || actual === etiqueta) return null
  url.searchParams.set('matt_word', etiqueta)
  return url.toString()
}

export function aEtiquetaSitio(href: string, etiqueta = ETIQUETA_SITIO): string | null {
  return reetiquetar(href, etiqueta, ETIQUETAS_PUBLICAS)
}

const SOLO_WEB: ReadonlySet<string> = new Set(['web'])

/** Para /ofertas-hoy.json y el JSON-LD: el link con la etiqueta de esa fuente. */
export function conEtiqueta(href: string, etiqueta: string): string {
  return reetiquetar(href, etiqueta, SOLO_WEB) ?? href
}

/** Página de ML que no es un producto (cupones, promociones): el generador no las acepta, va el link genérico. */
export function paginaML(url: string, _etiqueta = 'web') {
  return esLinkGenerado(url) ? url : LINK_GENERICO
}
