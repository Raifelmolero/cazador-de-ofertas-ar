"""Lote 8/12: fichas nuevas (bici, accesorios Switch 2), /buscar redirige a la grilla, fila 'En la tele' distinta."""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
MANUALES = (FRONT / "lib" / "seguidos-manuales.ts").read_text(encoding="utf-8")
IDS = {
    "MLA47685739": ("710000", "2026-12-05"),
    "MLA64827192": ("239999", "2026-12-04"),
    "MLA48924402": ("229999", "2026-12-04"),
    "MLAU6036011376": ("183800", "2026-12-04"),
}
BLOQUES = {
    m.group(1): b.split("\n  },")[0]
    for b in re.split(r"(?m)^  \{\n", MANUALES)
    if (m := re.search(r"^    id: '(MLAU?\d+)'", b, re.M))
}


class TestLote0812(unittest.TestCase):
    def test_fichas_con_precio_y_fecha(self):
        for i, (precio, fecha) in IDS.items():
            b = BLOQUES[i]
            self.assertIn(f"['{fecha}', {precio}]", b, i)
            self.assertIn(f"ultimo_visto: '{fecha}'", b, i)
            self.assertIn(f"-{i.lower()}'", b, i)
            self.assertNotIn("sinPrecioRegistrado", b, i)

    def test_seo_sin_palabras_prohibidas(self):
        for i in IDS:
            b = BLOQUES[i]
            st = re.search(r"seoTitulo: '(.+)',", b).group(1)
            sd = re.search(r"seoDescripcion:\n\s+'(.+)',", b).group(1)
            self.assertLessEqual(len(st), 60, i)
            self.assertLessEqual(len(sd), 158, i)
            for t in (st, sd):
                self.assertNotRegex(t, r"(?i)%|\$|cup[oó]n|m[ií]nimo|rally|premio|afiliad|la m[aá]s barata")

    def test_buscar_redirige_a_la_grilla(self):
        cfg = (FRONT / "next.config.mjs").read_text(encoding="utf-8")
        self.assertIn("source: '/buscar'", cfg)
        self.assertIn("destination: '/?q=:q#ofertas'", cfg)

    def test_fila_en_la_tele_distingue(self):
        src = (FRONT / "app" / "nintendo-switch-navidad" / "page.tsx").read_text(encoding="utf-8")
        self.assertNotIn("['Jugar en la tele', 'Sí', 'Sí']", src)
        fila = re.search(r"\['En la tele', '([^']+)', '([^']+)'\]", src)
        self.assertTrue(fila)
        self.assertNotEqual(fila.group(1), fila.group(2))


if __name__ == "__main__":
    unittest.main()
