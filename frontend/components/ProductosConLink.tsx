// Páginas de rubro sin productos con botón (31/12, Search Console: mucha vista y pocas entradas): un camino directo
// a productos relacionados que sí tienen el link de Raifel. 2/1: también landings /mejores/* y /precio-hoy/*.
// Solo usa links que ya están en data/links-manuales.json: no crea ni cambia ninguno.
import { DESTACADOS, TarjetasDestacadas } from '@/components/PortadaAMano'

// slug de la página → título → productos. El primero que coincide gana: los más puntuales van arriba.
const RUBROS: [RegExp, string, RegExp][] = [
  [/frigorias|aire-acondicionado|aires-acondicionados|calor-sin-aire/, 'Aires acondicionados', /^aire acondicionado|^aire /i],
  [/heladera|freezer/, 'Heladeras y freezers', /^heladera(?! port)|^freezer/i],
  [/lavarropas/, 'Lavarropas', /lavarropas|lavasecarropas/i],
  [/switch|consola|ps5/, 'Consolas', /^consola|^ps5|playstation 5|xbox series/i],
  [/smart-tv|tv-55/, 'Smart TV', /smart tv/i],
  [/gaming|gamer/, 'Equipos gamer', /notebook gamer|monitor gamer|\brtx\b/i],
  [/iphone/, 'iPhone', /^(apple )?iphone/i],
  [/motorola/, 'Celulares Motorola', /^(celular )?motorola/i],
  [/celulares-baratos/, 'Celulares', /^(celular )?(motorola moto g|samsung galaxy a|xiaomi redmi)/i],
  [/celular|samsung-galaxy/, 'Celulares', /^(celular )?(apple iphone|iphone|samsung galaxy (s|z|a)\d?|motorola edge)/i],
  [/notebook/, 'Notebooks', /^notebook(?! gamer)|^macbook|^apple macbook/i],
  [/tablet|kindle/, 'Tablets', /^tablet|^ipad|^apple ipad/i],
  [/smartwatch/, 'Smartwatch', /^(kieslect )?smartwatch|^apple watch/i],
  [/auricular/, 'Auriculares', /^(anker.*)?auricular|^apple airpods|^anker soundcore/i],
  [/cafetera/, 'Cafeteras', /^cafetera/i],
  [/freidora/, 'Freidoras de aire', /^freidora|horno freidora/i],
  [/colchon|sommier/, 'Colchones y sommiers', /^colch[oó]n|^sommier/i],
  [/monopatin/, 'Monopatines eléctricos', /^monopat[ií]n/i],
  [/bicicleta/, 'Bicicletas', /^bicicleta/i],
  [/herramienta|taladro|amoladora|soldadora/, 'Herramientas', /^(taladro|amoladora|soldadora|hidrolavadora|sierra|compresor|combo.*taladro|kit.*taladro)/i],
  [/juguete/, 'Regalos para chicos', /^cama el[aá]stica|^lego|^hot wheels|^cuatriciclo|^pista/i],
  [/muebles-de-jardin/, 'Muebles de jardín', /reposera|gazebo|de jard[ií]n|^juego de exterior/i],
  [/ventilador/, 'Ventiladores', /^ventilador/i],
  [/termotanque/, 'Termotanques', /^termotanque/i],
]

/** Con uno o dos productos no vale la pena el bloque. */
const MINIMO = 3

export default function ProductosConLink({ slug, seccion }: { slug: string; seccion?: string }) {
  const r = RUBROS.find(([s]) => s.test(slug))
  const items = r ? DESTACADOS.filter(p => r[2].test(p.nombre)).slice(0, 4) : []
  if (!r || items.length < MINIMO) return null
  return (
    <section aria-label={r[1]} data-seccion={seccion ?? `guia_${slug}_con_link`} className="mb-8">
      <h2 className="font-display text-xl sm:text-2xl font-black mb-3">{r[1]} para mirar hoy</h2>
      <TarjetasDestacadas items={items} />
      <p className="mt-2 text-xs text-zinc-500">Podemos cobrar comisión por estos links: no cambia tu precio.</p>
    </section>
  )
}
