// Los productos caros más comprados, con el link que Raifel generó a mano en el generador de Afiliados.
// Sin precios a propósito: el precio se ve en Mercado Libre. Si todavía no hay ningún link, no se muestra nada.
import manuales from '@/data/links-manuales.json'

export default function MasComprados() {
  const productos = (manuales as { productos: { id: string; nombre: string; link: string }[] }).productos
  if (productos.length === 0) return null
  return (
    <section id="mas-comprados" aria-labelledby="mas-comprados-titulo" data-seccion="hoy_mas_comprados" className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 scroll-mt-20">
      <h2 id="mas-comprados-titulo" className="font-display text-xl sm:text-2xl font-black mb-3">Lo que más compran: tecnología y electro</h2>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {productos.map(p => (
          <li key={p.id}>
            <a href={p.link} target="_blank" rel="sponsored noopener noreferrer"
              className="flex h-full items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3 hover:border-yellow-400">
              <span className="text-sm font-semibold text-zinc-100">{p.nombre}</span>
              <span className="shrink-0 rounded-full bg-yellow-400 px-3 py-1.5 text-xs font-bold text-black">Ver precio</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-zinc-500">Podemos cobrar comisión por estos links: no cambia tu precio.</p>
    </section>
  )
}
