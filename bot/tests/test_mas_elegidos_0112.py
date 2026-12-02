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
        self.assertLessEqual(len(slugs), 12)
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
        self.assertIn("MasElegidosParaRegalar", hoy)
        self.assertIn('seccion="mas_elegidos_home"', hoy)
        self.assertIn("MasElegidosParaRegalar", precio)
        self.assertIn("mostrarMasElegidosEnFicha", precio)

    def test_sin_juegos_sueltos_inventados(self):
        manual = _leer("lib", "seguidos-manuales.ts")
        # No agregar fichas de juegos Switch sin MLA en el repo.
        self.assertNotRegex(manual, r"slug: '[^']*(zelda|pokemon|pokémon|animal-crossing|joy-con|switch-lite)[^']*'")


if __name__ == "__main__":
    unittest.main()
