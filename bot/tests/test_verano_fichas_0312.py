"""3/12: el hub /verano enlaza las fichas /precio de verano sin precio registrado (aires y pileta
cargados a mano el 2/12), que no tenían ningún link interno. Sin montos y sin marcas excluidas."""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
FILTRO = re.compile(r"\b(aire acondicionado|pileta|ventilador)", re.I)
EXCLUIDAS = re.compile(r"\b(bgh|likon|hp|omen|victus|omnibook|vivobook)\b", re.I)


def leer(rel):
    return (FRONT / rel).read_text(encoding="utf-8")


class TestFichasVerano(unittest.TestCase):
    def test_hub_usa_fichas_sin_precio_y_filtra_marcas(self):
        src = leer("app/verano/page.tsx")
        self.assertIn("getSeguidosSinPrecio()", src)
        self.assertIn("MARCAS_EXCLUIDAS_CTA", src)
        self.assertIn("aire acondicionado|pileta|ventilador", src)
        self.assertIn("href={`/precio/${s.slug}`}", src)
        self.assertNotRegex(src, r"precio_lista|\$\s*\d")

    def test_las_tres_fichas_del_2_12_entran(self):
        manuales = leer("lib/seguidos-manuales.ts")
        slugs = [
            "pileta-estructural-pelopincho-pxlrc16-16000-litros-mla22099002",
            "aire-acondicionado-philco-ventana-5130w-mla15236640",
            "aire-acondicionado-portatil-noblex-2650w-nxp26hc9bn-mla80800299",
        ]
        con_precio = {
            "pileta-estructural-pelopincho-pxlrc16-16000-litros-mla22099002",
            "aire-acondicionado-philco-ventana-5130w-mla15236640",
        }
        hub = leer("app/verano/page.tsx")
        for slug in slugs:
            b = manuales[manuales.index(f"slug: '{slug}'"):]
            b = b[: b.index("\n  },")]
            if slug in con_precio:
                self.assertNotIn("sinPrecioRegistrado: true", b, slug)
                self.assertIn(slug, hub)
            else:
                self.assertIn("sinPrecioRegistrado: true", b, slug)
            titulo = re.search(r"titulo: '([^']+)'", b).group(1)
            self.assertRegex(titulo.lower(), FILTRO, slug)
            self.assertNotRegex(titulo, EXCLUIDAS, slug)


if __name__ == "__main__":
    unittest.main()
