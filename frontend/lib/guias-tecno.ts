// Guías de tecnología de cola larga (celulares, notebooks y smart TV) con
// intención de compra: "mejor celular para adultos mayores", "notebook para la
// facultad", "smart TV para PS5"... Cada una muestra los equipos reales de hoy
// que cumplen su criterio (lib/guias-equipos.ts, sale del comparador) con su
// link de Mercado Libre, y enlaza a los duelos /vs, a los presupuestos /mejor y
// al comparador.
//
// Solo criterios generales y verificables: nada de specs de un modelo que no
// diga su publicación, nada de precios fijos en el texto (los precios están en
// la lista de equipos, que se arma con los de hoy).
import type { Guia } from './guias'

export const GUIAS_TECNO: Guia[] = [
  {
    slug: 'mejor-celular-para-adultos-mayores',
    titulo: 'Mejor celular para adultos mayores: cuáles convienen hoy',
    descripcion:
      'Qué celular comprarle a una persona mayor: pantalla, batería, 128 GB, modo fácil y si conviene uno con teclas. Con precios de hoy en Mercado Libre.',
    pregunta: '¿Cuál es el mejor celular para un adulto mayor?',
    respuestaCorta:
      'Para una persona mayor que usa WhatsApp, fotos y videollamadas conviene un smartphone simple de marca conocida (un Motorola Moto G o un Samsung Galaxy A de entrada) con pantalla grande, 128 GB de memoria y batería que aguante el día: no hace falta gama alta. Si solo va a llamar y mandar mensajes de texto, un celular con tapa y teclas grandes es más fácil de usar y casi no se descarga.',
    secciones: [
      {
        h: 'Qué necesita de verdad un celular para una persona mayor',
        p: [
          'Pantalla grande y nítida: la mayoría de los celulares de entrada actuales ya tiene más de 6,5 pulgadas, así que la diferencia la hace poder agrandar la letra y los íconos sin que se corte el texto.',
          'Batería: que llegue a la noche aunque se olvide de cargarlo. Los Moto G y Galaxy A de entrada traen baterías grandes; confirmá los mAh en la ficha de la publicación.',
          'Memoria: 128 GB. Con 64 GB el celular se llena rápido con las fotos y los audios de WhatsApp de la familia, y cuando no hay espacio las apps empiezan a fallar. Es el error más común al regalar un celular barato.',
          'Sonido y señal: un buen volumen en llamadas importa más que la cámara. Una marca conocida suele tener mejor recepción y repuestos.',
        ],
      },
      {
        h: 'Cómo dejarlo fácil de usar',
        p: [
          'Samsung trae un "Modo fácil" que agranda todo y simplifica la pantalla de inicio; en Motorola y Xiaomi se logra lo mismo desde Accesibilidad (tamaño de letra y de pantalla).',
          'Dejá en la pantalla de inicio solo lo que usa: Teléfono, WhatsApp, Cámara y Fotos. Cargá los contactos con foto y activá la función de emergencia (SOS) de Android con un número de la familia.',
          'Si está lejos, una app de asistencia remota o la ubicación compartida de Google te permite ayudarlo sin estar al lado.',
        ],
      },
      {
        h: 'Smartphone o celular con teclas',
        p: [
          'Un celular con tapa y teclas grandes (como el Nokia 2720 Flip) es ideal para llamadas: se atiende abriendo la tapa, la batería dura días y no hay nada que configurar. La contra es que no está pensado para WhatsApp ni videollamadas.',
          'Si la familia se comunica por WhatsApp, conviene un smartphone simple. Un modelo de entrada de marca conocida rinde mejor que uno "potente" de marca desconocida con números inflados en el título.',
        ],
      },
      {
        h: 'Cuánto gastar',
        p: [
          'Con un Moto G o un Galaxy A de entrada alcanza: la lista de abajo muestra los de hoy con su precio y su precio habitual. Por encima de eso estás pagando cámara o potencia que una persona mayor difícilmente va a aprovechar.',
          'Comprá a un vendedor con factura y garantía oficial: si el celular falla, el trámite lo vas a hacer vos.',
        ],
      },
    ],
    categoria: { slug: 'celulares', nombre: 'celulares' },
    equipos: {
      comparador: 'celulares',
      titulo: 'Celulares simples de marca conocida, con el precio de hoy',
      incluye: /\b(2720 flip|galaxy a07|galaxy a16|galaxy a17|g06|g15|redmi 15c)\b/,
      // La guía pide 128 GB: las versiones de 64 GB quedan afuera (el flip no dice memoria y entra).
      excluye: /\b64 ?gb\b|[+/] ?64\b/,
      hasta: 450_000,
    },
    cta: { href: '/comparador/celulares', titulo: 'Compará los celulares de hoy por precio y memoria', boton: 'Abrir el comparador de celulares' },
    faq: [
      {
        q: '¿Qué celular es más fácil de usar para un adulto mayor?',
        a: 'Para llamar, uno con tapa y teclas grandes. Para WhatsApp y videollamadas, un smartphone de entrada de marca conocida (Motorola Moto G o Samsung Galaxy A) con la letra agrandada y solo las apps que usa en la pantalla de inicio.',
      },
      {
        q: '¿Cuánta memoria necesita el celular de una persona mayor?',
        a: '128 GB. Con 64 GB se llena rápido con las fotos y audios de WhatsApp y empieza a andar lento.',
      },
      {
        q: '¿Samsung o Motorola para una persona mayor?',
        a: 'Los dos sirven. Samsung tiene el Modo fácil, que simplifica la pantalla en un paso; Motorola trae un Android muy limpio, sin apps de más. Elegí por precio y que tenga 128 GB.',
      },
    ],
    enlaces: [
      { href: '/mejor/celular-hasta-300-mil', texto: 'Mejor celular hasta $300 mil' },
      { href: '/vs/moto-g06-vs-samsung-galaxy-a07', texto: 'Moto G06 vs Galaxy A07' },
      { href: '/vs/samsung-galaxy-a07-vs-galaxy-a16', texto: 'Galaxy A07 vs Galaxy A16' },
      { href: '/guias/cuantos-gb-necesito-celular', texto: 'Cuántos GB necesito en el celular' },
      { href: '/comparador/celulares', texto: 'Comparador de celulares' },
    ],
  },
  {
    slug: 'celular-con-mejor-bateria',
    titulo: 'Celular con mejor batería: qué mirar además de los mAh',
    descripcion:
      'Cómo elegir un celular con batería que dure: mAh, procesador, pantalla de 120 Hz y carga rápida. Con los modelos de hoy su precio habitual.',
    pregunta: '¿Qué celular tiene mejor batería?',
    respuestaCorta:
      'La duración depende de tres cosas: la capacidad (hoy 5000 mAh es lo normal y más de 6000 mAh es mucho), un procesador eficiente y la pantalla. Los Motorola Moto G y los Xiaomi Redmi de entrada suelen ser los que más duran por su precio porque combinan baterías grandes con pantallas y procesadores que consumen poco. Más mAh no sirve si el celular tiene un procesador viejo o una pantalla que consume mucho.',
    secciones: [
      {
        h: 'Los mAh: el número que más se mira (y no alcanza)',
        p: [
          'La capacidad de la batería se mide en miliamperios hora (mAh). En 2026 casi todos los celulares de gama de entrada y media traen 5000 mAh o más; algunos llegan a 6000 o 7000 mAh.',
          'Entre dos celulares parecidos, más mAh es más autonomía. Pero un celular de 6000 mAh con un procesador ineficiente puede durar lo mismo que uno de 5000 mAh bien optimizado.',
        ],
      },
      {
        h: 'Lo que más gasta: pantalla y procesador',
        p: [
          'La pantalla es lo que más consume. Las de 120 Hz se ven más fluidas pero gastan más; casi todas permiten bajarlas a 60 Hz si querés estirar la batería.',
          'Los procesadores nuevos de fabricación más fina consumen menos haciendo lo mismo. Por eso un modelo nuevo de gama media suele durar más que un gama alta de hace varios años.',
          'El 5G, el GPS y el brillo al máximo también gastan: si estás en una zona con señal floja, el celular busca red todo el tiempo y la batería cae rápido.',
        ],
      },
      {
        h: 'Carga rápida: tan importante como la duración',
        p: [
          'La potencia de carga se mide en watts (W). Con 30 W o más, media hora de carga te da buena parte del día. Revisá si el cargador viene en la caja: muchas marcas ya no lo incluyen y el celular solo carga rápido con uno compatible.',
        ],
      },
      {
        h: 'Cómo hacer que dure más (el celular y la batería)',
        p: [
          'Evitá dejarlo al sol o cargándolo debajo de la almohada: el calor es lo que más desgasta la batería.',
          'Si tu celular tiene la opción de limitar la carga al 80 % o "carga optimizada", activala: alarga la vida útil de la batería.',
          'Cuando compres, mirá en la ficha los mAh y la potencia de carga, no solo el título. En la lista de abajo están los que hoy tienen mejor relación entre batería y precio, con su precio habitual de cada uno.',
        ],
      },
    ],
    categoria: { slug: 'celulares', nombre: 'celulares' },
    equipos: {
      comparador: 'celulares',
      titulo: 'Moto G y Redmi de batería grande, con el precio de hoy',
      incluye: /mah\b|\b(moto|motorola) ?g(06|15|17|47)\b|redmi 15c/,
      hasta: 600_000,
    },
    cta: { href: '/comparador/celulares', titulo: 'Compará los celulares de hoy por precio, memoria y 5G', boton: 'Abrir el comparador de celulares' },
    faq: [
      {
        q: '¿Cuántos mAh tiene que tener un celular con buena batería?',
        a: '5000 mAh es lo normal en 2026 y alcanza para un día de uso intenso. Más de 6000 mAh es mucha batería. Pero la duración también depende del procesador y de la pantalla.',
      },
      {
        q: '¿La pantalla de 120 Hz gasta más batería?',
        a: 'Sí, un poco más que una de 60 Hz. La mayoría de los celulares deja bajarla a 60 Hz desde los ajustes de pantalla.',
      },
      {
        q: '¿Qué marcas de celular duran más con una carga?',
        a: 'Por precio, los Motorola Moto G y los Xiaomi Redmi suelen ser los que más rinden porque combinan baterías grandes con pantallas y procesadores que consumen poco. Confirmá los mAh en la ficha de cada modelo.',
      },
    ],
    enlaces: [
      { href: '/vs/moto-g15-vs-moto-g17', texto: 'Moto G15 vs Moto G17' },
      { href: '/vs/xiaomi-redmi-15c-vs-moto-g15', texto: 'Redmi 15C vs Moto G15' },
      { href: '/vs/moto-g17-vs-moto-g47', texto: 'Moto G17 vs Moto G47' },
      { href: '/mejor/celular-hasta-400-mil', texto: 'Mejor celular hasta $400 mil' },
      { href: '/guias/que-motorola-comprar-moto-g-o-edge', texto: 'Qué Motorola comprar' },
    ],
  },
  {
    slug: 'primer-celular-para-chicos',
    titulo: 'Primer celular para tu hijo: cuál elegir y cómo configurarlo',
    descripcion:
      'Qué celular comprarle a tu hijo como primer celular: presupuesto, 128 GB, funda y control parental con Family Link. Con precios de hoy en Mercado Libre.',
    pregunta: '¿Qué celular conviene comprarle a un chico como primer celular?',
    respuestaCorta:
      'Para un primer celular conviene un Android de entrada de marca conocida (Motorola Moto G, Samsung Galaxy A o Xiaomi Redmi) con 128 GB de memoria, una buena funda y vidrio templado. Con Android podés usar Google Family Link, gratis, para controlar el tiempo de pantalla, aprobar las apps que descarga y ver dónde está. No tiene sentido un gama alta: se cae, se rompe y se pierde.',
    secciones: [
      {
        h: 'Cuánto gastar en el primer celular',
        p: [
          'Un primer celular tiene que ser barato de reponer. Los Moto G, Galaxy A y Redmi de entrada hacen todo lo que necesita un chico: WhatsApp, fotos, música, videos y juegos livianos.',
          'Pedí 128 GB de memoria: los juegos y los videos llenan 64 GB en pocas semanas y el celular empieza a andar lento. Es mejor resignar cámara que memoria.',
        ],
      },
      {
        h: 'Antes de dárselo: reglas claras',
        p: [
          'Acordá las reglas antes de entregarle el celular: en qué horarios se usa, dónde queda a la noche (mejor fuera del cuarto) y qué apps puede tener. Es más fácil empezar con reglas que ponerlas después.',
          'Muchas apps tienen edad mínima: WhatsApp, Instagram y TikTok piden 13 años. Si es más chico, alcanza con llamadas y mensajes con la familia desde Family Link.',
          'Hablá con tu hijo de lo básico de seguridad: no compartir la ubicación ni fotos con desconocidos, no aceptar contactos que no conoce en persona y contarte si algo lo incomoda.',
        ],
      },
      {
        h: 'Control parental: Google Family Link',
        p: [
          'Family Link es la herramienta gratuita de Google para administrar la cuenta de un menor: limitar horas de uso, bloquear el celular a la hora de dormir, aprobar cada app que quiera instalar y ver la ubicación.',
          'Se configura desde tu propio celular al crear la cuenta de Google del chico. Hacelo antes de dárselo: es mucho más fácil que agregarlo después. Cuando cumple 13 años, Google le da la opción de administrar su propia cuenta: conviene charlarlo antes de que llegue ese momento.',
          'En YouTube conviene activar la experiencia supervisada, y en WhatsApp revisar quién puede agregarlo a grupos (Ajustes, Privacidad, Grupos).',
        ],
      },
      {
        h: 'Lo que suma (y lo que no)',
        p: [
          'Suma: funda con bordes altos, vidrio templado y, si lo lleva al colegio, que la batería aguante todo el día.',
          'No suma: 5G, cámaras de muchos megapíxeles o "24 GB de RAM" de marcas desconocidas (suelen contar memoria virtual). Un modelo de entrada de marca conocida tiene mejores actualizaciones de seguridad.',
        ],
      },
    ],
    categoria: { slug: 'celulares', nombre: 'celulares' },
    equipos: {
      comparador: 'celulares',
      titulo: 'Celulares de entrada con 128 GB, con el precio de hoy',
      incluye: /\b(galaxy a07|galaxy a16|g06|g15|g24|g04s|redmi 15c)\b/,
      minimos: { memoria: 128 },
      hasta: 400_000,
    },
    cta: { href: '/comparador/celulares', titulo: 'Compará los celulares de hoy por precio y memoria', boton: 'Abrir el comparador de celulares' },
    faq: [
      {
        q: '¿A qué edad darle el primer celular a un chico?',
        a: 'No hay una edad fija: depende de la autonomía del chico (si viaja solo, si va y vuelve del colegio). Sea cuando sea, conviene empezar con un celular barato y Family Link configurado desde el primer día.',
      },
      {
        q: '¿Desde qué edad se puede usar WhatsApp?',
        a: 'WhatsApp pide tener al menos 13 años, igual que Instagram y TikTok. Antes de esa edad, el celular sirve para llamadas y mensajes con la familia, con Family Link configurado.',
      },
      {
        q: '¿Family Link es gratis?',
        a: 'Sí. Es de Google, funciona en celulares Android y se administra desde la app Family Link en el celular del padre o la madre.',
      },
      {
        q: '¿Cuánta memoria necesita el celular de un chico?',
        a: '128 GB. Los juegos y videos llenan rápido los 64 GB y el celular empieza a fallar.',
      },
    ],
    enlaces: [
      { href: '/mejor/celular-hasta-300-mil', texto: 'Mejor celular hasta $300 mil' },
      { href: '/vs/moto-g06-vs-moto-g15', texto: 'Moto G06 vs Moto G15' },
      { href: '/vs/samsung-galaxy-a07-vs-galaxy-a16', texto: 'Galaxy A07 vs Galaxy A16' },
      { href: '/guias/cuantos-gb-necesito-celular', texto: 'Cuántos GB necesito en el celular' },
      { href: '/comparador/celulares', texto: 'Comparador de celulares' },
    ],
  },
  {
    slug: 'conviene-celular-5g-en-argentina',
    titulo: '¿Conviene comprar un celular 5G en Argentina?',
    descripcion:
      '¿Vale la pena pagar más por 5G en Argentina? Cobertura real, para quién conviene y cuándo alcanza el 4G. Con los celulares 5G y su precio de hoy en Mercado Libre.',
    pregunta: '¿Vale la pena un celular 5G en Argentina?',
    respuestaCorta:
      'Conviene si vivís en una ciudad grande con cobertura 5G de tu compañía y pensás usar el celular varios años: la red va a seguir creciendo y el 5G suele venir junto con mejores procesadores. Si vivís en una zona sin 5G o usás el celular para WhatsApp y redes, un buen 4G alcanza y ahorrás plata. No pagues de más solo por la sigla.',
    secciones: [
      {
        h: 'Cómo está el 5G en Argentina',
        p: [
          'Las tres compañías (Personal, Claro y Movistar) ya ofrecen 5G en las ciudades grandes y la cobertura se va ampliando, pero en buena parte del país el celular sigue usando 4G.',
          'Antes de pagar por 5G, revisá el mapa de cobertura de tu compañía para tu casa y tu trabajo, y si tu plan lo incluye.',
        ],
      },
      {
        h: 'Para quién conviene',
        p: [
          'Conviene si mirás video o jugás en línea en la calle, si compartís internet a la notebook o si cambiás de celular cada 3 o 4 años: lo que compres hoy va a estar en uso cuando el 5G llegue a más lugares.',
          'Alcanza con 4G si usás el celular para WhatsApp, redes y música, o si vivís donde no hay 5G. Con la diferencia de precio podés subir de memoria, que se nota todos los días.',
        ],
        link: { href: '#equipos', texto: 'Ver los celulares 5G con precio de hoy' },
      },
      {
        h: 'Qué mirar en un celular 5G',
        p: [
          'En gama media, el 5G suele venir con mejor procesador y pantalla, y eso es lo que más vas a notar. Compará siempre a igual memoria (128 o 256 GB).',
          'El 5G consume algo más de batería, sobre todo con señal débil: si no lo necesitás en algún momento, se puede desactivar desde los ajustes de red.',
          'La lista de abajo muestra los celulares que hoy dicen 5G en su publicación, de marcas conocidas, con su precio y su precio habitual.',
        ],
      },
    ],
    categoria: { slug: 'celulares', nombre: 'celulares' },
    equipos: {
      comparador: 'celulares',
      titulo: 'Celulares 5G de marca conocida, con el precio de hoy',
      minimos: { g5: 1 },
    },
    cta: { href: '/comparador/celulares', titulo: 'Filtrá los celulares con 5G en el comparador', boton: 'Abrir el comparador de celulares' },
    faq: [
      {
        q: '¿Funciona el 5G en Argentina?',
        a: 'Sí, Personal, Claro y Movistar tienen 5G en las ciudades grandes, y la cobertura se sigue ampliando. En el resto del país el celular usa 4G.',
      },
      {
        q: '¿Un celular 5G funciona donde no hay 5G?',
        a: 'Sí. Usa 4G automáticamente cuando no hay 5G, como cualquier otro celular.',
      },
      {
        q: '¿El 5G gasta más batería?',
        a: 'Algo más, sobre todo con señal débil. Si no lo necesitás, podés dejar el celular en 4G desde los ajustes de red.',
      },
    ],
    enlaces: [
      { href: '/vs/samsung-galaxy-a37-vs-galaxy-a57', texto: 'Galaxy A37 vs Galaxy A57' },
      { href: '/vs/motorola-edge-70-fusion-vs-samsung-galaxy-a37', texto: 'Edge 70 Fusion vs Galaxy A37' },
      { href: '/vs/samsung-galaxy-a17-vs-galaxy-a27', texto: 'Galaxy A17 vs Galaxy A27' },
      { href: '/mejor/celular-hasta-1-millon', texto: 'Mejor celular hasta $1 millón' },
      { href: '/comparador/celulares', texto: 'Comparador de celulares' },
    ],
  },
  {
    slug: 'celular-con-mejor-camara',
    titulo: 'Celular con mejor cámara: qué mirar (no son los megapíxeles)',
    descripcion:
      'Cómo elegir un celular para buenas fotos y videos: sensor, estabilización óptica, zoom y video 4K. Con los gama alta de hoy en Mercado Libre Argentina.',
    pregunta: '¿Qué celular tiene la mejor cámara?',
    respuestaCorta:
      'Las mejores cámaras están en la gama alta: los iPhone Pro, los Samsung Galaxy S Ultra y los Motorola Edge Pro. Lo que las hace mejores no son los megapíxeles sino el tamaño del sensor, la estabilización óptica (OIS), el zoom óptico y el procesamiento de la imagen. Si te importa el zoom, los Galaxy Ultra; si grabás mucho video, los iPhone Pro son la referencia.',
    secciones: [
      {
        h: 'Por qué los megapíxeles no dicen casi nada',
        p: [
          'Un celular de entrada puede anunciar 50 MP y sacar peores fotos que uno de 12 MP de gama alta. Lo que define la calidad es el sensor (más grande capta más luz), la lente y el procesamiento.',
          'Los megapíxeles altos sirven para recortar una foto sin perder tanto detalle, no para que la foto sea mejor de noche.',
        ],
      },
      {
        h: 'Lo que sí marca la diferencia',
        p: [
          'Estabilización óptica (OIS): evita fotos movidas de noche y videos temblorosos. Es lo primero que conviene buscar.',
          'Zoom óptico (teleobjetivo): una cámara aparte para acercar sin perder calidad. El zoom "digital" es solo recortar la foto.',
          'Video: 4K a 60 cuadros por segundo y buena estabilización. Si grabás para redes, es tan importante como la foto.',
          'Gran angular: suma para paisajes y espacios chicos, pero en muchos celulares es la cámara más floja.',
        ],
      },
      {
        h: 'Cuál elegir según lo que fotografiás',
        p: [
          'Zoom y fotos de lejos (recitales, partidos, viajes): los Samsung Galaxy S Ultra, que combinan sensor de muchos megapíxeles con teleobjetivos. El S25 Ultra, por ejemplo, combina una cámara principal de 200 MP con dos teleobjetivos (3x y 5x).',
          'Video y redes: los iPhone Pro. Graban video muy estable y con buen color sin tocar nada.',
          'Si el presupuesto no llega, el modelo Ultra o Pro del año anterior suele bajar bastante y sigue teniendo mejor cámara que un gama media nuevo. Mirá el duelo entre el Galaxy S24 Ultra y el S25 Ultra para ver cuánto ahorrás hoy.',
        ],
      },
    ],
    categoria: { slug: 'celulares', nombre: 'celulares' },
    equipos: {
      comparador: 'celulares',
      titulo: 'Gama alta con las mejores cámaras, con el precio de hoy',
      incluye: /iphone 17 pro|galaxy s2[456] ultra|galaxy s26\b(?! ?(fe|\+|plus|edge)\b)|edge 60 pro|pixel/,
    },
    cta: { href: '/comparador/celulares', titulo: 'Compará los gama alta de hoy lado a lado', boton: 'Abrir el comparador de celulares' },
    faq: [
      {
        q: '¿Más megapíxeles es mejor cámara?',
        a: 'No necesariamente. Importa más el tamaño del sensor, la estabilización óptica y el procesamiento. Un gama alta de 12 o 48 MP suele sacar mejores fotos que un gama de entrada de 50 MP.',
      },
      {
        q: '¿iPhone o Samsung para sacar fotos?',
        a: 'Los dos tienen cámaras excelentes en su gama alta. Los Galaxy S Ultra se destacan por el zoom; los iPhone Pro, por el video. Elegí según qué fotografiás más.',
      },
      {
        q: '¿Qué es la estabilización óptica (OIS)?',
        a: 'Un mecanismo que mueve el sensor o la lente para compensar el temblor de la mano. Da fotos nítidas con poca luz y videos más estables.',
      },
    ],
    enlaces: [
      { href: '/vs/samsung-galaxy-s24-ultra-vs-galaxy-s25-ultra', texto: 'Galaxy S24 Ultra vs S25 Ultra' },
      { href: '/vs/samsung-galaxy-s25-ultra-vs-iphone-17-pro', texto: 'Galaxy S25 Ultra vs iPhone 17 Pro' },
      { href: '/vs/iphone-17-pro-vs-iphone-17-pro-max', texto: 'iPhone 17 Pro vs 17 Pro Max' },
      { href: '/guias/que-celular-gama-alta-comprar', texto: 'Qué celular gama alta comprar' },
      { href: '/comparador/celulares', texto: 'Comparador de celulares' },
    ],
  },
  {
    slug: 'iphone-o-samsung-cual-conviene-argentina',
    seoTitulo: '¿Qué es mejor, iPhone o Samsung? Cuál conviene en 2027',
    seoDescripcion:
      'Por precio gana Samsung; por reventa y duración, iPhone. Compará actualizaciones, service y ecosistema antes de elegir en Argentina.',
    titulo: 'iPhone o Samsung: cuál conviene comprar en Argentina',
    descripcion:
      'iPhone o Samsung Galaxy en Argentina: precio, años de actualizaciones, reventa, service y ecosistema. Con los precios de hoy y duelos modelo a modelo.',
    pregunta: '¿Conviene más un iPhone o un Samsung en Argentina?',
    respuestaCorta:
      'Por plata, Samsung: a igual gama, un Galaxy S suele costar bastante menos que un iPhone en Argentina y además tenés Galaxy A para todos los presupuestos. Por reventa y por cuánto tiempo dura, el iPhone: se revende mejor y recibe actualizaciones por muchos años. Si ya usás Mac, iPad o Apple Watch, iPhone; si querés elegir cargador, personalizar y gastar menos, Samsung.',
    secciones: [
      {
        h: 'Precio: la diferencia más grande en Argentina',
        p: [
          'En Argentina el iPhone suele costar más que un Samsung de su misma gama. Un Galaxy S del año pasado (o un FE) suele estar bastante por debajo de un iPhone nuevo. La lista de abajo muestra los de hoy, y los duelos comparan modelo a modelo a igual memoria.',
          'Samsung tiene además toda la línea Galaxy A, desde entrada hasta gama media alta. Apple solo vende gama alta: el iPhone más barato sigue siendo un celular caro.',
        ],
      },
      {
        h: 'Actualizaciones y vida útil',
        p: [
          'Apple da actualizaciones de iOS durante muchos años a cada iPhone. Samsung también estiró su soporte: los Galaxy S recientes tienen la promesa de hasta siete años de actualizaciones de Android.',
          'En la práctica, un gama alta de cualquiera de las dos marcas te dura cuatro o cinco años si cuidás la batería. Los Galaxy A tienen menos años de soporte que los S.',
        ],
      },
      {
        h: 'Reventa y service',
        p: [
          'El iPhone se revende mejor: un usado de dos años vale proporcionalmente más que un Samsung de la misma edad. Si cambiás seguido de celular, eso compensa parte de la diferencia de precio.',
          'Apple no tiene tiendas propias en Argentina: se vende por distribuidores autorizados y el service se hace en servicios técnicos autorizados. Samsung tiene una red de servicio técnico oficial más amplia. Comprá siempre con factura y garantía oficial.',
        ],
      },
      {
        h: 'Ecosistema y uso diario',
        p: [
          'Si tenés Mac, iPad o Apple Watch, el iPhone se integra mejor (AirDrop, copiar y pegar entre equipos, mensajes). Con una PC con Windows o un reloj Android, Samsung se acopla mejor.',
          'Android deja personalizar más y usar cualquier cargador o accesorio USB-C; iOS es más cerrado pero más simple. Los dos tienen cámaras de primer nivel en la gama alta.',
        ],
      },
    ],
    categoria: { slug: 'celulares', nombre: 'celulares' },
    equipos: {
      comparador: 'celulares',
      titulo: 'iPhone y Samsung Galaxy S, con el precio de hoy',
      incluye: /\biphone\b|galaxy s2[456]/,
      max: 8,
    },
    cta: { href: '/comparador/celulares', titulo: 'Poné un iPhone y un Galaxy lado a lado', boton: 'Abrir el comparador de celulares' },
    faq: [
      {
        q: '¿Por qué el iPhone es más caro en Argentina?',
        a: 'Se vende importado por distribuidores autorizados y Apple solo hace gama alta. Por eso, a igual gama, un Samsung Galaxy S suele salir menos.',
      },
      {
        q: '¿Qué dura más, un iPhone o un Samsung?',
        a: 'Un gama alta de cualquiera de las dos dura cuatro o cinco años. El iPhone tiene muchos años de actualizaciones y los Galaxy S recientes prometen hasta siete años de Android.',
      },
      {
        q: '¿Conviene un iPhone del año pasado o un Samsung nuevo?',
        a: 'Depende de la diferencia de precio de hoy. En el duelo iPhone 16 vs Galaxy S26 ves cuánto cuesta cada uno en Mercado Libre y su precio habitual.',
      },
    ],
    enlaces: [
      { href: '/vs/samsung-galaxy-s26-vs-iphone-17', texto: 'Galaxy S26 vs iPhone 17' },
      { href: '/vs/iphone-16-vs-samsung-galaxy-s26', texto: 'iPhone 16 vs Galaxy S26' },
      { href: '/vs/samsung-galaxy-s25-ultra-vs-iphone-17-pro', texto: 'Galaxy S25 Ultra vs iPhone 17 Pro' },
      { href: '/vs/samsung-galaxy-s26-fe-vs-iphone-16', texto: 'Galaxy S26 FE vs iPhone 16' },
      { href: '/guias/que-iphone-comprar', texto: 'Qué iPhone comprar' },
      { href: '/guias/que-samsung-galaxy-comprar', texto: 'Qué Samsung Galaxy comprar' },
    ],
  },
  {
    slug: 'mejor-celular-para-jugar',
    titulo: 'Mejor celular para jugar: Free Fire, COD y Genshin',
    descripcion:
      'Qué celular comprar para jugar: procesador, RAM real, pantalla de 120 Hz, batería y temperatura. Con los modelos de hoy su precio habitual.',
    seoTitulo: 'Mejor celular para jugar en 2027: Free Fire, COD y Genshin',
    seoDescripcion:
      'Cuánta RAM, qué procesador y qué pantalla necesitás para Free Fire, COD o Genshin. Modelos baratos y de gama alta para comparar antes de comprar.',
    pregunta: '¿Qué celular conviene para jugar?',
    respuestaCorta:
      'Para jugar fluido conviene un gama media alta con buen procesador, 8 GB de RAM real, pantalla de 120 Hz o más y 256 GB de memoria: el Motorola Edge Fusion, el Poco X de Xiaomi o los Galaxy A37 y A57 de Samsung. Para Free Fire alcanza con un gama media común; para Genshin Impact o COD con gráficos altos, cuanto mejor el procesador, mejor. Desconfiá de los "24 GB de RAM" en el título: suele ser memoria virtual.',
    secciones: [
      {
        h: 'Procesador: lo que más pesa',
        p: [
          'El procesador (con su chip gráfico) define cuántos cuadros por segundo da el juego y con qué gráficos. Es lo único que no se puede compensar después.',
          'Juegos livianos como Free Fire o Brawl Stars corren bien en casi cualquier celular actual. Para Genshin Impact, Call of Duty Mobile o EA FC con gráficos altos conviene la gama media alta o la gama alta.',
        ],
      },
      {
        h: 'RAM real y memoria',
        p: [
          '8 GB de RAM real alcanzan para jugar y tener WhatsApp abierto. Muchos títulos anuncian "16 GB" o "24 GB" sumando la RAM virtual (que usa parte de la memoria interna): no es lo mismo y no hace al juego más fluido.',
          'Memoria: 256 GB. Los juegos grandes pesan varios GB cada uno y se actualizan seguido.',
        ],
      },
      {
        h: 'Pantalla, batería y temperatura',
        p: [
          'Una pantalla de 120 o 144 Hz muestra más cuadros por segundo y se siente más fluida, siempre que el juego y el procesador lleguen. AMOLED da mejores negros y colores.',
          'Jugar gasta mucha batería: 5000 mAh y carga rápida son lo mínimo. Y después de un rato largo el celular se calienta y baja el rendimiento; los modelos pensados para juegos lo manejan mejor.',
        ],
      },
    ],
    categoria: { slug: 'celulares', nombre: 'celulares' },
    equipos: {
      comparador: 'celulares',
      titulo: 'Celulares para jugar, con el precio de hoy',
      incluye: /gt 30|poco x|edge 60 fusion|edge 70|galaxy a57|galaxy a37|1[24]4 ?hz/,
    },
    cta: { href: '/gamer', titulo: 'Ofertas gamer de hoy, verificadas', boton: 'Ver ofertas gamer 🎮' },
    faq: [
      {
        q: '¿Cuánta RAM necesita un celular para jugar?',
        a: '8 GB de RAM real. Los números más grandes que aparecen en algunos títulos suelen sumar RAM virtual, que no mejora el rendimiento en juegos.',
      },
      {
        q: '¿Qué celular necesito para Free Fire?',
        a: 'Free Fire corre bien en casi cualquier celular actual de gama media. Para jugarlo con 90 o 120 cuadros por segundo conviene una pantalla de más de 60 Hz y un procesador de gama media alta.',
      },
      {
        q: '¿Vale la pena una pantalla de 144 Hz?',
        a: 'Se nota en juegos competitivos que soportan esa tasa. Para la mayoría, 120 Hz ya es un salto grande frente a 60 Hz.',
      },
    ],
    enlaces: [
      { href: '/vs/xiaomi-poco-x8-pro-vs-samsung-galaxy-a57', texto: 'Poco X8 Pro vs Galaxy A57' },
      { href: '/vs/infinix-gt-30-pro-vs-xiaomi-poco-x8-pro', texto: 'Infinix GT 30 Pro vs Poco X8 Pro' },
      { href: '/vs/motorola-edge-60-fusion-vs-edge-70-fusion', texto: 'Edge 60 Fusion vs Edge 70 Fusion' },
      { href: '/mejor/celular-hasta-1-millon', texto: 'Mejor celular hasta $1 millón' },
      { href: '/comparador/celulares', texto: 'Comparador de celulares' },
    ],
  },
  {
    slug: 'notebook-para-la-facultad',
    titulo: 'Notebook para la facultad: qué comprar según tu carrera',
    descripcion:
      'Qué notebook comprar para la facultad según tu carrera: procesador, RAM, SSD, peso y batería. Con las de hoy en Mercado Libre y su precio habitual.',
    pregunta: '¿Qué notebook comprar para la facultad?',
    respuestaCorta:
      'Para la mayoría de las carreras alcanza una notebook con Intel Core i3 o AMD Ryzen 3 (mejor i5 o Ryzen 5), 8 GB de RAM y disco SSD de 256 GB o más. Si estudiás ingeniería, arquitectura o sistemas, apuntá a Ryzen 5 o i5 con 16 GB de RAM y 512 GB. Evitá las de Celeron con memoria eMMC: arrancan bien y al año se vuelven lentas.',
    secciones: [
      {
        h: 'Lo mínimo para estudiar',
        p: [
          'Procesador: Intel Core i3 o AMD Ryzen 3 como piso; con i5 o Ryzen 5 la notebook te acompaña toda la carrera.',
          'RAM: 8 GB. Con 4 GB, el navegador con varias pestañas, el Meet y un Word ya la traban.',
          'Disco: SSD, nunca disco mecánico ni eMMC. Un SSD de 256 GB alcanza si guardás todo en la nube; 512 GB es más cómodo.',
        ],
      },
      {
        h: 'Según tu carrera',
        p: [
          'Derecho, económicas, sociales, letras, psicología: navegador, Word, Excel, PDF y videollamadas. Con la configuración mínima andás bien; priorizá peso y batería.',
          'Ingeniería, sistemas, arquitectura: programas más pesados (AutoCAD, MATLAB, entornos de programación). Ryzen 5 o i5, 16 GB de RAM y 512 GB de SSD. Si usás modelado 3D o render, mirá la guía de notebook para editar video y diseño.',
          'Diseño gráfico, multimedia, cine: necesitás más potencia y buena pantalla; también está en la guía de video y diseño.',
        ],
      },
      {
        h: 'Peso, batería y pantalla',
        p: [
          'Si la llevás todos los días, una de 14 pulgadas pesa menos y entra en cualquier mochila. Las de 15,6 pulgadas son más cómodas para estar muchas horas y suelen traer teclado numérico (útil en Excel).',
          'Pedí pantalla Full HD (1920 x 1080). Las de 1366 x 768 se ven borrosas y entra menos en pantalla.',
          'Fijate que venga con Windows original o, si sabés usarlo, con Linux; una notebook "sin sistema" te obliga a comprar la licencia aparte.',
        ],
      },
    ],
    categoria: { slug: 'notebooks', nombre: 'notebooks' },
    equipos: {
      comparador: 'notebooks',
      titulo: 'Notebooks para estudiar (i3/Ryzen 3 o mejor, 8 GB, SSD), con el precio de hoy',
      minimos: { cpu: 2, ram: 8, disco: 256 },
      hasta: 1_500_000,
    },
    cta: { href: '/comparador/notebooks', titulo: 'Filtrá notebooks por procesador, RAM y disco', boton: 'Abrir el comparador de notebooks' },
    faq: [
      {
        q: '¿Cuánta RAM necesita una notebook para la facultad?',
        a: '8 GB como mínimo. Si estudiás ingeniería, sistemas o arquitectura, 16 GB.',
      },
      {
        q: '¿Sirve una notebook con Celeron para estudiar?',
        a: 'Para tareas muy básicas sí, pero se queda corta rápido, sobre todo si tiene memoria eMMC. Conviene estirarse a un i3 o Ryzen 3 con SSD.',
      },
      {
        q: '¿14 o 15,6 pulgadas para la facultad?',
        a: 'Si la llevás todos los días, 14 pulgadas por peso. Si la usás más en casa o trabajás con planillas, 15,6 pulgadas con teclado numérico.',
      },
    ],
    enlaces: [
      { href: '/mejor/notebook-hasta-1-millon', texto: 'Mejor notebook hasta $1 millón' },
      { href: '/vs/asus-vivobook-15-vs-lenovo-ideapad-slim-3', texto: 'Vivobook 15 vs IdeaPad Slim 3' },
      { href: '/vs/hp-255-g10-vs-acer-aspire-go-15', texto: 'HP 255 G10 vs Acer Aspire Go 15' },
      { href: '/guias/notebook-ryzen-5-o-ryzen-7', texto: 'Ryzen 5 o Ryzen 7: cuál conviene' },
      { href: '/guias/notebook-14-o-15-pulgadas', texto: '¿14 o 15 pulgadas?' },
      { href: '/guias/tablet-o-notebook-cual-conviene', texto: 'Tablet o notebook' },
      { href: '/comparador/notebooks', texto: 'Comparador de notebooks' },
    ],
  },
  {
    slug: 'que-notebook-comprar-para-programar',
    titulo: 'Qué notebook comprar para programar en 2026',
    descripcion:
      'Qué notebook conviene para programar: 16 GB de RAM, SSD de 512 GB, Ryzen 5/7 o Core i5/i7 y buen teclado. Con las de hoy en Mercado Libre Argentina.',
    pregunta: '¿Qué notebook conviene para programar?',
    respuestaCorta:
      'Para programar, lo que más importa es la RAM: 16 GB como mínimo, porque el editor, el navegador con documentación, Docker o un emulador de Android se comen la memoria. Sumale un procesador AMD Ryzen 5 o 7 (o Intel Core i5 o i7), SSD de 512 GB y pantalla Full HD. No hace falta placa de video dedicada, salvo que quieras trabajar con inteligencia artificial o desarrollar juegos.',
    secciones: [
      {
        h: 'RAM: el cuello de botella',
        p: [
          'Un editor como VS Code más un navegador con varias pestañas ya usa varios GB. Si le sumás Docker, una base de datos local o el emulador de Android Studio, 8 GB se quedan cortos enseguida.',
          '16 GB es el punto justo para la mayoría; 32 GB si trabajás con varios contenedores, máquinas virtuales o modelos de IA locales. Revisá si la RAM se puede ampliar: muchas notebooks delgadas la traen soldada.',
        ],
      },
      {
        h: 'Procesador y disco',
        p: [
          'Un Ryzen 5 o 7 de las series U recientes, o un Intel Core i5 o i7, compilan rápido y tienen buena batería. Más núcleos ayudan en compilaciones grandes y en contenedores.',
          'SSD de 512 GB: los proyectos, las dependencias (node_modules) y las imágenes de Docker ocupan más de lo que parece. Que sea NVMe si se puede.',
        ],
      },
      {
        h: 'Pantalla, teclado y sistema',
        p: [
          'Pantalla Full HD como mínimo: vas a pasar horas leyendo código. Un buen teclado (con recorrido cómodo y retroiluminado) se agradece más que cualquier spec.',
          'Windows con WSL te deja usar herramientas de Linux sin salir de Windows; también podés instalar Linux directo. Si vas a desarrollar apps para iPhone, necesitás una Mac.',
          'Para desarrollo de juegos o IA con GPU, mirá una notebook con placa NVIDIA RTX (en la guía de notebook gamer).',
        ],
      },
    ],
    categoria: { slug: 'notebooks', nombre: 'notebooks' },
    equipos: {
      comparador: 'notebooks',
      titulo: 'Notebooks para programar (Ryzen 5/i5 o mejor, 16 GB, 512 GB), con el precio de hoy',
      minimos: { cpu: 3, ram: 16, disco: 512 },
    },
    cta: { href: '/comparador/notebooks', titulo: 'Filtrá notebooks con 16 GB y 512 GB', boton: 'Abrir el comparador de notebooks' },
    faq: [
      {
        q: '¿Cuánta RAM necesito para programar?',
        a: '16 GB para la mayoría de los casos. 32 GB si usás varios contenedores de Docker, máquinas virtuales o modelos de IA locales.',
      },
      {
        q: '¿Necesito placa de video para programar?',
        a: 'No para desarrollo web, móvil o backend. Sí para desarrollo de juegos o para entrenar o correr modelos de IA en la notebook.',
      },
      {
        q: '¿Ryzen o Intel para programar?',
        a: 'Los dos sirven. A igual precio, los Ryzen 5 y 7 suelen dar más núcleos; los Intel Core i5 e i7 recientes rinden parecido. Fijate más en la RAM y el disco.',
      },
    ],
    enlaces: [
      { href: '/mejor/notebook-hasta-1-5-millones', texto: 'Mejor notebook hasta $1,5 millones' },
      { href: '/vs/hp-255-g10-vs-asus-vivobook-15', texto: 'HP 255 G10 vs Vivobook 15' },
      { href: '/vs/hp-255-g10-vs-acer-aspire-go-15', texto: 'HP 255 G10 vs Acer Aspire Go 15' },
      { href: '/guias/notebook-ryzen-5-o-ryzen-7', texto: 'Ryzen 5 o Ryzen 7' },
      { href: '/guias/que-notebook-gamer-comprar', texto: 'Qué notebook gamer comprar' },
      { href: '/comparador/notebooks', texto: 'Comparador de notebooks' },
    ],
  },
  {
    slug: 'notebook-para-editar-video-y-diseno',
    titulo: 'Notebook para editar video y diseño gráfico: qué necesitás',
    descripcion:
      'Notebook para editar video (Premiere, DaVinci) y diseño (Photoshop, 3D): placa de video, RAM, pantalla y disco. Con las de hoy en Mercado Libre.',
    pregunta: '¿Qué notebook conviene para editar video y hacer diseño gráfico?',
    respuestaCorta:
      'Para editar video conviene una notebook con placa de video dedicada (una NVIDIA RTX), 16 GB de RAM o más (32 GB si editás en 4K) y SSD de 1 TB. Para diseño gráfico 2D (Photoshop, Illustrator) pesa más una buena pantalla con colores fieles y 16 GB de RAM. Las notebooks gamer con RTX suelen ser la opción con más potencia por la misma plata.',
    secciones: [
      {
        h: 'Video: la placa de video manda',
        p: [
          'Premiere Pro y DaVinci Resolve usan la placa de video para la vista previa, los efectos y la exportación. Con una RTX el timeline va fluido y exportás mucho más rápido que solo con el procesador.',
          'RAM: 16 GB para Full HD; 32 GB si editás en 4K o con muchas capas. Disco: 1 TB SSD, porque el material en bruto ocupa muchísimo (y conviene un disco externo para archivar).',
        ],
      },
      {
        h: 'Diseño 2D: la pantalla manda',
        p: [
          'Para Photoshop, Illustrator o Figma, la potencia que hace falta es moderada: un Ryzen 5 o 7 (o Intel i5 o i7) con 16 GB alcanza.',
          'Lo importante es la pantalla: que sea IPS u OLED y que cubra bien el espacio de color sRGB (en la ficha figura como "100 % sRGB"). Las pantallas básicas se ven lavadas y vas a ver los colores distintos de como se imprimen.',
        ],
      },
      {
        h: '3D y render',
        p: [
          'Blender, SketchUp con render o 3ds Max necesitan placa de video dedicada y, si podés, 32 GB de RAM. Una notebook gamer con RTX es lo más razonable por precio.',
          'Ojo con la temperatura: en renders largos las notebooks finas bajan el rendimiento. Las gamer tienen mejor refrigeración.',
        ],
      },
    ],
    categoria: { slug: 'notebooks', nombre: 'notebooks' },
    equipos: {
      comparador: 'notebooks',
      titulo: 'Notebooks con RTX, OLED o 32 GB de RAM, con el precio de hoy',
      incluye: /rtx|oled|\b32 ?gb/,
      minimos: { ram: 16 },
    },
    cta: { href: '/comparador/notebooks', titulo: 'Filtrá notebooks por RAM, disco y uso gamer', boton: 'Abrir el comparador de notebooks' },
    faq: [
      {
        q: '¿Qué placa de video necesito para editar video?',
        a: 'Una NVIDIA RTX de las series recientes alcanza para editar en Full HD y 4K con Premiere o DaVinci Resolve. Sin placa dedicada se puede, pero la exportación es mucho más lenta.',
      },
      {
        q: '¿16 o 32 GB de RAM para editar video?',
        a: '16 GB para Full HD. 32 GB si editás en 4K, con muchas capas o efectos.',
      },
      {
        q: '¿Sirve una notebook gamer para diseño?',
        a: 'Sí, y suele ser la opción con más potencia por precio. Revisá que la pantalla tenga buena cobertura de color si hacés diseño gráfico.',
      },
    ],
    enlaces: [
      { href: '/vs/lenovo-loq-vs-hp-omen', texto: 'Lenovo LOQ vs HP OMEN' },
      { href: '/mejor/notebook-hasta-2-5-millones', texto: 'Mejor notebook hasta $2,5 millones' },
      { href: '/guias/que-notebook-gamer-comprar', texto: 'Qué notebook gamer comprar' },
      { href: '/guias/que-monitor-comprar', texto: 'Qué monitor comprar' },
      { href: '/comparador/notebooks', texto: 'Comparador de notebooks' },
    ],
  },
  {
    slug: 'notebook-14-o-15-pulgadas',
    titulo: 'Notebook de 14 o 15,6 pulgadas: cuál conviene',
    descripcion:
      'Notebook de 14 o 15,6 pulgadas: peso, teclado numérico, pantalla, batería y precio. Con las notebooks de 14" de hoy en Mercado Libre Argentina.',
    pregunta: '¿Conviene una notebook de 14 o de 15,6 pulgadas?',
    respuestaCorta:
      'Si la llevás todos los días (facultad, oficina, viajes), conviene una de 14 pulgadas: pesa menos, ocupa menos y suele tener mejor batería. Si la usás casi siempre en el mismo lugar o trabajás mucho con planillas, la de 15,6 pulgadas es más cómoda por pantalla y teclado numérico, y a igual procesador suele salir algo menos.',
    secciones: [
      {
        h: 'Peso y tamaño',
        p: [
          'Una de 14 pulgadas suele pesar alrededor de 1,3 a 1,5 kg; una de 15,6 pulgadas, de 1,6 a 1,8 kg. Parece poco, pero se nota en la mochila todos los días.',
          'La de 14 entra en mochilas y mesas chicas (el bondi, la biblioteca, el bar). La de 15,6 necesita una mochila para notebook de ese tamaño.',
        ],
      },
      {
        h: 'Pantalla y teclado',
        p: [
          'La de 15,6 pulgadas muestra más contenido y es mejor para tener dos ventanas lado a lado. Casi todas traen teclado numérico, útil para Excel y contabilidad.',
          'En 14 pulgadas, la resolución importa más: pedí Full HD como mínimo. Algunas traen pantalla 16:10 o 2K, que compensan el tamaño menor.',
        ],
      },
      {
        h: 'Precio y alternativa',
        p: [
          'A igual procesador, RAM y disco, la de 15,6 pulgadas suele ser más barata porque hay más modelos de entrada en ese tamaño. Las de 14 pulgadas livianas cuestan algo más.',
          'Si querés lo mejor de los dos: una de 14 pulgadas para llevar y un monitor externo en casa. La lista de abajo muestra las de 14" de hoy; las de 15,6" están en el comparador.',
        ],
      },
    ],
    categoria: { slug: 'notebooks', nombre: 'notebooks' },
    equipos: {
      comparador: 'notebooks',
      titulo: 'Notebooks de 14 pulgadas, con el precio de hoy',
      incluye: /\b14\b|x1404|al14|14-h/,
      // Procesador declarado y SSD de 256 GB o más: deja afuera equipos sin datos (suelen ser usados o reacondicionados).
      minimos: { cpu: 2, ram: 8, disco: 256 },
    },
    cta: { href: '/comparador/notebooks', titulo: 'Todas las notebooks de hoy, de 14 y de 15,6 pulgadas', boton: 'Abrir el comparador de notebooks' },
    faq: [
      {
        q: '¿Cuánto pesa una notebook de 14 pulgadas?',
        a: 'En general entre 1,3 y 1,5 kg, contra 1,6 a 1,8 kg de una de 15,6 pulgadas. El peso exacto figura en la ficha de cada modelo.',
      },
      {
        q: '¿Las notebooks de 14 pulgadas tienen teclado numérico?',
        a: 'Casi nunca. Si lo necesitás, buscá una de 15,6 pulgadas o sumá un teclado numérico USB.',
      },
      {
        q: '¿Qué es mejor para estudiar, 14 o 15,6 pulgadas?',
        a: 'Si la llevás a cursar todos los días, 14 pulgadas. Si estudiás en casa, 15,6 pulgadas por pantalla y comodidad.',
      },
    ],
    enlaces: [
      { href: '/vs/asus-vivobook-14-vs-asus-vivobook-15', texto: 'Vivobook 14 vs Vivobook 15' },
      { href: '/vs/hp-omnibook-3-vs-asus-vivobook-14', texto: 'HP OmniBook 3 vs Vivobook 14' },
      { href: '/guias/notebook-para-la-facultad', texto: 'Notebook para la facultad' },
      { href: '/mejor/notebook-hasta-1-2-millones', texto: 'Mejor notebook hasta $1,2 millones' },
      { href: '/comparador/notebooks', texto: 'Comparador de notebooks' },
    ],
  },
  {
    slug: 'smart-tv-para-ps5',
    titulo: 'Smart TV para PS5 o Xbox: qué mirar y qué es marketing',
    descripcion:
      'Qué smart TV conviene para PS5 o Xbox Series: 4K, HDR, 120 Hz nativos, HDMI 2.1, VRR y modo juego. Con los QLED y Mini LED de hoy en Mercado Libre.',
    pregunta: '¿Qué smart TV conviene para jugar a la PS5?',
    respuestaCorta:
      'Para la PS5 o la Xbox Series conviene un TV 4K de 50 pulgadas o más con HDR y modo juego para tener poco retraso. Si querés jugar a 120 cuadros por segundo, necesitás un panel de 120 Hz nativos con HDMI 2.1, que suele estar en los QLED y Mini LED de gama media para arriba. Un 4K común de 60 Hz anda bien para la mayoría de los juegos: lo que más vas a notar es el brillo y el contraste.',
    secciones: [
      {
        h: 'Lo básico: 4K, HDR y modo juego',
        p: [
          'La PS5 y la Xbox Series X juegan en 4K: con un TV Full HD desperdiciás buena parte de la consola. Desde 50 pulgadas, 4K es obligatorio.',
          'HDR mejora mucho los juegos, pero solo si el TV tiene brillo suficiente. En los LED básicos el HDR se ve apagado; en QLED y Mini LED se nota de verdad.',
          'El modo juego apaga el procesamiento de imagen y baja el retraso entre el joystick y la pantalla. Con ALLM, el TV lo activa solo cuando detecta la consola. Casi todos los TV actuales tienen modo juego; algunos lo destacan en la publicación.',
        ],
      },
      {
        h: '120 Hz y HDMI 2.1: cuándo importan',
        p: [
          'Muchos juegos de PS5 tienen un modo de 120 cuadros por segundo. Para aprovecharlo, el TV necesita panel de 120 Hz nativos y una entrada HDMI 2.1.',
          'Cuidado con el marketing: "Motion Rate 120" o "120 Hz" con tecnologías de interpolación no es lo mismo que 120 Hz nativos. Buscá en la ficha la frecuencia de actualización nativa y si alguna entrada HDMI es 2.1.',
          'VRR (frecuencia variable) evita cortes en la imagen cuando el juego baja de cuadros. Viene junto con HDMI 2.1 en la mayoría de los modelos.',
        ],
      },
      {
        h: 'Qué tamaño y qué panel',
        p: [
          'Para un living común (2 a 2,5 metros del sillón), 55 pulgadas es el punto justo para jugar. A 3 metros o más, 65 pulgadas.',
          'QLED y Mini LED dan más brillo y mejor HDR que un LED común; OLED da el mejor contraste y el menor retraso, pero cuesta más. La lista de abajo muestra los QLED y Mini LED 4K de 50" o más de hoy.',
        ],
      },
    ],
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'TV 4K QLED y Mini LED de 50" o más, con el precio de hoy',
      minimos: { resolucion: 3, pulgadas: 50, panel: 2 },
    },
    cta: { href: '/comparador/smart-tv', titulo: 'Filtrá smart TV por tamaño, 4K y panel', boton: 'Abrir el comparador de smart TV' },
    faq: [
      {
        q: '¿Necesito HDMI 2.1 para la PS5?',
        a: 'Solo para jugar a 120 cuadros por segundo en 4K y usar VRR. Para jugar en 4K a 60 o 30 cuadros, cualquier HDMI 2.0 alcanza.',
      },
      {
        q: '¿Un TV 4K de 60 Hz sirve para la PS5?',
        a: 'Sí. La mayoría de los juegos funcionan a 60 o 30 cuadros por segundo. Lo que te perdés es el modo de 120 cuadros de algunos juegos.',
      },
      {
        q: '¿QLED u OLED para jugar?',
        a: 'OLED tiene el mejor contraste y menor retraso; QLED y Mini LED tienen más brillo y suelen costar menos. Para un living luminoso, QLED o Mini LED.',
      },
    ],
    enlaces: [
      { href: '/mejor/smart-tv-hasta-1-millon', texto: 'Mejor smart TV hasta $1 millón' },
      { href: '/guias/led-qled-u-oled-diferencias-smart-tv', texto: 'LED, QLED u OLED' },
      { href: '/guias/de-cuantas-pulgadas-comprar-el-smart-tv', texto: 'De cuántas pulgadas comprar el TV' },
      { href: '/precio-hoy/smart-tv-55-pulgadas', texto: 'Precio de un smart TV de 55" hoy' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
  },
  {
    slug: 'de-cuantas-pulgadas-comprar-el-smart-tv',
    titulo: 'De cuántas pulgadas comprar el smart TV según la distancia',
    descripcion:
      'Qué tamaño de smart TV conviene según la distancia al sillón: tabla de pulgadas por metros, cuánto mide cada TV y qué mirar. Con precios de hoy.',
    pregunta: '¿De cuántas pulgadas tiene que ser el televisor según la distancia?',
    respuestaCorta:
      'Con un TV 4K, la regla práctica es sentarse a una distancia de 1 a 1,5 veces la diagonal de la pantalla: a 1,5 metros va un 43", a 2 metros un 50" o 55", a 2,5 metros un 55" o 65" y a 3 metros o más un 65" o 75". Con un Full HD conviene alejarse un poco más o elegir un tamaño menor. En la duda, la mayoría de la gente se arrepiente de haber comprado chico, no grande.',
    secciones: [
      {
        h: 'Tabla rápida: pulgadas según la distancia (TV 4K)',
        p: [
          'Hasta 1,5 metros (dormitorio, cocina): 32" a 43".',
          'De 1,5 a 2 metros: 43" a 50".',
          'De 2 a 2,5 metros (living chico o mediano): 50" a 55".',
          'De 2,5 a 3 metros: 55" a 65".',
          'Más de 3 metros: 65" a 75" o más.',
          'La cuenta: la diagonal en centímetros es pulgadas × 2,54. Un 55" mide unos 140 cm de diagonal; a 1,5 veces eso (2,1 m) se ve toda la pantalla sin mover la cabeza.',
        ],
      },
      {
        h: '4K o Full HD cambia la distancia',
        p: [
          'En un TV 4K podés sentarte más cerca sin ver los puntos de la imagen. En Full HD, a la misma distancia, un TV grande se ve menos nítido: por eso hasta 43" el Full HD alcanza y desde 50" conviene 4K.',
          'El contenido también cuenta: el fútbol y las series en 4K aprovechan una pantalla grande; la TV de aire en definición estándar se ve peor cuanto más grande es la pantalla.',
        ],
      },
      {
        link: { href: '/guias/smart-tv-65-o-75-pulgadas', texto: 'Comparar 65 contra 75 pulgadas' },
        h: 'Antes de comprar: medí el mueble y la pared',
        p: [
          'El ancho real de un TV es aproximadamente la diagonal × 0,87: un 55" mide unos 122 cm de ancho y un 65" unos 144 cm (sin contar el marco ni las patas). Confirmalo en la ficha de cada modelo.',
          'Si va sobre un mueble, chequeá dónde van las patas: en muchos modelos están en los extremos y necesitan un mueble casi tan ancho como el TV. Si lo vas a colgar, mirá la medida VESA para elegir el soporte.',
        ],
      },
    ],
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Smart TV de 43" a 75", con el precio de hoy',
      minimos: { resolucion: 2, pulgadas: 43 },
      max: 8,
    },
    cta: { href: '/comparador/smart-tv', titulo: 'Filtrá smart TV por pulgadas y resolución', boton: 'Abrir el comparador de smart TV' },
    faq: [
      {
        q: '¿Qué tamaño de TV conviene para 2 metros de distancia?',
        a: 'Con un TV 4K, entre 50 y 55 pulgadas.',
      },
      {
        q: '¿Cuánto mide de ancho un TV de 55 pulgadas?',
        a: 'Unos 122 cm de ancho y 68 cm de alto de pantalla, más el marco. La medida exacta está en la ficha de cada modelo.',
      },
      {
        q: '¿Un TV muy grande cansa la vista?',
        a: 'No si respetás la distancia: con 4K, sentate a 1 a 1,5 veces la diagonal. Lo que cansa es el brillo muy alto en un cuarto oscuro.',
      },
    ],
    enlaces: [
      { href: '/precio-hoy/smart-tv-50-pulgadas', texto: 'Precio de un smart TV de 50" hoy' },
      { href: '/guias/smart-tv-50-pulgadas-cual-comprar', texto: 'Smart TV de 50 pulgadas: cuál comprar' },
      { href: '/precio-hoy/smart-tv-55-pulgadas', texto: 'Precio de un smart TV de 55" hoy' },
      { href: '/precio-hoy/smart-tv-65-pulgadas', texto: 'Precio de un smart TV de 65" hoy' },
      { href: '/precio-hoy/smart-tv-43-pulgadas', texto: 'Precio de un smart TV de 43\" hoy' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
  },
  {
    slug: 'google-tv-roku-tizen-o-webos-cual-conviene',
    titulo: 'Google TV, Roku, Tizen o webOS: qué sistema conviene',
    descripcion:
      'Google TV, Roku, Tizen, webOS o Vidaa: qué sistema de smart TV conviene en Argentina por apps, Chromecast y control por voz. Con precios de hoy.',
    pregunta: '¿Qué sistema operativo de smart TV es mejor?',
    respuestaCorta:
      'Google TV es el que tiene más apps y trae Chromecast integrado para mandar videos desde el celular; lo usan TCL, Philips, Noblex y Philco, entre otros. Roku es el más simple y rápido en TV económicos. Tizen (Samsung) y webOS (LG) son muy fluidos y vienen solo en esas marcas. Antes de comprar, confirmá que esté la app que más usás (por ejemplo la de tu cable o un servicio local).',
    secciones: [
      {
        h: 'Google TV y Android TV',
        p: [
          'Tienen la tienda de apps más completa (Google Play) y Chromecast integrado: mandás un video de YouTube o una serie desde el celular con un toque. El control por voz usa el Asistente de Google.',
          'Google TV es la versión nueva de Android TV, con una pantalla de inicio que recomienda contenido de todas tus apps. En TV muy baratos puede andar algo más lento.',
        ],
      },
      {
        h: 'Roku',
        p: [
          'Es el más simple: una pantalla de inicio con las apps en cuadraditos y un control sin vueltas. Anda fluido incluso en TV económicos (en Argentina lo usan, por ejemplo, algunos Noblex).',
          'Tiene las apps de streaming principales; para mandar videos desde el celular usa su propia app y es compatible con AirPlay en muchos modelos.',
        ],
      },
      {
        h: 'Tizen (Samsung) y webOS (LG)',
        p: [
          'Son los sistemas propios de Samsung y LG: rápidos, bien optimizados y con las apps principales. El control remoto de LG (Magic Remote) funciona como un puntero.',
          'Tienen menos apps que Google TV, pero las grandes están todas. En general no traen Chromecast integrado (sí AirPlay en muchos modelos recientes): si mandás videos desde un Android, fijate en la ficha.',
        ],
      },
      {
        h: 'Vidaa, Whale y otros',
        p: [
          'Vidaa (el sistema de Hisense) y Whale TV vienen en varios TV económicos. Funcionan, pero tienen menos apps: verificá que estén las que usás antes de comprar.',
          'Si el TV que te gusta tiene un sistema limitado, un dispositivo de streaming externo (Chromecast con Google TV, Roku o un TV Box) lo resuelve por poca plata.',
        ],
      },
    ],
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Smart TV de 40" o más según su sistema, con el precio de hoy',
      incluye: /google tv|roku|android|tizen|webos|vidaa/,
      minimos: { pulgadas: 40 },
    },
    cta: { href: '/comparador/smart-tv', titulo: 'Compará los smart TV de hoy con su sistema', boton: 'Abrir el comparador de smart TV' },
    faq: [
      {
        q: '¿Qué es mejor, Google TV o Roku?',
        a: 'Google TV tiene más apps y Chromecast integrado; Roku es más simple y anda muy fluido en TV económicos. Si usás mucho el celular para mandar videos, Google TV.',
      },
      {
        q: '¿Los Samsung tienen Google TV?',
        a: 'No. Los smart TV Samsung usan Tizen, su sistema propio, y los LG usan webOS. Los dos tienen las apps de streaming principales.',
      },
      {
        q: '¿Qué hago si mi TV no tiene una app?',
        a: 'Podés sumarle un dispositivo de streaming (Chromecast con Google TV, Roku o un TV Box) por HDMI, o mandar el video desde el celular si el TV tiene Chromecast o AirPlay.',
      },
    ],
    enlaces: [
      { href: '/guias/que-smart-tv-comprar', texto: 'Qué smart TV comprar' },
      { href: '/guias/led-qled-u-oled-diferencias-smart-tv', texto: 'LED, QLED u OLED' },
      { href: '/mejor/smart-tv-hasta-600-mil', texto: 'Mejor smart TV hasta $600 mil' },
      { href: '/precio-hoy/smart-tv-43-pulgadas', texto: 'Precio de un smart TV de 43" hoy' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
  },
  // ── Tanda 23/10: auriculares, smart TV de 50" y Ryzen 5 o 7 ──────────────────
  {
    slug: 'smart-tv-50-pulgadas-cual-comprar',
    seoTitulo: 'Smart TV de 50 pulgadas: cuál comprar en 2027 y qué mirar',
    seoDescripcion:
      '4K, sistema, HDMI y distancia al sillón: qué revisar antes de comprar un smart TV de 50 pulgadas, con modelos y precios para comparar.',
    titulo: 'Smart TV de 50 pulgadas: cuál comprar y qué mirar en 2027',
    descripcion:
      'Qué smart TV de 50 pulgadas comprar: 4K, sistema operativo, HDMI, distancia al sillón y medidas. Con los 50" de hoy en Mercado Libre y su precio habitual.',
    pregunta: '¿Qué smart TV de 50 pulgadas conviene comprar?',
    respuestaCorta:
      'Un TV de 50 pulgadas tiene que ser 4K: en esa medida el Full HD ya se nota. Después elegí el sistema operativo que te resulte cómodo (Google TV, Roku, Tizen de Samsung o webOS de LG), que tenga al menos 3 entradas HDMI si conectás consola o decodificador, y una marca con service en tu zona. Es el tamaño justo para una distancia de unos 2 metros entre el sillón y la pantalla.',
    secciones: [
      {
        h: 'Por qué 50 pulgadas y para qué distancia',
        p: [
          'Es el tamaño más elegido para livings chicos y dormitorios grandes: queda bien a unos 2 metros del sillón (entre 1,9 y 2,5 m). Si te sentás a 3 metros o más, conviene saltar a 55 o 65 pulgadas.',
          'Medidas aproximadas de la pantalla de 50": 111 cm de ancho y 62 cm de alto, más unos centímetros de marco. Con el pie, revisá en la ficha el ancho entre patas: muchos TV las llevan en los extremos y no entran en un mueble angosto.',
        ],
      },
      {
        h: 'Qué mirar en la publicación',
        p: [
          '4K UHD (3840 x 2160): obligatorio en 50". Casi todos los 50" que se venden hoy lo son, pero confirmalo en el título o la ficha.',
          'Sistema operativo: Google TV y Roku tienen todas las apps argentinas (Netflix, Disney+, Prime, Flow, YouTube); Tizen (Samsung) y webOS (LG) también, con su propio menú. Elegí el que ya conocés.',
          'HDR: casi todos los 4K lo anuncian, pero en los LED básicos se nota poco porque les falta brillo. Si querés que se note, mirá un QLED o un Mini LED.',
          'Conexiones: 3 HDMI es lo cómodo (consola, decodificador y barra de sonido), wifi de 5 GHz y Bluetooth si vas a usar auriculares.',
        ],
      },
      {
        h: 'LED, QLED o Mini LED en 50"',
        p: [
          'En 50 pulgadas la mayoría de las ofertas son LED 4K: dan buena imagen para series, fútbol y streaming a un precio razonable.',
          'QLED suma color y brillo, y Mini LED, contraste. Valen la diferencia si el living tiene mucha luz o si vas a jugar con consola; para ver la tele de noche, un buen LED alcanza.',
        ],
      },
    ],
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Smart TV 4K de 50 pulgadas, con el precio de hoy',
      incluye: /\b50\b/,
      minimos: { pulgadas: 50, resolucion: 3 },
    },
    cta: { href: '/comparador/smart-tv', titulo: 'Filtrá smart TV por tamaño, 4K y panel', boton: 'Abrir el comparador de smart TV' },
    faq: [
      {
        q: '¿A qué distancia se ve bien un TV de 50 pulgadas?',
        a: 'A unos 2 metros (entre 1,9 y 2,5 m). Más lejos conviene 55 o 65 pulgadas; más cerca, 43.',
      },
      {
        q: '¿Cuánto mide un TV de 50 pulgadas?',
        a: 'La pantalla mide unos 111 cm de ancho por 62 cm de alto. Sumale el marco y, si va apoyado, el ancho entre las patas que figura en la ficha.',
      },
      {
        q: '¿Conviene 4K en 50 pulgadas?',
        a: 'Sí. En 50" el Full HD ya se ve menos nítido, y casi todos los 50" que se venden hoy son 4K.',
      },
    ],
    enlaces: [
      { href: '/precio-hoy/smart-tv-43-pulgadas', texto: 'Precio de un smart TV de 43" hoy' },
      { href: '/guias/de-cuantas-pulgadas-comprar-el-smart-tv', texto: 'De cuántas pulgadas comprar el TV' },
      { href: '/guias/google-tv-roku-tizen-o-webos-cual-conviene', texto: 'Google TV, Roku, Tizen o webOS' },
      { href: '/precio-hoy/smart-tv-50-pulgadas', texto: 'Precio de un smart TV de 50" hoy' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
  },
  {
    slug: 'notebook-ryzen-5-o-ryzen-7',
    titulo: 'Notebook con Ryzen 5 o Ryzen 7: cuál conviene y cuándo',
    descripcion:
      'Ryzen 5 o Ryzen 7 en una notebook: núcleos, qué significa cada número del modelo y para qué uso conviene cada uno. Con las de hoy y su precio habitual.',
    pregunta: '¿Conviene una notebook con Ryzen 5 o con Ryzen 7?',
    respuestaCorta:
      'Para estudiar, trabajar con Office, navegar y videollamadas, un Ryzen 5 alcanza y sobra. El Ryzen 7 vale la diferencia si programás, editás video, usás programas de ingeniería o querés que la notebook dure muchos años. Pero el número solo no alcanza: un Ryzen 7 de una generación nueva le gana a uno viejo, y algunos Ryzen 5 (como el 7520U) tienen 4 núcleos y la RAM soldada. Mirá el modelo completo y que tenga 16 GB de RAM.',
    secciones: [
      {
        h: 'Qué cambia entre Ryzen 5 y Ryzen 7',
        p: [
          'Dentro de una misma generación, el Ryzen 7 trae más núcleos o más frecuencia que el Ryzen 5. Por ejemplo, el Ryzen 7 7730U tiene 8 núcleos y 16 hilos; el Ryzen 5 7530U, 6 núcleos y 12 hilos.',
          'Más núcleos se notan en tareas pesadas que reparten el trabajo: compilar código, exportar video, máquinas virtuales, render. En el uso de todos los días (navegador, Word, Meet) la diferencia casi no se siente.',
        ],
      },
      {
        h: 'Cómo leer el modelo (7520U, 7730U, 7735U)',
        p: [
          'En los Ryzen para notebook de la serie 7000, el tercer dígito indica la arquitectura: 2 es Zen 2 (la más vieja), 3 es Zen 3 y 4 es Zen 4. Por eso un Ryzen 5 7520U (Zen 2, 4 núcleos) rinde bastante menos que un Ryzen 5 7530U (Zen 3, 6 núcleos), aunque los dos digan "Ryzen 5 7000".',
          'La letra final dice para qué está pensado: U es de bajo consumo (más batería, notebooks finas), H o HS es de alto rendimiento (notebooks gamer o para edición, con más calor y menos batería).',
          'Los Ryzen 7 7735U y 7730U son de 8 núcleos; el 7735U es una versión más nueva (Zen 3+) con gráficos integrados más potentes. El Ryzen 7 5825U también tiene 8 núcleos, de la generación anterior.',
          'Si la publicación dice solo "Ryzen 5" o "Ryzen 7" sin el modelo, pedilo en las preguntas antes de comprar.',
        ],
      },
      {
        h: 'Lo que pesa tanto como el procesador',
        p: [
          'RAM: 16 GB es lo recomendable en 2026; con 8 GB, un Ryzen 7 se ahoga igual con muchas pestañas abiertas. Fijate si la RAM es ampliable: en varias notebooks con Ryzen 5 7520U viene soldada y no se puede agregar.',
          'Disco SSD de 512 GB y pantalla Full HD (1920 x 1080). Una pantalla de 1366 x 768 arruina cualquier procesador.',
          'Si querés jugar en serio, ni el Ryzen 5 ni el Ryzen 7 de la serie U alcanzan solos: hace falta una placa de video dedicada (mirá la guía de notebook gamer).',
        ],
      },
    ],
    categoria: { slug: 'notebooks', nombre: 'notebooks' },
    equipos: {
      comparador: 'notebooks',
      titulo: 'Notebooks con Ryzen 5 y Ryzen 7, con el precio de hoy',
      incluye: /\bryzen [57]\b/,
      max: 8,
    },
    cta: { href: '/comparador/notebooks', titulo: 'Filtrá notebooks por procesador, RAM y disco', boton: 'Abrir el comparador de notebooks' },
    faq: [
      {
        q: '¿Ryzen 5 alcanza para la facultad?',
        a: 'Sí, para la mayoría de las carreras. Para ingeniería, sistemas o arquitectura conviene un Ryzen 5 de 6 núcleos (como el 7530U) o un Ryzen 7, con 16 GB de RAM.',
      },
      {
        q: '¿Qué es mejor, Ryzen 7 7730U o Ryzen 5 7520U?',
        a: 'El Ryzen 7 7730U, con mucha diferencia: tiene 8 núcleos y arquitectura Zen 3, contra 4 núcleos y Zen 2 del Ryzen 5 7520U.',
      },
      {
        q: '¿Ryzen 7 sirve para jugar?',
        a: 'Los Ryzen de la serie U tienen gráficos integrados que alcanzan para juegos livianos. Para juegos actuales hace falta una notebook con placa de video dedicada.',
      },
    ],
    enlaces: [
      { href: '/vs/hp-255-g10-vs-acer-aspire-go-15', texto: 'HP 255 G10 vs Acer Aspire Go 15' },
      { href: '/vs/asus-vivobook-go-15-vs-lenovo-ideapad-slim-3', texto: 'Vivobook Go 15 vs IdeaPad Slim 3' },
      { href: '/mejor/notebook-hasta-1-5-millones', texto: 'Mejor notebook hasta $1,5 millones' },
      { href: '/guias/notebook-para-la-facultad', texto: 'Notebook para la facultad' },
      { href: '/guias/que-notebook-comprar-para-programar', texto: 'Notebook para programar' },
      { href: '/guias/que-notebook-gamer-comprar', texto: 'Qué notebook gamer comprar' },
      { href: '/comparador/notebooks', texto: 'Comparador de notebooks' },
    ],
  },
  {
    slug: 'auriculares-con-cancelacion-de-ruido-vale-la-pena',
    titulo: 'Auriculares con cancelación de ruido: ¿vale la pena el ANC?',
    descripcion:
      'Qué hace la cancelación activa de ruido (ANC), cuándo vale lo que cuesta, cuánta batería gasta y qué mirar: in-ear o vincha. Con auriculares en oferta hoy.',
    pregunta: '¿Vale la pena comprar auriculares con cancelación de ruido?',
    respuestaCorta:
      'Vale la pena si viajás en colectivo, subte, tren o avión, o si trabajás o estudiás con ruido de fondo: la cancelación activa (ANC) borra muy bien los ruidos graves y constantes, como un motor o el aire acondicionado, y te deja escuchar a menos volumen. Si los vas a usar en casa en silencio o para correr por la calle, no hace falta pagarla. Tené en cuenta que el ANC gasta batería y que con voces y ruidos repentinos funciona peor.',
    secciones: [
      {
        h: 'Qué hace (y qué no) la cancelación de ruido',
        p: [
          'Los auriculares con ANC tienen micrófonos que escuchan el ruido de afuera y generan una onda opuesta que lo resta. Los de ANC híbrido usan micrófonos afuera y adentro del auricular, y suelen cancelar mejor.',
          'Funciona muy bien con ruidos graves y parejos: el motor del colectivo, la turbina del avión, un ventilador. Con voces, bocinas o golpes funciona bastante menos: no esperes silencio total.',
          'La ventaja que menos se dice: como el ruido baja, escuchás la música a menos volumen. A la larga, eso cuida los oídos.',
        ],
      },
      {
        h: 'In-ear o vincha con ANC',
        p: [
          'Los de vincha over-ear (que envuelven la oreja) suman el aislamiento físico de las almohadillas al ANC: son los que mejor cancelan y los más cómodos para un viaje largo.',
          'Los in-ear con ANC son más chicos y prácticos para el día a día. Cancelan bien si la goma del tamaño correcto sella el oído: probá los distintos tamaños que vienen en la caja.',
        ],
      },
      {
        h: 'Batería, modo ambiente y qué mirar',
        p: [
          'El ANC gasta batería: la autonomía con la cancelación prendida es menor que la que se anuncia con la cancelación apagada. Por ejemplo, Anker indica para el Soundcore Q20i 40 horas con ANC y 60 horas sin ANC.',
          'El modo ambiente (o transparencia) hace lo contrario: deja pasar el sonido de afuera para escuchar un anuncio o hablar sin sacarte los auriculares. Es muy útil en la calle.',
          'Desconfiá de los títulos que prometen "cancelación de ruido" en auriculares muy baratos sin marca: muchas veces es solo reducción de ruido en el micrófono para las llamadas (ENC), que no cancela lo que escuchás vos.',
        ],
      },
    ],
    comparativa: 'mejores-auriculares',
    cta: { href: '/mejores/mejores-auriculares', titulo: 'Auriculares en oferta: precio de hoy en Mercado Libre', boton: 'Ver la comparativa de auriculares 🎧' },
    faq: [
      {
        q: '¿La cancelación de ruido hace mal a los oídos?',
        a: 'No. Algunas personas sienten una leve sensación de presión al principio. Al bajar el ruido de afuera, en general se escucha a menos volumen, lo que es mejor para los oídos.',
      },
      {
        q: '¿Qué diferencia hay entre ANC y ENC?',
        a: 'ANC cancela el ruido que escuchás vos. ENC solo limpia el ruido del micrófono para que te escuchen mejor en una llamada. Muchos auriculares baratos anuncian ENC como si fuera cancelación.',
      },
      {
        q: '¿Sirven para dormir o para estudiar?',
        a: 'Para estudiar o trabajar con ruido de fondo, sí. Para dormir son incómodos los de vincha; hay in-ear chicos, pero mirá que no molesten de costado.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-auriculares', texto: 'Mejores auriculares en oferta' },
      { href: '/guias/sony-wh-ch520-o-anker-soundcore-q20i', texto: 'Sony WH-CH520 o Anker Q20i' },
      { href: '/guias/auriculares-open-ear-o-in-ear', texto: 'Auriculares open ear o in-ear' },
      { href: '/guias/que-auriculares-comprar', texto: 'Qué auriculares comprar' },
    ],
  },
  {
    slug: 'sony-wh-ch520-o-anker-soundcore-q20i',
    titulo: 'Sony WH-CH520 o Anker Soundcore Q20i: cuál conviene',
    descripcion:
      'Sony WH-CH520 vs Anker Soundcore Q20i: cancelación de ruido, batería, comodidad y sonido de dos auriculares de vincha muy buscados. Con precios de hoy.',
    pregunta: '¿Qué conviene más, el Sony WH-CH520 o el Anker Soundcore Q20i?',
    respuestaCorta:
      'Si viajás en transporte o querés aislarte, el Anker Soundcore Q20i: es over-ear (envuelve la oreja) y tiene cancelación activa de ruido híbrida, con graves marcados. Si no necesitás cancelación y preferís algo más liviano, con un sonido más equilibrado y hasta 50 horas de batería, el Sony WH-CH520, que es on-ear (apoya sobre la oreja). Los dos se conectan a dos dispositivos a la vez y tienen app con ecualizador.',
    secciones: [
      {
        h: 'La diferencia que más pesa: la cancelación de ruido',
        p: [
          'El Anker Soundcore Q20i tiene cancelación activa de ruido (ANC) híbrida. El Sony WH-CH520 no tiene ANC: solo el aislamiento de las almohadillas, que al ser on-ear es poco.',
          'Si lo vas a usar en el colectivo, el subte o una oficina con ruido, esa sola diferencia define la compra a favor del Q20i.',
        ],
      },
      {
        h: 'Formato y comodidad',
        p: [
          'El Sony WH-CH520 es on-ear: las almohadillas apoyan sobre la oreja. Es liviano y sus copas giran para quedar planas y guardarlo, pero en sesiones muy largas puede cansar la oreja.',
          'El Anker Q20i es over-ear: las almohadillas rodean la oreja. Suele ser más cómodo para usar muchas horas seguidas y aísla más, aunque abriga más en verano.',
        ],
      },
      {
        h: 'Batería, conexión y sonido',
        p: [
          'Sony WH-CH520: hasta 50 horas de batería según Sony, y con 3 minutos de carga rápida suma alrededor de 90 minutos de música. Bluetooth 5.2 con conexión a dos dispositivos a la vez (multipunto) y app Sony con ecualizador.',
          'Anker Soundcore Q20i: hasta 40 horas con la cancelación prendida y 60 horas con la cancelación apagada, según Anker; 5 minutos de carga dan unas 4 horas. Se conecta a dos dispositivos, trae app Soundcore con ecualizador y modo BassUp para reforzar graves, y cable de 3,5 mm para usarlo con cable (ahí es compatible con audio Hi-Res).',
          'Sonido: el Q20i tiene graves bien marcados; el WH-CH520, un sonido más parejo, donde las voces se escuchan más claras. Con el ecualizador de cada app se puede acercar uno al otro.',
        ],
      },
      {
        h: 'Cuál comprar',
        p: [
          'Para viajar, estudiar en un lugar con ruido o si te gustan los graves: Anker Soundcore Q20i.',
          'Para usar en casa o en la oficina tranquila, si querés lo más liviano y la batería más larga: Sony WH-CH520.',
          'Comprá en la tienda oficial o en un vendedor con reputación verde: de los dos circulan copias. La tabla de abajo muestra los auriculares en oferta hoy con su precio habitual.',
        ],
      },
    ],
    comparativa: 'mejores-auriculares',
    cta: { href: '/mejores/mejores-auriculares', titulo: 'Auriculares en oferta: precio de hoy en Mercado Libre', boton: 'Ver la comparativa de auriculares 🎧' },
    faq: [
      {
        q: '¿El Sony WH-CH520 tiene cancelación de ruido?',
        a: 'No. Tiene buena batería, multipunto y app con ecualizador, pero no cancelación activa de ruido. Dentro de Sony, la cancelación aparece en modelos más caros.',
      },
      {
        q: '¿Cuánto dura la batería del Anker Soundcore Q20i?',
        a: 'Según Anker, hasta 40 horas con la cancelación de ruido prendida y hasta 60 horas con la cancelación apagada.',
      },
      {
        q: '¿Cuál es más cómodo?',
        a: 'Para muchas horas, en general el Q20i, porque es over-ear y no aprieta la oreja. El WH-CH520 es más liviano pero apoya sobre la oreja.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-auriculares', texto: 'Mejores auriculares en oferta' },
      { href: '/guias/auriculares-con-cancelacion-de-ruido-vale-la-pena', texto: '¿Vale la pena la cancelación de ruido?' },
      { href: '/guias/auriculares-open-ear-o-in-ear', texto: 'Auriculares open ear o in-ear' },
      { href: '/guias/que-auriculares-comprar', texto: 'Qué auriculares comprar' },
    ],
  },
  {
    slug: 'auriculares-open-ear-o-in-ear',
    titulo: 'Auriculares open ear o in-ear: cuál conviene para cada uso',
    descripcion:
      'Auriculares open ear (de gancho o clip) o in-ear: seguridad en la calle, sonido, comodidad y para qué deporte sirve cada uno. Con ofertas de hoy.',
    pregunta: '¿Conviene comprar auriculares open ear o in-ear?',
    respuestaCorta:
      'Si corrés, andás en bici o caminás por la calle y necesitás escuchar el tránsito, conviene un open ear: queda apoyado afuera del oído y no lo tapa. Si querés el mejor sonido, más graves y aislarte (en el colectivo, el gimnasio o la oficina), conviene un in-ear, que sella el oído y puede tener cancelación de ruido. El open ear se escucha peor con mucho ruido alrededor y el sonido se escapa a volumen alto.',
    secciones: [
      {
        h: 'Cómo es cada uno',
        p: [
          'In-ear: la parte con goma entra en el canal del oído y lo sella. Es el formato de la mayoría de los auriculares con estuche (tipo AirPods Pro, Galaxy Buds o Redmi Buds).',
          'Open ear: el parlantito queda apoyado afuera del oído, sujeto con un gancho detrás de la oreja o con un clip en el borde de la oreja. El oído queda libre. Algunos ejemplos que se ven en las ofertas: Sony LinkBuds Clip y Anker Soundcore V20i.',
        ],
      },
      {
        h: 'Cuándo conviene el open ear',
        p: [
          'Para correr o andar en bici por la calle: seguís escuchando autos, bocinas y a la gente, que es lo más seguro.',
          'Si te molestan las gomas dentro del oído o te duelen los oídos después de un rato.',
          'Para la oficina o la casa, si querés escuchar música o una llamada sin dejar de oír lo que pasa alrededor.',
          'La contra: con ruido fuerte (un colectivo, una avenida) se escuchan poco, tienen menos graves y a volumen alto el que está al lado escucha tu música.',
        ],
      },
      {
        h: 'Cuándo conviene el in-ear',
        p: [
          'Para el gimnasio, el transporte y la oficina con ruido: sella el oído, da más graves y, si tiene cancelación de ruido, te aísla.',
          'Para llamadas en lugares ruidosos, los in-ear con varios micrófonos suelen andar mejor.',
          'Para deporte, buscá resistencia al sudor y al agua (IPX4 o más) y probá las gomas de distintos tamaños para que no se caigan.',
        ],
      },
    ],
    comparativa: 'mejores-auriculares',
    cta: { href: '/mejores/mejores-auriculares', titulo: 'Auriculares en oferta: precio de hoy en Mercado Libre', boton: 'Ver la comparativa de auriculares 🎧' },
    faq: [
      {
        q: '¿Los auriculares open ear se escuchan bien?',
        a: 'Bien en lugares tranquilos o con ruido moderado. Tienen menos graves que un in-ear y, con mucho ruido alrededor, cuesta escucharlos.',
      },
      {
        q: '¿Son seguros los open ear para correr en la calle?',
        a: 'Son la opción más segura porque dejan el oído libre y seguís escuchando el tránsito. Igual, mantené el volumen moderado.',
      },
      {
        q: '¿Los open ear tienen cancelación de ruido?',
        a: 'No: al dejar el oído libre no pueden cancelar el ruido de afuera. Si querés cancelación, necesitás un in-ear o una vincha con ANC.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-auriculares', texto: 'Mejores auriculares en oferta' },
      { href: '/guias/auriculares-con-cancelacion-de-ruido-vale-la-pena', texto: '¿Vale la pena la cancelación de ruido?' },
      { href: '/guias/sony-wh-ch520-o-anker-soundcore-q20i', texto: 'Sony WH-CH520 o Anker Q20i' },
      { href: '/guias/que-auriculares-comprar', texto: 'Qué auriculares comprar' },
    ],
  },
  {
    slug: 'conviene-esperar-al-cyber-monday-para-comprar-tecnologia',
    titulo: 'Cyber Monday 2026: ¿esperar o comprar tecnología ahora?',
    descripcion:
      '¿Esperar a la próxima fecha de ofertas o comprar ya celular, notebook o TV? Cuotas, descuentos inflados y cómo mirar el precio de hoy.',
    pregunta: '¿Conviene esperar al Cyber Monday para comprar tecnología?',
    respuestaCorta:
      'Conviene esperar si lo que querés no está hoy por debajo de su precio habitual y no lo necesitás ya: en el Cyber Monday 2026 (del 2 al 4 de noviembre) suelen sumarse cuotas sin interés y cupones que bajan el costo final de celulares, notebooks y TV. Si el precio de hoy te cierra, comprarlo ahora no te hace perder nada y evitás el riesgo de que se agote o de un "descuento" inflado. Antes de pagar, compará el precio contra el historial, no contra el "antes".',
    secciones: [
      {
        h: 'Qué cambia en el Cyber Monday para la tecnología',
        p: [
          'En el Cyber Monday argentino (lo organiza la CACE) se concentran las cuotas sin interés y los cupones de bancos y marcas. En equipos de ticket alto como un celular, una notebook o un TV, tener 6 o 12 cuotas sin interés vale tanto como un descuento.',
          'También aparecen más precios "de lista" inflados: el producto sube unos días antes y el porcentaje se ve grande. En nuestros datos, una parte importante de las ofertas tiene el descuento inflado.',
        ],
      },
      {
        h: 'Cuándo esperar y cuándo comprar ya',
        p: [
          'Esperá si el equipo hoy está lejos de su precio habitual, si no te urge y si vas a pagar en cuotas (es cuando más se notan las promos).',
          'Comprá ya si el precio de hoy te cierra, si lo necesitás para trabajar o estudiar, o si es un modelo que suele agotarse.',
          'Si sale un modelo nuevo (por ejemplo una generación nueva de iPhone o Galaxy), el anterior suele bajar: los duelos /vs muestran la diferencia de precio de hoy entre generaciones.',
        ],
      },
      {
        h: 'Cómo no caer en un descuento inflado',
        p: [
          'Mirá el historial del producto: si estuvo igual o más barato hace unas semanas, el "súper descuento" no es real. En cada equipo de la lista ves su precio habitual.',
          'Compará a igual memoria y procesador: muchas "ofertas" son la versión con menos memoria al precio de la otra.',
          'Calculá el costo final con cuotas y envío. El Black Friday ya pasó (fue el 27 de noviembre): si no encontrás lo que buscás, ahora las ofertas siguen todos los días y en Navidad y verano se suman más.',
        ],
      },
    ],
    equipos: {
      comparador: ['celulares', 'notebooks', 'smart-tv'],
      titulo: 'Tecnología que hoy está por debajo de su precio habitual',
      enMinimo: true,
      orden: 'precio-desc',
      max: 8,
    },
    cta: { href: '/black-friday', titulo: 'Tecnología en Cyber Monday 2026, comparada con el historial', boton: 'Ver tecnología del Cyber Monday 🎯' },
    faq: [
      {
        q: '¿Cuándo es el Cyber Monday 2026 en Argentina?',
        a: 'Del lunes 2 al miércoles 4 de noviembre de 2026. Lo organiza la Cámara Argentina de Comercio Electrónico (CACE).',
      },
      {
        q: '¿Bajan los celulares en el Cyber Monday?',
        a: 'Suelen sumar cuotas sin interés y cupones, que bajan el costo final. El precio base no siempre baja: comparalo con el historial antes de comprar.',
      },
      {
        q: '¿Qué conviene más, Cyber Monday o Black Friday para tecnología?',
        a: 'Depende del producto y de las promociones bancarias de cada evento. Lo seguro es mirar el historial: si el precio de hoy te cierra, no hace falta esperar a ninguna de las dos fechas.',
      },
    ],
    enlaces: [
      { href: '/black-friday', texto: 'Tecnología en Cyber Monday' },
      { href: '/guias/hot-sale-cyber-monday-o-dia-comun-cuando-comprar-en-mercado-libre', texto: 'Hot Sale, Cyber Monday o un día común' },
      { href: '/guias/que-celular-comprar-cyber-monday', texto: 'Qué celular comprar en Cyber Monday' },
      { href: '/guias/que-notebook-comprar-cyber-monday', texto: 'Qué notebook comprar en Cyber Monday' },
      { href: '/guias/como-saber-si-un-descuento-de-mercado-libre-es-real', texto: 'Cómo saber si un descuento es real' },
      { href: '/descuentos-inflados', texto: 'Descuentos inflados de hoy' },
    ],
  },
  // ── Redactor SEO 8/11: TV de 55" para Black Friday (ticket alto) ─────────────
  {
    slug: 'smart-tv-55-pulgadas-cual-comprar',
    titulo: 'Smart TV de 55 pulgadas: cuál comprar en 2027',
    descripcion:
      'Qué smart TV de 55 pulgadas comprar en 2027: TCL QLED, Samsung QLED, LG QNED, Hisense Mini LED y Samsung OLED, comparados según el uso.',
    pregunta: '¿Qué smart TV de 55 pulgadas conviene comprar?',
    respuestaCorta:
      'Para tener QLED sin irte a la gama alta, el TCL 55P7L. Si jugás o querés que el HDR se note, el Hisense 55U6QV Mini LED. Para el mejor contraste viendo películas con poca luz, el Samsung S90D OLED. Los precios cambian: confirmalos antes de pagar.',
    secciones: [
      {
        h: 'Por qué 55 pulgadas y para qué distancia',
        p: [
          'Es el tamaño más elegido para el living: se ve cómodo a unos 2,2 a 3 metros del sillón. Si te sentás a 2 metros o menos, un 50" alcanza; a 3,5 metros o más, conviene mirar 65 pulgadas.',
          'Medidas aproximadas de la pantalla de 55": 122 cm de ancho y 69 cm de alto, más el marco. Si va apoyado, revisá en la ficha el ancho entre las patas: en muchos modelos van en los extremos y no entran en un mueble angosto.',
        ],
      },
      {
        h: 'Qué mirar en la publicación',
        p: [
          '4K UHD (3840 x 2160) y HDR: en 55" son obligatorios. Confirmalo en el título o en la ficha, no en la foto.',
          'Sistema operativo: Google TV, Tizen (Samsung), webOS (LG) y Roku tienen las apps de siempre (Netflix, Disney+, Prime Video, YouTube). Elegí el que ya conocés.',
          'Conexiones: 3 o 4 HDMI si conectás consola, decodificador y barra de sonido. Para PS5 o Xbox Series, buscá HDMI 2.1 y 120 Hz en la ficha.',
          'Garantía y service: en un TV de este precio, una marca con service oficial en tu zona vale más que una diferencia chica de precio.',
        ],
      },
      {
        h: 'Cómo comprarlo bien',
        p: [
          'Mirá su precio habitual de cada modelo (está en la lista de arriba): si el de hoy está igual o por debajo, el descuento es real.',
          'Desconfiá de los porcentajes enormes sobre un precio "de antes" que nunca existió: compará siempre contra el historial, no contra el tachado.',
          'Si es para regalo de Reyes o lo necesitás para una fecha, mirá en la publicación la fecha de entrega antes de pagar: un TV de 55" no siempre llega en el día.',
          'Calculá el costo final con cuotas y envío. En un televisor de ticket alto, unas cuotas sin interés pueden valer tanto como un descuento.',
        ],
      },
    ],
    categoria: { slug: 'smart-tv', nombre: 'smart TV' },
    equipos: {
      comparador: 'smart-tv',
      titulo: 'Smart TV 4K de 55 pulgadas, para comparar',
      incluye: /\b55\b/,
      minimos: { pulgadas: 55, resolucion: 3 },
    },
    cta: { href: '/mejores/mejores-tv-55-65-pulgadas', titulo: 'TV de 55 a 65 pulgadas, comparados con el historial', boton: 'Ver los TV de 55 y 65 pulgadas 📺' },
    faq: [
      {
        q: '¿A qué distancia se ve bien un TV de 55 pulgadas?',
        a: 'A unos 2,2 a 3 metros del sillón. Más cerca alcanza con 50 pulgadas; a 3,5 metros o más conviene 65.',
      },
      {
        q: '¿Cuánto mide un TV de 55 pulgadas?',
        a: 'La pantalla mide unos 122 cm de ancho por 69 cm de alto. Sumale el marco y, si va apoyado, el ancho entre las patas que figura en la ficha.',
      },
      {
        q: '¿Conviene QLED u OLED en 55 pulgadas?',
        a: 'QLED si el ambiente tiene mucha luz o buscás buen precio con más color que un LED; OLED si mirás películas con poca luz y querés el mejor contraste. Mini LED queda en el medio: mucho brillo y buen contraste.',
      },
      {
        q: '¿Cuánto sale un smart TV de 55 pulgadas en Argentina?',
        a: 'Depende sobre todo del panel: QLED es el escalón de entrada, después vienen QNED y Mini LED, y OLED es el más caro. El precio cambia seguido: miralo en la publicación de cada modelo antes de pagar.',
      },
      {
        q: '¿Qué mirar en un TV de 55" para usar con PS5 o Xbox?',
        a: 'Buscá en la ficha HDMI 2.1 y 120 Hz, y confirmá cuántas entradas HDMI trae si además vas a conectar decodificador o barra de sonido.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-tv-55-65-pulgadas', texto: 'TV de 55 y 65 pulgadas, comparados' },
      { href: '/precio-hoy/smart-tv-55-pulgadas', texto: 'Precio de un smart TV de 55" hoy' },
      { href: '/guias/smart-tv-50-pulgadas-cual-comprar', texto: 'Smart TV de 50 pulgadas: cuál comprar' },
      { href: '/guias/led-qled-u-oled-diferencias-smart-tv', texto: 'LED, QLED u OLED: diferencias' },
      { href: '/mejor/smart-tv-hasta-1-millon', texto: 'Mejor smart TV hasta $1 millón' },
      { href: '/comparador/smart-tv', texto: 'Comparador de smart TV' },
    ],
  },
  // ── 1/1: aire portátil por ambiente (Tendencias 31/12; precios solo desde lib/aires-portatiles-vivo.ts) ──
  {
    slug: 'que-aire-portatil-comprar',
    titulo: 'Qué aire portátil comprar en 2027: 7 modelos comparados',
    descripcion:
      'Qué aire acondicionado portátil comprar según el ambiente: 7 modelos de Philco, BGH, Sansei, Ranser y Gadnic, frío solo o frío/calor, y cómo instalar la manguera.',
    pregunta: '¿Qué aire acondicionado portátil conviene comprar?',
    respuestaCorta:
      'Elegí por el tamaño del ambiente. Hasta unos 15 m² alcanzan los de 2600-2650 W o 9000 BTU: Philco PHP26HC6AN (frío/calor) o Gadnic (solo frío). Hasta unos 25 m², los de 3500 W o 3000 frigorías: Philco PHP35HC3BN, Sansei SAP35HC3BN o Ranser (frío/calor) y BGH 3000F (solo frío). Todos necesitan sacar la manguera por una ventana.',
    secciones: [
      {
        h: 'Cuánta capacidad necesitás',
        p: [
          'Como referencia: unas 2.250 frigorías para hasta 15 m² y 3.000 para hasta 25 m². Si da mucho el sol, hay varias personas o es un último piso, sumá un 10 a 20 %.',
          'Los títulos usan unidades distintas. 2600 W o 9000 BTU equivalen a unas 2.250 frigorías, y 3500 W a unas 3.000.',
          'Un portátil suele rendir menos que un split de la misma capacidad, porque el compresor queda adentro del ambiente. Si estás en el límite, andá al tamaño de arriba.',
        ],
        link: { href: '/guias/cuantas-frigorias-necesito-aire-acondicionado', texto: 'Calculá las frigorías que necesitás' },
      },
      {
        h: 'Frío solo o frío/calor',
        p: [
          'Si el equipo también lo vas a usar en invierno, elegí frío/calor. Si es solo para el verano, un frío solo puede alcanzar.',
          'No te guíes por la palabra «climatizador» del título: fijate en la ficha que tenga compresor y manguera. Un climatizador evaporativo no es un aire acondicionado.',
        ],
      },
      {
        h: 'Antes de pagar',
        p: [
          'Ventana: medí la abertura y revisá que el kit de la manguera sirva para tu tipo de ventana. Sin salida al exterior, no enfría el ambiente.',
          'Enchufe: es un equipo de consumo alto. No lo conectes a zapatillas ni alargues finos.',
          'Ruido y desagüe: mirá en la ficha los decibeles y si hay que vaciar el agua a mano.',
          'Entrega y garantía: en pleno verano confirmá la fecha de llegada antes de pagar y quién hace el service.',
        ],
      },
    ],
    cta: { href: '/mejor/aires-acondicionados', titulo: 'Más aires con precio, split y portátiles', boton: 'Ver más aires ❄️' },
    faq: [
      { q: '¿Qué aire portátil conviene para un dormitorio?', a: 'Para un dormitorio de hasta 15 m², uno de 2600-2650 W o 9000 BTU. Si también querés calefacción, que diga frío/calor. Tené en cuenta que el compresor queda adentro y hace más ruido que un split.' },
      { q: '¿Cuánto sale un aire acondicionado portátil en Argentina?', a: 'Depende de la capacidad y de si es frío/calor. El precio cambia seguido: la tabla muestra montos solo cuando fueron leídos hoy o ayer, y si no, hay que verlo en la publicación.' },
      { q: '¿El aire portátil necesita instalación?', a: 'No necesita perforar ni un técnico: se enchufa y se saca la manguera de aire caliente por una ventana. Conviene sellar el hueco para que no entre calor.' },
      { q: '¿Conviene un portátil o un split?', a: 'Si podés instalarlo, el split enfría mejor, gasta menos y hace menos ruido. El portátil conviene si alquilás sin permiso para perforar, el consorcio no deja poner la unidad exterior o lo querés mover de ambiente.' },
      { q: '¿Cuántas frigorías tiene un portátil de 3500 W?', a: 'Unas 3.000 frigorías (3.500 dividido 1,163 da unas 3.010).' },
    ],
    enlaces: [
      { href: '/guias/aire-acondicionado-portatil-o-split', texto: 'Aire portátil o split: cuál conviene' },
      { href: '/guias/ventilador-o-aire-portatil', texto: 'Ventilador o aire portátil' },
      { href: '/guias/cuanto-consume-un-aire-acondicionado', texto: 'Cuánto consume un aire acondicionado' },
      { href: '/mejor/aires-acondicionados', texto: 'Aires acondicionados con precio' },
    ],
  },
  // ── 9/11: aire acondicionado (Analista de Tendencias: Climatización +194 % en ML) ──
  {
    slug: 'que-aire-acondicionado-comprar',
    titulo: 'Qué aire acondicionado comprar en 2026: frigorías, inverter y cuándo baja el precio',
    descripcion:
      'Qué aire acondicionado comprar en 2026: cuántas frigorías por m², inverter u on-off, frío o frío-calor, instalación y si conviene esperar al Black Friday. Con los precios de hoy en Mercado Libre.',
    pregunta: '¿Qué aire acondicionado conviene comprar en 2026?',
    respuestaCorta:
      'Para la mayoría de los hogares conviene un split inverter frío-calor con las frigorías justas para el ambiente: unas 2.250 frigorías hasta 15 m², 3.000 hasta 25 m² y 4.500 hasta 40 m², sumando un 10 a 20 % si da al sol. El inverter cuesta algo más pero gasta bastante menos luz y hace menos ruido. En noviembre los aires son lo que más se vende y los precios suben antes del calor: si el modelo que querés ya está por debajo de su precio habitual, no conviene esperar al Black Friday (27 de noviembre de 2026).',
    tabla: {
      titulo: 'Frigorías según el ambiente',
      columnas: ['Ambiente', 'Superficie aprox.', 'Frigorías', 'Equipo típico'],
      filas: [
        ['Dormitorio chico', 'hasta 15 m²', '2.250', 'Split 2.250 / 2.300 F'],
        ['Dormitorio grande o living chico', '15 a 25 m²', '3.000 a 3.500', 'Split 3.000 / 3.200 F'],
        ['Living comedor', '25 a 40 m²', '4.500 a 5.500', 'Split 4.500 / 4.600 F'],
        ['Ambiente integrado grande', 'más de 40 m²', '6.000 o más', 'Split 6.000 F o dos equipos'],
      ],
      nota: 'Valores orientativos para ambientes de 2,5 m de alto. Sumá 10 a 20 % si da al norte u oeste con ventanales, si es último piso o si hay muchas personas o cocina integrada.',
    },
    secciones: [
      {
        h: 'Inverter u on-off: cuál conviene',
        p: [
          'Un aire inverter regula la velocidad del compresor en vez de prenderse y apagarse: mantiene la temperatura más pareja, hace menos ruido y consume bastante menos energía cuando se usa muchas horas.',
          'El on-off es más barato de comprar. Puede alcanzar si lo usás pocas horas por día o en un ambiente de uso ocasional. Si lo vas a prender todas las noches del verano, el inverter suele compensar la diferencia en la factura de luz.',
        ],
      },
      {
        h: 'Frío solo o frío-calor',
        p: [
          'La diferencia de precio entre un equipo solo frío y uno frío-calor suele ser chica, y el frío-calor calefacciona con bomba de calor, más eficiente que una estufa eléctrica común. Para un ambiente que usás todo el año, conviene frío-calor.',
        ],
      },
      {
        h: 'Split, portátil o de ventana',
        p: [
          'El split es el más silencioso y eficiente, pero necesita instalación con un técnico matriculado (casi nunca está incluida en el precio: sumala al presupuesto).',
          'El portátil no necesita instalación fija y se mueve de un ambiente a otro, pero enfría menos por frigoría, hace más ruido y necesita sacar la manguera por una ventana. Sirve para alquileres o para salir del paso.',
        ],
      },
      {
        h: 'Cuándo baja el precio',
        p: [
          'En noviembre las ventas de aires crecen fuerte y varios modelos ya subieron de precio en los días previos al Black Friday. El tachado de "antes" muchas veces está inflado: compará siempre el precio de hoy con su precio habitual, no con el porcentaje.',
          'Si el precio del modelo que querés te cierra, comprá. Si está lejos y no te urge, el Black Friday suele sumar cuotas sin interés; el pico de calor de diciembre, en cambio, suele empujar los precios para arriba.',
        ],
      },
    ],
    categoria: { slug: 'aire-acondicionado', nombre: 'aires acondicionados' },
    comparativa: 'mejores-aires-inverter',
    cta: { href: '/mejores/mejores-aires-inverter', titulo: 'Aires inverter en oferta hoy, comparados con el historial', boton: 'Ver aires inverter de hoy ❄️' },
    faq: [
      {
        q: '¿Cuántas frigorías necesito para 20 m²?',
        a: 'Alrededor de 3.000 frigorías. Si el ambiente da al sol de la tarde o es último piso, conviene un equipo de 3.200 a 3.500 frigorías.',
      },
      {
        q: '¿Conviene un aire inverter?',
        a: 'Sí, si lo vas a usar muchas horas: gasta bastante menos luz, hace menos ruido y mantiene la temperatura más pareja. Para uso ocasional, un on-off puede alcanzar.',
      },
      {
        q: '¿La instalación está incluida?',
        a: 'Casi nunca. Revisá la publicación y sumá el costo de un instalador matriculado, que además suele ser condición para la garantía.',
      },
      {
        q: '¿Conviene esperar al Black Friday para comprar el aire?',
        a: 'Solo si el modelo está lejos de su precio habitual y no te urge. En noviembre los aires son lo que más se vende y varios precios ya están subiendo antes del calor.',
      },
    ],
    enlaces: [
      { href: '/mejores/mejores-aires-inverter', texto: 'Mejores aires inverter de hoy' },
      { href: '/mejores/mejores-aires-acondicionados', texto: 'Mejores aires acondicionados' },
      { href: '/guias/aire-acondicionado-cuantas-frigorias-necesito', texto: 'Cuántas frigorías necesito' },
      { href: '/guias/aire-acondicionado-solo-frio-o-frio-calor', texto: 'Aire solo frío o frío-calor' },
      { href: '/mejores/mejores-ventiladores', texto: 'Mejores ventiladores' },
      { href: '/descuentos-inflados', texto: 'Descuentos inflados de hoy' },
    ],
  },
  // ── 9/11: consolas (Analista de Tendencias: Consolas y Videojuegos +98 % en ML) ──
  {
    slug: 'que-consola-comprar-black-friday',
    titulo: 'Qué consola regalar en Navidad 2026: PS5 Slim, Nintendo Switch 2 o Xbox',
    descripcion:
      'Qué consola comprar en diciembre 2026, para Navidad: PS5 Slim Standard o Digital, PS5 Pro, Nintendo Switch 2 o Xbox Series. Para quién conviene cada una, cómo comparar los combos con juegos y cómo saber si el descuento es real.',
    seoTitulo: 'Qué consola regalar en Navidad 2026: PS5 o Switch 2',
    seoDescripcion:
      'PS5 Slim para fútbol y juego online, Nintendo Switch 2 para jugar en familia y portátil, Xbox Series si usás Game Pass. Para Navidad 2026 en Argentina.',
    pregunta: '¿Qué consola conviene regalar en Navidad 2026?',
    respuestaCorta:
      'Para la mayoría, la PlayStation 5 Slim: es la más elegida para fútbol, acción y juego online con amigos, y se vende con lectora o en versión digital. Para jugar en familia y también en modo portátil, la Nintendo Switch 2; la Xbox Series conviene si vas a usar Game Pass. Antes de pagar, fijate que sea la versión que buscás: con lectora o digital, y con o sin juego incluido.',
    tabla: {
      titulo: 'PS5, Switch 2 o Xbox: para quién es cada una',
      columnas: ['Consola', 'Conviene si…', 'Ojo con'],
      filas: [
        ['PS5 Slim Standard (con lectora)', 'querés juegos físicos, usados o prestados, y fútbol y acción', 'que diga "Standard" o "con lectora"; mirá si el combo trae juegos'],
        ['PS5 Slim Digital', 'comprás todo online y querés ahorrar en la consola', 'no lee discos: los juegos físicos no sirven'],
        ['PlayStation 5 Pro', 'tenés un TV 4K grande y querés la mejor imagen', 'es la más cara y no trae lectora de serie'],
        ['Nintendo Switch 2', 'es para chicos o para jugar en familia, y también portátil', 'que sea Switch 2 y no la Switch original'],
        ['Xbox Series X / S', 'vas a usar Game Pass (catálogo por suscripción)', 'la Series S es más chica y no tiene lectora'],
      ],
      nota: 'Comparación orientativa. El precio real de cada consola cambia todos los días: miralo en las ofertas gamer de abajo.',
    },
    secciones: [
      {
        h: 'PS5 Slim: Standard, Digital o combo con juegos',
        p: [
          'La PS5 que se vende hoy en Argentina es casi siempre la Slim: más chica y liviana que la primera PS5, con 1 TB de almacenamiento según Sony. Viene en dos versiones: Standard, con lectora de discos, y Digital, sin lectora. Las dos tienen la misma potencia y corren los mismos juegos; la diferencia es solo cómo los comprás.',
          'La Digital se puede pasar a Standard más adelante comprando aparte la lectora oficial de Sony, que se enchufa a la consola. Si no sabés si vas a querer juegos físicos, la Standard te ahorra ese paso; si ya comprás todo en la tienda online, la Digital es la opción más barata.',
          'En noviembre la PS5 es de los productos más buscados en Mercado Libre y aparecen muchos combos: consola con uno o dos juegos (Astro Bot, Gran Turismo 7, Fortnite), con un segundo joystick DualSense o con suscripción. Para comparar bien, restá lo que valen por separado los juegos o el joystick que no ibas a comprar: un combo más caro puede salir mejor que la consola sola, o al revés.',
          'Fijate que el título y la ficha digan lo mismo: algunas publicaciones dicen "PS5 Slim" en el título pero son la versión Digital, o son la PS5 original de 2020 (más grande). El modelo figura en la ficha técnica o en la caja (los de la Slim empiezan con CFI-20).',
        ],
      },
      {
        h: 'Qué revisar en la publicación',
        p: [
          'Modelo exacto: con lectora o digital, Slim o Pro, Switch 2 o Switch original. Muchos títulos mezclan versiones: confirmalo en la ficha técnica, no en la foto.',
          'Qué incluye: algunas publicaciones traen un juego o un segundo joystick, y otras no. Compará el precio contra la misma versión con el mismo contenido.',
          'Vendedor y garantía: preferí tiendas oficiales o vendedores con buena reputación y garantía escrita. En consolas importadas, revisá que la garantía sea válida en Argentina.',
        ],
      },
      {
        h: 'Juegos y suscripciones: el gasto que sigue',
        p: [
          'La consola es la mitad del gasto. Para jugar online en PS5 hace falta PlayStation Plus y en Xbox Game Pass Core o Ultimate; en Switch 2, Nintendo Switch Online. Sumalo al presupuesto del año.',
          'Los juegos físicos se pueden revender o prestar; los digitales suelen tener más ofertas pero quedan atados a la cuenta.',
        ],
      },
      {
        h: 'Cómo comprarla bien en el Black Friday',
        p: [
          'Compará el precio de hoy con su precio habitual de esa misma versión: si está igual o por debajo, el descuento es real.',
          'Desconfiá de los porcentajes enormes sobre un precio "de antes" que nunca existió, y de las publicaciones que piden pagar por fuera de Mercado Libre.',
          'Si es un regalo de fin de año, comprar en el Black Friday (27 de noviembre de 2026) te da margen para el envío antes de las fiestas.',
        ],
      },
    ],
    categoria: { slug: 'gamer', nombre: 'gamer' },
    cta: { href: '/categoria/gamer', titulo: 'Consolas y productos gamer en oferta hoy, con el descuento verificado', boton: 'Ver ofertas gamer 🎮' },
    faq: [
      {
        q: '¿Conviene la PS5 con lectora o la digital?',
        a: 'Con lectora si vas a comprar juegos físicos, usados o prestados; la digital es más barata pero solo usa juegos descargados de la tienda online.',
      },
      {
        q: '¿Qué diferencia hay entre la PS5 Slim Standard y la Digital?',
        a: 'Solo la lectora de discos: la Standard lee juegos físicos y la Digital no. La potencia y los juegos son los mismos. A la Digital se le puede agregar después la lectora oficial de Sony, que se compra aparte.',
      },
      {
        q: '¿Conviene la PS5 Slim sola o en combo con juegos?',
        a: 'Conviene el combo si los juegos que trae son los que ibas a comprar igual: restá lo que valen por separado y compará. Si no te interesan, la consola sola suele salir mejor.',
      },
      {
        q: '¿Qué consola conviene para chicos?',
        a: 'La Nintendo Switch 2: se juega en el TV y también portátil, tiene muchos juegos para toda la familia y control parental desde el celular.',
      },
      {
        q: '¿Hace falta pagar una suscripción para jugar online?',
        a: 'En general sí: PlayStation Plus en PS5, Game Pass en Xbox y Nintendo Switch Online en Switch 2. Muchos juegos gratuitos para jugar online son la excepción.',
      },
      {
        q: '¿Conviene esperar al Black Friday para comprar la consola?',
        a: 'Si la versión que querés ya está por debajo de su precio habitual, no hace falta esperar. Si está caro frente a su historial, el Black Friday suele sumar cuotas sin interés y combos con juegos.',
      },
    ],
    enlaces: [
      { href: '/guias/ps5-digital-standard-o-pro', texto: 'PS5 Digital, Standard o Pro: cuál conviene' },
      { href: '/precio/consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025', texto: 'Nintendo Switch 2 + Mario Kart World: precio hoy' },
      { href: '/precio/consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132', texto: 'Nintendo Switch OLED + Mario Wonder: precio hoy' },
      { href: '/precio/nintendo-switch-lite-32gb-azul-mla17974763', texto: 'Nintendo Switch Lite 32 GB azul: ver precio en Mercado Libre' },
      { href: '/precio/mario-kart-world-nintendo-switch-2-fisico-mla51929491', texto: 'Mario Kart World para Switch 2: ver precio en Mercado Libre' },
      { href: '/precio/sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777', texto: 'PlayStation 5 Slim 1 TB Standard: precio hoy' },
      { href: '/precio/joystick-inalambrico-sony-dualsense-para-playstation-5-color-mla33997846', texto: 'Joystick DualSense para PS5: precio hoy' },
      { href: '/mejores/black-friday-gaming', texto: 'PC y monitores gamer para el Black Friday 2026' },
      { href: '/categoria/gamer', texto: 'Ofertas gamer de hoy' },
      { href: '/guias/smart-tv-para-ps5', texto: 'Qué smart TV conviene para la PS5' },
      { href: '/guias/que-joystick-comprar-para-ps5', texto: 'Qué joystick comprar para la PS5' },
      { href: '/mejores/mejores-monitores-gamer', texto: 'Mejores monitores gamer' },
      { href: '/black-friday', texto: 'Todo el Black Friday 2026' },
      { href: '/mejores/black-friday-smart-tv', texto: 'Smart TV en el Black Friday' },
      { href: '/descuentos-inflados', texto: 'Descuentos inflados de hoy' },
    ],
  },
  // ── 21/11: joystick PS5 (Tendencias 20/11: «joystick ps5» entre las búsquedas que más crecen, Consolas +160 %) ──
  {
    slug: 'que-joystick-comprar-para-ps5',
    titulo: 'Qué joystick comprar para PS5 en 2026: DualSense, DualSense Edge o alternativos (y cuánto sale)',
    descripcion:
      'Qué joystick conviene para la PS5: DualSense original, DualSense Edge o un control alternativo. Qué cambia entre ellos, si sirve el de PS4, cuánto se vio el DualSense en Mercado Libre antes del Black Friday 2026 y qué revisar en la publicación.',
    pregunta: '¿Qué joystick conviene comprar para la PS5?',
    respuestaCorta:
      'Para la mayoría, el DualSense original de Sony: es el que trae la consola, tiene vibración háptica y gatillos adaptativos, y funciona con todos los juegos de PS5. El DualSense Edge conviene solo si jugás competitivo y querés botones traseros y palancas reemplazables. Un joystick alternativo puede salir más barato, pero fijate que diga compatible con PS5 (muchos genéricos son solo para PS4 o PC). El joystick de PS4 (DualShock 4) se puede usar en la PS5, pero solo con juegos de PS4. En nuestro catálogo del 18 y 19/11/2026, el DualSense de Sony en oferta se vio a $144.999.',
    tabla: {
      titulo: 'Joysticks para PS5 en oferta (precios vistos en nuestro catálogo de Mercado Libre, noviembre 2026)',
      columnas: ['Joystick', 'Para quién', 'Precio visto', 'Fecha'],
      filas: [
        ['Sony DualSense blanco (CFI-ZCT1W)', 'segundo joystick o reemplazo del original', '$144.999', '18/11'],
        ['Sony DualSense Midnight Black + cable USB', 'el mismo control, en negro y con cable para PC', '$144.999', '19/11'],
        ['Sony DualSense Edge', 'juego competitivo: botones traseros y palancas cambiables', 'sin precio verificado en nuestro catálogo', '—'],
        ['Joystick genérico bluetooth (PS4, PS3, PC, celular)', 'PC o juegos de PS4; no figura PS5 en la compatibilidad', '$54.579', '09/11'],
      ],
      nota: 'Precios de Mercado Libre vistos en la fecha indicada; cambian todos los días. Las ofertas gamer de hoy, con su precio actual, están más abajo.',
    },
    secciones: [
      {
        h: 'DualSense original: el que conviene a casi todos',
        p: [
          'El DualSense es el joystick oficial de la PS5 y el que viene en la caja. Tiene vibración háptica (se sienten distintas texturas y golpes), gatillos adaptativos que ofrecen resistencia según el juego, micrófono incorporado, entrada para auriculares y batería recargable por USB-C.',
          'Si buscás un segundo joystick para jugar de a dos (fútbol, carreras, juegos en familia) o reemplazar uno que empezó a fallar, es la opción más segura: funciona con todos los juegos y se actualiza desde la consola.',
          'Viene en varios colores (blanco, Midnight Black y ediciones especiales). Por dentro son iguales: el color no cambia las funciones, a veces sí el precio.',
        ],
      },
      {
        h: 'DualSense Edge: solo si jugás competitivo',
        p: [
          'El DualSense Edge es la versión «pro» de Sony: suma botones traseros configurables, palancas que se cambian si se gastan (el famoso drift), gatillos con recorrido ajustable y perfiles que se guardan en el control. Viene con estuche y cable trenzado.',
          'Cuesta bastante más que el DualSense común. Conviene si pasás muchas horas en shooters o juegos online y aprovechás los botones traseros; para jugar de vez en cuando o de a dos en el sillón, el DualSense estándar alcanza.',
        ],
      },
      {
        h: 'Joysticks alternativos y el de PS4: qué funciona y qué no',
        p: [
          'Hay controles de otras marcas con licencia oficial para PS5 y muchos genéricos más baratos. Antes de comprar, mirá que la publicación diga «compatible con PS5»: muchos genéricos dicen PS4, PS3 o PC y en la PS5 no sirven para los juegos nuevos.',
          'El DualShock 4 (el joystick de la PS4) se conecta a la PS5, pero Sony lo habilita solo para juegos de PS4. Si ya tenés uno, sirve para jugar esos juegos de a dos; para los de PS5 hace falta un DualSense o un control compatible con PS5.',
          'Los alternativos no suelen tener vibración háptica ni gatillos adaptativos. Si te importa sentir el juego como fue pensado, el original de Sony vale la diferencia.',
        ],
      },
      {
        h: 'Qué revisar en la publicación',
        p: [
          'Que sea original: el DualSense de Sony trae el modelo en la caja y en la ficha (por ejemplo, CFI-ZCT1W en el blanco). Desconfiá de precios muy por debajo del resto y de fotos sin la caja.',
          'Vendedor y garantía: preferí tiendas oficiales o vendedores con buena reputación y garantía escrita válida en Argentina.',
          'Qué incluye: algunos traen cable USB-C y otros no. El cable sirve para cargarlo y para usarlo en la PC.',
        ],
      },
      {
        h: '¿Conviene esperar al Black Friday?',
        p: [
          'El Black Friday 2026 es el viernes 27 de noviembre y el Cyber Monday el lunes 30. Los joysticks suelen entrar en promoción junto con las consolas, y algunos combos de PS5 traen un segundo DualSense: si vas a comprar consola, compará el combo contra la consola sola más el joystick aparte.',
          'Si el joystick es un regalo de fin de año, comprarlo en el Black Friday te deja margen para el envío. Mirá el historial de precios: un «súper descuento» sobre un precio que nunca se cobró no es ahorro real.',
        ],
      },
    ],
    categoria: { slug: 'gamer', nombre: 'gamer' },
    cta: { href: '/categoria/gamer', titulo: 'Joysticks, consolas y productos gamer en oferta hoy, con el descuento verificado', boton: 'Ver ofertas gamer 🎮' },
    faq: [
      {
        q: '¿Cuánto sale un joystick de PS5 en Argentina?',
        a: 'En nuestro catálogo de Mercado Libre del 18 y 19/11/2026, el DualSense original de Sony en oferta se vio a $144.999 (blanco y Midnight Black). El DualSense Edge cuesta bastante más. El precio cambia todos los días: el de hoy está en las ofertas gamer.',
      },
      {
        q: '¿El joystick de PS4 sirve para la PS5?',
        a: 'Sí, pero solo para juegos de PS4 que corren en la PS5. Para los juegos de PS5 hace falta un DualSense o un control que diga compatible con PS5.',
      },
      {
        q: '¿Qué diferencia hay entre el DualSense y el DualSense Edge?',
        a: 'El Edge suma botones traseros, palancas reemplazables, gatillos con recorrido ajustable y perfiles guardados, y viene con estuche. Para jugar de forma casual o de a dos, el DualSense común alcanza.',
      },
      {
        q: '¿Los joysticks genéricos funcionan en la PS5?',
        a: 'Solo si dicen compatible con PS5. Muchos genéricos son para PS4, PS3 o PC y en la PS5 no sirven para juegos nuevos. Además no suelen tener vibración háptica ni gatillos adaptativos.',
      },
      {
        q: '¿El DualSense se puede usar en la PC?',
        a: 'Sí, por cable USB-C o por bluetooth. Muchos juegos de PC lo reconocen directamente; algunas publicaciones lo venden con el cable incluido.',
      },
    ],
    enlaces: [
      { href: '/categoria/gamer', texto: 'Ofertas gamer de hoy' },
      { href: '/guias/que-consola-comprar-black-friday', texto: 'Qué consola comprar en el Black Friday' },
      { href: '/guias/smart-tv-para-ps5', texto: 'Qué smart TV conviene para la PS5' },
      { href: '/black-friday', texto: 'Black Friday 2026' },
      { href: '/descuentos-inflados', texto: 'Descuentos inflados de hoy' },
    ],
  },
  {
    slug: 'mejores-aires-acondicionados-black-friday-2026',
    titulo: 'Mejores aires acondicionados para el verano 2026-27 en Argentina',
    descripcion:
      'Qué aire acondicionado conviene en diciembre 2026 en Argentina: frigorías, inverter y cómo detectar un descuento inflado antes del verano.',
    seoTitulo: 'Mejores aires acondicionados diciembre 2026 Argentina',
    seoDescripcion:
      'Para hasta 20 m², el Samsung split inverter de 2580 frigorías; para unos 30 m², el LG DualCool de 4500. Qué aire comprar en diciembre, antes del calor.',
    pregunta: '¿Qué aire acondicionado conviene comprar en diciembre 2026 en Argentina?',
    respuestaCorta:
      'Para un ambiente de hasta 20 m², el Samsung split inverter frío/calor de 2580 frigorías: el inverter gasta menos luz y hace menos ruido si lo usás muchas horas. Para unos 30 m², el LG DualCool de 4500 frigorías. La instalación casi nunca viene incluida: sumala al presupuesto y pedí turno antes del calor fuerte de diciembre y enero.',
    tabla: {
      titulo: 'Frigorías orientativas según los m² del ambiente',
      columnas: ['Ambiente', 'Superficie aprox.', 'Frigorías de referencia', 'Tipo de equipo habitual'],
      filas: [
        ['Dormitorio chico', 'hasta 15 m²', '2.250', 'Split ~2.250 / 2.300 F'],
        ['Dormitorio grande o living chico', '15 a 25 m²', '3.000 a 3.500', 'Split ~3.000 / 3.200 F'],
        ['Living comedor', '25 a 40 m²', '4.500 a 5.500', 'Split ~4.500 / 4.600 F'],
        ['Ambiente integrado grande', 'más de 40 m²', '6.000 o más', 'Split ~6.000 F o dos equipos'],
      ],
      nota: 'Valores orientativos para un techo de unos 2,50 m, con la regla volumen (m² × altura) × 50 frigorías, la misma de la calculadora de frigorías del sitio. Sumá 10 a 20 % si da al norte o al oeste con ventanales, si es último piso, si el techo es de chapa o si hay varias personas o cocina integrada. Ante la duda, un técnico matriculado puede dimensionar el equipo en el lugar. No es un presupuesto ni un ranking de modelos.',
    },
    secciones: [
      {
        h: 'Conviene comprar el aire en el Black Friday o esperar',
        p: [
          'El Black Friday 2026 cae el viernes 27 de noviembre, justo cuando en Argentina ya se siente el calor y mucha gente se acuerda del aire. Eso tiene dos caras. De un lado, hay más publicaciones en oferta, más cuotas y más atención sobre el rubro. Del otro, sube la demanda: los instaladores se empiezan a llenar y, si dejás todo para diciembre o enero, podés terminar con el equipo comprado y sin fecha de instalación para los días de más calor.',
          'La fecha sola no alcanza para decidir. En climatización es bastante común ver un precio tachado alto y un “súper descuento” que no se sostiene cuando lo comparás con lo que ese mismo producto venía saliendo en las semanas anteriores. El dato útil no es el porcentaje de la ficha: es cómo se compara el precio de hoy con el historial de ese modelo, o si está más caro que hace diez días con un cartel de descuento.',
          'Una forma simple de resolverlo: elegí el equipo (frigorías, inverter, frío-calor), anotá el precio actual y mirá el historial. Si el precio de hoy te cierra y el resto te cierra (envío, garantía, instalación), conviene comprarlo ahora, aunque falten días para el 27/11. Esperar solo tiene sentido cuando el precio de hoy está claramente por encima de lo que venía saliendo y no te urge instalarlo esta semana. En la página de Black Friday están las ofertas del evento; el precio de los inverter, en la página de precio de aire inverter.',
          'A veces el evento suma cuotas sin interés o un cupón que baja el costo final sin que el precio de lista se mueva. Eso puede mejorar la compra, pero no convierte en ofertón a un equipo que ya se vendía a ese valor. El Black Friday es un buen momento para mirar aires, no una fecha en la que todo baja. La decisión correcta es modelo, frigorías, historial e instalación, no el calendario solo.',
        ],
      },
      {
        h: 'Cuántas frigorías según el ambiente',
        p: [
          'Antes de enamorarte de un descuento, fijate si el equipo da para el ambiente. Un split corto de frigorías trabaja forzado en los días de más calor y suele gastar más luz. Uno muy grande para un cuarto chico no es grave en la misma medida, pero pagás de más. Lo razonable es ir a la capacidad justita o un escalón arriba.',
          'Una regla práctica muy usada en Argentina es esta: medí el largo y el ancho para tener los metros cuadrados, multiplicá por la altura del techo (en muchos departamentos, entre 2,50 y 2,70 m) y al volumen en m³ multiplicálo por 50. El resultado son las frigorías aproximadas. Después elegí el equipo de capacidad igual o inmediatamente superior. Un ejemplo: un living de 20 m² con techo de 2,50 m da 20 × 2,50 × 50 = 2.500 frigorías; conviene mirar un equipo de 2.750 a 3.000, o un poco más si da al sol.',
          'La tabla de arriba traduce esa cuenta a tamaños de ambiente habituales, con techo de unos 2,50 m. No reemplaza una visita técnica, pero te evita comprar a ciegas. Si el ambiente da al norte o al oeste con ventanales, si es último piso, si el techo es de chapa o si suelen estar varias personas o hay cocina integrada, sumá un 10 a 20 % a esa referencia. Un living-comedor de más de 40 m² a veces se resuelve mejor con un equipo de 6.000 frigorías o con dos splits más chicos, uno por zona.',
          'Si no querés hacer la cuenta a mano, en el sitio está la calculadora de frigorías, que usa el mismo criterio. También hay una guía específica sobre cuántas frigorías necesitás. El punto es no elegir el aire del Black Friday solo por el precio: un 3.000 frigorías barato no va a rendir en un living de 35 m².',
        ],
      },
      {
        h: 'Inverter y frío/calor: lo que cambia el total del año',
        p: [
          'Un aire on-off (convencional) prende el compresor a fondo y lo apaga cuando llega a la temperatura: se siente el arranque y el consumo pega saltos. Un inverter regula la velocidad del compresor y se queda en un régimen más parejo. Por eso suele hacer menos ruido, mantener mejor la temperatura y gastar menos luz cuando lo usás muchas horas, que es el caso típico de un dormitorio a la noche o un living a la tarde en enero.',
          'El inverter sale más caro de entrada. Si lo vas a prender de vez en cuando, un on-off puede alcanzar. Si va a estar varias horas por día en el verano —o también en invierno, si es frío-calor—, esa diferencia se discute en la factura de luz y en el confort, no solo en el precio de la caja. El dato comparable está en la etiqueta de eficiencia energética, obligatoria en Argentina: ahí figuran la clase y el consumo de referencia. Con esa potencia se puede estimar el uso en la calculadora de consumo eléctrico del sitio.',
          'Entre solo frío y frío-calor, la diferencia de precio suele ser menor de lo que la gente imagina, y el frío-calor calefacciona con bomba de calor, en general más eficiente que una estufa eléctrica común. Para un ambiente que usás todo el año, casi siempre conviene frío-calor. Si ya tenés calefacción a gas en ese cuarto, un solo frío puede servir; aun así, mirá la diferencia real de precio antes de descartarlo.',
          'La instalación de un split (caños, gas refrigerante, obra y puesta en marcha) casi nunca está incluida. Pedí presupuesto a un instalador matriculado antes de comprar y preguntá si la garantía lo pide. En diciembre esos turnos se llenan: si comprás el 27/11 o antes, tenés más margen para agendar. Las ofertas de inverter de hoy están en la landing de aires inverter en oferta.',
        ],
      },
      {
        h: 'Qué modelos calidad-precio mirar este 27/11',
        p: [
          '“Calidad-precio” en un aire no es el de menor precio del listado. Es el que tiene las frigorías correctas, inverter si lo vas a usar seguido, frío-calor si el ambiente se usa todo el año, garantía y servicio técnico en el país, y un precio de hoy que se sostiene contra el historial. Un equipo sin garantía clara o con una publicación que no detalla frigorías ni si es inverter puede ser barato en la tarjeta y caro después, cuando hay que instalarlo o reclamar.',
          'No tiene sentido copiar acá un ranking fijo de modelos: los precios y el stock cambian varias veces por semana, y esa foto ya está en la comparativa de aires y en la categoría, que se actualizan con el catálogo del día. Lo que sí conviene llevar al Black Friday es una lista corta según el ambiente, y chequear ese día (o antes, si el precio te cierra) estos perfiles:',
          'Dormitorio chico (hasta unos 15 m²): split inverter frío-calor de alrededor de 2.250 frigorías, de una marca con garantía oficial en Argentina. Mirá abajo los aires con mejor precio hoy y priorizá el que esté en oferta o por debajo de su precio habitual.',
          'Dormitorio grande o living chico: split inverter frío-calor de 3.000 a 3.200 frigorías, que es el corte más buscado para departamentos. En la tira de ofertas de aires de abajo vas a ver cuáles están más baratos hoy.',
          'Living comedor: split inverter frío-calor de alrededor de 4.500 frigorías. Antes de comprar fijate que la publicación aclare las frigorías, si es inverter y si incluye la instalación o no.',
          'Ambiente integrado de más de 40 m²: split inverter de unas 6.000 frigorías, o dos equipos más chicos. Revisá abajo los aires con mejor precio del día y compará contra el historial antes de decidir.',
          'Al comparar, mirá que la ficha de Mercado Libre coincida con lo que buscás (frigorías, inverter, frío-calor) y no te quedes solo con el título. Si dos publicaciones parecen el mismo equipo y una está bastante más barata, revisá vendedor, garantía y si es un modelo equivalente. La comparativa y la categoría muestran qué hay hoy, sin armar una tabla paralela acá.',
        ],
      },
      {
        h: 'El truco del precio “de lista” en climatización',
        p: [
          'En los meses previos al verano, los aires son de los rubros donde más se ve el descuento de cartelería: un precio “anterior” alto, un porcentaje llamativo y un precio actual que, en realidad, ya se venía cobrando o incluso estaba más barato la semana pasada. No hace falta discutir si todos los descuentos son falsos. Alcanza con no creerle al tachado y contrastar cada modelo con su historial.',
          'El criterio que usamos en Cazador de Ofertas AR es ese: si el precio anterior que muestra la oferta nunca se sostuvo (o el producto ya se había vendido al menos un 5 % más barato antes), el descuento está inflado y no entra en el listado de ofertas reales. Cuando hay historial suficiente y el precio de hoy bajó respecto de su precio habitual, lo marcamos como «bajó respecto de su precio habitual». El detalle está en la página de metodología, y los casos del día aparecen en descuentos inflados.',
          'Antes de pagar, hacé este recorrido corto. Confirmá frigorías, inverter y frío-calor. Sumá instalación, envío y si hay que subir el equipo al piso. Compará el precio de hoy con el historial, no con el “antes” de la ficha. Si hace falta, pegá el link de la publicación en el verificador de la home. Si el 27/11 el número no es mejor que el de esta semana, no es un mal negocio perderte el Black Friday: es evitar pagar un cartel. Las ofertas del evento están en la página de Black Friday; las de este rubro, en la categoría de aires.',
        ],
      },
    ],
    categoria: { slug: 'aire-acondicionado', nombre: 'aires acondicionados' },
    comparativa: 'mejores-aires-inverter',
    cta: {
      href: '/ofertas/aires-acondicionados-inverter-en-oferta',
      titulo: 'Aires inverter en oferta hoy, con el descuento verificado',
      boton: 'Ver aires inverter en oferta ❄️',
    },
    faq: [
      {
        q: '¿El Black Friday baja de verdad los aires acondicionados en Argentina?',
        a: 'A veces sí, a veces no. El 27 de noviembre de 2026 puede haber mejor precio, cuotas o cupones, pero en climatización también es habitual un tachado inflado. Lo que decide es el historial: si el precio de hoy es bueno frente a días previos, no hace falta esperar; si está más caro que en días previos, conviene seguirlo y compararlo ese día.',
      },
      {
        q: '¿Cuántas frigorías necesito para un depto de 40 m²?',
        a: 'Depende de si esos 40 m² son un solo ambiente y de la altura del techo. Con 2,50 m de alto, la regla del volumen × 50 da unas 5.000 frigorías (40 × 2,50 × 50). En la tabla, un living de 25 a 40 m² entra en 4.500 a 5.500, y uno de más de 40 m² en 6.000 o más, o en dos equipos. Si da al sol, es último piso o hay cocina integrada, sumá 10 a 20 %.',
      },
      {
        q: '¿Inverter vale la diferencia de precio?',
        a: 'Si lo vas a usar muchas horas, en general sí: regula el compresor, hace menos ruido, mantiene mejor la temperatura y suele gastar menos luz que un on-off. Para uso ocasional, un convencional puede alcanzar. La comparación de consumo hay que hacerla con la etiqueta de eficiencia energética del modelo (obligatoria en Argentina), no con un número genérico.',
      },
      {
        q: '¿El precio del split incluye la instalación?',
        a: 'Casi nunca. Revisá la publicación, pedí presupuesto a un instalador matriculado antes de comprar y preguntá si la garantía lo pide. En diciembre y enero esos turnos se llenan: si comprás en el Black Friday o antes, conviene agendar la instalación lo antes posible.',
      },
    ],
    enlaces: [
      { href: '/mejores/black-friday-aires-acondicionados', texto: 'Aires del Black Friday 2026' },
      { href: '/categoria/aire-acondicionado', texto: 'Ofertas de aire acondicionado' },
      { href: '/ofertas/aires-acondicionados-inverter-en-oferta', texto: 'Aires inverter en oferta hoy' },
      { href: '/mejores/mejores-aires-acondicionados', texto: 'Comparativa de aires acondicionados' },
      { href: '/precio-hoy/aire-acondicionado-inverter', texto: 'Precio de aire inverter hoy' },
      { href: '/black-friday', texto: 'Black Friday 2026' },
      { href: '/calculadora-frigorias', texto: 'Calculadora de frigorías ❄️' },
      { href: '/guias/cuantas-frigorias-necesito-aire-acondicionado', texto: 'Cuántas frigorías necesito' },
      { href: '/guias/aire-acondicionado-inverter-o-convencional', texto: 'Inverter o convencional' },
      { href: '/guias/como-saber-si-un-descuento-de-mercado-libre-es-real', texto: 'Cómo saber si un descuento es real' },
      { href: '/descuentos-inflados', texto: 'Descuentos inflados de hoy' },
    ],
    fuentes: [
      {
        texto: 'Secretaría de Energía de la Nación: eficiencia energética y etiquetado',
        url: 'https://www.argentina.gob.ar/economia/energia/eficiencia-energetica',
      },
      {
        texto: 'IRAM: normas de etiquetado de eficiencia energética por producto',
        url: 'https://www.iram.org.ar/',
      },
    ],
  },
  // ── 13/11: lavarropas Black Friday (guía 2 BF) ──
  {
    slug: 'mejores-lavarropas-black-friday-2026',
    titulo: 'Mejores lavarropas en oferta en diciembre 2026 (Argentina)',
    descripcion:
      'Qué lavarropas o lavasecarropas conviene en diciembre 2026 en Argentina: kilos, carga, inverter y cómo verificar el descuento contra el historial.',
    seoTitulo: 'Mejores lavarropas diciembre 2026 Argentina',
    seoDescripcion:
      'Para una familia, el Samsung Ecobubble de 10,5 kg; para 1 a 3 personas, el Drean de 6 kg; lavasecarropas TCL 10/7 kg. Ofertas de diciembre 2026.',
    pregunta: '¿Qué lavarropas conviene comprar en diciembre 2026 en Argentina?',
    respuestaCorta:
      'Para una familia, el Samsung Ecobubble de 10,5 kg: alcanza para acolchados y lavados grandes. Para 1 a 3 personas, el Drean automático de 6 kg; si no tenés dónde tender, el lavasecarropas TCL inverter de 10/7 kg lava y seca en el mismo equipo. Medí el lugar antes de comprar y confirmá si el envío lo sube al piso.',
    tabla: {
      titulo: 'Capacidad orientativa según el tamaño del hogar',
      columnas: ['Hogar', 'Capacidad de lavado', 'Qué suele alcanzar'],
      filas: [
        ['1 a 3 personas', '6 a 7 kg', 'Uso cotidiano, prendas y toallas'],
        ['3 o 4 personas, o acolchados', '8 kg o más', 'Familia tipo y algunos textiles grandes'],
        ['Familia grande o mucho volumen', '10 a 11 kg', 'Varias cargas por semana o prendas voluminosas'],
        ['Poco espacio y también querés secar', 'Lavasecarropas (mirá ambos kilos)', 'Lava y seca en un solo equipo; el kilo de secado suele ser menor'],
      ],
      nota: 'Valores de referencia de ropa seca, alineados con la guía de qué lavarropas comprar. No son un ranking de modelos ni un precio. En un lavasecarropas siempre hay que mirar la capacidad de lavado y la de secado: no son la misma. Medí el lugar (ancho, profundidad, alto y, en carga superior, el espacio para la tapa) y dejá centímetros atrás para las mangueras.',
    },
    secciones: [
      {
        h: 'Vale la pena comprar el lavarropas en el Black Friday',
        p: [
          'El Black Friday 2026 cae el viernes 27 de noviembre. Es una fecha en la que suelen aparecer más publicaciones en oferta, a veces con cuotas o cupones. Eso no significa que todo baje. En electrodomésticos grandes también se ve un precio tachado alto y un porcentaje llamativo, cuando el valor de hoy es el mismo —o incluso más caro— que el de las semanas anteriores.',
          'La forma útil de decidir no es el calendario solo. Elegí primero el tipo de equipo (kilos, carga frontal o superior, inverter, lavarropas o lavasecarropas), anotá el precio actual y comparalo con el historial. Si el precio de hoy te cierra y el resto te cierra (medidas, envío, garantía, instalación de las mangueras), conviene comprarlo ahora, aunque falten días para el 27/11. Esperar solo tiene sentido cuando el precio de hoy está claramente por encima de lo que venía saliendo y no te urge tenerlo esta semana.',
          'Un lavarropas no se elige el mismo día en cinco minutos si no mediste el lugar. Antes del evento, confirmá ancho, profundidad y alto, el paso por la puerta y si el envío incluye subirlo al piso y retirar el usado. En la página de Black Friday están las ofertas del evento; las de este rubro, en la categoría de lavarropas y en el precio de lavarropas automático de hoy. Abajo va una tira con lavarropas y lavasecarropas en oferta, actualizada con el catálogo del día.',
        ],
      },
      {
        h: 'Cuántos kilos según la casa',
        p: [
          'La capacidad se indica en kilos de ropa seca. Un equipo corto para la casa se llena antes, lava peor si lo sobrecargás y te obliga a más ciclos por semana. Uno muy grande no es grave, pero pagás de más y, si siempre lo usás con poca carga, no lo aprovechás. Lo razonable es ir a la capacidad justita o un escalón arriba.',
          'Como referencia, la misma que usamos en la guía de qué lavarropas comprar: para 1 a 3 personas suelen alcanzar 6 a 7 kg; para una familia, o si lavás acolchados y frazadas, 8 kg o más. Si el volumen de ropa es alto, 10 a 11 kg da más aire. La tabla de arriba resume esos cortes. Un 11 kg tiene sentido si lo vas a llenar; si no, un 7 u 8 kg bien elegido rinde mejor.',
          'En un lavasecarropas hay que mirar dos cifras, no una. El kilo de lavado y el de secado no coinciden: el tambor suele secar menos ropa de la que lava, y si cargás el máximo de lavado, a veces hay que sacar prendas antes de secar. Si tu idea es lavar y secar la misma carga de una vez, guiate por la capacidad de secado, no solo por la de lavado.',
          'Para ver qué hay hoy en cada rango, mirá abajo la tira de ofertas: ahí están los equipos del catálogo del día, con el descuento contrastado contra el historial. Esta guía no arma un ranking fijo, porque precios y stock cambian seguido.',
        ],
      },
      {
        h: 'Carga frontal vs superior, e inverter',
        p: [
          'La carga frontal lava por volteo: suele usar menos agua, ser más suave con la ropa y centrifugar más fuerte, así que la ropa sale más seca. Los ciclos son más largos y hay que agacharse para cargar. También es el formato habitual de los lavasecarropas. Medí bien el frente y el espacio para abrir la puerta.',
          'La carga superior, en general, sale más económica, tiene ciclos más cortos y en muchos modelos se puede agregar una prenda en el medio del lavado. Es más cómoda si no querés agacharte. A cambio, suele gastar más agua y el centrifugado puede ser menos intenso. Los semiautomáticos son la opción más barata, pero hay que pasar la ropa a mano al centrifugado: sirven si buscás precio y no te molesta ese paso; no son el mismo producto que un automático.',
          'El motor inverter regula la velocidad según la carga, sin escobillas. Suele hacer menos ruido, vibrar menos y ser más eficiente que un motor convencional. Cuesta algo más y conviene sobre todo si lavás seguido. Revisá los años de garantía del motor, no solo la del equipo.',
          'Dos datos más, que no vienen en el cartel de oferta. El centrifugado: con 1.000 rpm o más la ropa sale más seca. Y la etiqueta de eficiencia energética, obligatoria en Argentina, indica la clase y el consumo por ciclo. Calentar agua es lo que más gasta; lavar en frío baja mucho ese consumo. Con ese dato se puede estimar el uso en la calculadora de consumo eléctrico del sitio.',
        ],
      },
      {
        h: 'Lavarropas vs lavasecarropas',
        p: [
          'Un lavarropas solo lava. Para secar, después va al tendal, a un secarropas aparte o a un lavasecarropas, que hace las dos cosas en el mismo tambor. La pregunta no es cuál es “mejor” en abstracto: es qué entra en tu casa y cómo lavás.',
          'El lavasecarropas conviene cuando no hay lugar para dos equipos, no hay tendal o querés sacar la ropa lista en un ciclo. A cambio, el secado suele ser más lento, admite menos kilos que el lavado y el equipo sale más caro que un lavarropas equivalente. Si lavás mucho y tenés espacio, dos aparatos separados suelen ser más rápidos: podés lavar una carga mientras se seca otra. Un secarropas con bomba de calor gasta menos que uno por resistencia, a costa de un precio mayor; eso se detalla en la guía que compara lavasecarropas, secarropas y bomba de calor.',
          'Si el problema es el espacio o el clima húmedo y las cargas no son enormes, mirá lavasecarropas y fijate los dos kilos (lavado y secado). Si el problema es el volumen de ropa y hay lugar, un lavarropas de 8 kg o más, con buen centrifugado, suele alcanzar, y el secado lo resolvés aparte. En la tira de ofertas de abajo vas a ver de los dos tipos, cuando haya stock del día: confirmá si es lavarropas o lavasecarropas antes de comparar precios.',
        ],
      },
      {
        h: 'Qué modelos calidad-precio mirar este 27/11',
        p: [
          '“Calidad-precio” en un lavarropas no es el de menor precio del listado. Es el que tiene los kilos correctos para la casa, el tipo de carga que te sirve, inverter si lavás seguido, garantía y servicio técnico en el país, y un precio de hoy que se sostiene contra el historial. Una publicación que no aclara kilos, rpm o si es automático puede ser barata en la tarjeta y cara después, cuando no entra en el lugar o no hace lo que esperabas.',
          'No tiene sentido copiar acá un ranking fijo: los precios y el stock cambian seguido, y esa foto ya está en la comparativa y en la categoría. Lo que sí conviene llevar al Black Friday es una lista corta según el hogar, y chequear ese día —o antes, si el precio te cierra— estos perfiles, en la tira de ofertas de abajo:',
          'Si son 1 a 3 personas, empezá por automáticos de 6 a 7 kg. Con poco espacio o si preferís no agacharte, carga superior; si priorizás menos agua y un centrifugado más fuerte, carga frontal.',
          'Si son 3 o 4 personas, o si lavás acolchados, subí a 8 kg o más. Confirmá medidas y rpm (1.000 o más ayudan a que la ropa salga más seca).',
          'Si el volumen de ropa es alto, o querés menos cargas por semana, mirá 10 a 11 kg. Tiene sentido solo si vas a usar esa capacidad; si no, un 8 kg bien elegido puede ser mejor compra.',
          'Si no hay lugar para un secarropas aparte y necesitás secar en casa, mirá lavasecarropas y compará los dos kilos, no solo el de lavado. En la tira de abajo van a aparecer los que estén en oferta hoy. Usá esa lista para elegir el equipo concreto; esta sección es solo para acotar el tipo.',
        ],
      },
      {
        h: 'Cómo verificar el descuento contra el historial',
        p: [
          'En electrodomésticos grandes es habitual el descuento de cartelería: un precio “anterior” alto, un porcentaje llamativo y un precio actual que ya se venía cobrando, o que incluso estaba más barato la semana pasada. No hace falta discutir si todos los descuentos son falsos. Alcanza con no creerle al tachado y contrastar cada equipo con su historial.',
          'El criterio que usamos en Cazador de Ofertas AR es ese: si el precio anterior que muestra la oferta nunca se sostuvo (o el producto ya se había vendido al menos un 5 % más barato antes), el descuento está inflado y no entra en el listado de ofertas reales. Cuando hay historial suficiente y el precio de hoy bajó respecto de su precio habitual, lo marcamos como «bajó respecto de su precio habitual». El detalle está en la página de metodología, y los casos del día aparecen en descuentos inflados.',
          'Antes de pagar, confirmá kilos, tipo de carga, si es automático y, en un lavasecarropas, la capacidad de secado. Medí el lugar y preguntá si el envío incluye subirlo al piso. Compará el precio de hoy con el historial, no con el “antes” de la ficha. Si hace falta, pegá el link en el verificador de la home. Si el 27/11 el número no es mejor que el de esta semana, no es un mal negocio perderte el Black Friday: es evitar pagar un cartel. Las ofertas del evento están en la página de Black Friday; las de este rubro, en la categoría de lavarropas.',
        ],
      },
    ],
    categoria: { slug: 'lavarropas', nombre: 'lavarropas' },
    comparativa: 'mejores-lavarropas',
    cta: {
      href: '/mejores/mejores-lavarropas',
      titulo: 'Lavarropas y lavasecarropas en oferta hoy, con el descuento verificado',
      boton: 'Ver lavarropas en oferta 🧺',
    },
    faq: [
      {
        q: '¿El Black Friday tiene buenos precios de lavarropas en Argentina?',
        a: 'A veces sí, a veces no. El 27 de noviembre de 2026 puede haber mejor precio, cuotas o cupones, pero en electrodomésticos grandes también es habitual un tachado inflado. Lo que decide es el historial: si el precio de hoy es bueno frente a días previos, no hace falta esperar; si está más caro que en días previos, conviene seguirlo y compararlo ese día.',
      },
      {
        q: '¿Carga frontal o superior en 2026?',
        a: 'Carga frontal si buscás gastar menos agua, cuidar la ropa y un centrifugado más fuerte; es además el formato habitual de los lavasecarropas. Carga superior si priorizás precio, ciclos más cortos y cargar sin agacharte. Los semiautomáticos son más baratos, pero hay que pasar la ropa a mano al centrifugado.',
      },
      {
        q: '¿Cuántos kilos convienen para 3 o 4 personas?',
        a: 'En general, 8 kg o más. Para 1 a 3 personas suelen alcanzar 6 a 7 kg; si lavás acolchados o el volumen de ropa es alto, conviene subir. La capacidad se indica en kilos de ropa seca. En un lavasecarropas, mirá también el kilo de secado, que suele ser menor que el de lavado.',
      },
      {
        q: '¿Cómo sé si el precio de hoy es el mínimo que registraron?',
        a: 'En Cazador de Ofertas AR comparamos cada oferta contra el historial del producto. Si el precio de hoy bajó respecto de su precio habitual, lo marcamos como «bajó respecto de su precio habitual». Si el tachado anuncia un descuento pero el producto ya estuvo más barato, lo consideramos inflado. También podés pegar el link en el verificador de la home.',
      },
      {
        q: '¿Conviene un lavasecarropas o un lavarropas solo?',
        a: 'Un lavasecarropas conviene si no hay lugar para dos equipos o si necesitás secar en casa sin tendal: lava y seca en la misma máquina, aunque el secado es más lento y admite menos ropa. Si hay espacio y lavás mucho, un lavarropas (y, si hace falta, un secarropas aparte) suele ser más rápido. Mirá abajo las ofertas del día.',
      },
    ],
    enlaces: [
      { href: '/mejores/black-friday-lavarropas', texto: 'Lavarropas elegidos para el Black Friday 2026' },
      { href: '/categoria/lavarropas', texto: 'Ofertas de lavarropas' },
      { href: '/guias/que-lavarropas-comprar', texto: 'Qué lavarropas comprar' },
      { href: '/precio-hoy/lavarropas-automatico', texto: 'Precio de lavarropas automático hoy' },
      { href: '/mejores/mejores-lavarropas', texto: 'Comparativa de lavarropas' },
      { href: '/guias/lavasecarropas-secarropas-o-bomba-de-calor', texto: 'Lavasecarropas o secarropas' },
      { href: '/guias/lavarropas-carga-frontal-o-superior', texto: 'Carga frontal o superior' },
      { href: '/guias/lavarropas-inverter-que-es-y-conviene', texto: 'Lavarropas inverter: qué es' },
      {
        href: '/precio/lavasecarropas-samsung-wd11t504-control-ia-white-11kg-7kg-blanco-mla74715247',
        texto: 'Historial de un lavasecarropas 11 kg',
      },
      { href: '/black-friday', texto: 'Black Friday 2026' },
      { href: '/guias/como-saber-si-un-descuento-de-mercado-libre-es-real', texto: 'Cómo saber si un descuento es real' },
      { href: '/descuentos-inflados', texto: 'Descuentos inflados de hoy' },
      { href: '/calculadora-consumo-electrico', texto: 'Calculadora de consumo ⚡' },
    ],
    fuentes: [
      {
        texto: 'Secretaría de Energía de la Nación: eficiencia energética y etiquetado',
        url: 'https://www.argentina.gob.ar/economia/energia/eficiencia-energetica',
      },
      {
        texto: 'IRAM: normas de etiquetado de eficiencia energética por producto',
        url: 'https://www.iram.org.ar/',
      },
    ],
  },
  // ── 23/11: PS5 Digital, Standard o Pro (Tendencias 22/11: Consolas +174 %, los 3 más vendidos) ──
  {
    slug: 'ps5-digital-standard-o-pro',
    titulo: 'PS5 Digital, Standard o Pro: cuál conviene comprar en el Black Friday',
    descripcion:
      'PS5 Slim Digital, Slim Standard con lectora o PS5 Pro: qué diferencia hay, para quién conviene cada una, cómo comparar los combos con juegos y qué revisar en la publicación de Mercado Libre.',
    pregunta: '¿Qué PS5 conviene comprar: Digital, Standard (con lectora) o Pro?',
    respuestaCorta:
      'Si comprás juegos en disco, usados o prestados, la PS5 Slim Standard (con lectora) es la más práctica. Si comprás todo en la tienda online y querés gastar menos, la Slim Digital corre los mismos juegos. La PS5 Pro solo vale la pena si tenés un TV 4K bueno y querés la mejor imagen: es la más cara y no trae lectora de serie. En cualquiera de las tres, mirá que la publicación diga el modelo exacto y qué juegos incluye el combo.',
    tabla: {
      titulo: 'PS5 Slim Standard, Slim Digital y PS5 Pro: diferencias clave',
      columnas: ['Modelo', 'Conviene si…', 'Ojo con'],
      filas: [
        ['PS5 Slim Standard (con lectora)', 'jugás con discos, comprás usados o te prestan juegos', 'que el título diga "Standard" o "con lectora" y no solo "PS5 Slim"'],
        ['PS5 Slim Digital', 'comprás todo en la PlayStation Store y querés pagar menos por la consola', 'no lee discos; la lectora se compra aparte'],
        ['PS5 Pro', 'tenés un TV 4K de buena calidad y querés la mejor imagen y fluidez', 'es la más cara y no trae lectora de serie'],
      ],
      nota: 'Comparación orientativa. El precio de cada versión cambia todos los días: miralo en las ofertas gamer de abajo, no en esta tabla.',
    },
    secciones: [
      {
        h: 'Standard o Digital: la única diferencia es el disco',
        p: [
          'La PS5 Slim Standard y la Slim Digital tienen la misma potencia, el mismo almacenamiento y corren los mismos juegos. Lo único que cambia es la lectora de discos: la Standard la trae y la Digital no.',
          'Elegí la Standard si querés comprar juegos en disco (suelen bajar de precio con el tiempo), venderlos después, prestarlos o comprar usados. Elegí la Digital si ya comprás todo online y no te importa depender de la tienda: la consola sale menos.',
          'Una Digital se puede convertir en Standard más adelante comprando la lectora externa oficial de Sony, que se enchufa por USB. Hacé la cuenta: si sumás consola Digital y lectora, conviene comparar contra la Standard directamente.',
        ],
      },
      {
        h: 'PS5 Pro: cuándo vale la pena pagar más',
        p: [
          'La PS5 Pro es la versión más potente: apunta a mejor resolución, más cuadros por segundo y trazado de rayos en los juegos compatibles, y trae más almacenamiento (2 TB según Sony). Para notarla necesitás un TV 4K con buen panel; en un TV Full HD o un 4K básico casi no se ve la diferencia.',
          'No trae lectora de serie: si querés discos, hay que comprarla aparte. Antes de pagar la Pro, revisá qué TV tenés: en nuestra guía de smart TV para PS5 explicamos qué mirar (HDMI 2.1, 120 Hz, modo juego).',
          'Si jugás poco o con chicos, la Slim alcanza y sobra: la diferencia de precio se aprovecha mejor en juegos o en un segundo joystick.',
        ],
      },
      {
        h: 'Combos con juegos: cómo saber si conviene',
        p: [
          'En noviembre abundan los combos: consola con uno o dos juegos (por ejemplo Astro Bot o Gran Turismo 7), con un segundo DualSense o con suscripción. Es lo que más se vende en consolas, y no siempre es la mejor opción.',
          'Restá del precio lo que valdría cada juego o accesorio por separado, y solo contá los que ibas a comprar igual. Si el combo sale más que la consola sola más lo que usarías, comprá la consola sola.',
          'Los juegos de un combo pueden ser un código digital (se canjea en tu cuenta) o un disco: en una Digital solo sirve el código. Confirmalo en la descripción.',
        ],
      },
      {
        h: 'Qué revisar en la publicación antes de pagar',
        p: [
          'Modelo exacto en la ficha técnica: Slim o primera PS5 (la original de 2020 es más grande), Digital o Standard, Pro o no. Los títulos mezclan versiones: no te guíes solo por la foto.',
          'Qué incluye: juegos, joystick extra, cables. Y si es nueva, de importación o reacondicionada; para eso preferí tiendas oficiales o vendedores con buena reputación y garantía escrita válida en Argentina.',
          'Pagá siempre dentro de Mercado Libre. Si el precio está muy por debajo del resto, desconfiá.',
        ],
      },
    ],
    categoria: { slug: 'gamer', nombre: 'gamer' },
    cta: { href: '/categoria/gamer', titulo: 'Consolas y productos gamer en oferta hoy, con el descuento verificado', boton: 'Ver ofertas gamer 🎮' },
    faq: [
      {
        q: '¿Qué diferencia hay entre la PS5 Digital y la Standard?',
        a: 'Solo la lectora de discos. La Standard lee juegos físicos y la Digital no. La potencia, el almacenamiento y los juegos que corren son los mismos.',
      },
      {
        q: '¿Conviene la PS5 Pro o la Slim?',
        a: 'La Pro conviene si tenés un TV 4K bueno y querés la mejor imagen. Para la mayoría de la gente y con un TV común, la Slim alcanza y sale bastante menos.',
      },
      {
        q: '¿La PS5 Pro trae lectora de discos?',
        a: 'No, viene sin lectora de serie. Si querés jugar con discos, hay que comprar la lectora oficial de Sony aparte.',
      },
      {
        q: '¿Se le puede agregar la lectora a la PS5 Digital?',
        a: 'Sí, con la lectora externa oficial de Sony. Antes de comprarla comparalo con el precio de la PS5 Standard.',
      },
      {
        q: '¿Conviene comprar la PS5 en el Black Friday?',
        a: 'Es una de las categorías que más crece en esas semanas, con combos con juegos y cuotas. Compará siempre contra su precio habitual de esa misma versión y fijate qué incluye el combo. El Black Friday 2026 es el 27 de noviembre.',
      },
    ],
    enlaces: [
      { href: '/guias/que-consola-comprar-black-friday', texto: 'Qué consola comprar en el Black Friday' },
      { href: '/guias/smart-tv-para-ps5', texto: 'Qué smart TV conviene para la PS5' },
      { href: '/categoria/gamer', texto: 'Ofertas gamer de hoy' },
      { href: '/descuentos-inflados', texto: 'Descuentos inflados de hoy' },
    ],
  },
  // Publicada el 5/12/2026 (antes en lib/guias-borrador.ts). Base: /workspace/cazador/vlogs-accesorios/plan.md,
  // ideas 7 y 8 (4/12/2026). Sin precios en el texto: los precios salen de las fichas /precio enlazadas.
  //
  // Fuentes de los datos técnicos (consultadas el 4/12/2026):
  // [A] Switch 2 (pantalla 7,9" LCD 1080p, HDR, hasta 120 fps; TV hasta 4K, 4K con tope de 60 fps; 256 GB; microSD Express):
  //     https://www.nintendo.com/us/gaming-systems/switch-2/features/
  // [B] Switch original (6,2" LCD 1280 x 720; 32 GB): https://www.nintendo.com/us/gaming-systems/switch/tech-specs/
  // [C] Switch OLED (7" OLED; 64 GB; dock con puerto LAN): https://www.nintendo.com/us/gaming-systems/switch/oled-model/
  // [D] Compatibilidad Switch → Switch 2 (juegos, Joy-Con, Pro Controller, dock, cargador, HDMI, microSD):
  //     https://en-americas-support.nintendo.com/app/answers/detail/a_id/68426/
  // [E] Transfer guide (Switch 2 Edition con mejora paga; Joy-Con 2 y mouse; HOME no despierta la Switch 2):
  //     https://www.nintendo.com/us/gaming-systems/switch-2/transfer-guide/
  // [F] microSD en la familia Switch (microSD/SDHC/SDXC hasta 2 TB; solo Express en Switch 2):
  //     https://en-americas-support.nintendo.com/app/answers/detail/a_id/22481/
  // [G] microSD Express (hasta 2 TB en Switch 2; en Switch 1 anda a velocidad de microSD común; actualización la primera vez):
  //     https://en-americas-support.nintendo.com/app/answers/detail/a_id/68425/
  // [H] Partidas guardadas en la memoria del sistema, no en la microSD Express:
  //     https://en-americas-support.nintendo.com/app/answers/detail/a_id/68218/
  // No confirmado en nintendo.com y por eso fuera de la guía: si los Joy-Con 2 o el Pro Controller 2 andan en la Switch 1.
  {
    slug: 'guia-compatibilidad-nintendo-switch-2',
    titulo: 'Switch 1, OLED y Switch 2: compatibilidad de juegos y accesorios (guía 2026)',
    descripcion:
      'Qué cambia entre Switch 1, OLED y Switch 2, qué juegos de Switch 1 andan en la Switch 2 y qué Joy-Con, Pro Controller, dock y microSD sirven en cada una.',
    pregunta: '¿Los juegos y accesorios de la Switch 1 andan en la Switch 2?',
    respuestaCorta:
      'En gran parte sí. Según Nintendo, la Switch 2 corre los juegos compatibles de Switch, físicos y digitales, aunque algunos pueden no funcionar o no funcionar del todo. Los Joy-Con y el Pro Controller de la Switch 1 se conectan de forma inalámbrica (los Joy-Con no se enganchan a los costados de la Switch 2). Lo que no sirve: el dock de la Switch 1, su cable HDMI y las microSD comunes para guardar juegos, porque la Switch 2 solo usa microSD Express.',
    tabla: {
      titulo: 'Switch 1, OLED y Switch 2: las diferencias clave',
      columnas: ['', 'Switch 1', 'Switch OLED', 'Switch 2'],
      filas: [
        ['Pantalla', '6,2" LCD, 1280 x 720', '7" OLED', '7,9" LCD 1080p, con HDR y hasta 120 fps en juegos compatibles'],
        ['Memoria interna', '32 GB (una parte la usa el sistema)', '64 GB (una parte la usa el sistema)', '256 GB'],
        ['Tarjeta de memoria', 'microSD, microSDHC o microSDXC (hasta 2 TB)', 'microSD, microSDHC o microSDXC (hasta 2 TB)', 'Solo microSD Express (hasta 2 TB)'],
        ['En el TV', 'Con su dock', 'Con su dock, que trae puerto LAN para cable de red', 'Hasta 4K en juegos compatibles y con TV compatible (en 4K, hasta 60 fps)'],
        ['Juegos', 'De Switch', 'De Switch', 'De Switch 2 y los compatibles de Switch'],
      ],
      nota: 'Datos de las páginas oficiales de Nintendo (nintendo.com), consultadas en diciembre de 2026.',
    },
    secciones: [
      {
        h: 'Diferencias clave entre Switch 1, OLED y Switch 2',
        p: [
          'La Switch 1 y la OLED son la misma consola por dentro y corren los mismos juegos. La OLED suma una pantalla OLED de 7 pulgadas (contra 6,2" LCD de la original), el doble de memoria interna (64 GB contra 32 GB) y un dock con puerto LAN para jugar online con cable en el TV.',
          'La Switch 2 es otra generación: pantalla LCD de 7,9 pulgadas 1080p con HDR y hasta 120 fps en juegos compatibles, salida al TV de hasta 4K en juegos compatibles y 256 GB de memoria interna. Tiene sus propios juegos, que no corren en la Switch 1 ni en la OLED.',
          'Si ya tenés una Switch 1 u OLED, la Switch 2 te deja seguir jugando gran parte de tu biblioteca; si arrancás de cero, la Switch 2 es la única de las tres que corre los juegos nuevos de Switch 2.',
        ],
      },
      {
        h: 'Qué juegos de Switch 1 andan en la Switch 2',
        p: [
          'Nintendo dice que la Switch 2 puede jugar los juegos compatibles de Switch, tanto físicos (cartucho) como digitales. También aclara que algunos juegos de Switch pueden no estar soportados o no ser totalmente compatibles: antes de contar con un juego puntual, buscalo en la lista de compatibilidad de Nintendo.',
          'Algunos juegos de Switch tienen una versión "Nintendo Switch 2 Edition" a la que se pasa con una mejora paga; lo que suma esa edición cambia según el juego. Ejemplo: Zelda Tears of the Kingdom tiene su Nintendo Switch 2 Edition.',
          'Al revés no funciona: los juegos de Switch 2 son para Switch 2.',
        ],
      },
      {
        h: 'Accesorios: qué sirve de la Switch 1 en la Switch 2',
        p: [
          'Joy-Con de Switch 1: se usan en la Switch 2 conectándolos de forma inalámbrica, pero no se enganchan a la consola ni se cargan en ella. Sirven también en los juegos exclusivos de Switch 2, salvo los que piden funciones propias de los Joy-Con 2, como el control tipo mouse.',
          'Pro Controller de Switch 1: se conecta de forma inalámbrica a la Switch 2 y se puede cargar con un cable USB enchufado al dock de la Switch 2.',
          'Un detalle: con el botón HOME de los controles de Switch 1 (Joy-Con o Pro Controller) no se saca a la Switch 2 del modo reposo.',
          'Base o dock: el dock de la Switch 1 no es compatible con la Switch 2; para jugar en el TV hace falta el dock de Switch 2. El cargador de la Switch 1 carga la Switch 2 enchufado directo, pero no alcanza para usarla en modo TV. El cable HDMI de la Switch 1 tampoco sirve, porque el estándar es distinto.',
        ],
      },
      {
        h: 'microSD: la Switch 2 usa microSD Express',
        p: [
          'La Switch 2 solo acepta tarjetas microSD Express (hasta 2 TB) para guardar juegos. La microSD común de tu Switch 1 en la Switch 2 solo sirve para ver las capturas y videos que sacaste en la Switch 1.',
          'La primera vez que ponés una microSD Express en la Switch 2 hace falta una actualización del sistema por internet.',
          'Las microSD Express también andan en la Switch 1 y la OLED, pero ahí leen y escriben a la velocidad de una microSD común. La Switch 1 y la OLED usan microSD, microSDHC o microSDXC de hasta 2 TB.',
          'Ojo con el título de la publicación: tiene que decir "microSD Express". Una microSD común, aunque sea rápida o de mucha capacidad, no guarda juegos en la Switch 2.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Puedo jugar mis cartuchos de Switch 1 en la Switch 2?',
        a: 'Sí, en general: la Switch 2 corre los juegos compatibles de Switch, físicos y digitales. Algunos pueden no funcionar o no funcionar del todo; Nintendo tiene una lista de compatibilidad.',
      },
      {
        q: '¿Los Joy-Con de la Switch 1 se enganchan en la Switch 2?',
        a: 'No. Se usan conectados de forma inalámbrica y tampoco se cargan en la Switch 2.',
      },
      {
        q: '¿Sirve el dock de la Switch 1 para la Switch 2?',
        a: 'No. Para jugar en el TV la Switch 2 necesita su propio dock.',
      },
      {
        q: '¿Qué microSD compro para la Switch 2?',
        a: 'Una microSD Express, de hasta 2 TB. Las microSD comunes no sirven para guardar juegos en la Switch 2.',
      },
      {
        q: '¿Puedo pasar las partidas guardadas a la microSD Express?',
        a: 'No: según Nintendo, las partidas guardadas quedan en la memoria del sistema y no se copian a la microSD Express.',
      },
    ],
    cta: {
      href: '/precio/consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025',
      titulo: 'Nintendo Switch 2 + Mario Kart World: mirá el precio de hoy',
      boton: 'Ver el precio de hoy 🎮',
    },
    enlaces: [
      { href: '/precio/consola-nintendo-switch-2-juego-descargable-ea-sports-fc-27-mla80242009', texto: 'Nintendo Switch 2 + EA Sports FC 27: precio hoy' },
      { href: '/precio/consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025', texto: 'Nintendo Switch 2 + Mario Kart World: precio hoy' },
      { href: '/precio/consola-nintendo-switch-2-mla48921521', texto: 'Nintendo Switch 2 sola: precio hoy' },
      { href: '/precio/consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132', texto: 'Nintendo Switch OLED + Mario Wonder: precio hoy' },
      { href: '/precio/mario-kart-world-nintendo-switch-2-fisico-mla51929491', texto: 'Mario Kart World para Switch 2: precio hoy' },
      { href: '/precio/mario-kart-8-deluxe-nintendo-switch-fisico-mla6407334', texto: 'Mario Kart 8 Deluxe para Switch: precio hoy' },
      { href: '/precio/zelda-tears-of-the-kingdom-switch-2-edition-fisico-mla49823187', texto: 'Zelda Tears of the Kingdom Switch 2 Edition: precio hoy' },
    ],
    fuentes: [
      { texto: 'Nintendo: funciones de Nintendo Switch 2', url: 'https://www.nintendo.com/us/gaming-systems/switch-2/features/' },
      { texto: 'Nintendo: especificaciones de Nintendo Switch', url: 'https://www.nintendo.com/us/gaming-systems/switch/tech-specs/' },
      { texto: 'Nintendo: Nintendo Switch OLED', url: 'https://www.nintendo.com/us/gaming-systems/switch/oled-model/' },
      { texto: 'Nintendo: compatibilidad de Nintendo Switch con Nintendo Switch 2', url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/68426/' },
      { texto: 'Nintendo: guía para pasar a Nintendo Switch 2', url: 'https://www.nintendo.com/us/gaming-systems/switch-2/transfer-guide/' },
      { texto: 'Nintendo: microSD y microSD Express en Switch y Switch 2', url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/68425/' },
      { texto: 'Nintendo: preguntas sobre tarjetas microSD', url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/22481/' },
    ],
  },
  // 5/12/2026: cuál comprar (ideas 7 y 8 de vlogs-accesorios/plan.md). Mismos datos técnicos y fuentes [A]-[G]
  // que la guía de compatibilidad de arriba; el detalle de accesorios queda allá (acá solo se enlaza).
  // Sin precios ni cuotas en el texto: los últimos son del 4/12 y salen de las fichas /precio.
  {
    slug: 'switch-1-oled-o-switch-2-cual-comprar',
    titulo: 'Switch 1, OLED o Switch 2: cuál conviene comprar en 2026',
    descripcion:
      'Cuál de las tres Nintendo Switch conviene comprar o regalar según el caso: si arrancás de cero, si ya tenés una Switch, si el presupuesto es ajustado o si juegan en familia.',
    seoTitulo: 'Switch 1, OLED o Switch 2: cuál conviene comprar en 2026',
    seoDescripcion:
      'Switch 1, OLED o Switch 2: diferencias clave, qué juegos corre cada una y cuál conviene comprar o regalar según el caso. Precio de hoy en cada ficha.',
    pregunta: '¿Qué Nintendo Switch conviene comprar: la Switch 1, la OLED o la Switch 2?',
    respuestaCorta:
      'Si arrancás de cero, la Switch 2: es la única que corre los juegos nuevos de Switch 2 y también los compatibles de Switch. Si el presupuesto no llega, la OLED juega todo el catálogo de Switch con mejor pantalla que la Switch 1. Si ya tenés una Switch 1 u OLED, pasar a la Switch 2 vale la pena solo si querés los juegos nuevos.',
    tabla: {
      titulo: 'Switch 1, OLED y Switch 2: para quién es cada una',
      columnas: ['', 'Switch 1', 'Switch OLED', 'Switch 2'],
      filas: [
        ['Para quién', 'Quien ya la tiene y juega el catálogo de Switch', 'Quien quiere el catálogo de Switch con mejor pantalla', 'Quien arranca de cero o quiere los juegos nuevos'],
        ['Pantalla', '6,2" LCD, 1280 x 720', '7" OLED', '7,9" LCD 1080p, con HDR'],
        ['Memoria interna', '32 GB', '64 GB', '256 GB'],
        ['Juegos que corre', 'De Switch', 'De Switch', 'De Switch 2 y los compatibles de Switch'],
        ['En el TV', 'Con su dock', 'Con su dock, que trae puerto LAN', 'Hasta 4K en juegos compatibles y con TV compatible'],
        ['Tarjeta de memoria', 'microSD común (hasta 2 TB)', 'microSD común (hasta 2 TB)', 'Solo microSD Express (hasta 2 TB)'],
      ],
      nota: 'Datos de las páginas oficiales de Nintendo (nintendo.com), consultadas en diciembre de 2026. El precio cambia todos los días: miralo en las fichas de abajo.',
    },
    secciones: [
      {
        h: 'Cuál te conviene según tu caso',
        p: [
          'Arrancás de cero: la Switch 2. Es la única de las tres que corre los juegos nuevos de Switch 2 y además juega los compatibles de Switch, así que no te cerrás ninguna puerta.',
          'Ya tenés una Switch 1 u OLED: no hace falta cambiar por cambiar. Pasá a la Switch 2 si querés jugar los juegos nuevos de Switch 2 o la mejor imagen en el TV; si lo que jugás anda bien, tu consola sigue sirviendo.',
          'Presupuesto más ajustado: la OLED juega todo el catálogo de Switch, con pantalla OLED de 7" y el doble de memoria que la Switch 1. Antes de decidir, compará el precio de hoy de la OLED y de la Switch 2 en sus fichas: los combos cambian seguido.',
          'Juegan en familia: si los chicos van a querer los lanzamientos nuevos, la Switch 2 es la que más dura, y los Joy-Con o el Pro Controller de una Switch 1 que ya tengan se pueden sumar como controles extra. Si alcanza con el catálogo de Switch, la OLED también rinde para jugar todos juntos en el TV.',
        ],
      },
      {
        h: 'Diferencias clave, en corto',
        p: [
          'La Switch 1 y la OLED son la misma consola por dentro y corren los mismos juegos. La OLED suma mejor pantalla, más memoria y un dock con puerto LAN.',
          'La Switch 2 es otra generación: pantalla más grande con 1080p y HDR, hasta 4K en el TV en juegos compatibles y 256 GB de memoria. Sus juegos no corren en la Switch 1 ni en la OLED.',
        ],
      },
      {
        h: 'Compatibilidad, en resumen',
        p: [
          'La Switch 2 corre los juegos compatibles de Switch, en cartucho y digitales; algunos pueden no funcionar del todo.',
          'Los Joy-Con y el Pro Controller de la Switch 1 se usan en la Switch 2 de forma inalámbrica. El dock y el cable HDMI de la Switch 1 no sirven para la Switch 2.',
          'Para guardar juegos, la Switch 2 solo acepta microSD Express: la microSD común de tu Switch 1 no sirve para eso.',
          'El detalle completo (juegos, Joy-Con, Pro Controller, dock, cargador y microSD) está en nuestra guía de compatibilidad de Switch 1, OLED y Switch 2.',
        ],
      },
      {
        h: 'Combos y precio de hoy',
        p: [
          'Además de la Switch 2 sola, hay combos con un juego descargable, como Mario Kart World o EA Sports FC 27, y la OLED con Super Mario Bros. Wonder. Si el juego del combo es uno que ibas a comprar igual, conviene comparar el combo contra la consola sola más el juego por separado.',
          'No ponemos montos en esta guía porque el precio cambia seguido: en cada ficha de abajo vas a ver el precio actualizado y cómo viene moviéndose.',
        ],
      },
    ],
    cta: {
      href: '/precio/consola-nintendo-switch-2-mla48921521',
      titulo: 'Nintendo Switch 2: mirá el precio de hoy',
      boton: 'Ver el precio de hoy 🎮',
    },
    faq: [
      {
        q: '¿Qué Nintendo Switch conviene comprar en 2026?',
        a: 'Si arrancás de cero, la Switch 2: corre sus juegos nuevos y los compatibles de Switch. Si el presupuesto no llega, la OLED juega todo el catálogo de Switch con mejor pantalla que la Switch 1.',
      },
      {
        q: '¿Los juegos de la Switch 1 andan en la Switch 2?',
        a: 'Sí, los compatibles: físicos y digitales. Algunos pueden no funcionar del todo. El detalle está en nuestra guía de compatibilidad.',
      },
      {
        q: '¿Switch OLED o Switch 2?',
        a: 'La OLED alcanza si te interesa el catálogo de Switch. La Switch 2 conviene si querés los juegos nuevos de Switch 2 o la mejor imagen en el TV, hasta 4K en juegos compatibles.',
      },
      {
        q: '¿Conviene una Switch 1 usada?',
        a: 'No seguimos precios de consolas usadas, así que no podemos decirte si conviene. Si comprás una, revisá el estado de los Joy-Con y que traiga dock y cargador.',
      },
      {
        q: '¿Dónde veo el precio de hoy?',
        a: 'En las fichas de cada consola y combo enlazadas en esta guía: muestran el precio actualizado y cómo viene moviéndose.',
      },
    ],
    enlaces: [
      { href: '/guias/guia-compatibilidad-nintendo-switch-2', texto: 'Compatibilidad de juegos y accesorios: Switch 1, OLED y Switch 2' },
      { href: '/precio/consola-nintendo-switch-2-mla48921521', texto: 'Nintendo Switch 2 sola: ver precio de hoy' },
      { href: '/precio/consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025', texto: 'Nintendo Switch 2 + Mario Kart World: ver precio de hoy' },
      { href: '/precio/consola-nintendo-switch-2-juego-descargable-ea-sports-fc-27-mla80242009', texto: 'Nintendo Switch 2 + EA Sports FC 27: ver precio de hoy' },
      { href: '/precio/consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132', texto: 'Nintendo Switch OLED + Super Mario Bros. Wonder: ver precio de hoy' },
      { href: '/precio/mario-kart-world-nintendo-switch-2-fisico-mla51929491', texto: 'Mario Kart World para Switch 2: ver precio de hoy' },
      { href: '/precio/mario-kart-8-deluxe-nintendo-switch-fisico-mla6407334', texto: 'Mario Kart 8 Deluxe para Switch: ver precio de hoy' },
      { href: '/precio/zelda-tears-of-the-kingdom-switch-2-edition-fisico-mla49823187', texto: 'Zelda Tears of the Kingdom Switch 2 Edition: ver precio de hoy' },
      { href: '/guias/regalos-gamer-navidad-2026', texto: 'Regalos gamer para Navidad 2026' },
    ],
    fuentes: [
      { texto: 'Nintendo: funciones de Nintendo Switch 2', url: 'https://www.nintendo.com/us/gaming-systems/switch-2/features/' },
      { texto: 'Nintendo: especificaciones de Nintendo Switch', url: 'https://www.nintendo.com/us/gaming-systems/switch/tech-specs/' },
      { texto: 'Nintendo: Nintendo Switch OLED', url: 'https://www.nintendo.com/us/gaming-systems/switch/oled-model/' },
      { texto: 'Nintendo: compatibilidad de Nintendo Switch con Nintendo Switch 2', url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/68426/' },
      { texto: 'Nintendo: preguntas sobre tarjetas microSD', url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/22481/' },
    ],
  },
]

const FECHA_GUIA_TECNO: Record<string, string> = { 'que-aire-portatil-comprar': '2027-01-01', 'guia-compatibilidad-nintendo-switch-2': '2026-12-05', 'switch-1-oled-o-switch-2-cual-comprar': '2026-12-05', 'smart-tv-55-pulgadas-cual-comprar': '2026-11-08', 'que-aire-acondicionado-comprar': '2026-11-09', 'que-consola-comprar-black-friday': '2026-11-09', 'mejores-aires-acondicionados-black-friday-2026': '2026-11-13', 'mejores-lavarropas-black-friday-2026': '2026-11-13', 'ps5-digital-standard-o-pro': '2026-11-23', 'que-joystick-comprar-para-ps5': '2026-11-21' }
// Guías revisadas después de publicarse (dateModified del JSON-LD).
const FECHA_MOD_GUIA_TECNO: Record<string, string> = { 'smart-tv-55-pulgadas-cual-comprar': '2026-12-30', 'que-consola-comprar-black-friday': '2026-11-19', 'google-tv-roku-tizen-o-webos-cual-conviene': '2026-11-24' }

export const FECHAS_GUIAS_TECNO: Record<string, { publicada: string; modificada: string }> = Object.fromEntries(
  GUIAS_TECNO.map(g => {
    const f = FECHA_GUIA_TECNO[g.slug] ?? '2026-10-23'
    return [g.slug, { publicada: f, modificada: FECHA_MOD_GUIA_TECNO[g.slug] ?? f }]
  }),
)
