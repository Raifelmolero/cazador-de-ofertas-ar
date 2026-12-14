// Bloque «Lo más buscado en tecnología» (home, /hoy y /regalos-navidad): tarjetas de ticket
// alto, solo con ofertas que ya están en los datos del repo.
import { getCategoria, normalizar, ofertasDeCategoria } from '@/lib/categorias'
import { USADOS } from '@/lib/comparador'
import { MARCAS_EXCLUIDAS_CTA } from '@/lib/cta-destacados'
import { diasDesde, tramoEdad } from '@/lib/frescura'
import { esAccesorioNoDestacar, esMarcaExcluida } from '@/lib/prioridades'
import { getOfertas, type ProductWithMargins } from '@/lib/productos'
import { TICKET_ALTO_DESDE } from '@/lib/ticketalto'
import { vidrieraTecno, type ItemTecno } from '@/lib/vidrieratecno'

// shortcut: tope fijo para que no gane el TV de 85" ni el equipo más caro del país; ajustar según el panel de ML.
const HASTA = 3_000_000

const categoria = (slug: string) => () => {
  const c = getCategoria(slug)
  return c ? ofertasDeCategoria(c) : []
}
const porTitulo = (re: RegExp) => () => getOfertas().filter(o => re.test(normalizar(o.titulo)))

const RUBROS: { tipo: string; ofertas: () => ProductWithMargins[]; excluye?: RegExp }[] = [
  { tipo: 'tv', ofertas: categoria('smart-tv') },
  { tipo: 'consola', ofertas: porTitulo(/^(consola\b|sony playstation 5\b)/) },
  { tipo: 'aire', ofertas: categoria('aire-acondicionado'), excluye: /ventana|portatil/ },
  { tipo: 'heladera', ofertas: categoria('heladeras') },
  { tipo: 'lavarropas', ofertas: categoria('lavarropas'), excluye: /lavavajillas/ },
  { tipo: 'tablet', ofertas: porTitulo(/^(tablet|apple ipad|ipad|samsung galaxy tab)\b/) },
]

export type ItemBuscado = Pick<ItemTecno, 'id_ml' | 'titulo' | 'precio_actual' | 'url_producto' | 'url_imagen' | 'precio_visto'> & { tipo: string }

/** 2 notebooks, 1 celular y 1 de cada rubro (el de mayor ganancia esperada entre los de precio reciente). */
export function loMasBuscado(excluir: Iterable<string> = []): ItemBuscado[] {
  const fuera = new Set(excluir)
  const notebooks = vidrieraTecno({ cantidad: 2, solo: 'notebook', hasta: 2_000_000, excluir: fuera })
  const celular = vidrieraTecno({ cantidad: 1, solo: 'celular', hasta: HASTA, excluir: fuera })
  const resto = RUBROS.flatMap(r => {
    const mejor = r
      .ofertas()
      .filter(o => {
        const t = normalizar(o.titulo)
        return (
          !fuera.has(o.id_ml) && o.precio_actual >= TICKET_ALTO_DESDE && o.precio_actual <= HASTA &&
          !USADOS.test(t) && !r.excluye?.test(t) && !esAccesorioNoDestacar(o.titulo) &&
          !esMarcaExcluida(o.titulo) && !MARCAS_EXCLUIDAS_CTA.test(o.titulo)
        )
      })
      .sort((a, b) => tramoEdad(diasDesde(a.precio_visto)) - tramoEdad(diasDesde(b.precio_visto)) || (b.prioridad ?? 0) - (a.prioridad ?? 0))[0]
    return mejor ? [{ ...mejor, tipo: r.tipo }] : []
  })
  return [...notebooks, ...celular, ...resto]
}

export const ATAJOS_BUSCADO = [
  { href: '/guias/mejor-notebook-calidad-precio-para-estudiar-y-trabajar', texto: '💻 Qué notebook elegir' },
  { href: '/guias/que-televisor-comprar-50-55-o-65-pulgadas', texto: '📺 Tele de 50, 55 o 65' },
  { href: '/mejor/celular-hasta-1-millon', texto: '📱 Celular hasta $1 millón' },
  { href: '/guias/ps5-o-nintendo-switch-2-cual-regalar', texto: '🎮 PS5 o Switch 2' },
  { href: '/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia', texto: '🎁 Regalos caros de Navidad' },
]
