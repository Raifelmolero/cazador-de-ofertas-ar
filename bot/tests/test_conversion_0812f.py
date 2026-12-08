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
        self.assertLess(p.index("href={ctaHref}"), p.index("RESPUESTA CORTA</p>"))
