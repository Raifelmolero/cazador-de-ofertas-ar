"""Fichas /precio del lote Radar (1/12 noche): ids presentes, saltados ausentes, sin precio inventado."""
import re
import unittest
from pathlib import Path

SRC = (Path(__file__).resolve().parents[2] / "frontend" / "lib" / "seguidos-manuales.ts").read_text(encoding="utf-8")
IDS = {"MLA51929491", "MLA6407334", "MLA49823187", "MLA53220256", "MLA63980306", "MLA51967025",
       "MLA47224089", "MLA63300779", "MLA17974763", "MLA73089380", "MLA43767552", "MLA19147908",
       "MLA50186822", "MLA28616808", "MLA23997357", "MLA53514934", "MLA48937659",
       "MLA48921521"}  # Switch 2 sola (5/12): corroborada por el bot (precio_testigo_2026.json)
SALTEADOS = {"MLA49200061", "MLA79480975", "MLA79199012", "MLA17467198", "MLA17467203",
             "MLA41975964", "MLA45783705", "MLA66620533", "MLA26116921"}
BLOQUES = re.split(r"(?m)^  \{\n", SRC)
RADAR = {m.group(1): b for b in BLOQUES if (m := re.search(r"^    id: '(MLA\d+)'", b, re.M)) and m.group(1) in IDS}


class TestFichasRadar(unittest.TestCase):
    def test_estan_los_18(self):
        self.assertEqual(set(RADAR), IDS)

    def test_no_estan_los_salteados(self):
        for i in SALTEADOS:
            self.assertNotIn(f"'{i}'", SRC)

    def test_slugs_unicos_con_mla(self):
        slugs = re.findall(r"^    slug: '([^']+)'", SRC, re.M)
        self.assertEqual(len(slugs), len(set(slugs)))
        for i, b in RADAR.items():
            self.assertIn(f"-{i.lower()}'", b)

    def test_flag_sin_precio_y_serie_vacia(self):
        for i, b in RADAR.items():
            self.assertIn("sinPrecioRegistrado: true", b, i)
            self.assertIn("serie: [],", b, i)
            self.assertIn("img: null", b, i)

    def test_seo_sin_montos_ni_porcentaje(self):
        for i, b in RADAR.items():
            st = re.search(r"seoTitulo: '(.+)',", b).group(1)
            sd = re.search(r"seoDescripcion:\n\s+'(.+)',", b).group(1)
            self.assertLessEqual(len(st), 60, i)
            self.assertLessEqual(len(sd), 158, i)
            self.assertIn("ver precio en mercado libre", (st + " " + sd).lower(), i)
            for t in (st, sd):
                self.assertNotIn("%", t)
                self.assertNotRegex(t, r"\$\s*\d")
                self.assertNotRegex(t, r"(?i)m[ií]nimo hist|cup[oó]n")


if __name__ == "__main__":
    unittest.main()
