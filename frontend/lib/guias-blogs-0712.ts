// Blogs de compra del 7/12/2026 sobre lo que más ventas generó (celulares y notebooks de gama alta,
// TV, aires, colchones y bicis). Base: borradores de Gemini (/workspace/cazador/gemini-0712), revisados:
// modelos que no existen o no se venden acá cambiados por los que el sitio sigue (Moto G88 → G86,
// S24 Ultra → S25 Ultra), datos dudosos sacados y sin precios: cada producto enlaza a su ficha o a la
// búsqueda interna, donde se ve el precio del día. Sin HP, OMEN, Victus, Omnibook, BGH, Vivobook ni Likon.
// Sin links a /mejores/*: activarían el bloque de comparativa con descuentos de la plantilla.
import type { Guia } from './guias'

const ficha = (slug: string) => `/precio/${slug}?utm_source=blog`
const buscar = (q: string) => `/buscar?q=${encodeURIComponent(q)}`

const G = {
  iphones: { href: '/guias/iphone-17-pro-max-vs-17-pro-vs-17-cual-regalar', texto: 'iPhone 17, 17 Pro o 17 Pro Max' },
  s26: { href: '/guias/samsung-galaxy-s26-ultra-vale-la-pena', texto: 'Galaxy S26 Ultra o S25 Ultra' },
  iphoneVsS26: { href: '/guias/iphone-17-vs-galaxy-s26-ultra', texto: 'iPhone 17 vs Galaxy S26 Ultra' },
  notebooks: { href: '/guias/mejores-notebooks-para-regalar-navidad', texto: 'Qué notebook regalar' },
  gamaMedia: { href: '/guias/celulares-gama-media-para-regalar', texto: 'Celulares de gama media para regalar' },
  tv: { href: '/guias/smart-tv-para-regalar-navidad', texto: 'Qué Smart TV regalar' },
  aires: { href: '/guias/aires-acondicionados-inverter-verano', texto: 'Aire split inverter para el verano' },
  colchon: { href: '/guias/colchon-2-plazas-resortes-pocket-como-elegir', texto: 'Colchón 2 plazas de resortes pocket' },
  bici: { href: '/guias/bicicletas-y-monopatines-para-regalar', texto: 'Bicicleta o monopatín para regalar' },
}
const CAT = {
  celulares: { href: '/categoria/celulares', texto: 'Celulares en oferta' },
  notebooks: { href: '/categoria/notebooks', texto: 'Notebooks en oferta' },
  tv: { href: '/categoria/smart-tv', texto: 'Smart TV en oferta' },
  aires: { href: '/categoria/aire-acondicionado', texto: 'Aires acondicionados en oferta' },
  colchones: { href: '/categoria/colchones', texto: 'Colchones en oferta' },
  bicis: { href: '/categoria/bicicletas', texto: 'Bicicletas en oferta' },
}

export const GUIAS_BLOGS_0712: Guia[] = [
  {
    slug: 'iphone-17-pro-max-vs-17-pro-vs-17-cual-regalar',
    titulo: 'iPhone 17 Pro Max vs 17 Pro vs 17: cuál conviene regalar',
    seoTitulo: 'iPhone 17 Pro Max vs 17 Pro vs 17: cuál regalar',
    seoDescripcion: 'Diferencias reales entre iPhone 17, 17 Pro y 17 Pro Max: pantalla, cámaras y batería. Cuál conviene regalar en Navidad según quién lo usa.',
    descripcion: 'Comparamos el iPhone 17, el 17 Pro y el 17 Pro Max para elegir cuál regalar según el uso y el tamaño que prefiere quien lo recibe.',
    pregunta: '¿Qué iPhone 17 conviene regalar?',
    respuestaCorta:
      'Para la mayoría alcanza con el iPhone 17: pantalla de 6,3 pulgadas a 120 Hz, dos cámaras de 48 MP y 256 GB de base. El 17 Pro suma el teleobjetivo y más potencia en el mismo tamaño; el 17 Pro Max es lo mismo con pantalla de 6,9 pulgadas y la batería más grande de la línea.',
    tabla: {
      titulo: 'iPhone 17, 17 Pro y 17 Pro Max',
      columnas: ['Modelo', 'Pantalla', 'Cámaras traseras', 'Para quién'],
      filas: [
        ['iPhone 17', '6,3" ProMotion 120 Hz', 'Principal 48 MP + ultra gran angular 48 MP', 'Uso diario, redes y fotos de la familia'],
        ['iPhone 17 Pro', '6,3" ProMotion 120 Hz', 'Principal, ultra gran angular y teleobjetivo, todas de 48 MP', 'Quien saca fotos de lejos o graba mucho video'],
        ['iPhone 17 Pro Max', '6,9" ProMotion 120 Hz', 'Las mismas tres del 17 Pro', 'Pantalla grande y la batería más larga de la línea'],
      ],
      nota: 'Los tres vienen con 256 GB como mínimo de almacenamiento.',
    },
    secciones: [
      {
        h: 'iPhone 17: el que conviene a casi todos',
        p: ['Este año el modelo base trae pantalla de 120 Hz, algo que antes era solo de los Pro, y arranca en 256 GB. Para WhatsApp, redes, fotos y video del día a día no se queda corto.'],
        link: { href: ficha('apple-iphone-17-256-gb-negro-distribuidor-autorizado-mla1055308917'), texto: 'Ver el iPhone 17 256 GB' },
      },
      {
        h: 'iPhone 17 Pro: teleobjetivo en tamaño cómodo',
        p: ['Suma la cámara teleobjetivo de 48 MP, el chip A19 Pro y mejor disipación para juegos y video largo. Es para quien quiere lo mejor en cámaras sin pasar a un celular grande.'],
        link: { href: ficha('apple-iphone-17-pro-256-gb-color-plata-solo-mla54106840'), texto: 'Ver el iPhone 17 Pro 256 GB' },
      },
      {
        h: 'iPhone 17 Pro Max: pantalla grande y batería',
        p: ['Mismas cámaras que el 17 Pro con pantalla de 6,9 pulgadas. Va para quien mira series en el celular, usa mapas en la ruta o pasa el día afuera sin cargador.'],
        link: { href: ficha('apple-iphone-17-pro-max-256-gb-azul-profundo-mla1055308632'), texto: 'Ver el iPhone 17 Pro Max 256 GB' },
      },
      {
        h: 'Si el presupuesto no llega: iPhone 16',
        p: ['El iPhone 16 de 128 GB sigue siendo un buen regalo para quien ya usa iPhone y no necesita la pantalla de 120 Hz.'],
        link: { href: ficha('apple-iphone-16-128-gb-negro-distribuidor-autorizado-mla1040287808'), texto: 'Ver el iPhone 16 128 GB' },
      },
    ],
    faq: [
      { q: '¿Cuál es la diferencia principal entre el iPhone 17 y los Pro?', a: 'Los Pro agregan una tercera cámara con teleobjetivo, el chip A19 Pro y mejor disipación. La pantalla de 120 Hz ya está en los tres modelos.' },
      { q: '¿El iPhone 17 Pro Max es muy grande?', a: 'Tiene 6,9 pulgadas: se disfruta para series y mapas, pero se maneja con dos manos y entra justo en bolsillos chicos. Si eso molesta, el 17 Pro tiene las mismas cámaras en 6,3 pulgadas.' },
      { q: '¿Vale la pena pagar el Pro para fotos de vacaciones?', a: 'Para fotos de vacaciones, reuniones y redes, el iPhone 17 rinde muy bien. El Pro se justifica si sacás fotos de lejos (recitales, deportes, animales) o grabás video seguido.' },
      { q: '¿Qué iPhone 17 tiene más batería?', a: 'El iPhone 17 Pro Max, por tamaño. Es el más recomendable para quien pasa muchas horas fuera de casa.' },
    ],
    enlaces: [G.iphoneVsS26, G.s26, G.gamaMedia, CAT.celulares, { href: '/guias/que-iphone-comprar', texto: 'Qué iPhone comprar' }],
    cta: { href: '/categoria/celulares', titulo: 'Los celulares que más se regalan, con el precio de hoy', boton: 'Ver celulares 📱' },
  },
  {
    slug: 'samsung-galaxy-s26-ultra-vale-la-pena',
    titulo: 'Samsung Galaxy S26 Ultra: ¿vale la pena o conviene el S25 Ultra?',
    seoTitulo: 'Galaxy S26 Ultra: ¿vale la pena o conviene el S25 Ultra?',
    seoDescripcion: 'Galaxy S26 Ultra contra S25 Ultra: qué cambia, qué se mantiene y para quién conviene cada uno como regalo de Navidad en Argentina.',
    descripcion: 'Qué tiene el Galaxy S26 Ultra frente al S25 Ultra y cuándo conviene cada uno como regalo de gama alta.',
    pregunta: '¿Vale la pena el Galaxy S26 Ultra?',
    respuestaCorta:
      'Sí, si quien lo recibe va a usarlo varios años: es el Samsung más nuevo y el que más tiempo va a recibir actualizaciones. Si la diferencia de precio con el S25 Ultra es grande, el S25 Ultra sigue siendo un tope de gama con la misma cámara de 200 MP, pantalla de 6,9 pulgadas y S Pen.',
    tabla: {
      titulo: 'Galaxy S26 Ultra y S25 Ultra',
      columnas: ['Modelo', 'Pantalla', 'Cámara principal', 'S Pen', 'Para quién'],
      filas: [
        ['Galaxy S26 Ultra', '6,9" AMOLED', '200 MP', 'Sí, guardado en el equipo', 'Quien quiere el más nuevo y más años de actualizaciones'],
        ['Galaxy S25 Ultra', '6,9" AMOLED', '200 MP', 'Sí, guardado en el equipo', 'Quien quiere un Ultra y prefiere ahorrar la diferencia'],
      ],
      nota: 'Los dos traen 12 GB de RAM en las versiones de 256 y 512 GB que se venden en Argentina.',
    },
    secciones: [
      {
        h: 'Galaxy S26 Ultra: para usarlo muchos años',
        p: ['Es la generación 2026: procesador más nuevo y más tiempo por delante de actualizaciones de Android y de seguridad. Mantiene lo que define a la línea Ultra: zoom de lejos, S Pen y pantalla grande.'],
        link: { href: ficha('samsung-galaxy-s26-ultra-256gb-mla65503984'), texto: 'Ver el Galaxy S26 Ultra 256 GB' },
      },
      {
        h: 'Galaxy S25 Ultra: el Ultra del año pasado',
        p: ['Cámara de 200 MP, S Pen y marco de titanio. En el uso diario la diferencia con el S26 Ultra es chica, así que si el precio se aleja, es una compra muy razonable.'],
        link: { href: ficha('samsung-galaxy-s25-ultra-5g-dual-sim-256-gb-mla45524778'), texto: 'Ver el Galaxy S25 Ultra 256 GB' },
      },
      {
        h: 'Ojo con los reacondicionados',
        p: ['En Mercado Libre aparecen S25 Ultra reacondicionados con el mismo nombre. Si es un regalo, fijate que la publicación diga «Nuevo» y que sea de tienda oficial o vendedor con buena reputación.'],
      },
    ],
    faq: [
      { q: '¿El S Pen viene incluido?', a: 'Sí. En el S26 Ultra y en el S25 Ultra el lápiz viene guardado dentro del celular.' },
      { q: '¿Cuánto almacenamiento conviene?', a: 'Con 256 GB alcanza para la mayoría. Si quien lo recibe graba mucho video en alta resolución, conviene 512 GB.' },
      { q: '¿Qué tiene de bueno la pantalla para el verano?', a: 'Las dos son AMOLED de mucho brillo, así que se ven bien al sol en la playa o la pileta.' },
      { q: '¿Conviene esperar al próximo Ultra?', a: 'Si lo querés regalar para estas fiestas, no: el S26 Ultra es el modelo actual y el próximo recién sale el año que viene, con precio de lanzamiento.' },
    ],
    enlaces: [G.iphoneVsS26, G.iphones, G.gamaMedia, CAT.celulares, { href: '/guias/que-samsung-galaxy-comprar', texto: 'Qué Samsung Galaxy comprar' }],
    cta: { href: '/categoria/celulares', titulo: 'Los Galaxy y los iPhone con el precio de hoy', boton: 'Ver celulares 📱' },
  },
  {
    slug: 'iphone-17-vs-galaxy-s26-ultra',
    titulo: 'iPhone 17 vs Galaxy S26 Ultra: cuál conviene regalar',
    seoTitulo: 'iPhone 17 vs Galaxy S26 Ultra: cuál conviene regalar',
    seoDescripcion: 'iPhone 17 o Galaxy S26 Ultra para regalar en Navidad: sistema, cámaras, pantalla y para quién conviene cada uno, sin vueltas.',
    descripcion: 'iPhone o Samsung de gama alta: qué cambia entre el iPhone 17 y el Galaxy S26 Ultra y cómo elegir según quién lo recibe.',
    pregunta: '¿Qué conviene regalar: iPhone 17 o Galaxy S26 Ultra?',
    respuestaCorta:
      'Lo primero es qué celular usa hoy esa persona: si ya tiene iPhone, el iPhone 17; si usa Android, el Galaxy S26 Ultra. El S26 Ultra suma zoom de lejos, S Pen y pantalla de 6,9 pulgadas; el iPhone 17 es más chico (6,3") y más simple de usar.',
    tabla: {
      titulo: 'iPhone 17 vs Galaxy S26 Ultra',
      columnas: ['', 'iPhone 17', 'Galaxy S26 Ultra'],
      filas: [
        ['Sistema', 'iOS', 'Android'],
        ['Pantalla', '6,3" a 120 Hz', '6,9" AMOLED'],
        ['Cámaras', 'Dos de 48 MP (principal y ultra gran angular)', 'Principal de 200 MP con teleobjetivos'],
        ['Lápiz', 'No', 'S Pen incluido'],
        ['Precio', 'Se confirma en la ficha', 'Se confirma en la ficha'],
      ],
    },
    secciones: [
      {
        h: 'Para quién es el iPhone 17',
        p: ['Para quien ya usa iPhone, Mac o AirPods, o quiere algo simple que funcione sin configurar nada. Graba muy buen video y el tamaño es cómodo para una mano.'],
        link: { href: ficha('apple-iphone-17-256-gb-negro-distribuidor-autorizado-mla1055308917'), texto: 'Ver el iPhone 17' },
      },
      {
        h: 'Para quién es el Galaxy S26 Ultra',
        p: ['Para quien usa Android y aprovecha la pantalla grande, el zoom para fotos de lejos y el S Pen para anotar o firmar. Es el más completo de Samsung.'],
        link: { href: ficha('samsung-galaxy-s26-ultra-256gb-mla65503984'), texto: 'Ver el Galaxy S26 Ultra' },
      },
    ],
    faq: [
      { q: '¿Cuál saca mejores fotos en vacaciones?', a: 'Los dos sacan fotos excelentes. El S26 Ultra gana en zoom para tomas lejanas; el iPhone 17 se destaca en video y en colores naturales.' },
      { q: '¿Cuál tiene más batería?', a: 'Los dos aguantan un día completo de uso normal. La duración real depende del brillo, los datos móviles y cuánto video se mire.' },
      { q: '¿Es difícil pasar de Android a iPhone o al revés?', a: 'No. Las dos marcas tienen apps oficiales para pasar fotos, contactos y chats al configurar el celular nuevo.' },
      { q: '¿Y si el presupuesto no llega a ninguno de los dos?', a: 'El iPhone 16 y el Galaxy S25 Ultra son la generación anterior y siguen siendo de gama alta.' },
    ],
    enlaces: [G.iphones, G.s26, G.gamaMedia, CAT.celulares, { href: '/vs/samsung-galaxy-s26-vs-iphone-17', texto: 'Galaxy S26 vs iPhone 17 con precios' }],
    cta: { href: '/categoria/celulares', titulo: 'Compará los dos con el precio de hoy', boton: 'Ver celulares 📱' },
  },
  {
    slug: 'mejores-notebooks-para-regalar-navidad',
    titulo: 'Qué notebook regalar en Navidad: 7 modelos según el uso',
    seoTitulo: 'Qué notebook regalar en Navidad 2026: 7 modelos',
    seoDescripcion: 'Notebooks para regalar en Navidad: Gigabyte Aero X16, Lenovo LOQ, Acer Aspire Go 15, Galaxy Book4, Lenovo V15 y Dell Inspiron. Cuál según el uso.',
    descripcion: 'Siete notebooks que se eligen mucho para regalar, ordenadas por uso: diseño y gaming, estudio, trabajo y casa.',
    pregunta: '¿Qué notebook conviene regalar en Navidad?',
    respuestaCorta:
      'Depende del uso. Para estudiar y trabajar alcanza una de 16 GB de RAM y 512 GB de SSD, como la Acer Aspire Go 15, la Lenovo V15 o la Dell Inspiron 15. Para jugar, una con placa de video dedicada como la Lenovo LOQ 15. Para editar video o diseño, la Gigabyte Aero X16.',
    tabla: {
      titulo: 'Notebooks para regalar',
      columnas: ['Modelo', 'Uso', 'Lo principal'],
      filas: [
        ['Gigabyte Aero X16', 'Diseño, video y juegos', 'Pantalla de 16" QHD, 16 GB de RAM y 1 TB de SSD'],
        ['Lenovo LOQ 15', 'Juegos', 'Core i5 12450HX y placa de video dedicada'],
        ['Samsung Galaxy Book4', 'Trabajo y movilidad', 'Intel Core 7 150U; se integra con celulares Galaxy'],
        ['Acer Aspire Go 15', 'Estudio y casa', 'Ryzen 7 7730U, 16 GB de RAM y 512 GB de SSD'],
        ['Lenovo V15 G5', 'Oficina y facultad', 'Core i5, 16 GB de RAM y 512 GB de SSD'],
        ['Dell Inspiron 15', 'Casa y trabajo remoto', 'Ryzen 7, 16 GB de RAM y 512 GB de SSD'],
        ['Lenovo IdeaPad Slim 3', 'Llevar a todos lados', 'Liviana y finita'],
      ],
      nota: 'Las configuraciones cambian según la publicación: revisá procesador, RAM y SSD en la ficha antes de comprar.',
    },
    secciones: [
      {
        h: 'Gigabyte Aero X16: para crear contenido y jugar',
        p: ['Pantalla grande de buena resolución y mucho espacio. Va para quien edita video, hace diseño o juega títulos exigentes.'],
        link: { href: ficha('notebook-gigabyte-aero-x16-16-qhd-1tb-16gb-ram-mla75340276'), texto: 'Ver la Gigabyte Aero X16' },
      },
      {
        h: 'Lenovo LOQ 15: la gamer para empezar',
        p: ['Procesador de la serie HX y placa de video dedicada. Sirve también para estudiantes de arquitectura, ingeniería o diseño que usan programas 3D.'],
        link: { href: ficha('notebook-lenovo-loq-15iax9e-intel-core-i5-12450hx-16gb-mla60404598'), texto: 'Ver la Lenovo LOQ 15' },
      },
      {
        h: 'Samsung Galaxy Book4: si ya usa un Galaxy',
        p: ['Comparte archivos y notificaciones con los celulares Samsung. Buena para trabajar y llevar en la mochila.'],
        link: { href: ficha('notebook-samsung-galaxy-book4-intel-core-7-150u-superior-mla54980138'), texto: 'Ver la Galaxy Book4' },
      },
      {
        h: 'Acer Aspire Go 15, Lenovo V15 y Dell Inspiron 15: estudio y casa',
        p: ['Las tres rinden de sobra para clases virtuales, planillas, videollamadas y streaming. Con 16 GB de RAM no se traban con muchas pestañas abiertas.'],
        link: { href: ficha('notebook-acer-aspire-go-15-15-6-full-hd-mla69124900'), texto: 'Ver la Acer Aspire Go 15' },
      },
      {
        h: 'Lenovo V15 y Dell Inspiron 15',
        p: ['La V15 es la clásica de oficina y facultad; la Inspiron 15 se destaca por el teclado cómodo para escribir muchas horas.'],
        link: { href: ficha('notebook-dell-inspiron-15-con-procesador-amd-ryzen-7-mla79692488'), texto: 'Ver la Dell Inspiron 15' },
      },
    ],
    faq: [
      { q: '¿Qué procesador alcanza para estudiar o trabajar?', a: 'Un Intel Core i5 o un AMD Ryzen 5 o 7 de los últimos años alcanza para ofimática, navegador y videollamadas durante varios años.' },
      { q: '¿Cuánta RAM conviene?', a: '16 GB. Con 8 GB funciona, pero se queda corta con muchas pestañas o programas abiertos a la vez.' },
      { q: '¿Hace falta placa de video dedicada?', a: 'Solo para juegos exigentes, edición de video o programas 3D. Para estudiar, trabajar y ver series, los gráficos integrados alcanzan.' },
      { q: '¿Cómo sé si el precio de hoy es bueno?', a: 'Entrá a la ficha de cada modelo en el sitio: muestra cómo se movió el precio en las últimas semanas.' },
    ],
    enlaces: [CAT.notebooks, G.iphones, G.s26, { href: '/guias/que-notebook-comprar', texto: 'Qué notebook comprar' }, { href: '/guias/cuanta-ram-necesita-una-notebook', texto: 'Cuánta RAM necesita una notebook' }, { href: '/comparador/notebooks', texto: 'Comparar notebooks' }],
    cta: { href: '/categoria/notebooks', titulo: 'Las notebooks que más se regalan, con el precio de hoy', boton: 'Ver notebooks 💻' },
  },
  {
    slug: 'celulares-gama-media-para-regalar',
    titulo: 'Celulares de gama media para regalar: Galaxy A37, A16, Moto G86 y ZTE Blade A56 Pro',
    seoTitulo: 'Celulares de gama media para regalar: A37, A16, G86, ZTE',
    seoDescripcion: 'Galaxy A37, Galaxy A16, Moto G86 o ZTE Blade A56 Pro: qué celular de gama media regalar en Navidad según el uso y la batería.',
    descripcion: 'Cuatro celulares de gama media que se eligen mucho para regalar y para quién conviene cada uno.',
    pregunta: '¿Qué celular de gama media conviene regalar?',
    respuestaCorta:
      'Para quien usa mucho la cámara y quiere que dure años, el Galaxy A37. Para mucha batería, el Moto G86 en su versión Power. Para WhatsApp, redes y videos sin gastar de más, el Galaxy A16 o el ZTE Blade A56 Pro.',
    tabla: {
      titulo: 'Celulares de gama media',
      columnas: ['Modelo', 'Memoria', 'Lo mejor', 'Para quién'],
      filas: [
        ['Samsung Galaxy A37', '8 GB de RAM, 256 GB', 'Cámara y resistencia al agua', 'Quien saca muchas fotos'],
        ['Motorola Moto G86', '8 GB de RAM, 256 GB', 'Batería grande en la versión Power', 'Quien pasa el día afuera'],
        ['Samsung Galaxy A16', '4 GB de RAM, 128 GB', 'Pantalla AMOLED de 6,7"', 'Uso diario y series'],
        ['ZTE Blade A56 Pro', '4 GB de RAM, 128 GB', 'Simple y rendidor', 'Primer celular o uso básico'],
      ],
      nota: 'Hay versiones con otras memorias: revisá la publicación antes de comprar.',
    },
    secciones: [
      {
        h: 'Samsung Galaxy A37',
        p: ['El más completo de la lista: buena cámara, pantalla AMOLED y protección contra agua y polvo. Es el que más años va a durar.'],
        link: { href: ficha('samsung-galaxy-a37-5g-8gb-ram-256-gb-lavanda-mla70108915'), texto: 'Ver el Galaxy A37' },
      },
      {
        h: 'Motorola Moto G86',
        p: ['Android limpio y, en la versión Power, una batería muy grande para quien no quiere andar con el cargador.'],
        link: { href: ficha('motorola-moto-g86-power-5g-8gb-ram-256gb-dual-mla68228277'), texto: 'Ver el Moto G86 Power' },
      },
      {
        h: 'Samsung Galaxy A16',
        p: ['Pantalla AMOLED grande para series y redes, y varios años de actualizaciones de Samsung.'],
        link: { href: ficha('celular-samsung-galaxy-a16-128gb-4gb-ram-mla76063622'), texto: 'Ver el Galaxy A16' },
      },
      {
        h: 'ZTE Blade A56 Pro',
        p: ['Para un primer celular o para quien solo usa WhatsApp, redes y videos.'],
        link: { href: buscar('zte blade a56 pro'), texto: 'Buscar el ZTE Blade A56 Pro' },
      },
    ],
    faq: [
      { q: '¿Qué celular conviene para llevar de vacaciones?', a: 'Uno con batería grande y pantalla AMOLED, que se ve mejor al sol: el Moto G86 Power o el Galaxy A37.' },
      { q: '¿Hace falta que sea resistente al agua?', a: 'No es imprescindible, pero si va a la playa o a la pileta da tranquilidad. El Galaxy A37 tiene protección contra agua y polvo.' },
      { q: '¿Vienen con cargador?', a: 'Depende del modelo y del vendedor. Mirá qué incluye la caja en la publicación antes de comprar.' },
      { q: '¿4 GB de RAM alcanzan?', a: 'Para WhatsApp, redes y videos, sí. Si va a jugar o tener muchas apps abiertas, mejor 8 GB.' },
    ],
    enlaces: [CAT.celulares, G.iphones, G.s26, { href: '/guias/que-celular-comprar-segun-presupuesto', texto: 'Qué celular comprar según presupuesto' }, { href: '/guias/cuantos-gb-necesito-celular', texto: 'Cuántos GB necesito' }],
    cta: { href: '/categoria/celulares', titulo: 'Celulares para regalar, con el precio de hoy', boton: 'Ver celulares 📱' },
  },
  {
    slug: 'smart-tv-para-regalar-navidad',
    titulo: 'Qué Smart TV 4K regalar en Navidad: tamaño, panel y sistema',
    seoTitulo: 'Qué Smart TV 4K regalar en Navidad: 50, 55 o 70 pulgadas',
    seoDescripcion: 'Cómo elegir un Smart TV 4K para regalar: qué tamaño según la distancia, LED o QLED, y Google TV o Tizen. Con modelos de Noblex, Hisense, LG y Samsung.',
    descripcion: 'Cómo elegir el Smart TV para regalar: tamaño según la distancia al sillón, tipo de panel y sistema operativo.',
    pregunta: '¿Qué Smart TV conviene regalar en Navidad?',
    respuestaCorta:
      'Un 4K de 50 o 55 pulgadas entra en la mayoría de los livings y dormitorios. Si el sillón está a 2,5 metros o más, un 65 o 70 pulgadas. QLED o QNED suma brillo y color para ambientes con mucha luz; Google TV trae la mayor cantidad de apps.',
    tabla: {
      titulo: 'Smart TV para regalar',
      columnas: ['Modelo', 'Tamaño', 'Panel', 'Sistema'],
      filas: [
        ['Noblex 4K Google TV', '50"', 'LED 4K', 'Google TV'],
        ['Hisense 50Q6', '50"', 'QLED 4K', 'Google TV'],
        ['LG QNED 55QNED82', '55"', 'QNED 4K', 'webOS'],
        ['Samsung Crystal UHD U8000H', '70"', 'LED 4K', 'Tizen'],
      ],
    },
    secciones: [
      {
        h: 'Noblex 50" 4K con Google TV',
        p: ['Equilibrado para un living mediano o el dormitorio, con todas las apps de streaming y control por voz.'],
        link: { href: ficha('smart-tv-noblex-de-50-pulgadas-4k-con-google-mla69003496'), texto: 'Ver el Noblex 50"' },
      },
      {
        h: 'Hisense 50" QLED 4K',
        p: ['El panel QLED da más brillo y colores más vivos: conviene si la tele está frente a una ventana.'],
        link: { href: ficha('smart-tv-hisense-qled-50-uhd-4k-google-tv-mla46070992'), texto: 'Ver el Hisense 50Q6' },
      },
      {
        h: 'LG QNED 55"',
        p: ['Un paso más en imagen y un tamaño que entra en casi todos los livings.'],
        link: { href: ficha('televisor-lg-qned-ai-55-pulgadas-smart-4k-55qned82asg-mla51226992'), texto: 'Ver el LG QNED 55"' },
      },
      {
        h: 'Samsung 70" Crystal UHD',
        p: ['Para un living grande y para ver partidos y películas con la familia.'],
        link: { href: ficha('70-crystal-uhd-u8000h-4k-samsung-vision-ai-smart-mla77324738'), texto: 'Ver el Samsung 70"' },
      },
    ],
    faq: [
      { q: '¿Qué diferencia hay entre QLED y LED?', a: 'El QLED usa una capa de puntos cuánticos que da más brillo y colores más precisos. Se nota sobre todo en ambientes con mucha luz natural.' },
      { q: '¿Google TV, Tizen o webOS?', a: 'Los tres tienen Netflix, YouTube, Prime Video, Disney+ y las apps de deportes más usadas. Google TV tiene la tienda de apps más grande.' },
      { q: '¿Qué tamaño según la distancia?', a: 'Como referencia: 50 o 55 pulgadas para 1,5 a 2 metros, y 65 a 75 pulgadas desde 2,5 metros.' },
      { q: '¿Sirven para consolas?', a: 'Sí, todos tienen HDMI para conectar una PlayStation, una Xbox o una Nintendo Switch 2.' },
    ],
    enlaces: [CAT.tv, G.notebooks, G.aires, { href: '/guias/que-smart-tv-comprar', texto: 'Qué Smart TV comprar' }, { href: '/guias/led-qled-u-oled-diferencias-smart-tv', texto: 'LED, QLED u OLED' }],
    cta: { href: '/categoria/smart-tv', titulo: 'Smart TV para regalar, con el precio de hoy', boton: 'Ver Smart TV 📺' },
  },
  {
    slug: 'aires-acondicionados-inverter-verano',
    titulo: 'Aire acondicionado split inverter para el verano: cuál comprar',
    seoTitulo: 'Aire split inverter para el verano: cuál comprar',
    seoDescripcion: 'Cómo elegir un aire split inverter para el verano: frigorías según los metros, frío/calor e instalación. Modelos de Philco, Hyundai, Samsung y LG.',
    descripcion: 'Qué mirar en un aire split inverter: frigorías según los metros, frío/calor, wifi e instalación, con modelos que se venden mucho.',
    pregunta: '¿Qué aire acondicionado split inverter conviene comprar?',
    respuestaCorta:
      'Primero las frigorías: unas 2.500 para un dormitorio de hasta 20 m² y unas 3.000 a 3.200 para ambientes de unos 25 m². Elegí inverter frío/calor, que regula la potencia, gasta menos luz y sirve también en invierno, y sumá la instalación al presupuesto.',
    tabla: {
      titulo: 'Splits inverter frío/calor',
      columnas: ['Modelo', 'Capacidad', 'Extra'],
      filas: [
        ['Samsung split inverter', '2580 frigorías', 'Para dormitorios'],
        ['Hyundai split inverter', '3200 W / 2752 frigorías', 'Con wifi'],
        ['Philco PHIN37HA2AN', '3750 W / 3225 frigorías', 'Ambientes de unos 25 a 30 m²'],
        ['LG DualCool', '4500 frigorías', 'Livings grandes'],
      ],
      nota: 'Las frigorías por metro cambian con el sol, los ventanales y la cantidad de personas.',
    },
    secciones: [
      {
        h: 'Para un dormitorio: Samsung o Hyundai',
        p: ['Entre 2.500 y 2.800 frigorías alcanzan para la mayoría de los dormitorios. El Hyundai trae wifi para prenderlo desde el celular antes de llegar.'],
      },
      {
        h: 'Para un living mediano: Philco 3225 frigorías',
        p: ['Es el tamaño que más se vende: cubre ambientes de unos 25 a 30 m² y, por ser frío/calor, también calefacciona en invierno.'],
      },
      {
        h: 'Para ambientes grandes: LG DualCool 4500',
        p: ['Para livings integrados con cocina o ambientes con mucho sol de tarde.'],
        link: { href: '/mejor/aires-acondicionados', texto: 'Ver los aires con precio verificado' },
      },
    ],
    faq: [
      { q: '¿Por qué inverter y no uno común?', a: 'El inverter regula la velocidad del compresor en vez de prender y apagar todo el tiempo: gasta menos luz, hace menos ruido y mantiene la temperatura más pareja.' },
      { q: '¿Alcanzan 3.000 frigorías para una habitación?', a: 'Para un dormitorio o un living de unos 25 m², sí. Con mucho sol o ventanales grandes, conviene subir un escalón.' },
      { q: '¿Sirven para el invierno?', a: 'Sí, si son frío/calor. En modo calor el inverter es una forma eficiente de calefaccionar.' },
      { q: '¿Necesitan un instalador?', a: 'Sí. Hace falta un instalador matriculado con bomba de vacío; además, muchas garantías la exigen.' },
    ],
    enlaces: [CAT.aires, G.colchon, G.tv, { href: '/guias/cuantas-frigorias-necesito-aire-acondicionado', texto: 'Cuántas frigorías necesito' }, { href: '/guias/cuanto-consume-un-aire-acondicionado', texto: 'Cuánto consume un aire' }, { href: '/calculadora-consumo-electrico', texto: 'Calculadora de consumo eléctrico' }],
    cta: { href: '/mejor/aires-acondicionados', titulo: 'Los aires que elegimos, con el precio verificado', boton: 'Ver aires acondicionados ❄️' },
  },
  {
    slug: 'colchon-2-plazas-resortes-pocket-como-elegir',
    titulo: 'Colchón de 2 plazas con resortes pocket: cómo elegir',
    seoTitulo: 'Colchón 2 plazas de resortes pocket: cómo elegir',
    seoDescripcion: 'Qué es un colchón de resortes pocket, para quién conviene y qué mirar antes de comprar uno de 2 plazas: medida, altura y firmeza.',
    descripcion: 'Qué tiene de bueno un colchón de resortes pocket para dormir de a dos y qué mirar al comprar uno de 2 plazas.',
    pregunta: '¿Conviene un colchón de resortes pocket para 2 plazas?',
    respuestaCorta:
      'Sí, si duermen dos: los resortes pocket van enfundados uno por uno y trabajan por separado, así que no sentís cuando el otro se mueve. Mirá la medida (140 x 190 es la más común), la altura (20 cm o más) y la firmeza según cómo dormís.',
    tabla: {
      titulo: 'Colchones de 2 plazas con resortes pocket',
      columnas: ['Modelo', 'Medida', 'Formato'],
      filas: [
        ['Fika pocket', '140 x 190, 20 cm', 'En caja, resortes y espuma'],
        ['Golden Rest pocket', '140 x 190', 'En caja'],
        ['Nordwald Core', '140 x 190', 'Resortes pocket'],
        ['Viggo Cuarzo', '140 x 190', 'Resortes pocket'],
      ],
    },
    secciones: [
      {
        h: 'Colchones en caja: Fika y Golden Rest',
        p: ['Llegan enrollados en una caja, así que suben por cualquier escalera o ascensor. Después de abrirlos necesitan unas horas para tomar la forma.'],
        link: { href: ficha('colchon-2-plazas-resortes-pocket-140x190-fika-20cm-mla63646365'), texto: 'Ver el Fika 2 plazas' },
      },
      {
        h: 'Nordwald Core y Viggo Cuarzo',
        p: ['Dos opciones de resortes pocket en la medida estándar de 140 x 190 para renovar el colchón de la pareja.'],
        link: { href: '/categoria/colchones', texto: 'Ver colchones' },
      },
    ],
    faq: [
      { q: '¿Qué diferencia hay entre resortes comunes y pocket?', a: 'Los resortes comunes (bonnell) están unidos entre sí y se mueve todo el colchón. Los pocket van enfundados por separado y solo se hunden donde hay peso.' },
      { q: '¿Hay que darlo vuelta?', a: 'La mayoría tiene una sola cara para dormir. Conviene rotarlo de pies a cabeza cada tres a seis meses para que se gaste parejo.' },
      { q: '¿Qué medida es un 2 plazas?', a: 'La más común es 140 x 190 cm, aunque algunas marcas llaman 2 plazas a 130 x 190. Medí la cama o el sommier antes de comprar.' },
      { q: '¿Sirve sobre cualquier base?', a: 'Sobre sommier o cama de tablas firmes y sin espacios grandes entre ellas. Lo importante es que la base sea plana.' },
    ],
    enlaces: [CAT.colchones, G.aires, G.bici, { href: '/guias/que-colchon-comprar-firmeza-y-material', texto: 'Qué colchón comprar' }, { href: '/guias/sommier-o-colchon-cual-conviene', texto: 'Sommier o colchón' }],
    cta: { href: '/categoria/colchones', titulo: 'Colchones de 2 plazas con el precio de hoy', boton: 'Ver colchones 🛏️' },
  },
  {
    slug: 'bicicletas-y-monopatines-para-regalar',
    titulo: 'Bicicleta rodado 29 o monopatín eléctrico: qué regalar',
    seoTitulo: 'Bicicleta rodado 29 o monopatín eléctrico: qué regalar',
    seoDescripcion: 'Bicicleta MTB rodado 29 o monopatín eléctrico para regalar en Navidad: diferencias, talle de cuadro según la altura y qué mirar antes de comprar.',
    descripcion: 'Qué conviene regalar para moverse y hacer deporte: una mountain bike rodado 29 o un monopatín eléctrico, y cómo elegir el talle.',
    pregunta: '¿Qué conviene regalar: bicicleta rodado 29 o monopatín eléctrico?',
    respuestaCorta:
      'Bicicleta si la persona quiere hacer ejercicio o andar por tierra y ripio; monopatín eléctrico si es para ir al trabajo o la facultad sin transpirar y por asfalto. En la bici, lo más importante es el talle del cuadro según la altura.',
    tabla: {
      titulo: 'Bicis y monopatines',
      columnas: ['Modelo', 'Tipo', 'Lo destacado'],
      filas: [
        ['Mint Roscoe R29', 'MTB rodado 29', 'Aluminio, monoplato de 10 velocidades y freno hidráulico'],
        ['Venzo Loki R29', 'MTB rodado 29', 'Cambios Shimano y frenos a disco'],
        ['Raleigh Mojave 2.0 R29', 'MTB rodado 29', 'Suspensión delantera y frenos a disco'],
        ['Xiaomi Electric Scooter 4', 'Monopatín eléctrico', 'Plegable, para ciudad'],
        ['Segway Ninebot serie F', 'Monopatín eléctrico', 'Ruedas con aire de 10"'],
      ],
    },
    secciones: [
      {
        h: 'Mint Roscoe R29: la de gama más alta de la lista',
        p: ['Monoplato de 10 velocidades, freno hidráulico y suspensión con bloqueo: componentes de una bici para salir al monte en serio.'],
        link: { href: ficha('bicicleta-mint-roscoe-r29-aluminio-monoplato-10-velocidades-ltwoo-mla80167891'), texto: 'Ver la Mint Roscoe R29' },
      },
      {
        h: 'Venzo Loki y Raleigh Mojave: para empezar',
        p: ['Dos marcas conocidas en Argentina, con frenos a disco y suspensión delantera. Sirven para la ciudad y para caminos de tierra el fin de semana.'],
        link: { href: ficha('bicicleta-venzo-loki-2026-rodado-29-shimano-frenos-a-mlau5275447110'), texto: 'Ver la Venzo Loki R29' },
      },
      {
        h: 'Monopatines eléctricos',
        p: ['Xiaomi y Segway son las marcas más conocidas. Se pliegan, entran en el baúl y sirven para trayectos de todos los días por asfalto.'],
        link: { href: buscar('monopatin electrico'), texto: 'Buscar monopatines eléctricos' },
      },
    ],
    faq: [
      { q: '¿Qué diferencia hay entre una bici y un monopatín para todos los días?', a: 'La bici es ejercicio, no depende de batería y anda en tierra o empedrado. El monopatín no cansa y ocupa poco, pero hay que cargarlo y va mejor en asfalto liso.' },
      { q: '¿Qué talle de cuadro necesito?', a: 'Como referencia: S (15-16") de 1,55 a 1,65 m; M (17-18") de 1,65 a 1,78 m; L (19-20") desde 1,78 m.' },
      { q: '¿Cuánta autonomía tiene un monopatín eléctrico?', a: 'Los de ciudad suelen hacer entre 20 y 30 km por carga. Cambia según el peso, las subidas y la velocidad.' },
      { q: '¿Hace falta casco?', a: 'Sí. La ley de tránsito lo exige en bicicleta y muchas ciudades también en monopatín. Sumá luz blanca adelante y roja atrás.' },
    ],
    enlaces: [CAT.bicis, G.colchon, G.notebooks, { href: '/guias/que-bicicleta-comprar', texto: 'Qué bicicleta comprar' }, { href: '/guias/bicicleta-rodado-26-27-5-o-29', texto: 'Rodado 26, 27,5 o 29' }],
    cta: { href: '/categoria/bicicletas', titulo: 'Bicicletas para regalar, con el precio de hoy', boton: 'Ver bicicletas 🚲' },
  },
]

export const FECHAS_GUIAS_BLOGS_0712: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_BLOGS_0712.map(g => [g.slug, { publicada: '2026-12-07', modificada: '2026-12-07' }]),
)
