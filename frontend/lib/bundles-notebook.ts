// «Completá tu compra» (30/11/2026): 2 a 4 accesorios reales para el que compra una notebook
// (funda, mochila porta notebook, mouse), para subir el ticket. Solo del catálogo vigente y con
// precio visto hace DIAS_PRECIO_VIEJO días o menos: sin precio fresco no se muestra. Sin marcas
// excluidas. El link va a la ficha /precio/[slug] si existe; si no, a la búsqueda del sitio.
import { normalizar } from '@/lib/categorias'
import { esMarcaExcluida, esOmen } from '@/lib/prioridades'
import { DIAS_PRECIO_VIEJO, diasDesde } from '@/lib/frescura'
import type { ProductWithMargins } from '@/lib/productos'

export interface Accesorio {
  id_ml: string
  titulo: string
  tipo: 'funda' | 'mochila' | 'mouse'
  precio_actual: number
  precio_visto: string
  url_imagen: string | null
  href: string
}

// Arranque del título: funda/mochila tienen que nombrar la notebook (no fundas de celular ni
// mochilas de viaje sin compartimento); el mouse es de computadora (no mouse pad).
const TIPOS: { tipo: Accesorio['tipo']; re: RegExp; q: string }[] = [
  { tipo: 'funda', re: /^funda\b.*\b(notebook|laptop|macbook)\b/, q: 'funda notebook' },
  { tipo: 'mochila', re: /^mochila\b.*\b(porta ?notebook|notebook|laptop)\b/, q: 'mochila notebook' },
  { tipo: 'mouse', re: /^mouse\b(?!\s?pad)/, q: 'mouse' },
]
const NO_VA = /\b(padel|bebe|portabebe|maternal|pañalera|panalera|fumigador|herramientas?|escolar|niños?|ninos?|incendios?)\b/

export function accesoriosNotebook(ofertas: ProductWithMargins[], slugs: Record<string, string>, hoy?: string): Accesorio[] {
  const grupos = TIPOS.map(({ tipo, re, q }) =>
    ofertas
      .filter(o => {
        const t = normalizar(o.titulo)
        const dias = diasDesde(o.precio_visto, hoy)
        return re.test(t) && !NO_VA.test(t) && !esMarcaExcluida(o.titulo) && !esOmen(o.titulo) &&
          o.precio_actual > 0 && dias !== null && dias <= DIAS_PRECIO_VIEJO
      })
      .slice(0, 2)
      .map(o => ({
        id_ml: o.id_ml,
        titulo: o.titulo,
        tipo,
        precio_actual: o.precio_actual,
        precio_visto: o.precio_visto!,
        url_imagen: o.url_imagen,
        href: slugs[o.id_ml] ? `/precio/${slugs[o.id_ml]}` : `/hoy?q=${encodeURIComponent(q)}`,
      })),
  )
  // Uno de cada tipo primero, después los segundos; hasta 4. Con menos de 2, no hay bloque.
  const out = [0, 1].flatMap(i => grupos.map(g => g[i])).filter((a): a is Accesorio => Boolean(a)).slice(0, 4)
  return out.length >= 2 ? out : []
}
