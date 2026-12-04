// Guías en BORRADOR (borrador: true): se abren por URL directa para revisarlas, con robots noindex.
// No van en GUIAS (lib/guias.ts), así que quedan fuera del sitemap (y por eso del IndexNow, que lo lee),
// de /guias, de llms.txt y de todos los listados. Para publicar una: sacarle `borrador`, moverla a su
// archivo de guías y sumar sus fechas a FECHAS_GUIAS.
import type { Guia } from './guias'

// Base: /workspace/cazador/vlogs-accesorios/plan.md, ideas 7 y 8 (4/12/2026). Sin precios en el texto:
// los precios salen de las fichas /precio enlazadas.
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
export const GUIAS_BORRADOR: Guia[] = [
  {
    slug: 'guia-compatibilidad-nintendo-switch-2',
    borrador: true,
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
]
