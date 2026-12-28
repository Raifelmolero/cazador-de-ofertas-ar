// «Llegan antes del 24» (portada /hoy): ticket alto en oferta verificada, con FULL y entrega leída hoy en la ficha.
// Fuente: data/llegan-antes-del-24.json de `main` en GitHub (un commit `datos:` lo rota SIN deploy; revalidate 1 h), con
// respaldo en el JSON del build. Se oculta solo si la lectura no es de hoy, si ya es 24/12 o si quedan menos de 2.
import incluido from '@/data/llegan-antes-del-24.json'
import { oficializar } from '@/lib/links-oficiales'
import { lleganAntesVigente, type ListaLlega } from '@/lib/lo-mas-vendido-lista'

export const FUENTE_LLEGAN_ANTES = 'https://raw.githubusercontent.com/Raifelmolero/cazador-de-ofertas-ar/main/frontend/data/llegan-antes-del-24.json'
export const REVALIDAR_LLEGAN_ANTES = 3600
export async function cargarLleganAntes(ahora: Date = new Date()): Promise<ListaLlega | null> {
  try {
    const r = await fetch(FUENTE_LLEGAN_ANTES, { next: { revalidate: REVALIDAR_LLEGAN_ANTES }, signal: AbortSignal.timeout(8000) })
    if (r.ok) {
      const l = lleganAntesVigente(await r.json(), ahora)
      if (l) return oficializar(l)
    }
  } catch {
    /* sin red o JSON roto: queda el del build */
  }
  return oficializar(lleganAntesVigente(incluido, ahora))
}
