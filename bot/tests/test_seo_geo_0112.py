"""SEO/GEO del lote 1/12 en regalos-0112: guías nuevas, JSON-LD, llms.txt y robots de IA."""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
SLUGS = [
    "regalos-de-navidad-por-presupuesto",
    "mejores-regalos-tech-para-navidad-2026",
]
CRAWLERS = ("GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended")


def _leer(*parts: str) -> str:
    return FRONT.joinpath(*parts).read_text(encoding="utf-8")


class TestSeoGeo0112(unittest.TestCase):
    def test_guias_con_respuesta_faq_y_cta(self):
        mod = _leer("lib", "guias-diciembre-2026.ts")
        for slug in SLUGS:
            m = re.search(rf"slug: '{slug}'(.*?)(?=\n  \{{|\nexport |\n\])", mod, re.S)
            self.assertIsNotNone(m, slug)
            bloque = m.group(0)
            self.assertIn("respuestaCorta:", bloque)
            self.assertIn("faq:", bloque)
            self.assertGreaterEqual(len(re.findall(r"q: '", bloque)), 3)
            self.assertIn("cta:", bloque)
            tit = re.search(r"seoTitulo: '([^']+)'", bloque).group(1)
            desc = re.search(r"seoDescripcion:\s*'([^']+)'", bloque).group(1)
            self.assertLessEqual(len(tit), 60, tit)
            self.assertLessEqual(len(desc), 158, desc)

    def test_breadcrumb_y_faqpage_en_plantilla(self):
        src = _leer("app", "guias", "[slug]", "page.tsx")
        self.assertIn("'@type': 'BreadcrumbList'", src)
        self.assertIn("` ${DEALS_URL}/guias `".replace(" ", "") if False else "${DEALS_URL}/guias", src)
        self.assertIn("'@type': 'FAQPage'", src)
        self.assertIn("RESPUESTA CORTA", src)
        self.assertIn("g.faq.map", src)

    def test_precio_emite_product_offer_con_precio_de_serie(self):
        src = _leer("app", "precio", "[slug]", "page.tsx")
        self.assertIn("'@type': 'Product'", src)
        self.assertIn("'@type': 'Offer'", src)
        self.assertIn("price: hoy", src)
        self.assertIn("typeof hoy === 'number' && hoy > 0", src)
        self.assertNotIn("price: 0,", src)

    def test_llms_y_sitemap_incluyen_guias_y_fichas(self):
        llms = _leer("app", "llms.txt", "route.ts")
        full = _leer("app", "llms-full.txt", "route.ts")
        site = _leer("app", "sitemap.ts")
        for slug in SLUGS:
            self.assertIn(f"/guias/{slug}", llms)
            self.assertIn(f"'{slug}'", full)
        self.assertIn("mario-kart-world-mla80242025", llms)
        self.assertIn("GUIAS.filter(g => guiaIndexable(g)", site)
        self.assertIn("/precio/${s.slug}", site)

    def test_robots_permite_crawlers_de_ia(self):
        src = _leer("app", "robots.ts")
        for ua in CRAWLERS:
            self.assertIn(f"userAgent: '{ua}'", src)
            bloque = src.split(f"userAgent: '{ua}'", 1)[1].split("}", 1)[0]
            self.assertIn("allow: '/'", bloque)
            self.assertNotIn("disallow: '/'", bloque.replace("disallow: '/oficina'", ""))


if __name__ == "__main__":
    unittest.main()
