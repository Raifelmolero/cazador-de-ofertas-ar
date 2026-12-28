"""Links oficiales del generador de ML (19/12): formato, ids válidos y que paginaML los use tal cual."""
import json
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"


def mapa():
    return json.loads((FRONT / "data" / "links-oficiales.json").read_text(encoding="utf-8"))["links"]


class TestLinksOficiales(unittest.TestCase):
    def test_formato_de_cada_link(self):
        m = mapa()
        self.assertGreaterEqual(len(m), 14)
        vistos = {}
        for i, l in m.items():
            self.assertRegex(i, r"^MLA[U]?\d{5,14}$")
            self.assertRegex(l, r"^https://meli\.la/[A-Za-z0-9]{4,20}$", i)
            self.assertNotIn("?", l)
            # El generador da el mismo link a la publicación (MLA) y a su ficha de vendedor (MLAU).
            if l in vistos:
                self.assertNotEqual(i.startswith("MLAU"), vistos[l].startswith("MLAU"), "link repetido para dos productos")
            vistos[l] = i

    def test_cada_id_existe_en_los_datos_del_sitio(self):
        # los ids pueden vivir en los JSON de data/ o en lib/*.ts y app/**/*.tsx (lote 2, 20/12), y las ofertas cargadas viven en bot/state (26/12)
        archivos = list((FRONT / "data").glob("*.json")) + list((FRONT / "lib").glob("*.ts")) + list((FRONT / "app").rglob("*.tsx"))
        archivos.append(FRONT.parent / "bot" / "state" / "ofertas_manuales.json")
        texto = "".join(f.read_text(encoding="utf-8") for f in archivos if f.name != "links-oficiales.json")
        for i in mapa():
            self.assertIn(i, texto, i)

    def test_paginaProducto_usa_solo_links_generados(self):
        s = (FRONT / "lib" / "links-oficiales.ts").read_text(encoding="utf-8")
        cuerpo = s[s.index("export function paginaProducto"):]
        self.assertIn("conOficial(url)", cuerpo)
        self.assertNotIn("matt_tool=", s)

    def test_tarjetas_de_producto_usan_paginaProducto(self):
        for f in ("components/EnTendencia.tsx", "components/LleganAntes.tsx", "components/TarjetaTop.tsx", "components/GuiaCarosBloque.tsx"):
            t = (FRONT / f).read_text(encoding="utf-8")
            self.assertIn("paginaProducto(", t, f)
            self.assertNotIn("import { paginaML }", t, f)
