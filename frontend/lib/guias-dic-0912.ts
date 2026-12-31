// Guías del 9/12/2026 (rubros que más pagan: colchones/sommiers, heladeras, placards, aire/ventilador, herramientas).
// Solo criterios de compra: sin precios ni modelos propios. Los precios de hoy salen de las ofertas reales que
// muestra la página de la guía (comparativa/producto) y de los links. Sin las marcas que el sitio no empuja.
import type { Guia } from './guias'

export const GUIAS_DIC_0912: Guia[] = [
  {
    slug: 'colchon-o-sommier-por-medida-y-presupuesto-2026',
    titulo: 'Colchón o sommier: cuál comprar según la medida y el presupuesto (2026)',
    seoTitulo: 'Colchón o sommier: cuál comprar según medida y precio',
    seoDescripcion:
      'Cuál comprar, colchón o sommier, según la medida de la cama y cuánto querés gastar: espuma o resortes, firmeza y qué revisar. Precios de hoy en Mercado Libre.',
    descripcion:
      'Guía para elegir colchón o sommier según la medida (1 plaza, 2 plazas, queen, king) y el presupuesto: espuma o resortes, firmeza, altura y qué revisar antes de pagar.',
    pregunta: '¿Qué colchón o sommier conviene comprar según la medida y el presupuesto?',
    respuestaCorta:
      'Primero la medida de la cama o del lugar donde va: 1 plaza, 1 plaza y media, 2 plazas, queen o king. Después el presupuesto: con un monto ajustado, un colchón de espuma de buena densidad rinde bien; con más margen, un colchón de resortes o un sommier (colchón con base) da más soporte y comodidad. Si dormís de a dos, subí una medida. Revisá la garantía y que el precio de hoy corresponda a la medida que buscás.',
    tabla: {
      titulo: 'Qué elegir según la medida y el uso',
      columnas: ['Medida (referencia)', 'Para quién', 'Colchón o sommier', 'Qué revisar'],
      filas: [
        ['1 plaza (80 o 90 x 190 cm)', 'Una persona, cuarto de chicos o de huéspedes', 'Colchón de espuma alcanza; sommier si hay lugar', 'Que entre por la puerta y la escalera'],
        ['1 plaza y media (100 a 110 x 190 cm)', 'Una persona que quiere más espacio', 'Colchón de espuma o de resortes', 'Que la ropa de cama sea de esa medida'],
        ['2 plazas (140 x 190 cm)', 'Pareja en un cuarto chico o uso diario de una persona', 'Resortes si dormís de a dos; sommier para mejor soporte', 'Que cada uno no sienta al otro moverse'],
        ['Queen (160 x 200 cm)', 'Pareja que quiere espacio', 'Sommier o colchón de resortes', 'Medida del cuarto y de la ropa de cama'],
        ['King (180 o 200 x 200 cm)', 'Pareja con mucho espacio, o familia', 'Sommier de resortes independientes', 'Cómo se entrega y si pasa por la puerta'],
      ],
      nota: 'Las medidas son las habituales en Argentina y pueden variar un poco entre marcas: la ficha de cada publicación manda. Los precios cambian todos los días: miralos en las ofertas de abajo.',
    },
    secciones: [
      {
        h: 'Primero la medida, y medí el cuarto',
        p: [
          'Medí el lugar donde va y también el camino hasta ahí: puerta, pasillo y escalera. Un sommier de 2 plazas o más grande a veces no pasa por un ascensor chico.',
          'Si dormís de a dos, una medida más grande (queen en vez de 2 plazas) cambia más el descanso que cualquier otro detalle.',
        ],
        link: { href: '/guias/medidas-de-colchon-y-sommier', texto: 'Medidas de colchón y sommier' },
      },
      {
        h: 'Espuma o resortes',
        p: [
          'Espuma: liviano, más económico y sin ruido; fijate la densidad, porque a mayor densidad suele durar más.',
          'Resortes (bicónicos o pocket): ventilan mejor y dan más soporte; los resortes independientes (pocket) aíslan el movimiento de a dos.',
        ],
        link: { href: '/guias/colchon-de-resortes-o-de-espuma', texto: 'Colchón de resortes o de espuma' },
      },
      {
        h: 'Colchón solo o sommier',
        p: [
          'El sommier es el colchón con su base. Resuelve soporte y altura en una sola compra, y suele verse más prolijo. Un colchón solo necesita una cama o una base firme debajo.',
          'Si ya tenés una buena base, un colchón nuevo alcanza. Si la base está vencida, el colchón nuevo se va a hundir igual.',
        ],
        link: { href: '/guias/sommier-o-colchon-cual-conviene', texto: 'Sommier o colchón: cuál conviene' },
      },
      {
        h: 'Según el presupuesto',
        p: [
          'Presupuesto ajustado: colchón de espuma de buena densidad de la medida correcta. Es mejor que uno de resortes de baja calidad.',
          'Presupuesto medio: colchón de resortes o un sommier de 1 plaza y media o 2 plazas.',
          'Presupuesto amplio: sommier queen o king con resortes independientes y pillow top si te gusta más blando.',
          'No compares por el precio tachado: lo pone quien vende. Compará el precio de hoy de la misma medida.',
        ],
      },
      {
        h: 'Antes de pagar',
        p: ['Confirmá la medida exacta, la garantía y la fecha de entrega. Para regalar, mirá que llegue antes del 24 de diciembre.'],
      },
    ],
    categoria: { slug: 'colchones', nombre: 'colchones' },
    comparativa: 'mejores-colchones',
    cta: { href: '/mejores/mejores-colchones', titulo: 'Colchones en oferta hoy, comparados', boton: 'Ver colchones comparados 🛏️' },
    faq: [
      {
        q: '¿Cada cuánto conviene cambiar el colchón?',
        a: 'Como referencia, cada 8 a 10 años, o antes si se hunde o te despertás con dolor. Depende del uso y de la calidad.',
      },
      {
        q: '¿Qué firmeza conviene?',
        a: 'Una firmeza media sirve a la mayoría. Si dormís de costado, un poco más blando; si dormís boca abajo o pesás mucho, más firme.',
      },
      {
        q: '¿El sommier incluye la base?',
        a: 'Sí, el sommier es colchón más base, pero confirmá en la publicación qué incluye, si trae patas y la medida total.',
      },
      {
        q: '¿Cómo sé si el precio es bueno?',
        a: 'Comparando la misma medida y tipo entre varias ofertas del mismo día. Abajo tenés las de hoy, con el precio de cada una.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-colchones', texto: 'Colchones comparados' },
      { href: '/mejores/mejores-sommiers', texto: 'Sommiers comparados' },
      { href: '/categoria/colchones', texto: 'Ofertas de colchones hoy' },
      { href: '/guias/que-colchon-comprar-firmeza-y-material', texto: 'Qué colchón comprar: firmeza y material' },
      { href: '/guias/cuanto-sale-un-colchon-2-plazas', texto: 'Cuánto sale un colchón de 2 plazas' },
      { href: '/guias/regalos-para-la-casa-navidad-2026', texto: 'Regalos para la casa en Navidad' },
    ],
  },
  {
    slug: 'heladera-no-frost-o-ciclica-que-litros-elegir-2026',
    titulo: 'Heladera no frost o cíclica: cuál conviene y cuántos litros elegir (2026)',
    seoTitulo: 'Heladera no frost o cíclica: cuál conviene y litros',
    seoDescripcion:
      'Heladera no frost o cíclica: diferencias, cuántos litros necesitás según cuántos son en casa y qué revisar antes de comprar. Precios de hoy en Mercado Libre.',
    descripcion:
      'Guía para elegir heladera: no frost o cíclica, cuántos litros conviene según las personas del hogar, freezer, eficiencia y medidas del lugar.',
    pregunta: '¿Conviene una heladera no frost o cíclica, y de cuántos litros?',
    respuestaCorta:
      'No frost no forma escarcha y no hay que descongelarla: es más cómoda y suele costar más. La cíclica es más económica, pero el freezer se descongela a mano de vez en cuando. En litros, como referencia: unos 250 a 300 para una o dos personas, 300 a 400 para tres o cuatro, y más de 400 para familias grandes. Medí el hueco donde va y el ancho de la puerta antes de comprar.',
    tabla: {
      titulo: 'No frost o cíclica: diferencias',
      columnas: ['Punto', 'No frost', 'Cíclica'],
      filas: [
        ['Escarcha en el freezer', 'No se forma', 'Se forma: hay que descongelar'],
        ['Mantenimiento', 'Casi ninguno', 'Descongelar el freezer a mano cada tanto'],
        ['Precio de compra', 'Suele ser mayor', 'Suele ser menor'],
        ['Temperatura', 'Más pareja, por circulación de aire', 'Más variable entre estantes'],
        ['Para quién', 'Uso diario intenso, hogares con poco tiempo', 'Presupuesto ajustado o segunda heladera'],
      ],
      nota: 'Son diferencias generales del rubro; cada modelo puede variar. Los precios cambian todos los días: miralos en las ofertas de abajo.',
    },
    secciones: [
      {
        h: 'No frost: qué es y cuándo vale la pena',
        p: [
          'Un ventilador reparte el aire frío y evita que se forme hielo. No hay que descongelar y los alimentos se enfrían parejo.',
          'Conviene si la usás mucho, si la familia es numerosa o si no querés ocuparte del descongelado.',
        ],
        link: { href: '/mejores/mejores-heladeras-no-frost', texto: 'Heladeras no frost comparadas' },
      },
      {
        h: 'Cíclica: cuándo alcanza',
        p: [
          'Es más simple y más económica. El refrigerador se descongela solo, pero el freezer forma escarcha y hay que descongelarlo a mano.',
          'Sirve para una casa chica, un departamento de fin de semana o una segunda heladera.',
        ],
      },
      {
        h: 'Cuántos litros',
        p: [
          'Una o dos personas: unos 250 a 300 litros. Tres o cuatro: 300 a 400. Cinco o más, o si comprás para toda la semana: más de 400.',
          'Si cocinás mucho o tenés freezer aparte, priorizá el espacio del refrigerador. Si congelás viandas, mirá la capacidad del freezer.',
        ],
        link: { href: '/guias/heladera-cuantos-litros-necesito', texto: 'Cuántos litros de heladera necesito' },
      },
      {
        h: 'Medidas, puerta y eficiencia',
        p: [
          'Medí alto, ancho y fondo del lugar, y dejá aire alrededor. Revisá que pase por la puerta y el pasillo.',
          'Mirá la clase de eficiencia energética: una mejor clase gasta menos luz por año.',
          'Fijate si la puerta se puede invertir (abrir hacia el otro lado) y si trae dispenser.',
        ],
      },
      {
        h: 'Antes de pagar',
        p: [
          'Confirmá la garantía oficial en Argentina, si la entrega incluye subir escaleras y la fecha. No te guíes por el precio tachado: compará el precio de hoy de modelos de litros parecidos.',
        ],
      },
    ],
    categoria: { slug: 'heladeras', nombre: 'heladeras' },
    comparativa: 'mejores-heladeras',
    cta: { href: '/mejores/mejores-heladeras', titulo: 'Heladeras en oferta hoy, comparadas', boton: 'Ver heladeras comparadas 🧊' },
    faq: [
      {
        q: '¿Una heladera no frost gasta más luz?',
        a: 'Depende de la clase de eficiencia de cada modelo, no del sistema. Comparalos por la etiqueta de eficiencia energética.',
      },
      {
        q: '¿Cada cuánto hay que descongelar una cíclica?',
        a: 'Cuando la escarcha del freezer se ve gruesa. Si se acumula, el freezer enfría peor y gasta más.',
      },
      {
        q: '¿Qué heladera conviene para dos personas?',
        a: 'Con unos 250 a 300 litros alcanza. Si hacés compras grandes, mirá el espacio útil y el freezer.',
      },
      {
        q: '¿Cómo sé si el precio de hoy es bueno?',
        a: 'Compará modelos de litros y tipo parecidos el mismo día. Abajo tenés las ofertas de hoy con su precio.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-heladeras', texto: 'Heladeras comparadas' },
      { href: '/mejores/mejores-heladeras-no-frost', texto: 'Heladeras no frost comparadas' },
      { href: '/categoria/heladeras', texto: 'Ofertas de heladeras hoy' },
      { href: '/guias/que-heladera-comprar', texto: 'Qué heladera comprar' },
      { href: '/guias/heladera-no-frost-o-con-freezer', texto: 'No frost o con freezer' },
      { href: '/guias/regalos-para-la-casa-navidad-2026', texto: 'Regalos para la casa en Navidad' },
    ],
  },
  {
    slug: 'placard-ropero-y-muebles-de-dormitorio-como-elegir-2026',
    titulo: 'Placard, ropero y muebles de dormitorio: cómo elegir (2026)',
    seoTitulo: 'Placard o ropero: cómo elegir muebles de dormitorio',
    seoDescripcion:
      'Cómo elegir un placard o ropero y los muebles del dormitorio: medidas, puertas corredizas o a bisagra, material y armado. Ofertas de hoy en Mercado Libre.',
    descripcion:
      'Guía para elegir placard, ropero y muebles de dormitorio: medir el cuarto, puertas corredizas o a bisagra, material (melamina o madera), armado y qué revisar antes de pagar.',
    pregunta: '¿Cómo elegir un placard o ropero para el dormitorio?',
    respuestaCorta:
      'Medí el ancho, el alto y el fondo del lugar, y el espacio que necesitás para abrir las puertas. En cuartos chicos, las puertas corredizas ahorran lugar; con espacio, las de bisagra dejan ver todo el interior. Fijate el material (melamina, aglomerado o madera), el peso que aguantan las barras y los estantes, y si llega armado o para armar. Para regalar, confirmá la fecha de entrega antes del 24 de diciembre.',
    tabla: {
      titulo: 'Puertas corredizas o a bisagra',
      columnas: ['Punto', 'Corredizas', 'A bisagra'],
      filas: [
        ['Espacio para abrir', 'No necesitan: ideales para cuartos chicos', 'Necesitan lugar delante'],
        ['Acceso al interior', 'Se ve solo una parte a la vez', 'Se ve todo el interior'],
        ['Mantenimiento', 'Revisar las guías', 'Revisar las bisagras'],
        ['Armado', 'Algo más delicado', 'Más simple'],
      ],
      nota: 'Referencias generales del rubro. Cada modelo detalla material, medidas y capacidad en su ficha. Los precios cambian todos los días: miralos en las ofertas de abajo, si hay cargadas hoy.',
    },
    secciones: [
      {
        h: 'Medí antes de elegir',
        p: [
          'Medí ancho, alto y fondo del lugar, y revisá enchufes y zócalos. Dejá el espacio de apertura de las puertas si son a bisagra.',
          'Medí también la puerta del cuarto y el pasillo: un mueble armado puede no pasar, y algunos llegan en cajas pesadas.',
        ],
      },
      {
        h: 'Material y capacidad',
        p: [
          'Melamina y aglomerado son los más comunes y livianos; la madera maciza dura más y pesa más. Fijate el espesor de los estantes y el peso que soporta cada barra.',
          'Si va a estar en una zona húmeda, elegí un material que aguante mejor la humedad.',
        ],
      },
      {
        h: 'Cajones, estantes y barras',
        p: [
          'Elegí según qué guardás: mucha ropa colgada pide barras largas; ropa doblada, estantes y cajones.',
          'Un placard con cajones evita comprar una cómoda aparte.',
        ],
      },
      {
        h: 'El resto del dormitorio',
        p: [
          'Mesas de luz, cómodas y respaldos: elegí colores y materiales que combinen con el placard, y revisá las medidas para que no tapen enchufes ni ventanas.',
          'Si cambiás el colchón, medí también la cama: un sommier o colchón más alto cambia cómo se ve el cuarto.',
        ],
        link: { href: '/guias/colchon-o-sommier-por-medida-y-presupuesto-2026', texto: 'Colchón o sommier: cuál comprar' },
      },
      {
        h: 'Armado y entrega',
        p: [
          'La mayoría llega para armar: confirmá si el precio incluye el armado o contratalo aparte. Mirá la fecha de entrega y, para Navidad, que llegue antes del 24/12.',
        ],
      },
    ],
    producto: { nombre: 'placard', patron: /placard|ropero/ },
    cta: { href: '/hoy', titulo: 'Ofertas de hoy, con el precio de cada una', boton: 'Ver las ofertas de hoy 🎯' },
    faq: [
      {
        q: '¿Placard o ropero?',
        a: 'El placard suele ser de varias puertas y más grande; el ropero es más compacto. Elegí por las medidas del lugar y lo que necesitás guardar.',
      },
      {
        q: '¿Conviene el armado incluido?',
        a: 'Si no tenés experiencia, sí: un mueble mal armado se desajusta. Confirmá en la publicación si lo incluye.',
      },
      {
        q: '¿Qué material dura más?',
        a: 'La madera maciza, pero pesa y cuesta más. La melamina de buen espesor rinde bien y es más liviana.',
      },
    ],
    enlaces: [
      { href: '/hoy', texto: 'Ofertas de hoy' },
      { href: '/mejores/mejores-colchones', texto: 'Colchones comparados' },
      { href: '/mejores/mejores-sommiers', texto: 'Sommiers comparados' },
      { href: '/guias/regalos-para-la-casa-navidad-2026', texto: 'Regalos para la casa en Navidad' },
      { href: '/guias/medidas-de-colchon-y-sommier', texto: 'Medidas de colchón y sommier' },
    ],
  },
  {
    slug: 'aire-acondicionado-o-ventilador-verano-2026-que-conviene',
    titulo: 'Aire acondicionado o ventilador para el verano 2026: cuál conviene',
    seoTitulo: 'Aire acondicionado o ventilador: cuál conviene en verano',
    seoDescripcion:
      'Aire acondicionado o ventilador para el verano 2026: cuál conviene según el ambiente, frigorías, inverter y consumo. Precios de hoy en Mercado Libre.',
    descripcion:
      'Guía para elegir entre aire acondicionado y ventilador en el verano 2026: ambiente, frigorías, inverter, consumo, ruido y cuándo conviene cada uno.',
    pregunta: '¿Conviene un aire acondicionado o un ventilador para el verano?',
    respuestaCorta:
      'El ventilador es más económico y alcanza para días templados o para mover el aire; el aire acondicionado baja la temperatura de verdad y es la opción para noches de calor fuerte o ambientes cerrados. Si comprás aire, calculá las frigorías según los metros y el sol del ambiente, y preferí inverter por el consumo. Mirá la fecha de entrega: en pleno calor se demora.',
    tabla: {
      titulo: 'Aire acondicionado o ventilador',
      columnas: ['Punto', 'Ventilador', 'Aire acondicionado'],
      filas: [
        ['Qué hace', 'Mueve el aire y da sensación de frescura', 'Baja la temperatura del ambiente'],
        ['Precio de compra', 'Menor', 'Mayor, y a veces suma instalación'],
        ['Consumo de luz', 'Bajo', 'Mayor; el inverter consume menos'],
        ['Cuándo alcanza', 'Días templados, ambientes ventilados', 'Noches de calor fuerte, ambientes cerrados'],
        ['Para dormir', 'Elegí uno silencioso', 'Inverter, por ruido y temperatura estable'],
      ],
      nota: 'Referencias generales: el consumo exacto está en la ficha de cada equipo. Los precios cambian todos los días: miralos en las ofertas de abajo.',
    },
    secciones: [
      {
        h: 'Cuándo alcanza con un ventilador',
        p: [
          'Si el calor es moderado y el ambiente tiene ventilación cruzada, un ventilador de pie, de techo o turbo cumple. Fijate la cantidad de velocidades, si oscila y el ruido.',
        ],
        link: { href: '/mejores/mejores-ventiladores', texto: 'Ventiladores comparados' },
      },
      {
        h: 'Cuándo conviene el aire acondicionado',
        p: [
          'Para dormir con calor fuerte, para un cuarto con mucho sol o para trabajar en casa, el aire es la opción. Las frigorías dependen de los metros, el sol y cuántas personas hay.',
          'Para saber cuántas necesitás, usá la calculadora de frigorías del sitio.',
        ],
        link: { href: '/calculadora-frigorias', texto: 'Calculadora de frigorías' },
      },
      {
        h: 'Inverter o convencional',
        p: [
          'El inverter ajusta la potencia del compresor, mantiene la temperatura más estable y consume menos. El convencional es más económico al comprar pero gasta más en uso frecuente.',
        ],
        link: { href: '/guias/aire-acondicionado-inverter-o-convencional', texto: 'Inverter o convencional' },
      },
      {
        h: 'Instalación y entrega',
        p: [
          'Confirmá si el precio incluye la instalación. Un split necesita unidad exterior y personal calificado; un portátil se apoya en el piso pero necesita sacar el aire caliente por una ventana.',
          'En diciembre y enero la demanda sube: mirá la fecha de entrega y la de instalación antes de pagar.',
        ],
      },
    ],
    categoria: { slug: 'aire-acondicionado', nombre: 'aires acondicionados' },
    comparativa: 'mejores-aires-acondicionados',
    cta: { href: '/mejores/mejores-aires-acondicionados', titulo: 'Aires acondicionados en oferta hoy, comparados', boton: 'Ver aires comparados ❄️' },
    faq: [
      {
        q: '¿Cuántas frigorías necesito?',
        a: 'Depende de los metros cuadrados, del sol y de la cantidad de personas. La calculadora de frigorías del sitio te da un número orientativo.',
      },
      {
        q: '¿El ventilador puede reemplazar al aire?',
        a: 'En días templados sí ayuda, pero no baja la temperatura del ambiente. Para calor fuerte, el aire es la opción.',
      },
      {
        q: '¿Conviene el inverter?',
        a: 'Si lo vas a usar todo el verano, sí: consume menos y es más silencioso en general.',
      },
      {
        q: '¿El aire incluye la instalación?',
        a: 'No siempre. Está indicado en la publicación: confirmalo antes de pagar.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-aires-acondicionados', texto: 'Aires acondicionados comparados' },
      { href: '/mejores/mejores-ventiladores', texto: 'Ventiladores comparados' },
      { href: '/calculadora-frigorias', texto: 'Calculadora de frigorías' },
      { href: '/verano', texto: 'Ofertas para el verano' },
      { href: '/guias/cuantas-frigorias-necesito-aire-acondicionado', texto: 'Cuántas frigorías necesito' },
      { href: '/guias/que-ventilador-comprar', texto: 'Qué ventilador comprar' },
      { href: '/guias/preparar-la-casa-para-el-verano-2026', texto: 'Preparar la casa para el verano' },
    ],
  },
  {
    slug: 'herramientas-para-regalar-en-navidad-2026',
    titulo: 'Herramientas para regalar en Navidad 2026: qué elegir según quién las usa',
    seoTitulo: 'Herramientas para regalar en Navidad 2026: qué elegir',
    seoDescripcion:
      'Qué herramienta regalar en Navidad 2026: taladro, atornillador, amoladora o kit, según quién las usa. Qué revisar y el precio de hoy en Mercado Libre.',
    descripcion:
      'Guía de herramientas para regalar en Navidad 2026: taladro, atornillador, amoladora y kits, según quién las usa, qué mirar y cómo asegurar la entrega.',
    pregunta: '¿Qué herramienta conviene regalar en Navidad?',
    respuestaCorta:
      'Para quien arregla cosas en casa, un taladro atornillador a batería con su kit de puntas es el regalo más usado. Si ya tiene uno, una amoladora o un set de llaves y accesorios completa el taller. Fijate la batería (voltaje y si trae una de repuesto), el mandril y la garantía. Elegí una que llegue antes del 24 de diciembre.',
    tabla: {
      titulo: 'Qué herramienta regalar según quién la usa',
      columnas: ['Quién la usa', 'Herramienta', 'Qué revisar'],
      filas: [
        ['Arreglos del hogar', 'Taladro atornillador a batería', 'Voltaje, batería de repuesto, mandril'],
        ['Quien ya tiene taladro', 'Amoladora angular', 'Potencia, disco incluido, protector'],
        ['Principiante', 'Kit con taladro y puntas', 'Que traiga maletín y accesorios'],
        ['Taller en casa', 'Set de llaves y accesorios', 'Cantidad de piezas, material'],
      ],
      nota: 'Orientativo: cada herramienta detalla potencia, batería y accesorios en su ficha. Los precios cambian todos los días: miralos en las ofertas de abajo.',
    },
    secciones: [
      {
        h: 'Taladro atornillador: el regalo más práctico',
        p: [
          'A batería es más cómodo para la casa: sirve para colgar estantes, armar muebles y hacer agujeros chicos. Fijate el voltaje y si trae dos baterías.',
          'Un taladro percutor suma la posibilidad de perforar pared o mampostería.',
        ],
        link: { href: '/guias/taladro-percutor-o-atornillador', texto: 'Taladro percutor o atornillador' },
      },
      {
        h: 'Amoladora y otras herramientas',
        p: [
          'La amoladora corta y desbasta metal: es para quien ya trabaja con hierro o reparaciones más grandes. Revisá el protector y los discos incluidos.',
        ],
        link: { href: '/mejores/mejores-amoladoras', texto: 'Amoladoras comparadas' },
      },
      {
        h: 'Seguridad y accesorios',
        p: ['Sumale anteojos de seguridad y guantes. Un maletín con accesorios evita que las puntas se pierdan.'],
      },
      {
        h: 'Para regalar',
        p: [
          'Comprá en tienda oficial o vendedor con buena reputación, con garantía. Mirá la fecha de entrega antes de pagar y revisá la política de cambio.',
        ],
      },
    ],
    categoria: { slug: 'herramientas-electricas', nombre: 'herramientas eléctricas' },
    comparativa: 'mejores-taladros',
    cta: { href: '/mejores/mejores-taladros', titulo: 'Taladros en oferta hoy, comparados', boton: 'Ver taladros comparados 🔧' },
    faq: [
      {
        q: '¿Qué herramienta regalar a quien no sabe de herramientas?',
        a: 'Un taladro atornillador a batería con kit de puntas: es simple de usar y sirve para muchas tareas.',
      },
      {
        q: '¿Conviene batería o con cable?',
        a: 'Para uso en casa, a batería por comodidad; con cable si se usa mucho tiempo seguido y no importa moverse.',
      },
      {
        q: '¿Llega a tiempo para Navidad?',
        a: 'Depende de la publicación: la fecha aparece antes de pagar. Elegí una que llegue antes del 24/12.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-taladros', texto: 'Taladros comparados' },
      { href: '/mejores/mejores-amoladoras', texto: 'Amoladoras comparadas' },
      { href: '/categoria/herramientas-electricas', texto: 'Ofertas de herramientas hoy' },
      { href: '/guias/que-taladro-comprar-para-la-casa', texto: 'Qué taladro comprar para la casa' },
      { href: '/guias/regalos-para-papa-herramientas-y-parrilla', texto: 'Regalos para papá: herramientas y parrilla' },
      { href: '/regalos-navidad', texto: 'Regalos de Navidad por presupuesto' },
    ],
  },
  // 10/12: máquinas de coser, decoración con luces LED, Reyes y vacaciones.
  {
    slug: 'que-maquina-de-coser-regalar-2026',
    titulo: 'Qué máquina de coser regalar en Navidad: para empezar o para coser seguido (2026)',
    seoTitulo: 'Qué máquina de coser comprar o regalar (2026)',
    seoDescripcion:
      'Máquina de coser para empezar o para coser seguido: familiar, portátil mini o de uso intensivo. Qué puntadas mirar y precios de hoy en Mercado Libre.',
    descripcion:
      'Guía para elegir una máquina de coser de regalo: diferencia entre mini, familiar y de uso intensivo, qué puntadas y accesorios mirar y qué revisar antes de comprar.',
    pregunta: '¿Qué máquina de coser conviene regalar a alguien que está empezando?',
    respuestaCorta:
      'Para empezar conviene una máquina familiar con recta, zigzag y ojal: alcanza para arreglos, ruedos y proyectos simples. Las mini portátiles sirven para un arreglo ocasional, pero no para jean ni telas gruesas. Quien ya cose seguido necesita una máquina de uso intensivo, con motor más fuerte y estructura metálica.',
    tabla: {
      titulo: 'Qué tipo de máquina según quién la usa',
      columnas: ['Tipo', 'Para quién', 'Qué esperar', 'Qué revisar'],
      filas: [
        ['Mini portátil', 'Arreglos sueltos', 'Liviana y simple; solo telas finas', 'Que venga con pedal y fuente'],
        ['Familiar mecánica', 'Quien está aprendiendo', 'Recta, zigzag y ojal; telas comunes', 'Que traiga prensatelas, bobinas y agujas'],
        ['Uso intensivo', 'Quien cose seguido o con jean', 'Motor más fuerte, más pesada', 'Que tenga repuestos y servicio técnico'],
      ],
      nota: 'Los precios cambian todos los días: mirá los de hoy en las ofertas de la guía.',
    },
    secciones: [
      {
        h: 'Qué puntadas hacen falta de verdad',
        p: ['Recta y zigzag resuelven casi todo. El ojal automático o en cuatro pasos suma si va a hacer prendas. Tener decenas de puntadas decorativas no cambia mucho para quien empieza.'],
      },
      {
        h: 'Telas gruesas: jean, lona y cortinas',
        p: ['Para coser varias capas de jean o lona hace falta motor firme y estructura metálica. Las mini portátiles suelen trabarse o saltear puntadas.'],
      },
      {
        h: 'Antes de pagar',
        p: ['Confirmá que traiga pedal, manual en español y garantía. Preguntá dónde está el servicio técnico y mirá que la entrega llegue antes del 24 de diciembre.'],
      },
    ],
    producto: { nombre: 'máquina de coser', patron: /maquina de coser/ },
    faq: [
      { q: '¿Sirve una mini máquina de coser para aprender?', a: 'Para probar y hacer arreglos chicos sí. Para aprender a hacer prendas conviene una familiar, que cose más parejo y admite más telas.' },
      { q: '¿Qué conviene regalar junto con la máquina?', a: 'Hilos de colores básicos, agujas de repuesto, tijera de tela, alfileres, centímetro y bobinas del mismo modelo.' },
      { q: '¿Cómo se mantiene?', a: 'Sacando la pelusa de la zona de la canilla, cambiando la aguja cuando falla y aceitando solo si el manual lo indica.' },
    ],
    enlaces: [
      { href: '/guias/regalos-para-mama-navidad-2026', texto: 'Regalos para mamá en Navidad' },
      { href: '/guias/regalos-para-la-casa-navidad-2026', texto: 'Regalos para la casa' },
      { href: '/regalos-navidad', texto: 'Regalos de Navidad' },
    ],
  },
  {
    slug: 'arbol-de-navidad-y-luces-led-como-elegir-2026',
    titulo: 'Árbol de Navidad y luces LED: qué altura elegir y cuántas luces poner (2026)',
    seoTitulo: 'Árbol de Navidad y luces LED: altura y cantidad',
    seoDescripcion:
      'Qué altura de árbol de Navidad elegir, cuántas luces LED poner y cómo usar cortinas de luces en ventanas y balcón. Precios de hoy en Mercado Libre.',
    descripcion:
      'Guía para elegir árbol de Navidad, guirnaldas y cortinas LED: altura según el ambiente, cantidad de luces, uso en exterior y seguridad.',
    pregunta: '¿Qué altura de árbol de Navidad conviene y cuántas luces LED lleva?',
    respuestaCorta:
      'En un departamento chico va bien un árbol de 1,20 a 1,50 m; en un living con techo normal, de 1,80 m. Como referencia, unas 100 luces LED por cada 60 cm de altura dan un buen efecto: cerca de 300 para un árbol de 1,80 m. Para balcón o jardín usá luces que digan que son para exterior.',
    tabla: {
      titulo: 'Árbol y luces según el lugar',
      columnas: ['Lugar', 'Altura del árbol', 'Luces de referencia'],
      filas: [
        ['Mesa o cuarto chico', '60 a 90 cm', '100'],
        ['Departamento', '1,20 a 1,50 m', '200 a 250'],
        ['Living', '1,80 m', '300'],
        ['Ambiente de techo alto', '2,10 m o más', '400 o más'],
      ],
      nota: 'Es una orientación: depende de cuán iluminado te guste. Mirá en la publicación cuántas luces y cuántos metros trae.',
    },
    secciones: [
      {
        h: 'Cortinas LED para ventana y balcón',
        p: ['Medí el ancho de la ventana antes de comprar: la publicación indica el ancho y la caída de la cortina. Si la ventana es más ancha que una tira, buscá modelos que permitan conectar dos.'],
      },
      {
        h: 'Exterior y seguridad',
        p: [
          'Afuera usá solo luces aptas para exterior (fijate la protección IP en la ficha) y dejá el enchufe a resguardo de la lluvia.',
          'No enchufes varias tiras en una zapatilla vieja y apagá las luces cuando no haya nadie.',
        ],
      },
      {
        h: 'Para que llegue a tiempo',
        p: ['El árbol se arma tradicionalmente el 8 de diciembre; si lo comprás después, elegí envío rápido y confirmá la fecha de entrega.'],
      },
    ],
    producto: { nombre: 'árbol de Navidad y luces LED', patron: /arbol (de )?navidad|cortina.*led|guirnalda.*led/ },
    faq: [
      { q: '¿Luces cálidas o de colores?', a: 'La cálida combina con todo y queda más sobria; las de colores o RGB son más festivas. Las RGB suelen traer control para cambiar de efecto.' },
      { q: '¿Gastan mucha electricidad las luces LED?', a: 'Muy poco comparadas con las lamparitas viejas, y calientan menos.' },
      { q: '¿Conviene un árbol que ya trae luces?', a: 'Ahorra el armado de las guirnaldas, pero si falla una parte es más difícil cambiarla. Con luces aparte podés reemplazarlas.' },
    ],
    enlaces: [
      { href: '/navidad-mercado-libre', texto: 'Navidad en Mercado Libre' },
      { href: '/guias/regalos-para-la-casa-navidad-2026', texto: 'Regalos para la casa' },
      { href: '/regalos-navidad', texto: 'Regalos de Navidad' },
    ],
  },
  {
    slug: 'regalos-de-reyes-2027-ideas-para-chicos',
    titulo: 'Regalos de Reyes 2027 para chicos: ideas por edad',
    seoTitulo: 'Regalos de Reyes 2027: ideas para chicos por edad',
    seoDescripcion:
      'Ideas de regalos de Reyes por edad: juguetes, bloques, bicicletas por rodado, monopatines y piletas inflables. Precios de hoy en Mercado Libre Argentina.',
    descripcion:
      'Guía de regalos para el Día de Reyes 2027 por edad, con medidas de rodado para bicicletas y consejos de seguridad y entrega.',
    pregunta: '¿Qué regalar para Reyes 2027 según la edad?',
    respuestaCorta:
      'Hasta 3 años, juguetes grandes sin piezas chicas; de 4 a 7, bloques, juegos de mesa y bicicleta rodado 12 a 16; de 8 a 11, bicicleta rodado 20, monopatín y juegos para armar; desde 12, auriculares, tablet o consola. Los Reyes caen el miércoles 6 de enero de 2027: conviene comprar antes de fin de año.',
    tabla: {
      titulo: 'Ideas por edad',
      columnas: ['Edad', 'Ideas', 'Ojo con'],
      filas: [
        ['1 a 3 años', 'Andadores, bloques grandes, juguetes de agua', 'Piezas chicas'],
        ['4 a 7 años', 'Bloques, juegos de mesa, bici rodado 12 a 16', 'Casco y rueditas'],
        ['8 a 11 años', 'Bici rodado 20, monopatín, sets para armar', 'Peso máximo y protecciones'],
        ['12 o más', 'Auriculares, tablet, consola, pelota', 'Compatibilidad y garantía'],
      ],
      nota: 'La edad recomendada por el fabricante manda sobre cualquier lista.',
    },
    secciones: [
      {
        h: 'Bicicleta: elegir por altura, no solo por edad',
        p: ['El chico tiene que poder apoyar los pies en el piso sentado en el asiento. Rodado 12 para los más chicos, 16 y 20 a medida que crecen.'],
      },
      {
        h: 'Con el calor: juegos de agua y pileta',
        p: ['En enero rinden las piletas inflables, los juguetes de agua y los juegos de exterior. Medí el espacio antes de comprar y no dejes a los chicos solos cerca del agua.'],
      },
      {
        h: 'Entrega y cambios',
        p: ['Mirá la fecha de entrega antes de pagar: entre las Fiestas hay días sin reparto. Guardá la caja por si hay que cambiarlo.'],
      },
    ],
    producto: { nombre: 'juguetes', patron: /^(?!.*(perro|gato|mascota|electric|adulto)).*\b(lego|juguetes?|monopatin|pileta inflable|bicicleta (infantil|nin[oa]|rodado (12|16|20)))\b/ },
    faq: [
      { q: '¿Cuándo es el Día de Reyes 2027?', a: 'El miércoles 6 de enero. Los regalos se dejan la noche del 5.' },
      { q: '¿Qué hay para regalar con poco presupuesto?', a: 'Juegos de mesa, libros, pelotas y juguetes de agua. Mirá el precio final con envío.' },
    ],
    enlaces: [
      { href: '/guias/regalos-de-reyes-2027-segun-presupuesto', texto: 'Ideas de Reyes según tu presupuesto' },
      { href: '/guias/que-regalarle-a-un-chico-en-navidad', texto: 'Qué regalarle a un chico' },
      { href: '/mejores/mejores-bicicletas', texto: 'Bicicletas comparadas' },
      { href: '/bebes-y-jugueteria', texto: 'Juguetería y bebés' },
    ],
  },
  {
    slug: 'conservadora-carpa-y-reposera-para-las-vacaciones-2027',
    titulo: 'Conservadora, carpa y reposera para las vacaciones: qué mirar antes de comprar (verano 2027)',
    seoTitulo: 'Conservadora, carpa y reposera: cómo elegir (2027)',
    seoDescripcion:
      'Cuántos litros de conservadora, qué carpa según cuántos van y qué reposera aguanta la playa. Lo que conviene revisar y precios de hoy en Mercado Libre.',
    descripcion:
      'Guía de verano para armar el equipo de vacaciones: litros de la conservadora, tamaño de la carpa, tipo de reposera y qué revisar antes de comprar.',
    pregunta: '¿Qué conservadora, carpa y reposera conviene llevar de vacaciones?',
    respuestaCorta:
      'Conservadora de unos 25 a 35 litros para dos o tres personas y de 45 o más para una familia. En carpas, elegí una con lugar para una o dos personas más de las que van a dormir, porque la capacidad que se publica es muy justa. Reposera con estructura de aluminio si la vas a cargar hasta la playa.',
    tabla: {
      titulo: 'Qué elegir según cuántos van',
      columnas: ['Cuántos son', 'Conservadora', 'Carpa'],
      filas: [
        ['1 o 2', '15 a 30 litros', 'Para 3 personas'],
        ['3 o 4', '35 a 50 litros', 'Para 5 o 6 personas'],
        ['5 o más', '50 litros o más', 'Para 8, o dos carpas'],
      ],
      nota: 'Es una orientación: la ficha de cada publicación indica litros, medidas y peso.',
    },
    secciones: [
      {
        h: 'Conservadora: aislación y tapa',
        p: ['Una tapa que cierre bien y paredes gruesas conservan más el frío. Con ruedas es más cómoda si va cargada. Las botellas congeladas enfrían sin mojar lo demás.'],
      },
      {
        h: 'Carpa: columna de agua y ventilación',
        p: ['Mirá la resistencia al agua (columna en milímetros: cuanto más alta, mejor aguanta la lluvia), que tenga doble techo y ventanas con mosquitero.'],
      },
      {
        h: 'Reposera y sombra',
        p: ['Revisá el peso máximo que soporta, las posiciones del respaldo y cuánto ocupa plegada. La sombrilla o el gazebo se anclan siempre: con viento se vuelan.'],
      },
    ],
    producto: { nombre: 'conservadora, carpa y reposera', patron: /^(conservadora|carpa|reposera)\b/ },
    faq: [
      { q: '¿Conviene comprar el equipo antes de enero?', a: 'Sí por la entrega: en temporada alta los envíos grandes pueden demorar. Comprá con al menos una semana de margen antes de viajar.' },
      { q: '¿Conservadora rígida o bolso térmico?', a: 'La rígida conserva el frío más tiempo; el bolso es liviano y sirve para salidas cortas.' },
    ],
    enlaces: [
      { href: '/verano', texto: 'Ofertas de verano' },
      { href: '/mejores/mejores-muebles-de-jardin', texto: 'Muebles de jardín' },
      { href: '/guias/preparar-la-casa-para-el-verano-2026', texto: 'Preparar la casa para el verano' },
      { href: '/guias/regalos-de-verano-piletas-aires-ventiladores', texto: 'Regalos de verano' },
    ],
  },
]

const GUIAS_1012 = new Set([
  'que-maquina-de-coser-regalar-2026',
  'arbol-de-navidad-y-luces-led-como-elegir-2026',
  'regalos-de-reyes-2027-ideas-para-chicos',
  'conservadora-carpa-y-reposera-para-las-vacaciones-2027',
])

export const FECHAS_GUIAS_DIC_0912: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_DIC_0912.map(g => {
    const dia = GUIAS_1012.has(g.slug) ? '2026-12-10' : '2026-12-09'
    return [g.slug, { publicada: dia, modificada: dia }]
  }),
)
