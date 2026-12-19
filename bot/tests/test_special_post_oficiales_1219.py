"""special_post (19/12): solo productos con link oficial meli.la; nada de matt_word/matt_tool; Threads apagado."""
import re
import unittest
from pathlib import Path

import special_post as sp

OFI = {"MLA1066159867": "https://meli.la/2CpZpou"}
DEAL = {"id": "MLA1066159867", "title": "MacBook Air 13 M5", "url": "https://www.mercadolibre.com.ar/p/MLA1066159867",
        "caption_ig": "Comprá: {link}", "nota_placa": "Visto el 19/12 a las 10:37 · puede cambiar"}


class TestSpecialPostOficiales(unittest.TestCase):
    def test_usa_el_link_oficial(self):
        self.assertEqual(sp.link_oficial_del_deal(DEAL, OFI), "https://meli.la/2CpZpou")

    def test_rechaza_producto_sin_oficial(self):
        d = dict(DEAL, id="MLA999999999", url="https://x/MLA999999999?matt_word=a&matt_tool=1")
        with self.assertRaises(ValueError) as c:
            sp.link_oficial_del_deal(d, OFI)
        self.assertIn("sin link oficial", str(c.exception))

    def test_rechaza_link_armado_a_mano(self):
        with self.assertRaises(ValueError):
            sp.link_oficial_del_deal(dict(DEAL, caption_ig="https://ml.com/x?matt_word=a {link}"), OFI)
        with self.assertRaises(ValueError):
            sp.link_oficial_del_deal(dict(DEAL, link_oficial="https://meli.la/otro1234"), OFI)

    def test_placa_sin_comision_ni_mejor_precio(self):
        for t in ("gano comisión", "Mejor precio", "link de afiliado"):
            with self.assertRaises(ValueError):
                sp.link_oficial_del_deal(dict(DEAL, nota_placa=t), OFI)

    def test_links_reales_son_meli_la_y_threads_apagado(self):
        self.assertTrue(all(re.match(r"^https://meli\.la/", l) for l in sp.cargar_links_oficiales().values()))
        src = Path(sp.__file__).read_text(encoding="utf-8")
        self.assertIn('os.getenv("CON_THREADS", "0") != "1"', src)
        self.assertNotIn("affiliate_url", src.split("def main")[1])


if __name__ == "__main__":
    unittest.main()
