// Páginas por categoría (/categoria/[slug]). Son URLs estables que apuntan a
// búsquedas con intención de compra ("ofertas de monitores", "freidora de aire
// oferta"); el listado de adentro sale del catálogo del momento, y el texto
// (guía de compra + preguntas frecuentes) es lo que no cambia y le da a la
// página algo que ofrecer aunque hoy no haya ofertas del rubro.
//
// Primero se eligieron rubros que aparecen todos los días en /ofertas de ML y
// que están en el tramo de comisión media (~7%, ver CATEGORY_COMMISSION_WEIGHT
// en bot/cazador_bot.py): monitores, freidoras de aire, heladeras, aspiradoras,
// ventiladores.
//
// Actualización 2026-09-23: el panel de afiliados (30 días) mostró que
// Climatización (7%), Herramientas Eléctricas (15%) y Camas/Colchones (15%)
// generaron más plata en un mes que todo lo demás junto, aunque aparecen
// pocas veces en /ofertas — se agregan igual: la página no queda "vacía"
// (ofertasDeCategoria devuelve [] y el componente ya maneja ese caso con un
// mensaje + CTA a /), y son justo las búsquedas de alta intención de compra
// que le interesan a Google/las IAs para citar el sitio.
//
// ML no trae la categoría real en el scraper, así que se infiere por palabras
// clave del título (igual que el bot), con una lista de exclusiones para que
// "ventilador" no traiga repuestos ni "monitor" traiga tensiómetros.

import { getOfertas, type ProductWithMargins } from '@/lib/productos'

export interface Categoria {
  slug: string
  nombre: string // "Monitores" — para chips y enlaces
  /** Cómo se nombra dentro de una frase ("ofertas de ___"); por defecto, nombre en minúsculas */
  enFrase?: string
  titulo: string // <title> y H1
  descripcion: string // meta description
  intro: string
  keywords: string[]
  excluir: string[]
  /** Exclusiones que se miran en TODO el título (accesorios que arrancan con otra palabra: "Valija … Porta Notebook"). */
  excluirTodo?: string[]
  guia: { h: string; p: string[] }[]
  faqs: { q: string; a: string }[]
}

export const CATEGORIAS: Categoria[] = [
  {
    slug: 'monitores',
    nombre: 'Monitores',
    titulo: 'Ofertas de monitores en Mercado Libre Argentina',
    descripcion:
      'Monitores en oferta en Mercado Libre Argentina con el descuento verificado contra el historial de precios. Cómo elegir tamaño, panel y frecuencia de refresco.',
    intro:
      'Los monitores que hoy están en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios del producto.',
    keywords: ['monitor'],
    excluir: [
      'arterial', 'presion', 'bebe', 'baby', 'cardiac', 'glucosa', 'tensiometro',
      'soporte', 'brazo', 'base para', 'filtro', 'limpiador', 'repuesto',
      // "Edifier R1100 Parlante Activo Monitor…", "Monitor de estudio Behringer…":
      // parlantes de audio, no pantallas
      'parlante activo', 'de estudio',
      // 1/12: PC armadas «+ Monitor» y smartwatch «Monitor de presión»: no son pantallas sueltas
      'pc gamer', 'pc armada', 'pc cpu', 'pc intel', 'pc amd', 'pc ryzen', 'pc computadora', 'computadora', 'smartwatch',
    ],
    guia: [
      {
        h: 'Cómo elegir un monitor',
        p: [
          'Tamaño y resolución: para trabajar o estudiar, un monitor de 22 a 24 pulgadas Full HD (1920×1080) alcanza y sobra. Si querés más espacio para tener ventanas abiertas o editar, mirá los de 27 pulgadas; a esa medida conviene una resolución más alta que Full HD para que el texto se vea nítido.',
          'Frecuencia de refresco: 60 Hz es lo normal para oficina y series. Si jugás, los de 120 Hz en adelante (por ejemplo 144 o 180 Hz) hacen que el movimiento se vea más fluido, pero tu placa de video tiene que poder entregar esos cuadros por segundo.',
          'Tipo de panel: IPS ofrece mejores colores y ángulos de visión; VA da más contraste (negros más profundos); TN es el más rápido y barato pero con peores colores.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Conexiones: fijate que el monitor tenga una entrada que tu equipo pueda usar (HDMI, DisplayPort o USB-C) y que el cable venga incluido o lo consigas.',
          'Soporte: si querés regular la altura o montarlo en la pared, buscá que sea compatible con VESA. Muchos monitores económicos solo se inclinan.',
          'Precio: comprobá que el descuento sea real. Un monitor puede figurar con "40% OFF" sobre un precio de lista que nunca se cobró; por eso marcamos los que están en su mínimo histórico.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué tamaño de monitor conviene para trabajar o estudiar?',
        a: 'Para la mayoría de las tareas de oficina y estudio, un monitor de 22 a 24 pulgadas Full HD es suficiente. Si trabajás con muchas ventanas a la vez o editás fotos y video, un monitor de 27 pulgadas da más espacio.',
      },
      {
        q: '¿Vale la pena un monitor de 144 Hz o más?',
        a: 'Solo si jugás o querés más fluidez en movimiento y tu equipo puede generar esa cantidad de cuadros por segundo. Para oficina, series y navegación, 60 Hz alcanza.',
      },
      {
        q: '¿Cómo sé si el descuento de un monitor es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'freidoras-de-aire',
    nombre: 'Freidoras de aire',
    titulo: 'Freidora de aire en oferta hoy: precios y descuentos 2026',
    descripcion:
      'Freidoras de aire (airfryer) en oferta hoy en Mercado Libre Argentina, con descuentos verificados contra el historial. Precios 2026 y qué capacidad elegir.',
    intro:
      'Freidoras de aire y hornos air fryer que hoy tienen descuento real en Mercado Libre Argentina, verificado contra el historial de precios.',
    keywords: ['freidora de aire', 'freidora electrica', 'freidora sin aceite', 'air fryer', 'airfryer'],
    excluir: ['repuesto', 'accesorio', 'papel', 'molde', 'bandeja', 'canasta para', 'funda', 'industrial'],
    guia: [
      {
        h: 'Qué capacidad elegir',
        p: [
          'Es lo que más define la compra. Las de 2 a 4 litros van bien para una o dos personas; para una familia o para cocinar porciones más grandes, buscá de 5 litros en adelante. Los hornos air fryer de mayor tamaño (10 litros o más) permiten cocinar varias cosas a la vez, pero ocupan bastante lugar en la mesada.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Potencia: a mayor potencia, más rápido precalienta, aunque también consume más. Controles: los digitales con programas preseteados son más cómodos que la perilla analógica de tiempo y temperatura.',
          'Limpieza: fijate que la canasta o bandeja tenga antiadherente y sea desmontable, así la lavás sin complicaciones. Confirmá también si el fabricante indica que se puede lavar en lavavajillas.',
          'Espacio: medí el lugar donde la vas a usar. Necesita algo de aire alrededor para funcionar bien y no debería quedar pegada a la pared.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué capacidad de freidora de aire necesito?',
        a: 'Para una o dos personas alcanza una de 2 a 4 litros. Para una familia, conviene una de 5 litros o más. Los hornos air fryer grandes sirven para cocinar varias porciones a la vez, pero ocupan más espacio.',
      },
      {
        q: '¿Una freidora de aire reemplaza al horno?',
        a: 'Para porciones chicas y medianas cocina más rápido que un horno común porque calienta menos volumen de aire. Para platos grandes o varias bandejas a la vez, el horno tradicional sigue siendo más práctico.',
      },
      {
        q: '¿Cómo sé si el descuento de una freidora es real?',
        a: 'Mirando el historial de precios. En Cazador de Ofertas AR descartamos las ofertas cuyo precio ya se había visto igual o más bajo antes, y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'heladeras',
    nombre: 'Heladeras',
    titulo: 'Ofertas de heladeras en Mercado Libre Argentina',
    descripcion:
      'Heladeras en oferta en Mercado Libre Argentina con descuento verificado contra el historial de precios. Guía para elegir capacidad, no frost y eficiencia.',
    intro:
      'Heladeras con descuento real en Mercado Libre Argentina hoy, verificado contra el historial de precios del producto.',
    keywords: ['heladera', 'refrigerador'],
    excluir: [
      'portatil', 'camping', 'conservadora', 'termo', 'bolso', 'organizador',
      'burlete', 'repuesto', 'exhibidora', 'bajo mesada frigobar',
    ],
    guia: [
      {
        h: 'Cómo elegir una heladera',
        p: [
          'Capacidad: se mide en litros y depende de cuántas personas son y cada cuánto hacés las compras. Como referencia orientativa, una heladera de unos 250 a 300 litros suele alcanzar para una familia chica; para más personas, buscá modelos más grandes.',
          'Con freezer o sin: las que tienen freezer integrado son las más comunes. Si además necesitás congelar mucho, revisá la capacidad específica del freezer y no solo el total.',
          'No frost o cíclica: las no frost evitan la escarcha y no hay que descongelarlas a mano; las cíclicas suelen ser más económicas pero requieren descongelado periódico.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Eficiencia energética: buscá la etiqueta de eficiencia. Las de tecnología inverter suelen consumir menos y hacer menos ruido, algo que se nota en la factura de luz.',
          'Medidas: medí el hueco donde va a ir, sumando el espacio para que abran las puertas y la ventilación trasera, y comprobá que pase por la puerta y el pasillo de tu casa.',
          'Envío: en heladeras conviene revisar el plazo de entrega y qué incluye el envío antes de decidir por el precio.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué capacidad de heladera necesito?',
        a: 'Depende de cuántas personas sean y de cuánto compres por vez. Como referencia orientativa, unos 250 a 300 litros alcanzan para una familia chica; con más integrantes conviene subir de capacidad.',
      },
      {
        q: '¿Qué diferencia hay entre una heladera no frost y una cíclica?',
        a: 'La no frost no forma escarcha y no hay que descongelarla; la cíclica sí acumula hielo y hay que descongelarla de vez en cuando, pero suele ser más económica.',
      },
      {
        q: '¿Cómo sé si el descuento de una heladera es real?',
        a: 'Comparando con el historial de precios del producto. Descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'aspiradoras',
    nombre: 'Aspiradoras',
    titulo: 'Ofertas de aspiradoras en Mercado Libre Argentina',
    descripcion:
      'Aspiradoras, robots y aspiradoras verticales en oferta en Mercado Libre Argentina, con descuento verificado. Cómo elegir según tu casa.',
    intro:
      'Aspiradoras con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios.',
    keywords: ['aspiradora', 'aspirador'],
    excluir: ['repuesto', 'bolsa para', 'filtro para', 'cepillo para', 'accesorio', 'manguera para'],
    guia: [
      {
        h: 'Qué tipo de aspiradora te conviene',
        p: [
          'De trineo (con bolsa o sin bolsa): potentes y con buena capacidad, ideales para toda la casa. Verticales o inalámbricas: más prácticas para pasadas rápidas, aunque dependen de la autonomía de la batería. Robots: limpian solos y son útiles para mantenimiento diario, no reemplazan una limpieza a fondo. Secas y líquidas: sirven también para derrames y usos en garaje o taller.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Potencia y succión: los watts indican consumo, no necesariamente qué tan bien aspira; mirá también la succión que informa el fabricante y las opiniones de quienes ya la usan.',
          'Filtro: si alguien en tu casa tiene alergias, buscá filtro HEPA. Con mascotas, fijate en los cepillos y en qué tan fácil es vaciar y limpiar el depósito.',
          'Autonomía y accesorios: en las inalámbricas, la duración de la batería; en todas, que incluyan las boquillas que realmente vas a usar (rendijas, tapizados, cepillo para pisos duros).',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Conviene una aspiradora robot o una común?',
        a: 'El robot sirve para mantener el piso al día sin esfuerzo, pero no reemplaza una aspiradora tradicional para limpiezas profundas, escaleras o tapizados. Muchas casas usan una para el día a día y otra para el fondo.',
      },
      {
        q: '¿Qué significa que una aspiradora tenga filtro HEPA?',
        a: 'Es un filtro de alta eficiencia que retiene partículas muy finas como polvo y polen. Es una buena opción si hay personas con alergias en casa.',
      },
      {
        q: '¿Cómo sé si el descuento de una aspiradora es real?',
        a: 'Mirando el historial de precios. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'ventiladores',
    nombre: 'Ventiladores',
    titulo: 'Ofertas de ventiladores en Mercado Libre Argentina',
    descripcion:
      'Ventiladores de pie, de techo y de mesa en oferta en Mercado Libre Argentina, con descuento verificado. Qué tipo elegir y qué revisar.',
    intro:
      'Ventiladores de pie, de techo y de mesa con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios.',
    keywords: ['ventilador'],
    excluir: [
      'repuesto', 'aspa', 'helice', 'capacitor', 'motor para', 'control remoto para',
      'notebook', 'gabinete', 'cpu', 'pc gamer', 'celular',
      // 1/12: aire portátil «…Ventila…», coolers de PC y soldadoras con ventilador
      'aire acondicionado', 'cooler', 'soldadora',
    ],
    guia: [
      {
        h: 'Qué tipo de ventilador elegir',
        p: [
          'De pie: se mueven por toda la casa y suelen regular altura e inclinación. De mesa: chicos y prácticos para un escritorio o una mesa de luz. De techo: liberan espacio y mueven aire en toda la habitación, pero requieren instalación eléctrica y una altura de techo adecuada; los retráctiles se pliegan cuando no se usan. Turbo o de alto rendimiento: mueven mucho aire y sirven para ambientes grandes, aunque suelen ser más ruidosos.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Ruido: es lo que más molesta de noche. Buscá opiniones sobre el nivel de ruido en las velocidades bajas y medias, que son las que más vas a usar.',
          'Velocidades y control: varias velocidades y control remoto son cómodos, sobre todo en los de techo. En los que llevan luz, fijate qué tipo de lámpara usa y si se pueden cambiar.',
          'Instalación: en los de techo, confirmá si necesitás electricista y verificá que el soporte aguante el peso del modelo.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué ventilador conviene para un dormitorio?',
        a: 'Uno silencioso y con varias velocidades. Los de pie o de techo suelen ser los más cómodos para dormir porque mueven el aire sin quedar en el medio; lo importante es el nivel de ruido en las velocidades bajas.',
      },
      {
        q: '¿Los ventiladores de techo necesitan instalación?',
        a: 'Sí: van conectados a la instalación eléctrica y fijados al techo, así que conviene que los coloque un electricista. Revisá también que la altura del techo sea adecuada para el modelo.',
      },
      {
        q: '¿Cómo sé si el descuento de un ventilador es real?',
        a: 'Comparando con el historial de precios. Descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'aire-acondicionado',
    nombre: 'Aire acondicionado',
    enFrase: 'aires acondicionados',
    titulo: 'Ofertas de aire acondicionado en Mercado Libre Argentina',
    descripcion:
      'Aires acondicionados split en oferta en Mercado Libre Argentina con descuento verificado contra el historial de precios. Cómo elegir frigorías, inverter o no y qué revisar antes de comprar.',
    intro:
      'Aires acondicionados split con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['aire acondicionado', 'acondicionado split', 'aire acond '],
    excluir: [
      'funda', 'soporte', 'control remoto', 'filtro', 'repuesto', 'cargador',
      'ventilador', 'portatil', 'camping',
      // 1/12: «Limpiadora a vapor para aire acondicionado»
      'limpiadora', 'limpiador',
    ],
    guia: [
      {
        h: 'Cuántas frigorías necesitás',
        p: [
          'Se calcula por el tamaño del ambiente: como referencia orientativa se usan unas 600 a 700 frigorías por metro cuadrado en un ambiente bien aislado, algo más si el techo es de chapa, recibe sol directo o tiene poco aislamiento. Para un dormitorio de 12 a 15 m² suele alcanzar un equipo de 2250 a 3000 frigorías; para un living más grande, hay que subir a 3500 o más. Ante la duda, conviene quedarse corto con el gasto pero no con la potencia: un equipo justo trabaja forzado todo el verano.',
        ],
      },
      {
        h: 'Inverter o no, y frío/calor o solo frío',
        p: [
          'Los equipos inverter regulan la velocidad del compresor en lugar de prenderse y apagarse todo el tiempo: consumen menos luz y son más silenciosos, aunque cuestan más de entrada. Para uso diario varias horas por día, la diferencia en la factura de luz suele justificar la inversión.',
          'Frío/calor sirve como calefacción en invierno además de enfriar en verano; frío solo es más barato pero solo cubre el verano. Si no tenés otra calefacción en ese ambiente, frío/calor suele convenir más en el total del año.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Instalación: un split necesita instalación con gas y mano de obra especializada, que en general se cotiza aparte del precio del equipo. Pedí el presupuesto de instalación antes de decidir por el precio del aire solo.',
          'Wifi y control por app: es una comodidad, no algo indispensable; fijate que no infle el precio de un equipo que por lo demás no te convence.',
          'Precio: comprobá que el descuento sea real contra el historial de precios. En climatización los descuentos "de lista" suelen ser los más inflados del año, sobre todo antes del verano.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuántas frigorías necesito para mi ambiente?',
        a: 'Como referencia orientativa, unas 600 a 700 frigorías por metro cuadrado en un ambiente bien aislado; más si el techo es de chapa, recibe sol directo o está poco aislado. Para un dormitorio de 12 a 15 m² suele alcanzar un equipo de 2250 a 3000 frigorías.',
      },
      {
        q: '¿Vale la pena pagar más por un equipo inverter?',
        a: 'Si lo vas a usar varias horas por día, sí: consume menos luz y es más silencioso que uno convencional. Para uso muy esporádico, la diferencia de precio tarda más en amortizarse.',
      },
      {
        q: '¿El precio del aire acondicionado incluye la instalación?',
        a: 'No, casi nunca. La instalación con gas y mano de obra especializada se cotiza aparte y varía según el instalador y la distancia entre la unidad interior y la exterior.',
      },
      {
        q: '¿Cómo sé si el descuento de un aire acondicionado es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'herramientas-electricas',
    nombre: 'Herramientas eléctricas',
    titulo: 'Ofertas de herramientas eléctricas en Mercado Libre Argentina',
    descripcion:
      'Taladros, amoladoras, soldadoras y demás herramientas eléctricas en oferta en Mercado Libre Argentina, con descuento verificado. Qué mirar antes de comprar.',
    intro:
      'Taladros, atornilladores, amoladoras y otras herramientas eléctricas con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios.',
    keywords: [
      'taladro', 'atornillador', 'amoladora', 'esmeril angular', 'lijadora',
      'rotomartillo', 'sierra circular', 'sierra caladora', 'soldadora',
      'compresor de aire', 'motosierra', 'desmalezadora', 'bordeadora',
      'hidrolavadora',
      // 24/11: las 2 herramientas confirmadas (martillo Lusqtoff, llave Pektra; lib/seguidos-manuales.ts)
      'martillo demoledor', 'llave de impacto', 'llave impacto',
    ],
    excluir: [
      'funda', 'repuesto', 'accesorio', 'broca', 'disco de corte', 'mecha',
      'maletin', 'valija para',
    ],
    guia: [
      {
        h: 'Con cable, a batería o neumática',
        p: [
          'Con cable: más potencia sostenida y sin límite de autonomía, ideal para uso frecuente en un taller fijo. A batería: se mueven a cualquier lado sin buscar un enchufe, cómodas para changas y uso ocasional, pero la autonomía y la potencia dependen de la batería (más volts e ínamperios, más rinde). Neumáticas (compresor): más potencia por menos peso en la herramienta, pero necesitás el compresor y la manguera, así que solo conviene si ya lo tenés o vas a usar varias herramientas neumáticas.',
        ],
      },
      {
        h: 'Qué mirar antes de comprar',
        p: [
          'Potencia y torque: en taladros y atornilladores, más torque (Nm) significa que perforan o atornillan materiales más duros sin trabarse. En amoladoras y sierras, los watts indican la potencia del motor.',
          'Batería: si es a batería, fijate el voltaje (18V es un estándar cómodo para uso general) y si el fabricante vende baterías y cargadores compatibles con otras herramientas de la misma línea, para no comprar una batería distinta por cada aparato.',
          'Accesorios incluidos: maletín, mechas o discos incluidos cambian el precio real de la compra. Compará lo que incluye cada oferta, no solo el precio de la herramienta sola.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Conviene una herramienta con cable o a batería?',
        a: 'Con cable rinde más para uso frecuente en un lugar fijo, sin límite de autonomía. A batería es más práctica para moverte y para changas, aunque la potencia y la duración dependen de la batería.',
      },
      {
        q: '¿Qué voltaje de batería conviene para taladros y atornilladores?',
        a: '18V es un estándar cómodo para uso general en el hogar y changas. Si ya tenés otras herramientas de una marca, conviene mantener el mismo voltaje y línea para compartir baterías y cargador.',
      },
      {
        q: '¿Cómo sé si el descuento de una herramienta eléctrica es real?',
        a: 'Mirando el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'colchones',
    nombre: 'Colchones',
    titulo: 'Ofertas de colchones en Mercado Libre Argentina',
    descripcion:
      'Colchones en oferta en Mercado Libre Argentina con descuento verificado contra el historial de precios. Cómo elegir firmeza, material y tamaño.',
    intro:
      'Colchones con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['colchon', 'colchón', 'sommier', 'sommiers'],
    excluir: ['funda', 'protector', 'cubre colchon', 'cubre colchón', 'forro'],
    guia: [
      {
        h: 'Qué firmeza y material elegir',
        p: [
          'Firmeza: depende del peso y la postura de quien duerme, no hay una respuesta única. Como referencia orientativa, alguien de contextura liviana suele estar más cómodo en un colchón medio a blando, y alguien de contextura más pesada en uno firme, que sostenga mejor la columna. Los que duermen de costado suelen preferir algo menos firme que los que duermen boca arriba.',
          'Espuma de alta densidad: buena relación precio-calidad, sostiene bien y dura varios años si la densidad es alta (fijate el número de densidad, no solo "espuma"). Resortes: reparten el peso en toda la superficie y suelen sentirse más frescos. Viscoelástico o "memory foam": se adapta al cuerpo y alivia puntos de presión, pero retiene más calor.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Medidas: confirmá que la medida (1 plaza, 1 plaza y media, 2 plazas, queen, king) coincida exactamente con tu sommier o base de cama; unos centímetros de diferencia ya generan un colchón que sobra o que queda corto.',
          '"En caja": muchos colchones se envían comprimidos y enrollados en una caja chica; es normal y no afecta la calidad, pero tarda un tiempo en expandirse del todo (generalmente 24 a 48 horas) antes de dar su firmeza real.',
          'Garantía: los colchones de espuma de buena calidad suelen traer varios años de garantía contra hundimiento. Un colchón muy barato sin garantía especificada suele avisar sobre su durabilidad real.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué firmeza de colchón me conviene?',
        a: 'Depende de tu peso y de cómo dormís. Como referencia orientativa, contextura liviana va mejor con firmeza media a blanda, contextura más pesada con uno firme; dormir de costado suele pedir algo menos firme que dormir boca arriba.',
      },
      {
        q: '¿Un colchón "en caja" es de menor calidad?',
        a: 'No, es solo la forma de envío: viene comprimido y enrollado para que entre en una caja chica, y se expande a su tamaño y firmeza reales en 24 a 48 horas. No afecta la calidad del colchón.',
      },
      {
        q: '¿Cómo sé si el descuento de un colchón es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  // Actualización 2026-09-23 (noche): con el scrape de las 20 páginas de
  // /ofertas, estos rubros de ticket alto aparecen todos los días (smart TV
  // ~19, freezers ~11, lavarropas ~9, termotanques ~8 por corrida).
  {
    slug: 'smart-tv',
    nombre: 'Smart TV',
    enFrase: 'Smart TV',
    titulo: 'Ofertas de Smart TV en Mercado Libre Argentina',
    descripcion:
      'Smart TV en oferta en Mercado Libre Argentina con el descuento verificado contra el historial de precios. Qué tamaño, resolución y sistema elegir.',
    intro:
      'Los televisores Smart TV que hoy tienen descuento real en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['smart tv', 'televisor', 'google tv'],
    excluir: [
      'soporte', 'control remoto', 'control para', 'funda', 'cable', 'antena',
      'rack', 'mesa', 'modulo', 'repuesto', 'tira led', 'tiras led', 'stick', 'box',
    ],
    guia: [
      {
        h: 'Qué tamaño y resolución elegir',
        p: [
          'Tamaño según la distancia: como referencia orientativa, a 2 metros del sillón un televisor de 50 a 55 pulgadas se ve cómodo; a menos de 1,5 metros (un dormitorio chico) alcanza con 32 a 43 pulgadas. Más grande no siempre es mejor si lo vas a mirar muy de cerca.',
          'Resolución: desde 43 pulgadas conviene 4K (UHD); en 32 pulgadas, HD o Full HD alcanza porque a ese tamaño la diferencia casi no se nota. El 4K rinde de verdad con contenido 4K (plataformas de streaming con plan que lo incluya).',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Sistema operativo: Google TV, webOS (LG), Tizen (Samsung) y otros traen las apps principales de streaming; fijate que tenga las que usás y que el fabricante lo siga actualizando.',
          'Conexiones: cantidad de entradas HDMI (dos o más si conectás consola o decodificador), wifi y bluetooth para auriculares o barra de sonido.',
          'Precio: los televisores son de los productos con más "descuentos" inflados sobre un precio de lista que nunca se cobró. Por eso marcamos los que están en su mínimo histórico registrado.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿De cuántas pulgadas me conviene el Smart TV?',
        a: 'Depende de la distancia a la que lo mires. Como referencia orientativa, a unos 2 metros un televisor de 50 a 55 pulgadas se ve cómodo; para un ambiente chico, de 32 a 43 pulgadas.',
      },
      {
        q: '¿Vale la pena un televisor 4K?',
        a: 'Desde 43 pulgadas sí, sobre todo si mirás contenido en 4K en plataformas de streaming. En 32 pulgadas la diferencia con Full HD casi no se nota.',
      },
      {
        q: '¿Cómo sé si el descuento de un Smart TV es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'lavarropas',
    nombre: 'Lavarropas',
    titulo: 'Ofertas de lavarropas en Mercado Libre Argentina',
    descripcion:
      'Lavarropas y lavasecarropas en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios. Carga frontal o superior y qué capacidad elegir.',
    intro:
      'Lavarropas, lavasecarropas y secarropas con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['lavarropas', 'lavasecarropas', 'secarropas', 'lavavajillas'],
    excluir: [
      'repuesto', 'funda', 'cubre', 'base para', 'bomba', 'tapa', 'plaqueta',
      'manguera', 'correa', 'rueda', 'soporte',
    ],
    guia: [
      {
        h: 'Carga frontal o superior',
        p: [
          'Carga frontal: suele gastar menos agua y energía y cuidar más la ropa; entra debajo de una mesada, pero hay que agacharse para cargarlo. Carga superior: más cómodo para cargar y en general más económico; ocupa más alto y usa algo más de agua.',
          'Automático o semiautomático: el automático hace todo el ciclo solo; el semiautomático es más barato pero requiere pasar la ropa a mano entre lavado y centrifugado.',
        ],
      },
      {
        h: 'Qué capacidad elegir',
        p: [
          'Como referencia orientativa: 6 a 7 kg para una o dos personas, 8 kg para una familia de 3 o 4, y 9 kg o más para familias grandes o si lavás acolchados en casa.',
          'Revisá las medidas del hueco donde va a ir (alto, ancho y profundidad, más el espacio para abrir la puerta) y la eficiencia energética de la etiqueta: A o superior gasta menos luz.',
          'Centrifugado: más revoluciones (rpm) sacan más agua y la ropa se seca antes.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Conviene un lavarropas de carga frontal o superior?',
        a: 'El de carga frontal suele consumir menos agua y energía y cuidar más la ropa; el de carga superior es más cómodo de cargar y en general más barato. Depende del espacio y del presupuesto.',
      },
      {
        q: '¿De cuántos kilos tiene que ser el lavarropas?',
        a: 'Como referencia orientativa, 6 a 7 kg para una o dos personas, 8 kg para una familia de 3 o 4 y 9 kg o más para familias grandes.',
      },
      {
        q: '¿Cómo sé si el descuento de un lavarropas es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'freezers',
    nombre: 'Freezers',
    titulo: 'Ofertas de freezers en Mercado Libre Argentina',
    descripcion:
      'Freezers horizontales y verticales en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios. Qué capacidad y tipo elegir.',
    intro:
      'Freezers horizontales y verticales con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['freezer'],
    excluir: ['heladera', 'set ', 'taper', 'hermetico', 'repuesto', 'burlete', 'bolsa', 'bolsas', 'molde', 'funda', 'cubetera', 'termostato'],
    guia: [
      {
        h: 'Horizontal o vertical',
        p: [
          'Horizontal (tipo baúl): más capacidad por el mismo precio y conserva mejor el frío cuando se abre, ideal para stock grande o para comercios. Ocupa más superficie y cuesta más encontrar lo que está en el fondo.',
          'Vertical: ocupa menos lugar en el piso y se ordena por estantes o cajones como una heladera. Suele costar más por litro de capacidad.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Capacidad: se mide en litros. Como referencia orientativa, 100 a 200 litros alcanzan para una familia; para un comercio o para comprar por mayor, 300 litros o más.',
          'Dual (freezer/heladera): muchos horizontales se pueden usar como freezer o como heladera con una perilla, útil si el uso cambia según la temporada.',
          'Consumo: el freezer funciona las 24 horas, así que la etiqueta de eficiencia energética pesa en la factura de luz.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Conviene un freezer horizontal o vertical?',
        a: 'El horizontal da más capacidad por el mismo precio y conserva mejor el frío; el vertical ocupa menos lugar y es más fácil de ordenar. Depende del espacio y de cuánto vas a guardar.',
      },
      {
        q: '¿Qué capacidad de freezer necesito?',
        a: 'Como referencia orientativa, entre 100 y 200 litros para una familia, y 300 litros o más para un comercio o para comprar por mayor.',
      },
      {
        q: '¿Cómo sé si el descuento de un freezer es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'termotanques',
    nombre: 'Termotanques',
    titulo: 'Ofertas de termotanques en Mercado Libre Argentina',
    descripcion:
      'Termotanques eléctricos y a gas en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios. Qué capacidad y tipo elegir.',
    intro:
      'Termotanques eléctricos y a gas con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['termotanque', 'calefon', 'calefón'],
    excluir: [
      'repuesto', 'resistencia', 'termostato', 'anodo', 'valvula', 'piloto',
      'termocupla', 'flexible', 'kit', 'membrana',
    ],
    guia: [
      {
        h: 'Eléctrico, a gas o calefón',
        p: [
          'A gas: calienta más rápido y suele ser más barato de usar si tenés gas natural. Necesita ventilación y conexión de gas hecha por un gasista matriculado.',
          'Eléctrico: se instala en cualquier lado (no necesita salida de gases) y es la opción cuando no hay gas natural, pero tarda más en recuperar el agua caliente y el consumo de luz es alto.',
          'Calefón: calienta el agua en el momento, sin tanque, así que no se "acaba" el agua caliente, pero depende del caudal y la presión de agua de la casa.',
        ],
      },
      {
        h: 'Qué capacidad elegir',
        p: [
          'Como referencia orientativa: 50 a 65 litros para una o dos personas, 80 a 120 litros para una familia de 3 o 4, y más de 120 litros si hay varios baños o duchas seguidas.',
          'Verificá el espacio de instalación (alto y diámetro del equipo), el tipo de conexión (pie o colgar) y que el precio no incluye la instalación, que se cotiza aparte.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Conviene un termotanque eléctrico o a gas?',
        a: 'Si tenés gas natural, el termotanque a gas suele ser más barato de usar y calienta más rápido. El eléctrico conviene cuando no hay gas o no se puede sacar una salida de gases.',
      },
      {
        q: '¿De cuántos litros tiene que ser el termotanque?',
        a: 'Como referencia orientativa, 50 a 65 litros para una o dos personas y 80 a 120 litros para una familia de 3 o 4. Con varios baños conviene más capacidad.',
      },
      {
        q: '¿Cómo sé si el descuento de un termotanque es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'cocinas-y-hornos',
    nombre: 'Cocinas y hornos',
    titulo: 'Ofertas de cocinas y hornos en Mercado Libre Argentina',
    descripcion:
      'Cocinas a gas, multigas y eléctricas, hornos eléctricos y anafes en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios.',
    intro:
      'Cocinas, hornos eléctricos y anafes con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['cocina a gas', 'cocina multigas', 'cocina electrica', 'cocina industrial', 'horno electrico', 'anafe', 'horno empotrable'],
    excluir: ['repuesto', 'perilla', 'quemador', 'termocupla', 'burlete', 'bandeja', 'utensilio', 'set de', 'juego de'],
    guia: [
      {
        h: 'Gas, multigas o eléctrica',
        p: [
          'A gas natural es la opción más barata de usar si tenés red de gas. Multigas sirve para gas natural y envasado (garrafa), con el cambio de picos que hace el gasista. Las eléctricas o de inducción no necesitan gas, pero piden una instalación eléctrica que banque el consumo.',
          'La conexión de una cocina a gas la tiene que hacer un gasista matriculado; casi nunca está incluida en el precio.',
        ],
      },
      {
        h: 'Horno eléctrico: litros y potencia',
        p: [
          'Como referencia: 30 a 45 litros para 1-2 personas, 60 litros o más para familia o para hornear pizzas y asaderas grandes. Más potencia (W) calienta más rápido; la función convector cocina más parejo.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Conviene una cocina multigas?',
        a: 'Sí, si hoy usás garrafa o pensás mudarte: funciona con gas natural y envasado, solo hay que cambiar los picos.',
      },
      {
        q: '¿De cuántos litros tiene que ser un horno eléctrico?',
        a: 'Como referencia, 30 a 45 litros para una o dos personas y 60 litros o más para una familia.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'parrillas',
    nombre: 'Parrillas',
    titulo: 'Ofertas de parrillas en Mercado Libre Argentina',
    descripcion:
      'Parrillas, asadores y parrillas eléctricas en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios. Cuál elegir para balcón, patio o quincho.',
    intro:
      'Parrillas y asadores con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['parrilla', 'asador', 'fogonero', 'brasero'],
    excluir: ['repuesto', 'rejilla', 'cepillo', 'set de', 'kit de', 'funda', 'guante', 'pinza', 'tabla'],
    guia: [
      {
        h: 'Qué parrilla elegir',
        p: [
          'Para balcón o departamento, una parrilla eléctrica o a gas evita el humo y las brasas. Para patio o quincho, una parrilla de carbón/leña con brasero da el asado de siempre. Las portátiles plegables sirven para camping y escapadas.',
          'Fijate el tamaño de la superficie (define para cuántas personas alcanza), el material (hierro o acero inoxidable) y si la altura de la rejilla se regula.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Material y mantenimiento: el acero inoxidable no se oxida y se limpia fácil, pero suele costar más; el hierro retiene bien el calor, aunque hay que curarlo y protegerlo de la humedad para que no se oxide. Si la parrilla va a quedar a la intemperie, una funda o un lugar techado le alarga la vida.',
          'Parrilla eléctrica: fijate la potencia (W) y que el enchufe y la instalación de tu casa la banquen, sobre todo si vas a usar otros artefactos a la vez. A gas: confirmá si funciona con garrafa o con gas natural y qué conexión trae.',
          'Medidas y traslado: en las portátiles, mirá el peso y cómo se pliegan. En las fijas o de pie, medí el espacio y pensá dónde va a salir el humo.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué parrilla conviene para un balcón?',
        a: 'Una parrilla eléctrica o a gas: no hace brasas ni tanto humo. Revisá antes el reglamento del edificio.',
      },
      {
        q: '¿Parrilla de hierro o de acero inoxidable?',
        a: 'El acero inoxidable no se oxida y se limpia más fácil, pero suele ser más caro. El hierro retiene bien el calor y es más económico, aunque hay que curarlo y cuidarlo de la humedad.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'piletas',
    nombre: 'Piletas',
    titulo: 'Ofertas de piletas en Mercado Libre Argentina',
    descripcion:
      'Piletas de lona, estructurales e inflables en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios. Qué tamaño elegir y qué revisar antes de comprar.',
    intro:
      'Piletas de lona, estructurales e inflables con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['pileta', 'piscina', 'pelopincho'],
    excluir: ['repuesto', 'cobertor', 'cloro', 'pastilla', 'barrefondo', 'limpiafondo', 'manguera', 'parche', 'flotador', 'termometro', 'termómetro', 'skimmer', 'red ', 'escalera'],
    guia: [
      {
        h: 'Qué pileta elegir',
        p: [
          'Las inflables son las más baratas y fáciles de guardar, pero duran menos y se pinchan. Las de lona con estructura (tipo Pelopincho) aguantan varias temporadas y son las más elegidas para patio. Las estructurales grandes necesitan bomba con filtro y un terreno bien nivelado.',
          'Antes de comprar, medí el espacio y fijate la capacidad en litros: cuanta más agua, más cloro y más tiempo de llenado.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Que el terreno esté nivelado y sin piedras ni raíces: una pileta desnivelada se deforma y puede romperse. Una lona o protector abajo alarga la vida de la base.',
          'Para piletas medianas o grandes, conviene sumar bomba con filtro y cobertor: mantienen el agua limpia más días y bajan el gasto en cloro.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué pileta conviene para un patio chico?',
        a: 'Una de lona con estructura de tamaño chico o mediano. Medí el espacio dejando lugar para circular alrededor y verificá que el piso esté nivelado.',
      },
      {
        q: '¿Cuándo conviene comprar la pileta?',
        a: 'La demanda sube con el calor, entre octubre y enero. Seguir el precio desde antes del verano ayuda a detectar si una oferta es real.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'muebles-de-jardin',
    nombre: 'Muebles de jardín',
    titulo: 'Ofertas de muebles de jardín en Mercado Libre Argentina',
    descripcion:
      'Juegos de jardín, reposeras, hamacas, gazebos y toldos en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios.',
    intro:
      'Muebles de jardín, reposeras, gazebos y toldos con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['juego de jardin', 'juego de jardín', 'reposera', 'gazebo', 'toldo', 'hamaca', 'sillon de jardin', 'sillón de jardín', 'mesa de jardin', 'mesa de jardín', 'camastro'],
    excluir: ['repuesto', 'funda', 'almohadon', 'almohadón', 'lona de repuesto', 'juguete', 'bebe', 'bebé'],
    guia: [
      {
        h: 'Qué muebles de jardín elegir',
        p: [
          'El material define cuánto duran afuera: el aluminio y el ratán sintético aguantan sol y lluvia con poco mantenimiento; la madera es linda pero pide tratamiento cada temporada; el plástico es el más barato y liviano.',
          'Medí el espacio antes de comprar y pensá si los muebles van a quedar a la intemperie o bajo techo.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'En gazebos y toldos, fijate el tamaño, el tipo de lona (protección UV, si es impermeable) y cómo se ancla al piso: el viento es lo que más los rompe.',
          'En juegos de jardín, mirá cuántas personas entran, si los almohadones son lavables y si las sillas se apilan para guardarlas en invierno.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué material de muebles de jardín dura más afuera?',
        a: 'El aluminio y el ratán sintético son los que mejor aguantan sol y lluvia con poco mantenimiento. La madera necesita tratamiento periódico.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'bicicletas',
    nombre: 'Bicicletas',
    titulo: 'Ofertas de bicicletas en Mercado Libre Argentina',
    descripcion:
      'Bicicletas mountain bike, urbanas, de paseo e infantiles en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios. Qué rodado elegir.',
    intro:
      'Bicicletas con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['bicicleta'],
    excluir: ['repuesto', 'cubierta', 'camara', 'inflador', 'candado', 'casco', 'soporte', 'porta', 'luz', 'asiento', 'guardabarro', 'rodillo', 'funda', 'cadena', 'pedal', 'timbre'],
    guia: [
      {
        h: 'Qué rodado elegir',
        p: [
          'Como referencia orientativa: rodado 12 a 16 para chicos de 3 a 6 años, 20 para 6 a 9, 24 para 9 a 12, y 26, 27,5 o 29 para adultos. En adultos, el talle del cuadro depende de la altura: pedí la tabla del vendedor.',
          'Mountain bike (rodado 29 o 27,5) para calle rota y tierra; urbana o de paseo para ciudad; los frenos a disco frenan mejor con lluvia que los V-brake.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Cuadro: el de aluminio es más liviano y no se oxida; el de acero es más pesado pero más barato y resistente a los golpes. En la publicación tendría que figurar el material y el talle.',
          'Cambios: más velocidades ayudan en subidas y trayectos largos; para andar por la ciudad en llano, pocas velocidades (o una sola) alcanzan y requieren menos mantenimiento.',
          'Armado: muchas bicicletas llegan semiarmadas en caja. Fijate si incluye las herramientas y, si no tenés práctica, sumá el costo de que te la ajusten en una bicicletería (frenos y cambios bien regulados hacen a la seguridad).',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué rodado de bicicleta necesito?',
        a: 'Para adultos, rodado 26, 27,5 o 29; el talle del cuadro va según tu altura. Para chicos, del 12 al 24 según la edad.',
      },
      {
        q: '¿Frenos a disco o V-brake?',
        a: 'Los frenos a disco frenan mejor con lluvia y barro y necesitan menos ajuste; los V-brake son más baratos y simples de reparar. Para uso urbano con clima seco, los V-brake cumplen.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'perfumes',
    nombre: 'Perfumes',
    titulo: 'Ofertas de perfumes en Mercado Libre Argentina',
    descripcion:
      'Perfumes de mujer y hombre en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios. Cómo evitar imitaciones.',
    intro:
      'Perfumes con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto. Ideal para regalar.',
    keywords: ['perfume', 'eau de parfum', 'eau de toilette'],
    excluir: ['difusor', 'aromatizante', 'textil', 'ambiente', 'auto', 'vela'],
    guia: [
      {
        h: 'Cómo comprar un perfume original',
        p: [
          'Preferí tiendas oficiales de la marca o vendedores MercadoLíder con muchas ventas y buena reputación. Un precio muy por debajo del resto suele ser señal de imitación ("inspirado en").',
          'Eau de parfum dura más en la piel que eau de toilette. Si es para regalar, fijate que venga sellado y con fecha de entrega antes de la fecha especial.',
        ],
      },
      {
        h: 'Qué revisar en la publicación',
        p: [
          'Concentración y tamaño: compará el precio por mililitro, no el precio total. Un frasco más grande suele salir más barato por ml, y la misma fragancia puede venir en versión eau de toilette o eau de parfum a precios distintos.',
          'Presentación: "tester" es el frasco que las marcas destinan a probar en perfumerías; suele venir sin caja o en una caja lisa. Si es para regalar, confirmá que la publicación diga caja original sellada.',
          'Aromas: si no conocés la fragancia, buscá la familia olfativa (cítrica, floral, amaderada, oriental) y probala antes en una perfumería: el mismo perfume cambia según la piel de cada uno.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cómo sé si un perfume de Mercado Libre es original?',
        a: 'Comprando en la tienda oficial de la marca o a vendedores con muy buena reputación, y desconfiando de precios muy por debajo del resto.',
      },
      {
        q: '¿Qué diferencia hay entre eau de parfum y eau de toilette?',
        a: 'La concentración de esencia: el eau de parfum tiene más, así que dura más en la piel y suele costar más. El eau de toilette es más liviano y se siente menos horas.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'equipamiento-gastronomico',
    nombre: 'Equipamiento gastronómico',
    enFrase: 'equipos gastronómicos',
    titulo: 'Ofertas de equipamiento gastronómico en Mercado Libre Argentina',
    descripcion:
      'Hornos pizzeros, freidoras industriales, anafes, cortadoras de fiambre, batidoras planetarias y más equipamiento gastronómico en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios.',
    intro:
      'Equipos para cocinas de locales, rotiserías, panaderías y foodtrucks con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: [
      'horno pizzero', 'horno convector', 'horno industrial', 'freidora industrial', 'anafe industrial',
      'cortadora de fiambre', 'fiambrera electrica', 'heladera exhibidora', 'exhibidora de bebidas',
      'plancha bifera', 'bifera', 'batidora planetaria', 'amasadora', 'sobadora', 'balanza comercial',
      'licuadora industrial', 'cafetera industrial', 'cafetera espresso profesional',
    ],
    excluir: [
      // Solo arranques típicos de repuestos: "Termostato para freidora…", no
      // palabras sueltas que un equipo completo nombra ("con termostato").
      'repuesto', 'accesorio para', 'accesorios para', 'funda', 'juguete', 'termocupla',
      'filtro para', 'filtro de aceite', 'termostato para', 'resistencia para', 'etiquetas para',
      'rollo de', 'pala para', 'piedra para', 'canasto para', 'canasta para', 'cuchilla para',
      'correa para', 'motor para', 'tapa para', 'gancho para',
    ],
    guia: [
      {
        h: 'Antes de comprar un equipo para tu negocio',
        p: [
          'Instalación: los equipos a gas los tiene que conectar un gasista matriculado, y muchos eléctricos de uso comercial piden más potencia de la que banca un tablero común (algunos, conexión trifásica). Confirmalo con un electricista o gasista antes de comprar, no después.',
          'Material: para uso diario en una cocina que se limpia con agua y desengrasante, el acero inoxidable es lo más durable y suele ser lo que piden las inspecciones bromatológicas del municipio.',
          'Capacidad: dimensioná pensando en tu hora pico, no en un día tranquilo. Un equipo chico que no da abasto en el pico te hace perder ventas; uno sobredimensionado es plata inmovilizada.',
        ],
      },
      {
        h: 'Qué mirar en la publicación',
        p: [
          'Garantía y service: preguntá si el vendedor o la marca tienen service en tu zona y si hay repuestos (resistencias, termostatos, cuchillas). En un negocio, un equipo parado cuesta más que el equipo.',
          'Factura: si vas a deducir la compra, fijate que el vendedor emita factura A o B según tu condición fiscal.',
          'Precio: estos equipos cambian mucho de precio entre vendedores. Compará contra el historial antes de confiar en el porcentaje de descuento que muestra la publicación.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Conviene un horno pizzero a gas o eléctrico para un local?',
        a: 'A gas suele ser lo más práctico para arrancar porque no depende de la potencia del tablero; el eléctrico es más simple donde no se permite gas, pero muchas veces pide conexión trifásica. En la guía de horno pizzero comparamos gas, eléctrico y leña.',
      },
      {
        q: '¿De cuántos litros tiene que ser una freidora industrial?',
        a: 'Depende del volumen: para un foodtruck o local chico alcanza con una de menos litros, y para un local con mucho movimiento en el pico conviene más capacidad o dos cubas. En la guía de freidora industrial está el detalle por rango de litros.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'gamer',
    nombre: 'Gamer',
    enFrase: 'productos gamer',
    titulo: 'Ofertas gamer en Mercado Libre Argentina: monitores, consolas, sillas y periféricos',
    descripcion:
      'Monitores gamer, notebooks gamer, consolas, joysticks, auriculares, teclados, mouse y sillas gamer en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios.',
    intro:
      'Lo gamer que hoy está en oferta en Mercado Libre Argentina: monitores de alta frecuencia, notebooks y PC gamer, consolas, joysticks, auriculares, teclados, mouse y sillas, con el descuento verificado contra el historial de precios del producto.',
    keywords: [
      'gamer', 'gaming', 'playstation', 'ps5', 'ps4', 'xbox', 'nintendo switch', 'joystick', 'gamepad',
      'consola de videojuegos', 'consola portatil', 'steam deck',
      // Monitores de alta frecuencia que no dicen "gamer" en el título
      '144hz', '165hz', '180hz', '200hz', '240hz',
    ],
    excluir: [
      'repuesto', 'funda', 'skin', 'sticker', 'vinilo', 'protector', 'soporte', 'base para',
      'cargador para', 'cable para', 'gift card', 'tarjeta de regalo',
    ],
    guia: [
      {
        h: 'Qué mirar al comprar equipo gamer',
        p: [
          'Monitor: la frecuencia (144 Hz o más) y el tiempo de respuesta (1 ms) son lo que más se nota al jugar, pero solo si tu placa de video o tu consola llega a esos cuadros por segundo. En 27 pulgadas conviene resolución 2K (QHD); en 24, Full HD alcanza.',
          'Notebook o PC gamer: lo que define el rendimiento en juegos es la placa de video dedicada; después, 16 GB de RAM y disco SSD. Un equipo con gráficos integrados no rinde como gamer aunque el título lo diga.',
          'Consola: fijate si es la versión con lectora de discos o solo digital, cuánto almacenamiento trae y si incluye joystick y juegos. Preferí tiendas oficiales y revisá la garantía.',
        ],
      },
      {
        h: 'Periféricos y silla',
        p: [
          'Auriculares: para jugar en línea importa que tengan micrófono; los inalámbricos son más cómodos, pero revisá la autonomía y cómo se conectan (receptor USB o Bluetooth).',
          'Teclado y mouse: los teclados mecánicos suelen durar más y sentirse más precisos; en el mouse mirá el peso y que la sensibilidad (DPI) se pueda ajustar.',
          'Silla gamer: revisá el peso máximo que soporta, que la altura sea regulable y que tenga apoyo lumbar. Si pasás muchas horas sentado, la ergonomía importa más que las luces.',
          'Precio: comprobá que el descuento sea real. Comparamos contra el historial de precios y marcamos los que están en su mínimo registrado.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué monitor conviene para jugar?',
        a: 'Uno de 144 Hz o más con 1 ms de respuesta, siempre que tu PC o consola pueda entregar esos cuadros por segundo. En la comparativa de monitores gamer están los que hoy tienen descuento real.',
      },
      {
        q: '¿Cómo sé si una notebook es realmente gamer?',
        a: 'Mirando que tenga placa de video dedicada (no solo gráficos integrados), idealmente 16 GB de RAM y disco SSD. El título de la publicación no alcanza.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'bebes-y-jugueteria',
    nombre: 'Bebés y juguetería',
    enFrase: 'productos para bebés y juguetes',
    titulo: 'Ofertas de bebés y juguetes en Mercado Libre Argentina: cochecitos, butacas, cunas y juguetes',
    descripcion:
      'Cochecitos, butacas para auto, cunas, sillitas, juguetes, juegos de mesa, camas elásticas y toboganes en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios.',
    intro:
      'Lo de bebés y chicos que hoy está en oferta en Mercado Libre Argentina: cochecitos, butacas, cunas, sillitas de comer, juguetes, juegos de mesa y juegos de exterior, con el descuento verificado contra el historial de precios del producto.',
    keywords: [
      'bebe', 'cochecito', 'huevito', 'butaca para auto', 'butaca infantil', 'cuna ', 'corralito',
      'sillita de comer', 'silla de comer', 'mamadera', 'sacaleche', 'portabebe', 'cambiador',
      'juguete', 'lego', 'muneca', 'peluche', 'hot wheels', 'playmobil', 'nerf', 'rompecabezas',
      'juego de mesa', 'didactico', 'cama elastica', 'tobogan', 'triciclo', 'para ninos', 'infantil',
    ],
    excluir: [
      'repuesto', 'funda', 'protector', 'repelente', 'toallitas', 'panales', 'crema', 'shampoo',
      'babyliss', 'disfraz', 'sticker', 'vinilo',
    ],
    guia: [
      {
        h: 'Qué mirar en cochecitos, butacas y cunas',
        p: [
          'Butaca para auto: tiene que corresponder al peso y la edad del chico (grupo 0+, 1, 2 o 3) y, si es posible, tener sistema ISOFIX. Nunca conviene una usada sin saber si tuvo un choque.',
          'Cochecito: mirá el peso, cómo se pliega y si entra en el baúl de tu auto. Los sistemas de viaje (cochecito + huevito) sirven desde el nacimiento.',
          'Cuna: los barrotes no deberían estar separados más de 6 cm y el colchón tiene que calzar justo, sin huecos a los costados.',
        ],
      },
      {
        h: 'Juguetes y juegos',
        p: [
          'Respetá la edad recomendada del envase: las piezas chicas son un riesgo de asfixia para menores de 3 años.',
          'En camas elásticas y toboganes, revisá el peso máximo y que la cama elástica tenga red de protección.',
          'Precio: comprobá que el descuento sea real. Comparamos contra el historial de precios y marcamos los que están en su mínimo registrado; en Navidad y Reyes muchos juguetes suben antes de "bajar".',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuándo conviene comprar juguetes en Argentina?',
        a: 'Suele haber buenas ofertas en el Cyber Monday (principios de noviembre) y en el Black Friday, antes de Navidad y Reyes. Igual conviene mirar el historial: algunos precios suben antes de las fechas para mostrar un descuento más grande.',
      },
      {
        q: '¿Qué butaca para auto necesito?',
        a: 'Depende del peso y la edad: huevito o grupo 0+ hasta unos 13 kg, grupo 1 de 9 a 18 kg y grupo 2/3 de 15 a 36 kg. Revisá la etiqueta de homologación y, si tu auto lo tiene, preferí ISOFIX.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'electro-de-cocina',
    nombre: 'Electro de cocina',
    titulo: 'Ofertas de cafeteras, microondas, licuadoras y batidoras en Mercado Libre Argentina',
    descripcion:
      'Cafeteras espresso y de cápsulas, microondas, licuadoras, batidoras y otros electrodomésticos de cocina en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios.',
    intro:
      'Cafeteras, microondas, licuadoras, batidoras y el resto del electro chico de cocina que hoy tiene descuento real en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: [
      'cafetera', 'microondas', 'licuadora', 'batidora', 'minipimer', 'pava electrica', 'tostadora',
      'sandwichera', 'procesadora', 'picadora', 'yogurtera', 'maquina de helado', 'exprimidor',
      'juguera', 'waflera', 'arrocera', 'olla electrica',
    ],
    excluir: [
      // Los equipos industriales van a /categoria/equipamiento-gastronomico
      'repuesto', 'accesorio', 'filtro para', 'capsula', 'jarra para', 'vaso para', 'cuchilla',
      'industrial', 'funda', 'soporte', 'plato para', 'tapa para',
    ],
    guia: [
      {
        h: 'Cafeteras: de filtro, espresso o de cápsulas',
        p: [
          'De filtro (goteo): hacen varias tazas de una vez y son las más simples de usar y de limpiar. Espresso: preparan café concentrado y muchas traen vaporizador para espumar leche; además de la presión que anuncia el fabricante, fijate si tiene molinillo integrado o si vas a necesitar café ya molido. De cápsulas: son las más prácticas, pero cada taza sale más cara y dependés de conseguir cápsulas compatibles con esa máquina.',
        ],
      },
      {
        h: 'Microondas, licuadoras y batidoras',
        p: [
          'Microondas: la capacidad se mide en litros. Medí el lugar donde va a ir y dejá espacio para que ventile. Los que tienen grill, además de calentar y descongelar, doran y gratinan.',
          'Licuadoras y mixers: para hielo, frutas congeladas o licuados espesos conviene más potencia y una jarra firme. El mixer de mano es más práctico para sopas, purés y cantidades chicas.',
          'Batidoras: la de mano alcanza para crema o claras. La planetaria (de pie, con bowl) sirve para amasar y para recetas que piden batir mucho tiempo sin sostenerla.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Tensión: que funcione con 220 V y 50 Hz, que es la red de Argentina. Algunos productos importados vienen con otra ficha o para otra frecuencia; revisalo en la publicación.',
          'Garantía y service: preferí marcas con servicio técnico en el país y mirá qué garantía ofrece el vendedor, sobre todo en cafeteras espresso, que tienen más piezas que se gastan.',
          'Precio: comprobá que el descuento sea real. Comparamos contra el historial de precios y marcamos los que están en su mínimo registrado.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Conviene una cafetera espresso o una de cápsulas?',
        a: 'La de cápsulas es más rápida y práctica, pero cada taza sale más cara y dependés de las cápsulas compatibles. La espresso da más control sobre el café y usa café molido o en grano, así que a la larga cada taza sale más barata.',
      },
      {
        q: '¿Microondas con grill o sin grill?',
        a: 'El de grill, además de calentar y descongelar, dora y gratina. Si solo lo vas a usar para calentar comida, uno sin grill alcanza y suele ser más barato.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'vehiculos',
    nombre: 'Autos y motos',
    enFrase: 'autos y motos',
    titulo: 'Ofertas de neumáticos, accesorios y equipamiento para autos y motos en Mercado Libre Argentina',
    descripcion:
      'Neumáticos, llantas, arrancadores, escáneres, estéreos, cascos y accesorios para autos y motos en oferta en Mercado Libre Argentina, con el descuento verificado contra el historial de precios.',
    intro:
      'Neumáticos, llantas, arrancadores de batería, escáneres, estéreos y accesorios para el auto y la moto que hoy tienen descuento real en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: [
      'neumatico', 'llanta deportiva', 'llanta de aleacion', 'arrancador de bateria', 'arrancador bateria',
      'bateria para auto', 'bateria para moto', 'escaner automotriz', 'scanner automotriz', 'escaner obd',
      'estereo pantalla', 'estereo 2 din', 'estereo para auto', 'autoestereo', 'para moto', 'para auto',
      'auto/moto', 'casco moto', 'casco integral', 'casco rebatible', 'alforja', 'baul para moto',
      'cubre auto', 'velocimetro digital', 'pluma hidraulica', 'gato hidraulico',
      'cubierta moto', 'cubierta para moto', 'camara de reversa', 'camara de retroceso',
    ],
    excluir: [
      // Butacas de bebé: van a /categoria/bebes-y-jugueteria
      'butaca', 'huevito', 'grasera', 'engrasador', 'cargador para', 'soporte celular', 'aromatizante', 'difusor', 'juguete',
    ],
    guia: [
      {
        h: 'Neumáticos: cómo leer la medida',
        p: [
          'En una medida como 205/60 R16 92H, 205 es el ancho en milímetros, 60 es el alto del flanco como porcentaje del ancho, R16 es el diámetro de la llanta en pulgadas, 92 es el índice de carga y la H es el índice de velocidad. Tiene que coincidir con lo que indica el manual o la etiqueta del auto (suele estar en el marco de la puerta del conductor).',
          'Uso: los de ruta y ciudad (de turismo o H/T) son más silenciosos y rinden más en asfalto. Los A/T (all terrain) agarran mejor en ripio y tierra, pero hacen más ruido. Cambialos al menos de a pares en el mismo eje y hacé alinear y balancear después de colocarlos.',
        ],
      },
      {
        h: 'Arrancadores, escáneres y electrónica',
        p: [
          'Arrancador portátil: fijate la corriente de arranque (amperes) y que alcance para el motor de tu vehículo; los diésel y las camionetas piden más. Muchos traen compresor y power bank.',
          'Escáner OBD2: lee los códigos de falla del motor y sirve para vehículos con conector OBD2. Revisá la compatibilidad con tu marca y modelo.',
          'Estéreos 2 DIN con pantalla: medí el hueco del tablero y revisá si hace falta un marco adaptador o un arnés para tu modelo.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Compatibilidad: medida, modelo y año del vehículo. Si dudás, preguntale al vendedor con el modelo exacto antes de comprar.',
          'Colocación: en neumáticos y llantas sumá al presupuesto la colocación, el alineado y el balanceo, que casi nunca están incluidos.',
          'Precio: comprobá que el descuento sea real. Comparamos contra el historial de precios y marcamos los que están en su mínimo registrado.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cómo sé qué medida de neumático lleva mi auto?',
        a: 'Está escrita en el flanco de los neumáticos que tenés puestos (por ejemplo 185/65 R15) y también en el manual y en la etiqueta del marco de la puerta del conductor. Tienen que coincidir ancho, alto, rodado e índices de carga y de velocidad.',
      },
      {
        q: '¿Conviene cambiar los neumáticos de a dos o de a cuatro?',
        a: 'Como mínimo de a pares en el mismo eje, para que frenen y agarren parejo. Si los cuatro están gastados, cambiarlos juntos mantiene el comportamiento del auto equilibrado.',
      },
      {
        q: '¿Cómo sé si el descuento es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'notebooks',
    nombre: 'Notebooks',
    titulo: 'Ofertas de notebooks en Mercado Libre Argentina',
    descripcion:
      'Notebooks y laptops en oferta en Mercado Libre Argentina con descuento verificado contra el historial de precios. Cómo elegir procesador, memoria RAM y disco SSD.',
    intro:
      'Notebooks y laptops que hoy tienen descuento real en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: ['notebook', 'laptop', 'macbook', 'chromebook', 'ultrabook'],
    excluir: [
      // Accesorios y componentes que nombran "notebook" solo por compatibilidad
      'mochila', 'maletin', 'funda', 'bolso', 'sobre para', 'cargador', 'fuente', 'adaptador', 'cable',
      'soporte', 'base para', 'stand', 'cooler', 'mouse', 'teclado', 'hub', 'dock', 'webcam',
      'ssd', 'disco', 'memoria', 'ram ', 'bateria', 'pantalla para', 'display para', 'repuesto', 'flex', 'placa',
      'limpieza', 'kit', 'candado', 'lamina', 'protector', 'skin', 'sticker', 'vinilo', 'impresora',
      'mesa', 'escritorio', 'monitor', 'parlante', 'auricular', 'para notebook', 'para laptop', 'para pc',
      'valija', 'carry', 'bandeja', 'barra de',
    ],
    excluirTodo: ['porta notebook', 'porta laptop', 'portanotebook', 'portalaptop'],
    guia: [
      {
        h: 'Cómo elegir una notebook',
        p: [
          'Memoria RAM: 8 GB es el mínimo razonable para uso diario; si trabajás o estudiás con muchas pestañas y programas abiertos, 16 GB se nota. Revisá si la memoria viene soldada o si se puede ampliar.',
          'Disco: preferí SSD antes que disco rígido: el equipo arranca y abre programas mucho más rápido. 256 GB es lo mínimo cómodo y 512 GB da más aire.',
          'Procesador: para ofimática, navegación y estudio alcanza un Core i3 o Ryzen 3; para trabajo exigente, edición o programación, un Core i5/Ryzen 5 o superior. Un procesador de generación reciente rinde y consume mejor que uno viejo con el mismo nombre.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Pantalla: Full HD (1920×1080) es lo normal; un panel IPS tiene mejores colores y ángulos que uno TN. El tamaño más práctico para moverse es de 14 a 15,6 pulgadas.',
          'Garantía y sistema: confirmá que la garantía sea oficial en Argentina y si trae sistema operativo instalado; algunos equipos vienen "sin sistema" (FreeDOS) y hay que sumar la licencia.',
          'Precio: comprobá que el descuento sea real. Comparamos contra el historial de precios y marcamos los que están en su mínimo registrado.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuánta memoria RAM necesita una notebook?',
        a: 'Para navegar, estudiar y usar ofimática, 8 GB alcanzan. Si trabajás con muchos programas a la vez, editás o programás, conviene 16 GB. Menos de 8 GB se queda corto con los sistemas y navegadores actuales.',
      },
      {
        q: '¿Qué es mejor, disco SSD o disco rígido?',
        a: 'El SSD, sin dudas: es mucho más rápido para encender el equipo y abrir programas, y resiste mejor los golpes. El disco rígido solo se justifica si necesitás mucha capacidad a bajo costo.',
      },
      {
        q: '¿Cómo sé si el descuento de una notebook es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
  {
    slug: 'celulares',
    nombre: 'Celulares',
    titulo: 'Ofertas de celulares en Mercado Libre Argentina',
    descripcion:
      'Celulares Samsung, Motorola, Xiaomi e iPhone en oferta en Mercado Libre Argentina con descuento verificado contra el historial de precios. Qué mirar antes de comprar.',
    intro:
      'Celulares con descuento real hoy en Mercado Libre Argentina, verificado contra el historial de precios del producto.',
    keywords: [
      'celular', 'smartphone', 'iphone', 'samsung galaxy', 'galaxy a', 'galaxy s', 'galaxy m', 'galaxy z',
      'moto g', 'moto e', 'moto edge', 'motorola edge', 'motorola moto', 'motorola razr', 'redmi', 'poco x',
      'poco m', 'poco c', 'poco f', 'xiaomi 1', 'pixel ', 'honor ', 'tecno ', 'infinix',
    ],
    excluir: [
      // Accesorios y repuestos que nombran el celular solo por compatibilidad
      'funda', 'case', 'carcasa', 'vidrio', 'templado', 'protector', 'lamina', 'film', 'cargador', 'cable',
      'adaptador', 'soporte', 'holder', 'pop socket', 'popsocket', 'tripode', 'aro de luz', 'gimbal',
      'auricular', 'manos libres', 'parlante', 'power bank', 'bateria', 'pantalla para', 'modulo', 'display',
      'repuesto', 'flex', 'placa', 'camara para', 'lente', 'lupa', 'palo selfie', 'cinta', 'correa',
      'reloj', 'smartwatch', 'watch', 'smart band', 'buds', 'tablet', 'tab ', 'ipad', 'consola', 'juguete',
      'para celular', 'para iphone', 'para samsung', 'para moto',
      'microfono', 'teclado', 'porta celular', 'porta telefono',
    ],
    excluirTodo: ['porta celular', 'porta telefono', 'portacelular'],
    guia: [
      {
        h: 'Cómo elegir un celular',
        p: [
          'Almacenamiento: 128 GB es el piso razonable hoy; las fotos, los videos y WhatsApp llenan 64 GB rápido y la mayoría de los equipos no acepta microSD. Si grabás mucho video, mirá 256 GB.',
          'Memoria RAM: 4 GB alcanzan para lo básico; con 6 u 8 GB el equipo se siente más fluido si usás muchas apps a la vez o jugás.',
          'Cámara: los megapíxeles dicen poco por sí solos. Importan el sensor, la estabilización y el procesamiento; mirá fotos y reseñas de pruebas reales, sobre todo de noche.',
        ],
      },
      {
        h: 'Qué revisar antes de comprar',
        p: [
          'Versión y garantía: que sea la versión para Argentina (con las bandas de 4G/5G de las compañías locales) y que tenga garantía oficial. Un equipo importado puede tener peor señal o quedar fuera de servicio técnico.',
          'Actualizaciones: fijate cuántos años de parches de seguridad promete el fabricante; un equipo que se actualiza más tiempo dura más.',
          'Batería y carga: además de los mAh, mirá si trae cargador en la caja y qué potencia de carga rápida admite.',
          'Precio: comprobá que el descuento sea real. Comparamos contra el historial de precios y marcamos los que están en su mínimo registrado.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuántos GB de almacenamiento conviene en un celular?',
        a: 'Como mínimo 128 GB. Con 64 GB el espacio se llena rápido por fotos, videos y mensajes, y la mayoría de los equipos actuales no admite tarjeta microSD. Si grabás video o bajás muchas apps y juegos, conviene 256 GB.',
      },
      {
        q: '¿Qué significa que el celular sea "versión Argentina"?',
        a: 'Que está pensado para las bandas de red de las compañías locales y suele tener garantía oficial. Un equipo de otra región puede funcionar, pero con peor señal, sin 5G o sin servicio técnico en el país.',
      },
      {
        q: '¿Cómo sé si el descuento de un celular es real?',
        a: 'Comparando con el historial de precios del producto. En Cazador de Ofertas AR descartamos las ofertas que ya se habían visto igual o más baratas antes y marcamos con el sello de mínimo histórico las que están en su precio más bajo registrado.',
      },
    ],
  },
]

export function getCategoria(slug: string): Categoria | undefined {
  return CATEGORIAS.find(c => c.slug === slug)
}

export function normalizar(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

/** Ofertas del momento que caen en la categoría (mismo orden que /hoy).
 *
 *  Las exclusiones se miran solo en las primeras 4 palabras: un repuesto o un
 *  accesorio arranca así ("Repuesto aspa para ventilador…", "Soporte para
 *  monitor…"), mientras que un producto legítimo nombra esas palabras más
 *  adelante ("Ventilador de techo 4 aspas", "Aspiradora con 5 accesorios"). */
export function ofertasDeCategoria(cat: Categoria): ProductWithMargins[] {
  return getOfertas().filter(o => enCategoria(cat, o.titulo))
}

/** ¿El título cae en la categoría? (keywords en todo el título, exclusiones en las 4 primeras palabras) */
export function enCategoria(cat: Categoria, titulo: string): boolean {
  const t = normalizar(titulo)
  const inicio = t.split(/\s+/).slice(0, 4).join(' ')
  return (
    cat.keywords.some(k => t.includes(k)) &&
    !cat.excluir.some(x => inicio.includes(x)) &&
    !(cat.excluirTodo ?? []).some(x => t.includes(x))
  )
}

/** Nombre de la categoría para usar dentro de una frase ("ofertas de monitores"). */
export const enFrase = (cat: Categoria) => cat.enFrase ?? cat.nombre.toLowerCase()
