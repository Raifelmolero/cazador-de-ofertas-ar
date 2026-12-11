// Carrusel «Los más elegidos para regalar» del inicio (7/12): lo que más ventas generó.
// Orden fijo: celulares y notebooks de gama alta primero, después TV, aire, bici, Switch y colchón.
// Precio y foto salen de la ficha /precio/<slug> (seguimiento.json o seguidos-manuales.ts): acá no se
// escribe ningún precio. Sin ficha, la tarjeta va a `respaldo` (búsqueda interna o página del rubro).
// Sin HP, OMEN, Victus, Omnibook, BGH, Vivobook ni Likon.
import { getSeguido, precioActual, vigente } from '@/lib/seguimiento'

export type Regalo = {
  nombre: string
  slug?: string
  /** Página interna si no hay ficha (o si se vence). */
  respaldo: string
  /** Foto del repo para cuando no hay ficha. */
  img?: string
}

const buscar = (q: string) => `/buscar?q=${encodeURIComponent(q)}`

export const CARRUSEL_REGALOS: Regalo[] = [
  { nombre: 'iPhone 17 Pro Max 256 GB', slug: 'apple-iphone-17-pro-max-256-gb-azul-profundo-mla1055308632', respaldo: buscar('iphone 17 pro max') },
  { nombre: 'iPhone 17 Pro 256 GB', slug: 'apple-iphone-17-pro-256-gb-color-plata-solo-mla54106840', respaldo: buscar('iphone 17 pro') },
  { nombre: 'iPhone 17 256 GB', slug: 'apple-iphone-17-256-gb-negro-distribuidor-autorizado-mla1055308917', respaldo: buscar('iphone 17') },
  { nombre: 'iPhone 16 128 GB', slug: 'apple-iphone-16-128-gb-negro-distribuidor-autorizado-mla1040287808', respaldo: buscar('iphone 16') },
  { nombre: 'Samsung Galaxy S26 Ultra 256 GB', slug: 'samsung-galaxy-s26-ultra-256gb-mla65503984', respaldo: buscar('galaxy s26 ultra') },
  { nombre: 'Samsung Galaxy S25 Ultra 256 GB', slug: 'samsung-galaxy-s25-ultra-5g-dual-sim-256-gb-mla45524778', respaldo: buscar('galaxy s25 ultra') },
  { nombre: 'Notebook Gigabyte A16', slug: 'notebook-gigabyte-a16-16-ips-165hz-1tb-ssd-wi-mlau5746546149', respaldo: buscar('gigabyte a16') },
  { nombre: 'Notebook Acer Aspire Go 15', slug: 'notebook-acer-aspire-go-15-15-6-full-hd-mla69124900', respaldo: buscar('acer aspire go') },
  { nombre: 'Notebook Samsung Galaxy Book4', slug: 'notebook-samsung-galaxy-book4-intel-core-7-150u-superior-mla54980138', respaldo: buscar('galaxy book4') },
  { nombre: 'Notebook Lenovo LOQ 15', slug: 'notebook-lenovo-loq-15iax9e-intel-core-i5-12450hx-16gb-mla60404598', respaldo: buscar('lenovo loq') },
  { nombre: 'Notebook Lenovo V15', slug: 'notebook-lenovo-v15-gen-5-de-15-6-full-mla72201391', respaldo: buscar('lenovo v15') },
  { nombre: 'Notebook Dell Inspiron 15', slug: 'notebook-dell-inspiron-15-con-procesador-amd-ryzen-7-mla79692488', respaldo: buscar('dell inspiron 15') },
  { nombre: 'Smart TV Noblex 50" 4K Google TV', slug: 'smart-tv-noblex-de-50-pulgadas-4k-con-google-mla69003496', respaldo: '/categoria/smart-tv' },
  {
    // Sin ficha /precio de splits: va a la comparativa de aires (precios verificados a mano).
    nombre: 'Aire acondicionado split inverter',
    respaldo: '/mejor/aires-acondicionados',
    img: 'https://http2.mlstatic.com/D_NQ_NP_2X_831278-MLA120085729807_102026-F.webp',
  },
  // La ficha salió del seguimiento (10/12): va a la categoría, con su foto.
  { nombre: 'Bicicleta MTB rodado 29 Mint Roscoe', respaldo: '/categoria/bicicletas', img: 'https://http2.mlstatic.com/D_NQ_NP_2X_792730-MLA118629168801_102026-F.webp' },
  // La ficha de la Switch 2 sola no tiene foto: va la de Switch 2 + Mario Kart World, que sí.
  { nombre: 'Nintendo Switch 2 + Mario Kart World', slug: 'consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025', respaldo: buscar('nintendo switch 2') },
  { nombre: 'Sony PlayStation 5 Slim 1 TB', slug: 'sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777', respaldo: buscar('playstation 5') },
  { nombre: 'Colchón 2 plazas resortes pocket', slug: 'colchon-2-plazas-resortes-pocket-140x190-fika-20cm-mla63646365', respaldo: '/categoria/colchones' },
]

export type TarjetaRegalo = { nombre: string; href: string; img: string | null; precio: number | null }

/** Tarjetas listas: link a la ficha si existe; precio solo si se vio en la última pasada del bot. */
export function tarjetasRegalo(lista: Regalo[] = CARRUSEL_REGALOS): TarjetaRegalo[] {
  return lista.map(r => {
    const s = r.slug ? getSeguido(r.slug) : undefined
    const precio = s && !s.sinPrecioRegistrado && vigente(s) ? precioActual(s) : 0
    return {
      nombre: r.nombre,
      href: s ? `/precio/${s.slug}` : r.respaldo,
      img: s?.img ?? r.img ?? null,
      precio: precio > 0 ? precio : null,
    }
  })
}
