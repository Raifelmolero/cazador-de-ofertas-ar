// JSON-LD compartido por las páginas de productos con precio leído (/lo-mas-vendido, notebooks por presupuesto):
// BreadcrumbList, CollectionPage e ItemList de Product/Offer. Solo usa campos públicos de ProductoTop.
import { conOficial } from '@/lib/links-oficiales'
import { conEtiqueta, ETIQUETA_JSONLD } from '@/lib/afiliado'
import { precioLD, validoDesdeLD } from '@/lib/bf-jsonld'
import { DEALS_URL, ORG_ID, WEBSITE_ID } from '@/lib/marca'
import { diaISO, validoHasta, type ProductoTop } from '@/lib/lo-mas-vendido-lista'

export function jsonLdMigas(items: { name: string; item: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.item })),
  }
}

export function jsonLdColeccion(o: { url: string; nombre: string; descripcion: string; actualizado?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${o.url}#pagina`,
    name: o.nombre,
    description: o.descripcion,
    url: o.url,
    inLanguage: 'es-AR',
    ...(o.actualizado ? { dateModified: diaISO(o.actualizado) } : {}),
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'Cazador de Ofertas AR', url: DEALS_URL },
  }
}

export function jsonLdLista(o: { url: string; nombre: string; productos: ProductoTop[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: o.nombre,
    numberOfItems: o.productos.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    // Sin precio válido no hay Product/Offer: ListItem simple (nunca un offers sin price).
    itemListElement: o.productos.map((p, i) => precioLD(p.precio) === null
      ? { '@type': 'ListItem', position: i + 1, name: p.titulo, url: `${o.url}#${p.id}` }
      : {
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: p.titulo,
        ...(p.imagen ? { image: p.imagen } : {}),
        category: p.categoria,
        url: `${o.url}#${p.id}`,
        offers: {
          '@type': 'Offer',
          url: conEtiqueta(conOficial(p.url), ETIQUETA_JSONLD),
          priceCurrency: 'ARS',
          price: precioLD(p.precio),
          ...validoDesdeLD(p.leido_en),
          priceValidUntil: validoHasta(p.leido_en),
          availability: 'https://schema.org/InStock',
          seller: { '@type': 'Organization', name: 'Mercado Libre' },
        },
      },
    }),
  }
}

export function jsonLdFaq(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}
