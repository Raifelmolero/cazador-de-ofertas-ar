// Bloque «oferta destacada» arriba de todo en las páginas que más impresiones juntan en
// Search Console y casi no reciben clics (lote ctr-cta del 24/11/2026, ver
// /workspace/cazador/analisis-metricas-2026-11-23.md, sección 2.A):
//   /guias/samsung-galaxy-a-o-s-cual-conviene      1.514 imp · posición 5,3
//   /guias/que-motorola-comprar-moto-g-o-edge      1.494 imp
//   /guias/que-xiaomi-redmi-comprar                1.170 imp
//   /guias/mejor-celular-para-jugar                3.024 imp
//   /precio-hoy/iphone                             8.625 imp · 0,06 por ciento CTR
// (Las calculadoras usan este mismo cuadro con productos de las landings BF:
// lib/calc-ofertas.ts, ctaCalculadora y ctaConsumo.)
//
// Reglas (las mismas de las landings BF, no re-litigar):
// - Solo ids que están en data/productos_rentables.json. Título, foto, link de
//   afiliado y precio salen de ahí al armar el sitio (productosDeItems); si el bot
//   poda un producto, la tarjeta desaparece sola.
// - Precio solo si se vio hace DIAS_PRECIO_VIEJO días o menos; si no, botón sin precio.
// - Nada de cifras de descuento ni precio tachado.
// - Sin BGH, Likon (MLA80862058), HP, OMEN ni Victus.
import { productosDeItems, type ItemBF, type ProductoBF } from '@/lib/black-friday-landings'

/** Marcas que no van en ningún bloque destacado (Omnibook y Vivobook sumadas el 26/11: regla de copy). */
// 17/12/2026 (pedido del dueño): HP, Omen, Victus, Omnibook y Vivobook permitidas; solo BGH y Likon excluidas.
export const MARCAS_EXCLUIDAS_CTA = /\b(bgh|likon)\b/i
/** Ids que no van aunque el título no nombre la marca. */
export const IDS_EXCLUIDOS_CTA = new Set(['MLA80862058'])

export const MAX_DESTACADOS = 3

export interface CtaDestacadoDef {
  titulo: string
  /** data-seccion del bloque (lo cuenta clics-ml.tsx en clic_ml) */
  seccion: string
  /** data-evento del botón: evento propio en Clarity */
  evento: string
  /** en orden de recomendación; se muestran los MAX_DESTACADOS primeros que sigan en los datos */
  items: ItemBF[]
  verMas: { href: string; texto: string }
}

export const CTAS_DESTACADOS: Record<string, CtaDestacadoDef> = {
  '/guias/samsung-galaxy-a-o-s-cual-conviene': {
    titulo: 'Galaxy A o Galaxy S: los que elegimos hoy',
    seccion: 'cta_guia_samsung',
    evento: 'cta_guia_samsung',
    items: [
      { id: 'MLA47113930', nombre: 'Samsung Galaxy A56 5G', detalle: '256 GB · 8 GB de RAM · verde', nota: 'Galaxy A: la gama media que más rinde.' },
      { id: 'MLA78803238', nombre: 'Samsung Galaxy S26 FE', detalle: '256 GB · Graphite', nota: 'Galaxy S a un precio más bajo.' },
      { id: 'MLA65503984', nombre: 'Samsung Galaxy S26 Ultra', detalle: '256 GB', nota: 'El tope de la línea S.' },
      { id: 'MLA68212479', nombre: 'Samsung Galaxy A57 5G', detalle: 'gris', nota: 'Galaxy A más nuevo, con 5G.' },
    ],
    verMas: { href: '/mejores/black-friday-celulares', texto: 'Más celulares para el Black Friday' },
  },
  '/guias/que-motorola-comprar-moto-g-o-edge': {
    titulo: 'Moto G o Edge: los que elegimos hoy',
    seccion: 'cta_guia_motorola',
    evento: 'cta_guia_motorola',
    items: [
      { id: 'MLA45697705', nombre: 'Motorola Moto G15', detalle: '128 GB · 4 GB de RAM · dual SIM', nota: 'Moto G para el uso de todos los días.' },
      { id: 'MLA65282626', nombre: 'Motorola Moto G67 5G', detalle: 'gama media, con 5G', nota: 'Moto G de gama media, con 5G.' },
      // 24/11 (lote 2): la publicación del Edge 70 Fusion con el precio visto más reciente del catálogo.
      // 26/11: MLA74346728 (visto 26/11) en lugar de MLA79114940 (visto 22/11, sin precio desde el 30/11).
      // 7/12: MLA65919756 (visto 7/12) en lugar de MLA80106770 (visto 29/11).
      // 9/12: MLA80106770 (visto 10/12) en lugar de MLA65919756 (visto 7/12).
      // 26/12: Edge 60 Fusion MLA50127546 (visto 24/12): el catálogo no traía el Edge 70 Fusion.
      // 1/1: vuelve el Edge 70 Fusion, MLA74346723 (visto 1/1).
      { id: 'MLA74346723', nombre: 'Motorola Edge 70 Fusion', detalle: '256 GB · 12 GB de RAM · verde', nota: 'La línea Edge: gama media-alta.' },
      { id: 'MLA67709156', nombre: 'Motorola Moto G17', detalle: 'bordó', nota: 'Moto G de entrada.' },
    ],
    verMas: { href: '/mejores/black-friday-celulares-baratos', texto: 'Celulares baratos para el Black Friday' },
  },
  '/guias/que-xiaomi-redmi-comprar': {
    titulo: 'Xiaomi Redmi: los que elegimos hoy',
    seccion: 'cta_guia_xiaomi',
    evento: 'cta_guia_xiaomi',
    items: [
      { id: 'MLA76534603', nombre: 'Xiaomi Redmi 17', detalle: '256 GB · 6 GB de RAM · negro', nota: 'El Redmi más barato de la lista.' },
      { id: 'MLA64371761', nombre: 'Xiaomi Redmi Note 15', detalle: '4G · 256 GB · 8 GB de RAM · negro', nota: 'La línea Note: mejor pantalla y cámara.' },
      { id: 'MLA30994269', nombre: 'Xiaomi Redmi Note 13 Pro 5G', detalle: '512 GB · 12 GB de RAM · negro', nota: 'El Note con 5G.' },
    ],
    verMas: { href: '/mejores/black-friday-celulares-baratos', texto: 'Celulares baratos para el Black Friday' },
  },
  '/guias/mejor-celular-para-jugar': {
    titulo: 'Celulares para jugar: los que elegimos hoy',
    seccion: 'cta_guia_jugar',
    evento: 'cta_guia_jugar',
    items: [
      { id: 'MLA68212479', nombre: 'Samsung Galaxy A57 5G', detalle: 'gris', nota: 'Gama media alta de Samsung.' },
      { id: 'MLA74346723', nombre: 'Motorola Edge 70 Fusion', detalle: '256 GB · 12 GB de RAM · verde', nota: 'El Edge Fusion de la lista.' },
      { id: 'MLA30994269', nombre: 'Xiaomi Redmi Note 13 Pro 5G', detalle: '512 GB · 12 GB de RAM · negro', nota: 'La opción de Xiaomi.' },
    ],
    verMas: { href: '/mejores/black-friday-gaming', texto: 'PC gamer y monitores para el Black Friday' },
  },
  '/precio-hoy/iphone': {
    titulo: 'El iPhone que conviene hoy',
    seccion: 'cta_preciohoy_iphone',
    evento: 'cta_preciohoy_iphone',
    items: [
      { id: 'MLA1040287808', nombre: 'Apple iPhone 16', detalle: '128 GB · Negro · Distribuidor autorizado', nota: 'El que más recomendamos hoy.' },
      { id: 'MLA27172677', nombre: 'Apple iPhone 15', detalle: '128 GB · Negro', nota: 'La puerta de entrada a iPhone.' },
      { id: 'MLA77855518', nombre: 'Apple iPhone 18 Pro', detalle: '256 GB · Plata', nota: 'El más nuevo, con el doble de memoria.' },
    ],
    verMas: { href: '/mejores/black-friday-celulares', texto: 'iPhone y Galaxy para el Black Friday' },
  },
  // ── Lote 2 (24/11): 4 páginas más de Search Console ───────────────────────────────
  //   /guias/que-cocina-comprar                        2.017 imp · 0,10 por ciento CTR · pos 9,4
  //   /guias/google-tv-roku-tizen-o-webos-cual-conviene 1.198 imp · pos 6,0
  //   /precio-hoy/smart-tv-32-pulgadas                 1.083 imp · 0,28 por ciento CTR · pos 12,4
  //   /precio-hoy/samsung-galaxy-s                       893 imp · 0 clics · pos 9,9
  // Primero los de precio visto más reciente, así el bloque muestra precio el día del deploy.
  '/guias/que-cocina-comprar': {
    titulo: 'Multigas, a gas o eléctrica: las cocinas que elegimos hoy',
    seccion: 'cta_guia_cocina',
    evento: 'cta_guia_cocina',
    items: [
      { id: 'MLA56719132', nombre: 'Cocina multigas Philco Essential', detalle: '56 cm · blanca · PHCM56BL', nota: 'Multigas: gas natural o garrafa.' },
      { id: 'MLA24240981', nombre: 'Cocina a gas Escorial Candor S2', detalle: '4 hornallas · negra · visor y parrilla', nota: 'A gas natural, con visor y parrilla.' },
      { id: 'MLA35962100', nombre: 'Cocina eléctrica Kanji KJH-EKB001V', detalle: '50 cm · negra · con grill', nota: 'Eléctrica: para casas sin gas.' },
      { id: 'MLA58535423', nombre: 'Cocina multigas Philco PHCN50P', detalle: '50 cm · plata · 4 hornallas', nota: 'Otra multigas, más angosta.' },
    ],
    verMas: { href: '/mejores/mejores-cocinas-y-hornos', texto: 'Comparativa de cocinas y hornos' },
  },
  '/guias/google-tv-roku-tizen-o-webos-cual-conviene': {
    titulo: 'Un smart TV por sistema: los que elegimos hoy',
    seccion: 'cta_guia_sistema_tv',
    evento: 'cta_guia_sistema_tv',
    items: [
      { id: 'MLA68210733', nombre: 'Smart TV TCL 50" 50S5K', detalle: 'Google TV · QLED · Full HD', nota: 'Google TV: más apps y Chromecast integrado.' },
      { id: 'MLA61729056', nombre: 'Smart TV LG 43" 43UA8050PSA', detalle: 'webOS · UHD 4K', nota: 'webOS, el sistema de LG.' },
      { id: 'MLA60251338', nombre: 'Smart TV Samsung 43" 43F6000', detalle: 'Tizen · Full HD', nota: 'Tizen, el sistema de Samsung.' },
      { id: 'MLA68385201', nombre: 'Smart TV Noblex 43" DB43X3110', detalle: 'Roku TV · Full HD', nota: 'Roku: el más simple.' },
    ],
    verMas: { href: '/mejores/black-friday-smart-tv', texto: 'Smart TV para el Black Friday' },
  },
  '/precio-hoy/smart-tv-32-pulgadas': {
    titulo: 'Smart TV de 32": los que elegimos hoy',
    seccion: 'cta_preciohoy_tv32',
    evento: 'cta_preciohoy_tv32',
    items: [
      { id: 'MLA49197371', nombre: 'Smart TV TCL 32" 32S5K', detalle: 'QLED · Full HD', nota: 'Full HD en 32": más definición que los HD.' },
      { id: 'MLA74447718', nombre: 'Smart TV LG 32" 32LR650', detalle: 'HD · AI', nota: 'La opción de LG.' },
      { id: 'MLA66055266', nombre: 'Smart TV Noblex 32" DB32X3010', detalle: 'Roku TV · HD', nota: 'Roku: el sistema más simple.' },
      { id: 'MLA79593367', nombre: 'Smart TV Enova 32"', detalle: 'LED HD · Vidaa', nota: 'Con sistema Vidaa.' },
    ],
    verMas: { href: '/mejores/black-friday-smart-tv', texto: 'Más smart TV para el Black Friday' },
  },
  '/precio-hoy/samsung-galaxy-s': {
    titulo: 'Galaxy S: los que elegimos hoy',
    seccion: 'cta_preciohoy_galaxy_s',
    evento: 'cta_preciohoy_galaxy_s',
    items: [
      { id: 'MLA78803238', nombre: 'Samsung Galaxy S26 FE', detalle: '256 GB · Graphite', nota: 'Galaxy S a un precio más bajo.' },
      { id: 'MLA65503984', nombre: 'Samsung Galaxy S26 Ultra', detalle: '256 GB', nota: 'El tope de la línea S.' },
      { id: 'MLA65560109', nombre: 'Samsung Galaxy S26', detalle: '256 GB · 12 GB de RAM', nota: 'El Galaxy S base de este año.' },
      { id: 'MLA66224096', nombre: 'Samsung Galaxy S25 FE', detalle: '256 GB · negro', nota: 'El Galaxy S de la generación anterior.' },
    ],
    verMas: { href: '/mejores/black-friday-celulares', texto: 'Galaxy y iPhone para el Black Friday' },
  },
  // ── /black-friday (bf-conv-2411, 24/11) ─────────────────────────────────────────────
  // Respaldo de la primera pantalla: solo se muestra si la caja automática «Lo que podés mirar
  // hoy» (ofertasVerificadasHome) queda vacía, así la página nunca abre sin producto y botón.
  // Son los recomendados de las landings BF de más ticket.
  '/black-friday': {
    titulo: 'Los que recomendamos para el Black Friday',
    seccion: 'cta_black_friday',
    evento: 'cta_black_friday',
    // 26/11 (bf-ventas-2611): en el orden de lo que más ganancia dejó en el panel (notebooks, TV,
    // lavarropas) y con herramientas, que paga más comisión por venta que tecnología. Arriba van los
    // 3 primeros con precio visto en los últimos días (conPrecioPrimero).
    items: [
      { id: 'MLA77766168', nombre: 'Lenovo IdeaPad Slim 3', detalle: 'Ryzen 5 · 16 GB de RAM · 512 GB SSD', nota: 'La notebook que recomendamos.' },
      { id: 'MLA47330762', nombre: 'Samsung 55" QLED Serie D', detalle: '4K · QLED', nota: 'El smart TV que recomendamos.' },
      { id: 'MLA52816628', nombre: 'Samsung Ecobubble 10,5 kg', detalle: 'Lavarropas Ecobubble · 10,5 kg · blanco', nota: 'El lavarropas que recomendamos.' },
      { id: 'MLA51226992', nombre: 'LG 55" QNED AI 55QNED82', detalle: '4K · QNED', nota: 'Otro smart TV de 55" que elegimos.' },
      { id: 'MLA22329091', nombre: 'Combo taladro percutor Stanley 20 V', detalle: 'Con baterías, cargador y caja', nota: 'La herramienta que elegimos.' },
      { id: 'MLA1040287808', nombre: 'Apple iPhone 16', detalle: '128 GB · Negro · Distribuidor autorizado', nota: 'El iPhone que recomendamos.' },
      { id: 'MLA54262263', nombre: 'Philips XL Series 6,2 L', detalle: 'Freidora de aire · 6,2 litros', nota: 'La freidora que recomendamos.' },
    ],
    verMas: { href: '#rubros-bf', texto: 'Elegí tu rubro del Black Friday' },
  },
}

/** <title> y meta description por CTR (lote 24/11). `desde` = « desde $X» (con espacio adelante)
 *  del más barato que muestra el bloque, o '' si hoy no hay precio visible. Formatos del más
 *  completo al más corto: tituloSeo usa el primero que entra en MAX_TITULO_CTA. */
export const MAX_TITULO_CTA = 60
export interface SeoCta {
  titulo: (desde: string) => ((n: string) => string)[]
  descripcion: (desde: string) => string
}
const coma = (desde: string) => (desde ? `,${desde}` : '')
const hoyEnML = (desde: string) => (desde ? ` Hoy${desde} en Mercado Libre.` : '')

export const SEO_CTA: Record<string, SeoCta> = {
  // 1.514 imp / 28 días en posición 5,3 con 0,79 por ciento de CTR: el título no decía año ni precio.
  '/guias/samsung-galaxy-a-o-s-cual-conviene': {
    titulo: desde => [
      () => '¿Qué Samsung conviene, Galaxy A o S? Diferencias 2027',
      () => '¿Qué Samsung es mejor, Galaxy A o S? (2027)',
      () => '¿Qué Samsung es mejor: Galaxy A o S? Guía 2027',
    ],
    descripcion: desde =>
      `El S gana en cámara de noche y potencia; el A alcanza para el uso diario y cuesta mucho menos. Mirá cuál te conviene según tu uso.`,
  },
  // 1.494 imp / 28 días, 0,40 por ciento de CTR. El automático armaba «…comprar (2026): desde $X» (doble dos puntos).
  '/guias/que-motorola-comprar-moto-g-o-edge': {
    titulo: desde => [
      () => '¿Qué Motorola es mejor, el Edge o el G? (2027)',
      () => '¿Qué Motorola es mejor: Edge o G? Guía 2027',
      () => 'Moto G o Edge: qué Motorola es mejor en 2027',
    ],
    descripcion: desde =>
      `El Moto G es gama de entrada y media; el Edge, media-alta. Mirá las diferencias de RAM, memoria, 5G y batería y elegí el tuyo.`,
  },
  // 1.170 imp / 28 días, 0,43 por ciento de CTR.
  '/guias/que-xiaomi-redmi-comprar': {
    titulo: desde => [
      () => `Cuál Redmi comprar en 2026: el mejor según tu uso${coma(desde)}`,
      () => `Cuál Redmi comprar en 2026${coma(desde)}`,
      () => 'Cuál es el mejor Redmi en 2026: Redmi o Redmi Note',
    ],
    descripcion: desde =>
      `Cuál Redmi comprar: Redmi, Redmi Note o Poco según tu uso y cuánta memoria elegir. Compará y elegí.${hoyEnML(desde)}`,
  },
  // 3.024 imp / 28 días, 0,13 por ciento de CTR. El title del PR #85 había perdido «mejor celular para jugar».
  '/guias/mejor-celular-para-jugar': {
    titulo: desde => [
      () => 'Mejores celulares para jugar Free Fire (2027): media y alta',
      () => 'Mejores celulares para jugar Free Fire: gama media y alta',
      () => 'Mejores celulares para jugar Free Fire en 2026',
    ],
    descripcion: desde =>
      `Para Free Fire alcanza un gama media. Mirá qué procesador, RAM y pantalla pedir y compará Galaxy A57, Edge 60 Fusion y Redmi.`,
  },
  // Lote 2 (24/11): 2.017 imp / 28 días en posición 9,4 con 0,10 por ciento de CTR. El seoTitulo
  // («¿Qué es una cocina multigas?») era informativo; ahora pide la compra y sigue nombrando multigas.
  '/guias/que-cocina-comprar': {
    titulo: desde => [
      () => 'Cocina multigas: qué significa y cuál comprar en 2026',
      () => 'Cocina multigas: qué significa y cuál comprar',
      () => 'Cocina multigas: cuál comprar en 2026',
    ],
    descripcion: desde =>
      `Multigas sirve para gas natural o garrafa. Mirá qué cocina comprar, qué medir y qué revisar antes de pagar.${hoyEnML(desde)}`,
  },
  // Lote 2 (24/11): 1.198 imp / 28 días en posición 6,0.
  '/guias/google-tv-roku-tizen-o-webos-cual-conviene': {
    titulo: desde => [
      () => '¿Qué es mejor: webOS, Roku o Google TV? (2027)',
      () => '¿Qué es mejor, Roku o webOS? Guía 2027',
      () => 'Roku, webOS o Google TV: cuál es mejor en 2026',
    ],
    descripcion: desde =>
      `Qué smart TV conviene: Roku es el más simple, Google TV tiene más apps y webOS (LG) y Tizen (Samsung) son muy fluidos.`,
  },
}

const pesosSeo = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`

/** « desde $X» del bloque de la ruta (precio más bajo visible), o ''. */
export function desdeCta(cta: CtaDestacado | null): string {
  const precios = (cta?.productos ?? []).map(p => p.precio).filter((n): n is number => !!n && n > 0)
  return precios.length ? ` desde ${pesosSeo(Math.min(...precios))}` : ''
}

export const excluidoDeCta = (p: { id: string; nombre: string }, titulo = '') =>
  IDS_EXCLUIDOS_CTA.has(p.id) || MARCAS_EXCLUIDAS_CTA.test(p.nombre) || MARCAS_EXCLUIDAS_CTA.test(titulo)

export interface CtaDestacado extends CtaDestacadoDef {
  productos: ProductoBF[]
  /** Si está, el botón de cada producto va a esta página INTERNA (sin link de afiliado a ML) y
   *  no a la publicación. Solo lo usan los cuadros de las calculadoras (lib/calc-ofertas.ts). */
  destinoInterno?: (p: ProductoBF) => string
  /** Texto del botón cuando va a una página interna (por defecto «Ver ofertas →»). */
  textoBoton?: string
  /** id → rótulo del precio cuando no es vigente (regla de /mejor: «Último precio registrado…»).
   *  Lo usan las landings de verano (lib/verano-ticket-alto.ts). */
  rotulos?: Record<string, string>
  /** Enlaces internos chicos debajo del cuadro (comparativas, ofertas, regalos). Solo calculadoras. */
  enlaces?: { href: string; texto: string }[]
}

/** Los que muestran precio primero, sin cambiar el orden de recomendación dentro de cada grupo
 *  (26/11, Black Friday): con deploys agrupados cada ~3 días, el recomendado puede quedar con el
 *  precio visto hace más de DIAS_PRECIO_VIEJO días; arriba de todo van tarjetas con precio y botón. */
export function conPrecioPrimero<T extends { precio: number | null }>(productos: T[]): T[] {
  return [...productos.filter(p => p.precio !== null), ...productos.filter(p => p.precio === null)]
}

/** Cuadro de destacados de arriba de una landing /mejores/black-friday-* (26/11/2026): los
 *  MAX_DESTACADOS primeros de la landing que pasan la exclusión de marcas e ids de este archivo,
 *  con precio primero. */
export function destacadosLandingBF(productos: ProductoBF[]): ProductoBF[] {
  return conPrecioPrimero(productos.filter(p => !excluidoDeCta(p))).slice(0, MAX_DESTACADOS)
}

/** Bloque de la ruta con sus productos de hoy, o null si la ruta no tiene o no queda ninguno. */
export function ctaDestacado(ruta: string, hoy?: string): CtaDestacado | null {
  const def = CTAS_DESTACADOS[ruta]
  if (!def) return null
  const productos = conPrecioPrimero(productosDeItems(def.items, hoy).filter(p => !excluidoDeCta(p))).slice(0, MAX_DESTACADOS)
  return productos.length ? { ...def, productos } : null
}
