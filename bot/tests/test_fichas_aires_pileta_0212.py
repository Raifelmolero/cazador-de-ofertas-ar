"""Fichas /precio del lote aires/pileta (2/12): ids presentes, slugs con mla<id>, SEO sin montos ni %."""
import re
import unittest
from pathlib import Path

SRC = (Path(__file__).resolve().parents[2] / "frontend" / "lib" / "seguidos-manuales.ts").read_text(encoding="utf-8")
IDS = {"MLA22099002", "MLA15236640"}  # pileta Pelopincho, aire Philco; el portátil Noblex falta (sin id)
BLOQUES = re.split(r"(?m)^  \{\n", SRC)
LOTE = {m.group(1): b for b in BLOQUES if (m := re.search(r"^    id: '(MLA\d+)'", b, re.M)) and m.group(1) in IDS}


class TestFichasAiresPileta(unittest.TestCase):
    def test_estan_los_ids(self):
        self.assertEqual(set(LOTE), IDS)

    def test_slugs_unicos_con_mla(self):
        slugs = re.findall(r"^    slug: '([^']+)'", SRC, re.M)
        self.assertEqual(len(slugs), len(set(slugs)))
        for i, b in LOTE.items():
            self.assertIn(f"-{i.lower()}'", b)

    def test_sin_precio_y_serie_vacia(self):
        for i, b in LOTE.items():
            self.assertIn("sinPrecioRegistrado: true", b, i)
            self.assertIn("serie: [],", b, i)
            self.assertIn("precio_lista: 0,", b, i)

    def test_seo(self):
        for i, b in LOTE.items():
            st = re.search(r"seoTitulo: '(.+)',", b).group(1)
            sd = re.search(r"seoDescripcion:\n\s+'(.+)',", b).group(1)
            self.assertLessEqual(len(st), 60, i)
            self.assertLessEqual(len(sd), 158, i)
            self.assertIn("ver precio en mercado libre", (st + " " + sd).lower(), i)
            for t in (st, sd):
                self.assertNotIn("%", t)
                self.assertNotRegex(t, r"(?i)\$|\bpesos\b|\bARS\b")
                self.assertNotRegex(t, r"(?i)m[ií]nimo|cup[oó]n")


if __name__ == "__main__":
    unittest.main()
