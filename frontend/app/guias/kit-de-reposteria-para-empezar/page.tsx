import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import TarjetaCurso, { cursoPorTitulo } from '@/components/TarjetaCurso'
import { busquedaML } from '@/lib/afiliado'
import { DEALS_URL, MARCA, ORG_ID, WEBSITE_ID } from '@/lib/marca'

// Página propia (no va en lib/guias): la plantilla de [slug] no admite un botón por ítem ni la tarjeta del curso.
const url = `${DEALS_URL}/guias/kit-de-reposteria-para-empezar`
const TITULO = 'Kit de repostería para empezar en casa: qué comprar y dónde aprender'
const DESCRIPCION =
  'Arrancá en la repostería con el pie derecho: qué utensilios comprar, en qué fijarte y dónde aprender desde cero en casa.'

export const metadata: Metadata = {
  metadataBase: new URL(DEALS_URL),
  title: 'Kit de repostería para empezar en casa: qué comprar',
  description: DESCRIPCION,
  alternates: { canonical: url },
  openGraph: { title: TITULO, description: DESCRIPCION, url, type: 'article', locale: 'es_AR', siteName: MARCA },
  twitter: { card: 'summary', title: TITULO, description: DESCRIPCION },
}

const KIT = [
  {
    nombre: 'Batidora de mano',
    busqueda: 'batidora de mano',
    sirve: 'Para batir claras a nieve, cremar manteca con azúcar y armar mezclas livianas sin dejar el brazo en el intento. Si recién arrancás, alcanza para la mayoría de las recetas de casa.',
    mirar: 'Un motor de al menos 300 W para que no sufra con las mezclas pesadas. Varias velocidades y botón para soltar los batidores suman comodidad.',
  },
  {
    nombre: 'Batidora planetaria',
    busqueda: 'batidora planetaria',
    sirve: 'El batidor gira sobre su eje y a la vez recorre el bowl, así mezcla parejo. Va muy bien para masas pesadas (panificados o brioche) y batidos largos.',
    mirar: 'La capacidad del bowl (4 a 5 litros está bien para casa), el material de los engranajes (los metálicos suelen durar más) y que traiga batidor de alambre, paleta y gancho amasador.',
  },
  {
    nombre: 'Molde desmontable',
    busqueda: 'molde desmontable reposteria',
    sirve: 'Para tortas y cheesecakes. El cierre lateral con traba permite desmoldar preparaciones delicadas sin romperlas.',
    mirar: 'Buen antiadherente y un cierre que ajuste firme. Para cocinar a baño maría, envolvé la base en papel aluminio: estos moldes pueden filtrar.',
  },
  {
    nombre: 'Balanza digital de cocina',
    busqueda: 'balanza digital de cocina',
    sirve: 'En repostería las cantidades importan: pasarte o quedarte corto con la harina o el polvo de hornear puede arruinar la preparación.',
    mirar: 'Que pese en gramos, tenga función tara (para poner en cero con el bowl arriba) y use pilas fáciles de conseguir. Las planas de vidrio o acero se limpian fácil.',
  },
  {
    nombre: 'Espátulas de silicona',
    busqueda: 'espatula de silicona reposteria',
    sirve: 'Para aprovechar toda la mezcla del bowl, integrar ingredientes con movimientos envolventes sin bajar el batido y emparejar coberturas.',
    mirar: 'Mejor de una sola pieza o con el mango bien sellado, porque las de dos piezas juntan humedad y restos. Y que aguanten temperaturas altas.',
  },
  {
    nombre: 'Manga y picos de repostería',
    busqueda: 'set manga y picos reposteria',
    sirve: 'Para rellenar, decorar cupcakes, formar merengues o hacer rosetas en las tortas de cumpleaños.',
    mirar: 'Las mangas descartables te ahorran lavar grasa; si preferís una reutilizable, que sea de tela impermeabilizada. Los picos de acero inoxidable duran más que los de plástico.',
  },
  {
    nombre: 'Rejilla para enfriar',
    busqueda: 'rejilla enfriadora reposteria',
    sirve: 'Bizcochuelos, tartas y galletitas siguen largando vapor al salir del horno. Sobre una rejilla circula el aire y no se humedece la base.',
    mirar: 'Firme, de acero inoxidable o con antiadherente, y de un tamaño que vaya con tus moldes.',
  },
  {
    nombre: 'Horno eléctrico de mesa',
    busqueda: 'horno electrico de mesa',
    sirve: 'Una alternativa si tu horno a gas calienta desparejo, quema de un solo lado o no mantiene la temperatura.',
    mirar: 'Que tenga convección, termostato regulable, puerta que no deje escapar el calor y de 35 a 45 litros para que entren moldes comunes.',
  },
]

const FAQ = [
  {
    q: '¿Necesito una batidora planetaria para empezar?',
    a: 'No. Podés arrancar con una batidora de mano, o con un batidor de alambre si tenés paciencia. La planetaria es una comodidad para cuando cocinás muy seguido o hacés masas pesadas.',
  },
  {
    q: '¿Qué diferencia hay entre usar manteca y margarina?',
    a: 'La manteca es láctea y aporta más sabor. La margarina cambia un poco el gusto y la textura. En repostería vegana se usan grasas de origen vegetal: revisá en la etiqueta que la margarina no tenga leche.',
  },
  {
    q: '¿Por qué se me bajan los bizcochuelos?',
    a: 'Suele ser porque abriste el horno antes de tiempo o porque el centro quedó crudo. También pasa si al sumar los secos no hacés movimientos envolventes y se pierde el aire del batido.',
  },
  {
    q: '¿Es obligatorio usar balanza o puedo medir con tazas?',
    a: 'Para recetas sencillas podés usar tazas y cucharas medidoras. Para panificados, macarons o postres más complejos conviene la balanza, porque unos gramos cambian el resultado.',
  },
  {
    q: '¿Cómo limpio los moldes antiadherentes sin rayarlos?',
    a: 'No uses esponjas de acero ni nada con punta. Dejalos unos minutos en agua tibia con detergente y limpialos con la parte suave de la esponja.',
  },
]

const org = { '@type': 'Organization', '@id': ORG_ID, name: MARCA, url: DEALS_URL }
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITULO,
    description: DESCRIPCION,
    inLanguage: 'es-AR',
    mainEntityOfPage: url,
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    author: org,
    publisher: org,
    isPartOf: { '@id': WEBSITE_ID },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

export default function GuiaReposteriaPage() {
  return (
    <main className="min-h-screen">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <a href={DEALS_URL} className="font-display text-lg font-extrabold tracking-tight">
            🎯 <span className="text-yellow-400">Cazador de Ofertas</span>
          </a>
        </div>
      </header>
      <article className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        <p className="text-xs font-bold tracking-widest text-yellow-400 mb-3">GUÍA</p>
        <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-6 [text-wrap:balance]">
          {TITULO}
        </h1>
        <div className="space-y-3 text-zinc-400 leading-relaxed mb-10">
          <p>
            ¿Quisiste hacer esa torta que viste en internet y en la cocina descubriste que te faltaba la mitad de las cosas?
            Arrancar con la repostería casera es un viaje de ida: el olor a vainilla, ver crecer un bizcochuelo y convidar algo
            hecho por vos.
          </p>
          <p>
            No necesitás equipar un obrador profesional para tus primeros budines, cookies o alfajores. Estos son los
            elementos para empezar sin comprar cosas de más, qué mirar en cada uno y dónde dar los primeros pasos.
          </p>
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-black mb-4">Qué comprar para armar tu kit</h2>
        <div className="space-y-4 mb-10" data-seccion="guia_reposteria_kit">
          {KIT.map((k, i) => (
            <section key={k.nombre} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <h3 className="font-bold text-zinc-100 mb-2">
                {i + 1}. {k.nombre}
              </h3>
              <p className="text-zinc-400 leading-relaxed mb-2">
                <strong className="text-zinc-300">Para qué sirve:</strong> {k.sirve}
              </p>
              <p className="text-zinc-400 leading-relaxed mb-3">
                <strong className="text-zinc-300">Qué mirar:</strong> {k.mirar}
              </p>
              <a
                href={busquedaML(k.busqueda)}
                target="_blank"
                rel="sponsored nofollow noopener"
                aria-label={`Ver precio de hoy: ${k.nombre}`}
                className="inline-flex min-h-11 items-center rounded-xl bg-yellow-400 px-4 py-2 text-sm font-black text-black hover:bg-yellow-300"
              >
                Ver precio de hoy
              </a>
            </section>
          ))}
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Dónde aprender: los primeros pasos</h2>
        <p className="text-zinc-400 leading-relaxed mb-4">
          Las herramientas solas no alcanzan: también hay que saber combinarlas. Un curso online te deja aprender en casa y a
          tu ritmo. Si te interesa la repostería sin huevo ni lácteos, mirá este:
        </p>
        {cursoPorTitulo('Repostería Vegana') && <TarjetaCurso curso={cursoPorTitulo('Repostería Vegana')!} seccion="guia_reposteria" />}
        <p className="mt-3 mb-10 text-sm">
          <Link href="/cursos" className="underline text-yellow-400">
            Ver todos los cursos online
          </Link>
        </p>

        <h2 className="font-display text-xl sm:text-2xl font-black mb-3">Preguntas frecuentes</h2>
        <div className="space-y-4">
          {FAQ.map(f => (
            <div key={f.q}>
              <h3 className="font-bold text-zinc-100 mb-1">{f.q}</h3>
              <p className="text-zinc-400 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm">
          <Link href="/guias" className="underline text-yellow-400">
            Más guías de compra
          </Link>
        </p>
      </article>
      <Footer brand="ofertas" />
    </main>
  )
}
