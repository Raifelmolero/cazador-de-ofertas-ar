"""Bloque «Más elegidos para regalar» y lote Nintendo 1/12 (rama regalos-0112)."""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FRONT = ROOT / "frontend"
EXCLUIDAS = re.compile(r"\b(hp|omen|victus|omnibook|bgh|vivobook|likon)\b", re.I)


def _leer(*parts: str) -> str:
    return (FRONT.joinpath(*parts)).read_text(encoding="utf-8")


class TestMasElegidos0112(unittest.TestCase):
    def test_slugs_existen_y_son_pocos(self):
        lib = _leer("lib", "mas-elegidos-regalar.ts")
        slugs = re.findall(r"slug: '([^']+)'", lib)
        self.assertGreaterEqual(len(slugs), 6)
        self.assertLessEqual(len(slugs), 25)  # 9 base + 9 juegos/Lite (lote Radar 2/12)
        manual = _leer("lib", "seguidos-manuales.ts")
        seg = json.loads(_leer("data", "seguimiento.json"))
        seg_slugs = {v["slug"] for v in seg["items"].values() if isinstance(v, dict) and "slug" in v}
        for s in slugs:
            self.assertTrue(s in manual or s in seg_slugs, s)

    def test_sin_precios_porcentaje_minimo_ni_excluidas(self):
        for rel in ("lib/mas-elegidos-regalar.ts", "components/MasElegidosParaRegalar.tsx"):
            src = re.sub(r"(?<!:)//.*", "", _leer(*rel.split("/")))
            self.assertNotRegex(src, r"\$\s?\d")
            self.assertNotIn("%", src)
            self.assertNotRegex(src, r"(?i)m[ií]nimo hist[oó]rico|cup[oó]n")
            self.assertIsNone(EXCLUIDAS.search(src), rel)

    def test_home_y_fichas_lo_muestran(self):
        hoy = _leer("app", "hoy", "page.tsx")
        precio = _leer("app", "precio", "[slug]", "page.tsx")
        # 7/12: en el inicio lo reemplaza el carrusel con fotos (test_carrusel_regalos_0712.py).
        self.assertIn("<CarruselRegalos", hoy)
        self.assertNotIn("MasElegidosParaRegalar", hoy)
        self.assertIn("MasElegidosParaRegalar", precio)
        self.assertIn("mostrarMasElegidosEnFicha", precio)

    def test_sin_juegos_sueltos_inventados(self):
        manual = _leer("lib", "seguidos-manuales.ts")
        # Juegos Switch solo con MLA de catálogo (lote Radar 2/12): el slug termina en -mla<id>.
        for s in re.findall(r"slug: '([^']*(?:zelda|pokemon|pokémon|animal-crossing|joy-con|switch-lite)[^']*)'", manual):
            self.assertRegex(s, r"-mla\d+$")


if __name__ == "__main__":
    unittest.main()
