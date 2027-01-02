import type { MetadataRoute } from 'next'
import { getScrapedAt } from '@/lib/productos'
import { GUIAS, fechasGuia } from '@/lib/guias'
import { CATEGORIAS } from '@/lib/categorias'
import { categoriaIndexable } from '@/lib/categoria-indexable'
import { COMPARATIVAS, indexable } from '@/lib/comparativas'
import { LANDINGS, indexableLanding } from '@/lib/landings'
import { NICHOS } from '@/lib/nichos'
import { ofertasDe, preciosHoyVisibles, type PrecioHoy } from '@/lib/preciohoy'
import { getSeguidosPrincipales, getSeguidosSinPrecio, slugsSeguidos } from '@/lib/seguimiento'
import { duelosConPrecio } from '@/lib/vs'
import { presupuestosConEquipos } from '@/lib/presupuesto'
import { guiaIndexable } from '@/lib/guias-equipos'
import { guiaRallyIndexable } from '@/lib/rallies-navidad'
import { PERSONAS_NAVIDAD, RANGOS_NAVIDAD } from '@/lib/puentes-navidad'
import { TEXTO_MODIFICADO } from '@/lib/sitemap-fechas'

// Estático: se genera en el build (ver comentario dentro de sitemap()).
export const dynamic = 'force-static'

// La página de ofertas canonicaliza a la raíz de su propio dominio (ver
// app/hoy/page.tsx); acá va esa URL y no /hoy para no listar un duplicado.
const DEALS_HOST = process.env.DEALS_HOST ?? 'cazadordeofertas.com.ar'
const DEALS_URL = `https://${DEALS_HOST}`

/** lastmod real de un /precio-hoy: el precio visto más nuevo de sus ofertas (las del bot no traen fecha → la del scraper). */
function ultimaVista(p: PrecioHoy): Date | undefined {
  const ofertas = ofertasDe(p)
  if (!ofertas.length || ofertas.some(o => !o.precio_visto)) return undefined
  const ultima = ofertas.reduce((max, o) => (o.precio_visto! > max ? o.precio_visto! : max), '')
  return new Date(`${ultima.slice(0, 10)}T12:00:00Z`)
}

/** Sitemap de cazadordeofertas.com.ar (el de calculadoraml: app/sitemap-calc). */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = getScrapedAt()
  const slugsFicha = slugsSeguidos()
  const textoModificado = TEXTO_MODIFICADO
  // Texto permanente de las comparativas (lib/comparativas-contenido.ts): su fecha
  // real de cambio, no la del scraper. Subirla solo cuando se edite ese archivo.
  const comparativasModificado = new Date('2026-10-15T00:00:00Z')
  // Las comparativas muestran precios: si la última lectura es más nueva que el texto, esa es la fecha real.
  const comparativasFecha = lastModified > comparativasModificado ? lastModified : comparativasModificado

  // El mismo deploy sirve los dos dominios. Google marca error si un sitemap
  // lista URLs de otro dominio (le pasaba al de cazadordeofertas: 1 error y
  // solo 23 páginas descubiertas), así que cada host lista solo lo suyo.
  // Este archivo es el del dominio de ofertas; los demás hosts reciben
  // app/sitemap-calc/sitemap.ts vía rewrite por host (next.config.mjs).
  //
  // Antes se elegía con headers(), lo que volvía el sitemap dinámico: cada
  // pedido parseaba ~14 MB de JSON y recalculaba todo (7-10 s en frío). Ahora
  // se arma una sola vez en el build: los datos solo cambian con cada deploy.
  return [
    { url: DEALS_URL, lastModified, changeFrequency: 'hourly', priority: 1 },
    // URLs estables (el listado de adentro rota, la página no): a diferencia de
    // /calculadora/[id] no se caen del sitio, así que sí se anuncian.
    ...CATEGORIAS.filter(categoriaIndexable).map(c => ({
      url: `${DEALS_URL}/categoria/${c.slug}`,
      lastModified,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
    // 15/12 (Search Console «Página con redirección»): /mejores/*cyber-monday* tienen 301 a Black Friday
    // en next.config.ts; el sitemap solo lista URLs finales, sin redirección.
    ...COMPARATIVAS.filter(c => indexable(c) && !c.slug.includes('cyber-monday')).map(c => ({
      url: `${DEALS_URL}/mejores/${c.slug}`,
      lastModified: comparativasFecha,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...LANDINGS.filter(indexableLanding).map(l => ({ url: `${DEALS_URL}/ofertas/${l.slug}`, lastModified, changeFrequency: 'daily' as const, priority: 0.7 })),
    ...NICHOS.map(n => ({ url: `${DEALS_URL}/${n.slug}`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 })),
    { url: `${DEALS_URL}/estudio/descuentos-inflados-mercado-libre`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${DEALS_URL}/aliexpress`, lastModified: textoModificado, changeFrequency: 'weekly' as const, priority: 0.5 },
    { url: `${DEALS_URL}/cupones-mercado-libre`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/descuentos-inflados`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/calculadora-frigorias`, lastModified: textoModificado, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${DEALS_URL}/datos`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/calculadora-consumo-electrico`, lastModified: textoModificado, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${DEALS_URL}/metodologia`, lastModified: textoModificado, changeFrequency: 'monthly' as const, priority: 0.6 },
    // /cyber-monday, /cyber-monday/* y /mejores/*cyber-monday* redirigen (301) al
    // Black Friday (next.config.mjs): no se anuncian. COMPARATIVAS ya viene sin ellas.
    { url: `${DEALS_URL}/comparador/celulares`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${DEALS_URL}/comparador/notebooks`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${DEALS_URL}/comparador/smart-tv`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    ...duelosConPrecio().map(x => ({ url: `${DEALS_URL}/vs/${x.duelo.slug}`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 })),
    ...presupuestosConEquipos().map(x => ({ url: `${DEALS_URL}/mejor/${x.p.slug}`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 })),
    { url: `${DEALS_URL}/mejor/aires-acondicionados`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/mejor/heladeras-no-frost-inverter`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/mejor/lavarropas`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/black-friday`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${DEALS_URL}/dia-de-la-madre`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${DEALS_URL}/ofertas-de-la-semana`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/regalos-navidad`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${DEALS_URL}/lo-mas-vendido`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${DEALS_URL}/notebooks-para-regalar-segun-presupuesto`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/celulares-para-regalar-segun-presupuesto`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/galaxy-s25-ultra-vs-motorola-signature-27`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/regalos-papa-noel`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/consolas-para-regalar-en-navidad`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/colchones-en-caja-para-navidad`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/hasta-cuando-comprar-para-navidad`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/navidad-mercado-libre`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${DEALS_URL}/verano`, lastModified, changeFrequency: 'daily' as const, priority: 0.9 },
    ...[...PERSONAS_NAVIDAD, ...RANGOS_NAVIDAD].map(x => ({ url: `${DEALS_URL}${x.href}`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 })),
    { url: `${DEALS_URL}/precio-hoy`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    ...preciosHoyVisibles().map(p => ({ url: `${DEALS_URL}/precio-hoy/${p.slug}`, lastModified: ultimaVista(p) ?? lastModified, changeFrequency: 'daily' as const, priority: 0.8 })),
    { url: `${DEALS_URL}/precio`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/privacidad`, changeFrequency: 'yearly' as const, priority: 0.1 },
    { url: `${DEALS_URL}/terminos`, changeFrequency: 'yearly' as const, priority: 0.1 },
    ...[...getSeguidosPrincipales(), ...getSeguidosSinPrecio()].map(s => ({
      url: `${DEALS_URL}/precio/${s.slug}`,
      lastModified: new Date(s.ultimo_visto),
      changeFrequency: 'daily' as const,
      priority: 0.5,
    })),
    { url: `${DEALS_URL}/guias`, lastModified, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${DEALS_URL}/mejores`, lastModified, changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${DEALS_URL}/cursos`, lastModified: new Date('2026-12-27T00:00:00Z'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${DEALS_URL}/guias/kit-de-reposteria-para-empezar`, lastModified: new Date('2026-12-08T00:00:00Z'), changeFrequency: 'monthly' as const, priority: 0.7 },
    // Las guías con equipos que hoy no llegan al mínimo quedan noindex: tampoco se anuncian.
    // Las guías de selección por tiempo limitado no se anuncian (van con 301).
    ...GUIAS.filter(g => guiaIndexable(g) && guiaRallyIndexable(g.slug, new Date(), slugsFicha) && !g.slug.includes('rally')).map(g => ({
      url: `${DEALS_URL}/guias/${g.slug}`,
      lastModified: new Date(`${fechasGuia(g.slug).modificada}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
