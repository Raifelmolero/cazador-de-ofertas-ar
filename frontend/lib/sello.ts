// Sellos propios de las tarjetas (22/12). Solo con datos reales; uno por tarjeta, o ninguno.
import masPedidos from '@/data/mas-pedidos.json'
import { diasDesde } from '@/lib/frescura'
import { seguidoPorId } from '@/lib/seguimiento'

export type Sello = 'bajo' | 'pedido' | 'oportunidad'

const PEDIDOS = new Set<string>(masPedidos.ids)
/** El ranking de ventas tiene que ser reciente. */
const DIAS_RANKING = 45

export function selloDe(id: string, precio: number, visto?: string): Sello | undefined {
  const pedido = PEDIDOS.has(id) && (diasDesde(masPedidos.hasta) ?? Infinity) <= DIAS_RANKING ? 'pedido' : undefined
  // Los sellos de precio exigen un precio leído hace 2 días o menos.
  const s = seguidoPorId(id)
  if (!s || s.serie.length < 3 || (diasDesde(visto) ?? Infinity) > 2) return pedido
  if ((diasDesde(s.serie[0][0]) ?? 0) < 7) return pedido
  const precios = s.serie.map(p => p[1]).sort((a, b) => a - b)
  const min = Math.min(precios[0], s.min || precios[0])
  if (precio <= min && precios[precios.length - 1] >= precio * 1.05) return 'bajo'
  if (pedido) return pedido
  const mediana = precios[Math.floor(precios.length / 2)]
  return precio <= mediana * 0.95 && precio <= min * 1.03 ? 'oportunidad' : undefined
}
