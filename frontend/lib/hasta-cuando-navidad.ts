// Datos de /hasta-cuando-comprar-para-navidad: SOLO lo que Mercado Libre mostraba en las publicaciones el día y la hora
// de la lectura. Nada de fechas límite inventadas: si hay que actualizarla, se vuelven a leer las fichas y se cambia
// LECTURA y las leyendas (textos literales). Lectura 14/12/2026 07:35 a 08:00 con un domicilio de CABA (la ficha no muestra el código postal).
export const LECTURA = { iso: '2026-12-14T07:35:00-03:00', dia: '14/12', hora: '07:35' }

export interface LeyendaEntrega {
  /** Qué publicación se leyó (nombre corto). */
  producto: string
  /** Texto literal de la leyenda de entrega. */
  leyenda: string
  /** Link a la publicación en mercadolibre.com.ar (sin etiqueta; se agrega al mostrarlo). */
  url: string
}

export const LEYENDAS: LeyendaEntrega[] = [
  {
    producto: 'Apple MacBook Neo 13 (tienda oficial Apple)',
    leyenda: 'LLEGA ANTES DE NAVIDAD · Llega gratis hoy',
    url: 'https://www.mercadolibre.com.ar/apple-2026-macbook-neo-de-13-pulgadas-chip-a18-pro-de-apple-con-cpu-de-6-nucleos-y-gpu-de-5-nucleos-8gb-memoria-unificada-256gb-rosa-rubor-distribuidor-autorizado/p/MLA1066172675?matt_word=web&matt_tool=37267219',
  },
  {
    producto: 'Smart TV TCL 65 QLED 4K',
    leyenda: 'LLEGA ANTES DE NAVIDAD · Llega gratis mañana',
    url: 'https://www.mercadolibre.com.ar/smart-tv-65-4k-qled-65p7l-google-tv-hasta-120-hz-dolby-vision/p/MLA70269412?matt_word=web&matt_tool=37267219',
  },
  {
    producto: 'ASUS TUF Gaming 16 RTX 5050',
    leyenda: 'LLEGA ANTES DE NAVIDAD · Llega gratis hoy',
    url: 'https://www.mercadolibre.com.ar/notebook-asus-tuf-gaming-16-intel-core-i5-rtx-5050-16gb-512gb-w11-144hz/p/MLA80705739?matt_word=web&matt_tool=37267219',
  },
  {
    producto: 'Sony PlayStation 5 Slim + Astro Bot + Gran Turismo 7',
    leyenda: 'LLEGA ANTES DE NAVIDAD · Llega gratis hoy',
    url: 'https://www.mercadolibre.com.ar/sony-playstation-5-consola-slim-standard-juego-astro-bot-y-gt7/p/MLA63094251?matt_word=web&matt_tool=37267219',
  },
  {
    producto: 'Samsung Galaxy S25 Ultra 512 GB (tienda oficial)',
    leyenda: 'LLEGA ANTES DE NAVIDAD · Llega gratis hoy',
    url: 'https://www.mercadolibre.com.ar/samsung-galaxy-s25-ultra-512gb-titanium-gray-5g/p/MLA45515203?matt_word=web&matt_tool=37267219',
  },
  {
    producto: 'Lenovo Legion Pro 5 RTX 5060',
    leyenda: 'Sin fecha de entrega en el bloque de compra (última unidad)',
    url: 'https://www.mercadolibre.com.ar/notebook-legion-pro-5-gen-10-amd-ryzen-7-geforce-rtx-5060-15-negro/p/MLA63160585?matt_word=web&matt_tool=37267219',
  },
  {
    producto: 'Lenovo IdeaPad Slim 3 15 Ryzen 5',
    leyenda: 'Llega gratis el sábado 26 de diciembre',
    url: 'https://www.mercadolibre.com.ar/notebook-ideapad-slim-3-15-8va-gen-amd-ryzen-5-color-azul/p/MLA52884644?matt_word=web&matt_tool=37267219',
  },
  {
    producto: 'Lenovo IdeaPad Slim 3i Core 7',
    leyenda: 'Llega gratis el sábado 26 de diciembre',
    url: 'https://www.mercadolibre.com.ar/notebook-ideapad-slim-3i-gen-10-intel-core-7-16-gb-512-ssd-luna-grey/p/MLA75306829?matt_word=web&matt_tool=37267219',
  },
  {
    producto: 'Lenovo IdeaPad 5 2 en 1',
    leyenda: 'Llega gratis el sábado 26 de diciembre',
    url: 'https://www.mercadolibre.com.ar/notebook-lenovo-ideapad-5-2en1-10va-gen-amd-ryzen-ai-7-16gb-ram-512gb-ssd-lapiz-azul/p/MLA58745767?matt_word=web&matt_tool=37267219',
  },
  {
    producto: 'Lenovo Yoga 7 2 en 1',
    leyenda: 'Llega gratis el sábado 26 de diciembre',
    url: 'https://www.mercadolibre.com.ar/notebook-lenovo-yoga-7-2en1-amd-ryzen-ai7-24gb-1tb-14-seashell/p/MLA80818979?matt_word=web&matt_tool=37267219',
  },
]
