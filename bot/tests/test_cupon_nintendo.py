"""Bloque del cupón Nintendo (mail de Afiliados ML del 11/12/2026) en /regalos-navidad."""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
COMP = (FRONT / "components" / "CuponNintendo.tsx").read_text(encoding="utf-8")
PAGINA = (FRONT / "app" / "regalos-navidad" / "page.tsx").read_text(encoding="utf-8")


class TestCuponNintendo(unittest.TestCase):
    def test_datos_del_cupon(self):
        self.assertIn("codigo: 'NAVIDADNINTENDO'", COMP)
        self.assertIn("descuento: 25000", COMP)
        self.assertIn("cantidad: 30", COMP)
        self.assertIn("hasta: '2026-12-19'", COMP)

    def test_se_oculta_despues_del_19_12_hora_argentina(self):
        self.assertIn("T23:59:59.999-03:00", COMP)
        self.assertIn("VentanaRally", COMP)

    def test_sin_rally_ni_premios_en_el_texto(self):
        texto = re.sub(r"//.*", "", COMP).replace("VentanaRally", "")
        for palabra in ("rally", "concurso", "premio", "sorteo"):
            self.assertNotIn(palabra, texto.lower())

    def test_no_promete_precio_final_ni_stock_de_cupones(self):
        self.assertNotIn("quedan", COMP.lower())
        self.assertIn("condiciones del cupón", COMP)

    def test_link_a_ml_con_afiliado_y_sponsored(self):
        self.assertIn("busquedaML('nintendo switch')", COMP)
        self.assertIn('rel="sponsored nofollow noopener"', COMP)

    def test_esta_en_la_pagina_de_regalos(self):
        self.assertIn("<CuponNintendo", PAGINA)


if __name__ == "__main__":
    unittest.main()
