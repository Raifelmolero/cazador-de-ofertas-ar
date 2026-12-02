"""Fichas /precio del lote rallies del 2/12: seguidos-manuales.ts + verano-navidad-0112.json."""
import json
import sys
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "bot"))
from cazador_bot import slug_producto  # noqa: E402

TS = (RAIZ / "frontend/lib/seguidos-manuales.ts").read_text(encoding="utf-8")
LOTE = json.loads((RAIZ / "frontend/data/verano-navidad-0112.json").read_text(encoding="utf-8"))
ITEMS = {i["id_ml"]: i for i in LOTE["items"]}

SLUGS = {
    "MLA80242025": "consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025",
    "MLA31000132": "consola-nintendo-switch-oled-juego-descargable-super-mario-bros-mla31000132",
    "MLA66686778": "kit-loreal-absolut-repair-molecular-shampoo-mascara-serum-mla66686778",
    "MLA28616777": "sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777",
}
EXCLUIDAS = {"hp", "omen", "victus", "omnibook", "bgh", "vivobook", "likon"}


class TestRallies0112(unittest.TestCase):
    def test_ids_y_slugs_en_ts_y_lote(self):
        for i, slug in SLUGS.items():
            self.assertIn(f"id: '{i}'", TS)
            self.assertIn(f"slug: '{slug}'", TS)
            self.assertIn(i, ITEMS)
            self.assertEqual(slug_producto(ITEMS[i]["titulo"], i), slug)

    def test_sin_marcas_excluidas(self):
        for i in SLUGS:
            self.assertFalse(set(ITEMS[i]["titulo"].lower().split()) & EXCLUIDAS, i)

    def test_no_son_minimo_historico(self):
        for i in SLUGS:
            self.assertFalse(ITEMS[i]["minimo_historico"], i)
            self.assertEqual(ITEMS[i]["prioridad"], 200000, i)

    def test_total_items(self):
        self.assertEqual(LOTE["metadata"]["total_items"], len(LOTE["items"]))
        self.assertEqual(len(LOTE["items"]), 70)


if __name__ == "__main__":
    unittest.main()
