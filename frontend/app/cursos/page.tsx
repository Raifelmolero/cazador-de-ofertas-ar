import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import TarjetaCurso, { CURSOS } from '@/components/TarjetaCurso'
import { DEALS_URL, MARCA } from '@/lib/marca'

const url = `${DEALS_URL}/cursos`
const TITULO = 'Cursos online para aprender en casa'
const DESCRIPCION = 'Cursos online de repostería vegana, maquillaje de ojos, dropshipping y marketing para aprender desde tu casa.'

export const metadata: Metadata = {
  metadataBase: new URL(DEALS_URL),
  title: `${TITULO} — ${MARCA}`,
  description: DESCRIPCION,
  alternates: { canonical: url },
  openGraph: { title: TITULO, description: DESCRIPCION, url, type: 'website', locale: 'es_AR', siteName: MARCA },
  twitter: { card: 'summary', title: TITULO, description: DESCRIPCION },
}

export default function CursosPage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <a href={DEALS_URL} className="font-display text-lg font-extrabold tracking-tight">
            🎯 <span className="text-yellow-400">Cazador de Ofertas</span>
          </a>
        </div>
      </header>
      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight mb-4 [text-wrap:balance]">
          {TITULO}
        </h1>
        <p className="text-zinc-400 mb-8">
          Cursos que se hacen por internet, en Hotmart. El contenido y las condiciones de cada uno están en su página.
        </p>
        <h2 className="sr-only">Cursos</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {CURSOS.map(c => (
            <TarjetaCurso key={c.url} curso={c} />
          ))}
        </div>
        <p className="mt-8 text-sm text-zinc-400">
          ¿Querés arrancar en la cocina? Leé la{' '}
          <Link href="/guias/kit-de-reposteria-para-empezar" className="underline text-yellow-400">
            guía del kit de repostería para empezar en casa
          </Link>
          .
        </p>
      </div>
      <Footer brand="ofertas" />
    </main>
  )
}
