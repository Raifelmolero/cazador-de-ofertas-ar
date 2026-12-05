"""Fichas /precio sin precio confirmado (FichaSinPrecio en frontend/app/precio/[slug]/page.tsx).

Un Product sin offers, review ni aggregateRating es inválido para Google, y sin
precio no hay Offer: esas fichas solo emiten BreadcrumbList.
"""
import unittest
from pathlib import Path

PAGINA = Path(__file__).resolve().parents[2] / "frontend" / "app" / "precio" / "[slug]" / "page.tsx"


class TestFichaSinPrecioJsonLd(unittest.TestCase):
    def test_sin_product_ni_offer(self):
        src = PAGINA.read_text(encoding="utf-8")
        inicio = src.index("function FichaSinPrecio(")
        fin = src.index("\nfunction ", inicio + 1)
        cuerpo = src[inicio:fin]
        self.assertIn("'@type': 'BreadcrumbList'", cuerpo)
        self.assertNotIn("'@type': 'Product'", cuerpo)
        self.assertNotIn("'@type': 'Offer'", cuerpo)


if __name__ == "__main__":
    unittest.main()
