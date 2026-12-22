"""Guías de ticket alto y bloque «Lo más buscado en tecnología» (11/12)."""
import re
import unittest
from pathlib import Path

LIB = Path(__file__).resolve().parents[2] / "frontend" / "lib"


class TecnoCaros1112(unittest.TestCase):
    def test_guias_sin_textos_prohibidos_y_largos_seo(self):
        src = (LIB / "guias-tecno-caros.ts").read_text(encoding="utf-8")
        txt = "\n".join(l for l in src.splitlines() if not l.startswith(("//", "import")))
        self.assertIsNone(re.search(r"%|rally|concurso|premio|afiliad|ganancia|mínimo histórico|la más barata", txt, re.I))
        # 17/12 (pedido del dueño): HP, Omen, Victus, Omnibook y Vivobook permitidas.
        self.assertIsNone(re.search(r"\b(bgh|likon)\b", txt, re.I))
        for t in re.findall(r"seoTitulo: '(.+?)',\n", src):
            self.assertLessEqual(len(t), 60, t)
        for d in re.findall(r"seoDescripcion:\s*'(.+?)',\n", src):
            self.assertLessEqual(len(d), 158, d)

    def test_bloque_filtra_marcas_y_sus_links_existen(self):
        src = (LIB / "lomasbuscado.ts").read_text(encoding="utf-8")
        self.assertIn("!esMarcaExcluida(o.titulo)", src)
        guias = (LIB / "guias-tecno-caros.ts").read_text(encoding="utf-8")
        for slug in re.findall(r"href: '/guias/([a-z0-9-]+)'", src):
            self.assertIn(f"slug: '{slug}'", guias)


if __name__ == "__main__":
    unittest.main()
