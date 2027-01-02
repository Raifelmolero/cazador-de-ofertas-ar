// Guía «Acer Nitro V 15 o Asus TUF A15»: tabla y frase de precios armadas con el catálogo al construir
// el sitio. Ningún precio va escrito a mano: solo entran los leídos hoy o ayer; si falta una de las dos
// marcas con precio reciente devuelve null y la guía se muestra sin montos.
import { diasDesde } from '@/lib/frescura'
import type { ProductoLeido } from '@/lib/aires-portatil-split-vivo'

export const SLUG_NITRO_TUF = 'acer-nitro-v15-vs-asus-tuf-a15'
/** Más viejo que esto (en días), el precio no se muestra. */
const DIAS_MAX = 1

interface Equipo {
  id: string
  marca: 'Nitro' | 'TUF'
  nombre: string
  cpu: string
  placa: 'RTX 4050' | 'RTX 3050 4 GB'
  memoria: string
}

// Procesador, placa y memoria tal como figuran en el título de cada publicación.
const EQUIPOS: Equipo[] = [
  { id: 'MLA70373135', marca: 'Nitro', nombre: 'Acer Nitro V (16 GB, 512 GB)', cpu: 'Ryzen 5 7535HS', placa: 'RTX 4050', memoria: '16 GB / 512 GB' },
  { id: 'MLA70373412', marca: 'Nitro', nombre: 'Acer Nitro V 15 (32 GB, 512 GB)', cpu: 'Ryzen 7', placa: 'RTX 4050', memoria: '32 GB / 512 GB' },
  { id: 'MLA70373424', marca: 'Nitro', nombre: 'Acer Nitro V 15 (32 GB, 1 TB)', cpu: 'Ryzen 5 7535HS', placa: 'RTX 4050', memoria: '32 GB / 1 TB' },
  { id: 'MLA65561343', marca: 'TUF', nombre: 'Asus TUF A15 (16 GB, 512 GB)', cpu: 'Ryzen 7 7435HS', placa: 'RTX 3050 4 GB', memoria: '16 GB / 512 GB' },
  { id: 'MLA65521215', marca: 'TUF', nombre: 'Asus TUF A15 (16 GB, 1 TB)', cpu: 'Ryzen 7 7435HS', placa: 'RTX 3050 4 GB', memoria: '16 GB / 1 TB' },
  { id: 'MLA65521229', marca: 'TUF', nombre: 'Asus TUF A15 (32 GB, 1 TB)', cpu: 'Ryzen 7 7435HS', placa: 'RTX 3050 4 GB', memoria: '32 GB / 1 TB' },
]

const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`
const diaMes = (f: string) => `${Number(f.slice(8, 10))}/${Number(f.slice(5, 7))}`

const link = (url: string) => `${url.split('?')[0]}?matt_word=web&matt_tool=37267219`

export function nitroVsTuf(productos: ProductoLeido[], hoy?: string) {
  const porId = new Map(productos.map(p => [p.id_ml, p]))
  const filas = EQUIPOS.flatMap(e => {
    const p = porId.get(e.id)
    const dias = diasDesde(p?.precio_visto, hoy)
    return p && p.precio_actual > 0 && dias !== null && dias <= DIAS_MAX
      ? [{ ...e, precio: p.precio_actual, visto: p.precio_visto!.slice(0, 10), url: link(p.url_producto) }]
      : []
  }).sort((a, b) => a.precio - b.precio)
  const nitro = filas.find(f => f.marca === 'Nitro')
  const tuf = filas.find(f => f.marca === 'TUF')
  if (!nitro || !tuf) return null

  const fecha = filas.map(f => f.visto).sort()[0]!
  // La comparación pareja es con la misma memoria y el mismo disco.
  const par = filas
    .filter(f => f.marca === 'Nitro')
    .map(n => ({ n, t: filas.find(f => f.marca === 'TUF' && f.memoria === n.memoria) }))
    .find(x => x.t)
  const comparacion = par
    ? (() => {
        const resta = par.n.precio - par.t!.precio
        const cual = resta > 0 ? `la Nitro con RTX 4050 sale ${pesos(resta)} más` : `la Nitro con RTX 4050 sale ${pesos(-resta)} menos`
        return `Con la misma memoria (${par.n.memoria}), ${cual}: ${pesos(par.n.precio)} contra ${pesos(par.t!.precio)} de la TUF con RTX 3050.`
      })()
    : `La Nitro arranca en ${pesos(nitro.precio)} (${nitro.memoria}) y la TUF en ${pesos(tuf.precio)} (${tuf.memoria}).`
  const frase = `Precios vistos en Mercado Libre el ${diaMes(fecha)}. ${comparacion}`

  return {
    fecha,
    frase,
    tabla: {
      titulo: `Acer Nitro V 15 vs Asus TUF A15: precios vistos el ${diaMes(fecha)}`,
      columnas: ['Equipo', 'Precio visto', 'Placa', 'Procesador', 'Memoria / disco'],
      filas: filas.map(f => [f.nombre, pesos(f.precio), f.placa, f.cpu, f.memoria]),
      enlacesFila: Object.fromEntries(filas.map(f => [f.nombre, f.url])),
      nota: 'Podemos cobrar comisión por estos links: no cambia tu precio. Los datos de cada equipo salen del título de la publicación. El precio puede cambiar: confirmalo en Mercado Libre antes de comprar.',
    },
  }
}
