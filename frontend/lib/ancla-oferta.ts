// Producto de ancla para el primer pantallazo (home, /regalos-navidad, rangos).
// No destaca la ASUS TUF A15 (falta la confirmación de Raifel) ni HP / OMEN / el resto de marcas excluidas.
import { normalizar } from '@/lib/categorias'
import { esMarcaExcluida, esOmen } from '@/lib/prioridades'

const TUF_A15 = /\btuf\b[^.]{0,24}\ba15\b|\ba15\b[^.]{0,24}\btuf\b/

export function noDestacarNuevo(titulo: string): boolean {
  const t = normalizar(titulo)
  return esOmen(titulo) || esMarcaExcluida(titulo) || TUF_A15.test(t)
}

/** El primer producto de las listas, en orden, que se puede mostrar como ancla. */
export function elegirAncla<T extends { titulo: string }>(...listas: T[][]): T | undefined {
  for (const lista of listas) {
    const ok = lista.find(o => !noDestacarNuevo(o.titulo))
    if (ok) return ok
  }
  return undefined
}
