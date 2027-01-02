// Dominio de la marca de ofertas (se puede pisar con la env var DEALS_HOST en
// Vercel). Cuando ese dominio se agrega al proyecto, su raíz sirve /hoy y
// calculadoraml.com.ar sigue mostrando la calculadora — un solo deploy, dos caras.
const DEALS_HOST = process.env.DEALS_HOST ?? 'cazadordeofertas.com.ar'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'http2.mlstatic.com',
      },
    ],
  },
  // Cabeceras de seguridad básicas (sin CSP: el sitio carga scripts de analítica
  // y una CSP mal armada rompería medición y botones).
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
  // Direcciones cortas para placas de story y para tipear: llevan a la página
  // larga conservando los utm (?utm_source=...) que traiga el link.
  async redirects() {
    const cortos = {
      '/cupones': '/cupones-mercado-libre',
      '/notebooks': '/mejores/mejores-notebooks',
      '/celulares': '/mejores/mejores-celulares',
      '/colchones': '/mejores/mejores-colchones',
      '/aires': '/mejores/mejores-aires-acondicionados',
      '/tv': '/mejores/mejores-smart-tv',
      '/lavarropas': '/mejores/mejores-lavarropas',
      '/heladeras': '/mejores/mejores-heladeras',
      '/cyber': '/black-friday',
      '/madre': '/dia-de-la-madre',
    }
    // Las páginas de ofertas vistas desde calculadoraml.com.ar no venden
    // (etiqueta calcml: 407 clics, 0 ventas en octubre): se mandan al dominio
    // de ofertas, que sí convierte. La calculadora y /vender quedan donde están.
    const calcHosts = ['calculadoraml.com.ar', 'www.calculadoraml.com.ar']
    const ofertas = [
      'hoy', 'precio', 'precio-hoy', 'mejores', 'mejor', 'vs', 'ofertas', 'categoria',
      'cyber-monday', 'black-friday', 'cupones-mercado-libre', 'regalos-navidad', 'verano',
      'dia-de-la-madre', 'descuentos-inflados', 'tecno', 'hogar', 'gamer', 'gastronomia',
      'bebes-y-jugueteria', 'pequenos-electrodomesticos', 'vehiculos', 'aliexpress',
      'guias', 'comparador', 'familia', 'juego',
    ]
    const aOfertas = calcHosts.flatMap(host =>
      ofertas.flatMap(p => [`/${p}`, `/${p}/:path*`]).map(source => ({
        source,
        has: [{ type: 'host', value: host }],
        destination: `https://${DEALS_HOST}${source}`,
        permanent: true,
      })),
    )
    // Guías duplicadas: la vieja ya cubría el tema, se unifica en una sola URL.
    const guiasDuplicadas = {
      '/guias/termotanque-a-gas-o-electrico': '/guias/termotanque-electrico-o-a-gas-o-calefon',
      // 9/12: páginas de selección retiradas (Nintendo y L’Oréal): 301 a guías neutras.
      '/rally-nintendo': '/guias/regalos-gamer-navidad-2026',
      '/guias/rally-nintendo-que-consola-y-juegos-regalar-2026': '/guias/regalos-gamer-navidad-2026',
      '/guias/rally-loreal-que-comprar-en-diciembre-2026': '/guias/regalos-para-mama-navidad-2026',
    }
    // Links cortados que llegan desde afuera (copiados a medias de una story o un post):
    // 404 en Vercel del 17/12. Van con 301 a la página completa.
    const cortados = {
      '/noteb': '/notebooks-para-regalar-segun-presupuesto',
      '/notebooks-par': '/notebooks-para-regalar-segun-presupuesto',
      '/notebooks-para-regalar-segun-presupues': '/notebooks-para-regalar-segun-presupuesto',
    }
    // Cyber Monday (2 al 4/11) ya pasó: todas sus URLs van con 301 al Black Friday
    // (BF-1). Los rubros que tienen comparativa propia de Black Friday
    // (lib/comparativas.ts: black-friday-celulares/notebooks/smart-tv/heladeras/
    // aires-acondicionados/lavarropas/cafeteras) van a esa; el resto, a /black-friday.
    // Las reglas puntuales van antes que las generales. Ningún destino contiene
    // «cyber-monday»: no hay bucle. Las guías /guias/*cyber-monday* NO se tocan.
    // 24/11: aires, lavarropas y cafeteras iban a /black-friday (genérica) y perdían
    // la relevancia del rubro (~470 impresiones de compra en Search Console).
    // 24/11 (bf-conv-2411): + los rubros con landing nueva; /mejores/cyber-monday-auriculares
    // y -colchones existían y caían en /black-friday genérica.
    const rubrosBF = [
      'celulares', 'notebooks', 'smart-tv', 'heladeras', 'aires-acondicionados', 'lavarropas', 'cafeteras',
      'freidoras-de-aire', 'auriculares', 'tablets', 'smartwatch', 'colchones', 'herramientas', 'juguetes',
    ]
    const cyberABF = [
      ...rubrosBF.map(r => [`/mejores/cyber-monday-${r}`, `/mejores/black-friday-${r}`]),
      ...rubrosBF.map(r => [`/cyber-monday/${r}`, `/mejores/black-friday-${r}`]),
      ['/mejores/:slug(.*cyber-monday.*)', '/black-friday'],
      ['/cyber-monday/:path*', '/black-friday'],
    ]
    // Van antes que aOfertas: desde calculadoraml se salta directo al destino
    // final en el dominio de ofertas (un solo 301, no dos encadenados).
    const cyber = [
      ...calcHosts.flatMap(host =>
        cyberABF.map(([source, destination]) => ({
          source,
          has: [{ type: 'host', value: host }],
          destination: `https://${DEALS_HOST}${destination}`,
          permanent: true,
        })),
      ),
      ...cyberABF.map(([source, destination]) => ({ source, destination, permanent: true })),
    ]
    // /buscar nunca existió como página: el buscador del sitio es el de la grilla de la home (?q=).
    // Sólo en el dominio de ofertas (en calculadoraml.com.ar la raíz es otra cosa).
    const buscar = [DEALS_HOST, `www.${DEALS_HOST}`].flatMap(host => [
      {
        source: '/buscar',
        has: [{ type: 'host', value: host }, { type: 'query', key: 'q', value: '(?<q>.+)' }],
        destination: '/?q=:q#ofertas',
        permanent: false,
      },
      { source: '/buscar', has: [{ type: 'host', value: host }], destination: '/#ofertas', permanent: false },
    ])
    return [
      ...buscar,
      ...cyber,
      ...aOfertas,
      ...Object.entries(guiasDuplicadas).map(([source, destination]) => ({ source, destination, statusCode: 301 })),
      ...Object.entries(cortados).map(([source, destination]) => ({ source, destination, statusCode: 301 })),
      ...Object.entries(cortos).map(([source, destination]) => ({ source, destination, permanent: false })),
    ]
  },
  async rewrites() {
    const dealsHosts = [DEALS_HOST, `www.${DEALS_HOST}`]
    return {
      // beforeFiles: si no, la página estática "/" gana antes de mirar el host
      beforeFiles: [
        ...dealsHosts.map(host => ({
          source: '/',
          has: [{ type: 'host', value: host }],
          destination: '/hoy',
        })),
        // Los navegadores piden /favicon.ico a ciegas; en el dominio de
        // ofertas tiene que ser el ícono de esa marca, no el de la raíz.
        ...dealsHosts.map(host => ({
          source: '/favicon.ico',
          has: [{ type: 'host', value: host }],
          destination: '/favicon-ofertas.png',
        })),
        // Lo mismo con /icon.svg (app/icon.svg es el de la calculadora): sin esto
        // las guías y fichas del dominio de ofertas mostraban una calculadora.
        ...dealsHosts.map(host => ({
          source: '/icon.svg',
          has: [{ type: 'host', value: host }],
          destination: '/favicon-ofertas.png',
        })),
        // Cada host lista solo sus URLs. app/sitemap.ts es el de ofertas y es
        // estático; cualquier otro host (calculadoraml, previews) recibe el de la
        // calculadora. Antes se elegía con headers() y eso volvía el sitemap
        // dinámico y lento (7-10 s): parseaba todos los JSON en cada pedido.
        {
          source: '/sitemap.xml',
          missing: [{ type: 'host', value: `(www\\.)?${DEALS_HOST.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(:\\d+)?` }],
          destination: '/sitemap-calc/sitemap.xml',
        },
        // llms.txt propio para calculadoraml (public/llms.txt es el del Cazador)
        ...['calculadoraml.com.ar', 'www.calculadoraml.com.ar'].map(host => ({
          source: '/llms.txt',
          has: [{ type: 'host', value: host }],
          destination: '/llms-calc.txt',
        })),
      ],
    }
  },
}

export default nextConfig
