"""Pasada de conversión 8/12: CTA arriba en guías, «Regalos por precio» y enlaces desde la home."""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


class TestConversion0812f(unittest.TestCase):
    def test_boton_de_guia_antes_de_la_respuesta(self):
        p = leer("app/guias/[slug]/page.tsx")
        # 9/12: en regalos y verano la respuesta va bajo el H1; en el resto, el botón sigue antes.
        jsx = p[p.index("<article"):]
        self.assertLess(jsx.index("href={directo ? conOficial(directo.url_producto) : ctaHref}"), jsx.index("{!respuestaArriba && cajaRespuesta}"))

    def test_regalos_por_precio(self):
        comp = leer("components/RegalosPorPrecio.tsx")
        self.assertEqual(len(re.findall(r"href: '", comp)), 4)
        self.assertIn("regalos-de-navidad-hasta-100000-pesos", leer("lib/guias-diciembre-2026.ts"))
        self.assertIn("slug: 'hasta-300000'", leer("app/regalos-navidad/[presupuesto]/page.tsx"))
        self.assertIn("slug: 'hasta-1000000'", leer("lib/rubros-filtro.ts"))
        for pagina in ("app/hoy/page.tsx", "app/regalos-navidad/page.tsx"):
            self.assertIn("<RegalosPorPrecio", leer(pagina))

    def test_home_enlaza_guias_de_regalos(self):
        hoy = leer("app/hoy/page.tsx")
        guias = leer("lib/guias-diciembre-2026.ts") + leer("lib/guias-regalos-0912.ts")
        slugs = re.findall(r"'/guias/(regalos-[a-z0-9-]+)'", hoy)
        self.assertEqual(len(slugs), 10)  # 5 de main + 5 de regalos (PR #121)
        for slug in slugs:
            self.assertIn(f"slug: '{slug}'", guias)


if __name__ == "__main__":
    unittest.main()
