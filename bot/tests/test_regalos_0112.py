"""Fichas manuales de regalos (lote rallies diciembre): marcas excluidas, ids únicos y textos sin %."""
import re
import unittest
from pathlib import Path

SRC = (Path(__file__).resolve().parents[2] / "frontend" / "lib" / "seguidos-manuales.ts").read_text(encoding="utf-8")
IDS = re.findall(r"^    id: '(MLA\d+)'", SRC, re.M)
EXCLUIDAS = re.compile(r"\b(hp|omen|victus|omnibook|bgh|vivobook|likon)\b", re.I)
NUEVAS = {"MLA39428903", "MLA48785783", "MLA63948159", "MLA33997846", "MLA45600512",
          "MLA36428179", "MLA46498757", "MLA21459156", "MLA73447678", "MLA19309318"}


class TestRegalos0112(unittest.TestCase):
    def test_ids_unicos(self):
        self.assertEqual(len(IDS), len(set(IDS)))

    def test_lote_presente_y_acotado(self):
        self.assertTrue(NUEVAS <= set(IDS))
        self.assertLess(len(IDS), 30)  # fichas estáticas: pocas, sin generación masiva

    def test_sin_marcas_excluidas(self):
        for campo in re.findall(r"^    (?:titulo|seoTitulo): (.+)$", SRC, re.M):
            self.assertIsNone(EXCLUIDAS.search(campo), campo)

    def test_textos_seo_sin_porcentaje_ni_minimo(self):
        textos = re.findall(r"^    seoTitulo: (.+)$", SRC, re.M)
        textos += re.findall(r"^    seoDescripcion:\n\s+(.+)$", SRC, re.M)
        self.assertGreaterEqual(len(textos), 2 * len(IDS) - 1)
        for t in textos:
            self.assertNotIn("%", t)
            self.assertNotRegex(t, r"(?i)m[ií]nimo|cup[oó]n")


if __name__ == "__main__":
    unittest.main()
