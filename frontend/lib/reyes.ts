// «Regalos caros para Reyes» (portada /hoy, del 25/12 al 5/1). Fuente: data/reyes-caros.json de `main` en GitHub (un commit
// `datos:` lo rota SIN deploy; revalidate 1 h), con respaldo en el JSON del build. Se oculta solo fuera de fecha, con precios
// de más de 7 días o con menos de 3 productos.
import incluido from '@/data/reyes-caros.json'
import { oficializar } from '@/lib/links-oficiales'
import { reyesVigente, type ListaReyes } from '@/lib/lo-mas-vendido-lista'

export const FUENTE_REYES = 'https://raw.githubusercontent.com/Raifelmolero/cazador-de-ofertas-ar/main/frontend/data/reyes-caros.json'
export const REVALIDAR_REYES = 3600
export async function cargarReyes(ahora: Date = new Date()): Promise<ListaReyes | null> {
  try {
    const r = await fetch(FUENTE_REYES, { next: { revalidate: REVALIDAR_REYES }, signal: AbortSignal.timeout(8000) })
    if (r.ok) {
      const l = reyesVigente(await r.json(), ahora)
      if (l) return oficializar(l)
    }
  } catch {
    /* sin red o JSON roto: queda el del build */
  }
  return oficializar(reyesVigente(incluido, ahora))
}
