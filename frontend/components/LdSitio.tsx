import { DEALS_URL, MARCA, ORG_ID, SAME_AS, WEBSITE_ID } from '@/lib/marca'

// Identidad del sitio de ofertas en todas sus páginas (la pone el Footer brand="ofertas"; no va en
// el layout porque lo comparte calculadoraml.com.ar). SearchAction: la grilla lee ?q= (OfertasGrid).
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: MARCA,
      url: DEALS_URL,
      logo: { '@type': 'ImageObject', url: `${DEALS_URL}/favicon-ofertas.png` },
      description:
        'Buscador de ofertas y descuentos reales de Mercado Libre Argentina: verifica cada descuento contra el historial de precios y publica cuáles están inflados.',
      areaServed: { '@type': 'Country', name: 'Argentina' },
      knowsAbout: [
        'Ofertas de Mercado Libre Argentina',
        'Descuentos reales, verificados contra el historial de precios',
        'Descuentos inflados',
        'Historial de precios',
      ],
      sameAs: SAME_AS,
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: MARCA,
      alternateName: 'Cazador de Ofertas',
      url: DEALS_URL,
      description: 'Buscador de ofertas y descuentos reales de Mercado Libre Argentina, actualizado varias veces al día.',
      inLanguage: 'es-AR',
      publisher: { '@id': ORG_ID },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${DEALS_URL}/?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
}

export default function LdSitio() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
}
