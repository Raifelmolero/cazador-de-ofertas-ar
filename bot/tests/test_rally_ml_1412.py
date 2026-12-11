"""Página del Gran Rally Navideño (14 al 23/12/2026): categorías, fechas y Nintendo."""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


class TestRallyML(unittest.TestCase):
    def test_fechas(self):
        r = leer("lib/rally-ml.ts")
        self.assertIn("RALLY_ML = { desde: '2026-12-14', hasta: '2026-12-23' }", r)
        self.assertIn("ULTIMO_MOMENTO = { desde: '2026-12-20'", r)

    def test_categorias_existen(self):
        validas = set(re.findall(r"slug: '([a-z-]+)'", leer("lib/categorias.ts")))
        usadas = re.findall(r"slugs: \[([^\]]*)\]", leer("lib/rally-ml.ts"))
        self.assertEqual(len(usadas), 8)
        for grupo in usadas:
            for s in re.findall(r"'([a-z-]+)'", grupo):
                self.assertIn(s, validas)

    def test_pagina_usa_el_rally(self):
        self.assertIn("<RallyNavidad", leer("app/regalos-navidad/page.tsx"))

    def test_nintendo_solo_switch2_y_oled(self):
        bloque = leer("lib/rallies-navidad.ts").split("id: 'nintendo-switch-navidad',")[1]
        self.assertIn("hasta: '2026-12-19'", bloque)
        self.assertNotIn("switch-lite", bloque)
        self.assertNotIn("mario-kart-8-deluxe", bloque)


if __name__ == "__main__":
    unittest.main()
