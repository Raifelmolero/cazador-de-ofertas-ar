// Guía del 10/12/2026 (Redactor). Tema de Tendencias 7/12: «bordeadora» entre las búsquedas que crecen en ML.
// Sin precios ni descuentos en el texto: las ofertas del día salen del catálogo (campo `producto`).
import type { Guia } from './guias'

const buscar = (q: string) => `/buscar?q=${encodeURIComponent(q)}`

export const GUIAS_BORDEADORA_1012: Guia[] = [
  {
    slug: 'que-bordeadora-comprar',
    titulo: 'Qué bordeadora comprar: eléctrica, a batería o a nafta',
    seoTitulo: 'Qué bordeadora comprar: eléctrica, batería o nafta',
    seoDescripcion: 'Cómo elegir bordeadora según el tamaño del jardín: eléctrica con cable, a batería o a nafta. Potencia, hilo, mango y qué mirar antes de pagar.',
    descripcion: 'Qué bordeadora conviene según el jardín: tabla comparativa entre eléctrica, a batería y a nafta, y qué mirar antes de pagar.',
    pregunta: '¿Qué bordeadora conviene comprar?',
    respuestaCorta:
      'Para un jardín chico o mediano con enchufe cerca, una bordeadora eléctrica con cable es lo más simple y liviano. Si no querés alargue, una a batería, siempre que sepas cuánto dura la carga. Para terrenos grandes o yuyos duros, una a nafta (desmalezadora). En todas mirá que el mango se pueda regular, que el hilo se reponga fácil y que haya repuestos.',
    tabla: {
      titulo: 'Eléctrica, a batería o a nafta (orientativo)',
      columnas: ['Tipo', 'Conviene para', 'A favor', 'En contra'],
      filas: [
        ['Eléctrica con cable', 'Jardín chico o mediano con enchufe cerca', 'Liviana, arranca al instante, casi sin mantenimiento', 'El alargue limita el alcance y estorba'],
        ['A batería', 'Bordes y retoques sin enchufe', 'Sin cable, silenciosa, fácil de guardar', 'Autonomía limitada; mirá si trae batería y cargador'],
        ['A nafta (desmalezadora)', 'Terrenos grandes, pasto alto y yuyos duros', 'Más fuerza y trabaja lejos de la casa', 'Pesa más, hace ruido y pide mantenimiento'],
      ],
      nota: 'La potencia, la autonomía y lo que incluye cambian según el modelo: confirmalo en la ficha de cada publicación.',
    },
    secciones: [
      {
        h: 'Eléctrica con cable: la opción simple',
        p: [
          'Es la más práctica para el jardín de una casa común. Medí la distancia desde el enchufe hasta el punto más lejano para saber qué alargue necesitás, y usá uno apto para exterior en buen estado.',
          'Mirá la potencia en watts y el ancho de corte: más ancho es menos pasadas, pero también más peso y menos precisión en los bordes.',
        ],
        link: { href: buscar('bordeadora electrica'), texto: 'Ver bordeadoras eléctricas' },
      },
      {
        h: 'A batería: revisá qué viene en la caja',
        p: [
          'Algunas publicaciones venden el equipo sin batería ni cargador. Antes de pagar, confirmá cuántas baterías trae, de qué capacidad y cuánto tarda la carga.',
          'Si ya tenés herramientas a batería de una marca, puede convenir una bordeadora que use la misma.',
        ],
        link: { href: buscar('bordeadora bateria'), texto: 'Ver bordeadoras a batería' },
      },
      {
        h: 'A nafta: cuando el pasto ya se fue de las manos',
        p: ['Para maleza alta o un lote grande, una desmalezadora a explosión rinde más y permite cambiar el hilo por cuchilla en los modelos que la incluyen. A cambio hay que preparar la mezcla, cuidar filtro y bujía y usar protección para ojos y oídos.'],
        link: { href: '/guias/desmalezadora-a-explosion-o-a-bateria', texto: 'Desmalezadora a explosión o a batería' },
      },
      {
        h: 'Qué mirar antes de pagar',
        p: [
          'Mango regulable y segundo agarre: evitan trabajar agachado. Cabezal que gire para hacer bordes. Tipo de carretel y diámetro del hilo, para conseguir repuesto.',
          'Chequeá garantía, servicio técnico en tu zona y la fecha de entrega si la necesitás para un fin de semana puntual.',
        ],
      },
    ],
    faq: [
      { q: '¿Cuál es la diferencia entre bordeadora y desmalezadora?', a: 'La bordeadora es más liviana y sirve para terminar bordes y cortar pasto blando donde no llega la cortadora. La desmalezadora tiene más fuerza, suele ser a nafta o de mayor potencia y puede usar cuchilla para yuyos.' },
      { q: '¿Una bordeadora reemplaza a la cortadora de césped?', a: 'En un cantero o un patio muy chico puede alcanzar. En una superficie más grande el corte queda desparejo y cansa: conviene la cortadora y dejar la bordeadora para los bordes.' },
      { q: '¿Qué protección conviene usar?', a: 'Anteojos o máscara, calzado cerrado y pantalón largo: el hilo puede lanzar piedras. Con las de nafta, además, protección auditiva.' },
      { q: '¿Se puede usar con el pasto mojado?', a: 'Con una eléctrica no conviene, por el riesgo eléctrico y porque el pasto se pega al cabezal. Seguí lo que indique el manual del fabricante.' },
    ],
    producto: { nombre: 'bordeadora', patron: /^(desmalezadora )?bordeadora/ },
    categoria: { slug: 'herramientas-electricas', nombre: 'herramientas' },
    enlaces: [
      { href: '/guias/desmalezadora-a-explosion-o-a-bateria', texto: 'Desmalezadora: explosión o batería' },
      { href: '/guias/preparar-la-casa-para-el-verano-2026', texto: 'Preparar la casa para el verano' },
      { href: '/hoy', texto: 'Ofertas de hoy' },
    ],
    cta: { href: buscar('bordeadora'), titulo: 'Bordeadoras con el precio del día', boton: 'Ver bordeadoras 🌱' },
  },
]

export const FECHAS_GUIAS_BORDEADORA_1012: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_BORDEADORA_1012.map(g => [g.slug, { publicada: '2026-12-10', modificada: '2026-12-10' }]),
)
