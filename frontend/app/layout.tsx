import type { Metadata, Viewport } from 'next'
import { Inter, Bricolage_Grotesque } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import Clarity from './clarity'
import ClicsML from './clics-ml'
import MetaPixel from './meta-pixel'
import AppInstalable from '@/components/AppInstalable'

const inter = Inter({ subsets: ['latin'] })
// Fuente de titulares y precios: le da carácter propio a la marca de ofertas
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' })

export const viewport: Viewport = {
  themeColor: '#09090b',
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? 'https://calculadoraml.com.ar'),
  // Verificación del sitio en Pinterest (cuenta de empresa, auto-pines desde /feed.xml)
  // y de cazadordeofertas.com.ar en Admitad/Mitgo (espacio publicitario).
  other: {
    'p:domain_verify': '3c5e4d7f4737f0be87f52b88e610cc68',
    'mitgo-verification': '867ba166-b7a2-45b6-bea4-60f61c7def59',
    // Verificación de FlexOffers (24/12/2026).
    'fo-verify': '6608fc9d-0789-4eb5-8360-505c97a50ce3',
  },
  title: 'CalculadoraML — Productos rentables de Mercado Libre',
  description: 'Descubrí los 50 productos más rentables de Mercado Libre hoy. Calculadora de ganancia incluida, gratis y actualizada a diario.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.className} ${display.variable} bg-zinc-950 text-white antialiased`}>
        {children}
        <Clarity />
        <ClicsML />
        <MetaPixel />
        <AppInstalable />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
