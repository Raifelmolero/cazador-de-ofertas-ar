// Hub de verano (1/12/2026): piletas, ventiladores, aires, jardín, inflables, conservadoras y protector
// solar con precio visto en los últimos 7 días (lib/secciones-temporada). Una sola página: los detalles
// van a las comparativas /mejores y a las guías que ya existen. Sin precios en title/description.
import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import { DESTACADOS, TarjetasDestacadas, rubroDe } from '@/components/PortadaAMano'
import SeccionTemporada from '@/components/SeccionTemporada'
import EnlacesVerano from '@/components/EnlacesVerano'
import { seccionVerano } from '@/lib/secciones-temporada'
import { tituloSeo, descripcionSeo } from '@/lib/seo'
import { DEALS_URL } from '@/lib/marca'
import { getSeguidos, getSeguidosSinPrecio } from '@/lib/seguimiento'
import { normalizar } from '@/lib/categorias'
import { MARCAS_EXCLUIDAS_CTA } from '@/lib/cta-destacados'

// Fichas /precio de verano cargadas a mano (lib/seguidos-manuales). Las que ya tienen un precio
// confirmado salen de getSeguidosSinPrecio; se vuelven a sumar por slug para no perder el link interno.
const SLUGS_VERANO_CON_PRECIO = new Set([
  'pileta-estructural-pelopincho-pxlrc16-16000-litros-mla22099002',
  'aire-acondicionado-philco-ventana-5130w-mla15236640',
])
const FICHAS_VERANO = [
  ...getSeguidosSinPrecio(),
  ...getSeguidos().filter(s => SLUGS_VERANO_CON_PRECIO.has(s.slug)),
].filter(
  s => /\b(aire acondicionado|pileta|ventilador)/.test(normalizar(s.titulo)) && !MARCAS_EXCLUIDAS_CTA.test(s.titulo),
)

const URL = `${DEALS_URL}/verano`
const TITULO = 'Ofertas de verano: piletas, aires, parrillas y camping'
const DESCRIPCION =
  'Ofertas de verano 2026 en Mercado Libre: aire acondicionado o ventilador, cuál conviene, piletas, parrillas, heladeras portátiles, paddle y camping.'

export const metadata: Metadata = {
  title: tituloSeo(TITULO, [t => `${t} | Cazador`, t => t], 60),
  description: descripcionSeo(DESCRIPCION),
  alternates: { canonical: URL },
  openGraph: { title: TITULO, description: descripcionSeo(DESCRIPCION), url: URL, type: 'website', locale: 'es_AR', siteName: 'Cazador de Ofertas AR' },
}

const GUIAS = [
  ['/guias/aire-acondicionado-o-ventilador-verano-2026-que-conviene', 'Aire acondicionado o ventilador: cuál conviene'],
  ['/guias/preparar-la-casa-para-el-verano-2026', 'Preparar la casa para el verano 2026'],
  ['/guias/mejor-aire-acondicionado-2026', 'Qué aire acondicionado comprar en 2026'],
  ['/guias/ventilador-o-aire-portatil', '¿Ventilador o aire portátil?'],
  ['/guias/mejor-pileta-estructural', 'Cómo elegir una pileta estructural'],
  ['/guias/aire-acondicionado-cuantas-frigorias-necesito', '¿Cuántas frigorías necesito?'],
  ['/guias/ventilador-de-pie-de-techo-o-turbo', 'Ventilador de pie, de techo o turbo'],
  ['/guias/gazebo-o-sombrilla-cual-conviene', '¿Gazebo o sombrilla?'],
  ['/guias/como-mantener-el-agua-de-la-pileta', 'Cómo mantener el agua de la pileta'],
  ['/calculadora-frigorias', '🧮 Calculadora de frigorías'],
] as const

const DE_VERANO = DESTACADOS.filter(p => ['verano', 'aires'].includes(rubroDe(p.nombre)))

const PREGUNTAS: [string, string][] = [
  ['¿Cómo sé si una oferta de verano es real?', 'Comparamos el precio de hoy con el historial que guardamos del mismo producto. Cuando todavía no tenemos historial, no la marcamos como verificada: mirá el precio en Mercado Libre y compará con otras publicaciones.'],
  ['¿Qué conviene comprar antes de que suban las temperaturas?', 'Aires acondicionados, ventiladores y piletas: la demanda sube en los días de calor y conviene llegar con el equipo comprado e instalado.'],
  ['¿Cazador de Ofertas vende los productos?', 'No. La compra se hace en Mercado Libre; podemos cobrar una comisión por el link y no cambia tu precio.'],
]

export default function VeranoPage() {
  const grupos = seccionVerano(undefined, 8)
  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Ofertas de hoy', item: DEALS_URL },
              { '@type': 'ListItem', position: 2, name: 'Ofertas de verano', item: URL },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: PREGUNTAS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          }),
        }}
      />
      <header className="border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <a href={DEALS_URL} className="font-display text-lg font-extrabold tracking-tight">
            🎯 <span className="text-yellow-400">Cazador de Ofertas</span>
          </a>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <h1 className="font-display text-2xl sm:text-4xl font-black">☀️ Ofertas de verano 2026</h1>
        <p className="mt-2 max-w-3xl text-base text-zinc-300">
          Piletas, ventiladores, aires, gazebos, inflables, conservadoras y protector solar en oferta. En las ofertas con precio solo mostramos productos con el
          precio visto en Mercado Libre en los últimos 7 días; se actualiza varias veces por día.
        </p>
        <EnlacesVerano seccion="verano_hub_comparativas" titulo="Comparativas de verano" className="pt-4" />
      </section>

      {grupos.length > 0 ? (
        <SeccionTemporada
          grupos={grupos}
          id="verano-hoy"
          titulo="Lo que hay hoy"
          seccion="verano_hub"
          verMas={{ href: '/hoy', texto: 'Todas las ofertas' }}
        />
      ) : (
        <p className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 text-zinc-400">
          Hoy no hay ofertas de verano con precio reciente. Mirá las <Link href="/hoy" className="text-yellow-400 underline">ofertas de hoy</Link>.
        </p>
      )}

      {FICHAS_VERANO.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10" data-seccion="verano_hub_fichas">
          <h2 className="font-display text-xl font-black mb-3">Aires y piletas que seguimos</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {FICHAS_VERANO.map(s => (
              <li key={s.slug}>
                <Link href={`/precio/${s.slug}`} className="flex min-h-11 items-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-base font-semibold text-zinc-100 hover:border-yellow-400/50">
                  {s.titulo} · ver precio →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {DE_VERANO.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10" data-seccion="verano_hub_destacados">
          <h2 className="font-display text-xl font-black">Piletas, parrillas, aires y heladeras destacados</h2>
          <p className="mt-1 mb-3 text-sm text-zinc-400">Tocá un producto para ver el precio de hoy en Mercado Libre.</p>
          <TarjetasDestacadas items={DE_VERANO} />
          <p className="mt-3 text-xs text-zinc-500">Podemos cobrar comisión por estos links: no cambia tu precio.</p>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10" data-seccion="verano_hub_preguntas">
        <h2 className="font-display text-xl font-black mb-3">Preguntas frecuentes</h2>
        {PREGUNTAS.map(([q, a]) => (
          <details key={q} className="mb-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3">
            <summary className="cursor-pointer font-semibold text-zinc-100">{q}</summary>
            <p className="mt-2 text-zinc-300">{a}</p>
          </details>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-12" data-seccion="verano_hub_guias">
        <h2 className="font-display text-xl font-black mb-3">Guías para elegir bien</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {GUIAS.map(([href, texto]) => (
            <li key={href}>
              <Link href={href} className="flex min-h-11 items-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-base font-semibold text-zinc-100 hover:border-yellow-400/50">
                {texto}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Footer brand="ofertas" />
    </main>
  )
}
