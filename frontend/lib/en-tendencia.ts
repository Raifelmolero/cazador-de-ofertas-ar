// «En tendencia hoy» (portada /hoy): productos de ticket alto de tienda oficial que Mercado Libre marca como «Más vendido».
// Fuente: data/en-tendencia.json de `main` en GitHub (un commit `datos:` lo rota SIN deploy; revalidate 1 h), con respaldo
// en el JSON incluido en el build. Igual que /lo-mas-vendido: un precio de más de 7 días se oculta solo (validarLista) y,
// si quedan menos de MIN_TENDENCIA vigentes, la sección no aparece. Sin etiqueta en el JSON: la agrega la tarjeta.
import incluido from '@/data/en-tendencia.json'
import { oficializar } from '@/lib/links-oficiales'
import { tendenciaVigente, type ListaTop } from '@/lib/lo-mas-vendido-lista'

export const FUENTE_EN_TENDENCIA = 'https://raw.githubusercontent.com/Raifelmolero/cazador-de-ofertas-ar/main/frontend/data/en-tendencia.json'
export const REVALIDAR_TENDENCIA = 3600
export async function cargarEnTendencia(ahora: Date = new Date()): Promise<ListaTop | null> {
  try {
    const r = await fetch(FUENTE_EN_TENDENCIA, { next: { revalidate: REVALIDAR_TENDENCIA }, signal: AbortSignal.timeout(8000) })
    if (r.ok) {
      const l = tendenciaVigente(await r.json(), ahora)
      if (l) return oficializar(l)
    }
  } catch {
    /* sin red o JSON roto: queda el del build */
  }
  return oficializar(tendenciaVigente(incluido, ahora))
}
