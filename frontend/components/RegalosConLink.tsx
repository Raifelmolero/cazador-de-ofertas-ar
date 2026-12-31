// Guías de Reyes (31/12): regalos con link propio. Sin precios: el precio se ve en Mercado Libre.
import { DESTACADOS, TarjetasDestacadas } from '@/components/PortadaAMano'

// Orden en pantalla: primero chicos, después los regalos grandes. Si un id sale de links-manuales, desaparece solo.
const IDS = ['MLA2346691511', 'MLA28767105', 'MLA84189306', 'MLA83968119', 'MLA3944866554', 'MLA1528328323', 'MLA3278568466', 'MLA2158164509']

export default function RegalosConLink({ seccion }: { seccion: string }) {
  const items = IDS.flatMap(id => DESTACADOS.filter(p => p.id === id))
  if (!items.length) return null
  return (
    <section aria-label="Regalos para Reyes" data-seccion={seccion} className="mb-8">
      <h2 className="font-display text-xl sm:text-2xl font-black mb-3">🎁 Regalos para Reyes</h2>
      <TarjetasDestacadas items={items} />
      <p className="mt-2 text-xs text-zinc-500">Podemos cobrar comisión por estos links: no cambia tu precio.</p>
    </section>
  )
}
