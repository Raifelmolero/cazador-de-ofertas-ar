"""Ningún link a Mercado Libre armado a mano: solo los del generador de Afiliados (meli.la).

Antes este test exigía matt_word + matt_tool. El 18/12/2026 Mercado Libre avisó que solo pagan los links
generados con sus herramientas, así que ahora falla si el código vuelve a pegar esos parámetros."""
import re
import unittest
from pathlib import Path

from links_ml import link_ml

RAIZ = Path(__file__).resolve().parents[2]
ARMADO = re.compile(r"matt_tool=|set\(['\"]matt_(word|tool)|matt_(word|tool)=\$?\{")


def _fuentes():
    for base, patron in ((RAIZ / "frontend" / "app", "*.ts*"), (RAIZ / "frontend" / "components", "*.ts*"),
                         (RAIZ / "extension", "*.js"), (RAIZ / "bot", "*.py"), (RAIZ / "bot" / "tools", "*.py")):
        for p in base.glob(patron) if base.name in ("bot", "tools") else base.rglob(patron):
            yield p, p.read_text(encoding="utf-8")


class TestSoloLinksDelGenerador(unittest.TestCase):
    def test_no_se_arman_links_a_mano(self):
        malos = [f"{p.relative_to(RAIZ)}:{n}" for p, src in _fuentes()
                 for n, linea in enumerate(src.splitlines(), 1) if ARMADO.search(linea)]
        self.assertEqual(malos, [], "Links de afiliado armados a mano:\n" + "\n".join(malos))

    def test_link_ml_solo_devuelve_generados(self):
        self.assertIsNone(link_ml("https://www.mercadolibre.com.ar/x/p/MLA00000"))
        self.assertEqual(link_ml("https://meli.la/2CpZpou"), "https://meli.la/2CpZpou")


if __name__ == "__main__":
    unittest.main()
