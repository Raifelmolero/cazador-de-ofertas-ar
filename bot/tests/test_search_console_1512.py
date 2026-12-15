"""Avisos de Search Console del 14 y 15/12/2026 (pedido de Raifel, sumado al PR de las tarjetas).

- Crítico «falta price en offers»: ningún Offer sale sin price. Sin precio válido no hay Product/Offer,
  el producto va como ListItem simple (lib/bf-jsonld.ts: precioLD).
- No crítico «falta validFrom»: el Offer lleva la fecha en que se leyó ese precio, si existe (validoDesdeLD).
- «Página con redirección»: el sitemap no lista /mejores/*cyber-monday*, que tienen 301 a Black Friday.
"""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

import pytest

RAIZ = Path(__file__).resolve().parents[2]
FRONT = RAIZ / "frontend"
BF_TS = FRONT / "lib" / "bf-jsonld.ts"
NODE = shutil.which("node")

PAGINAS_OFFER = [
    "lib/jsonld-top.ts",
    "lib/bf-jsonld.ts",
    "app/mejores/[slug]/page.tsx",
    "app/navidad-mercado-libre/page.tsx",
    "app/hoy/page.tsx",
    "app/categoria/[slug]/page.tsx",
]


def _node(js: str):
    codigo = f"import * as m from {json.dumps(BF_TS.as_uri())};\n{js}"
    r = subprocess.run([NODE, "--input-type=module", "-e", codigo], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


class TestFuentes(unittest.TestCase):
    def test_price_de_offer_siempre_pasa_por_precio_ld(self):
        for rel in PAGINAS_OFFER:
            src = (FRONT / rel).read_text(encoding="utf-8")
            precios = re.findall(r"\bprice:\s*([^,\n]+)", src)
            self.assertTrue(precios, rel)
            for v in precios:
                self.assertTrue(v.strip().startswith("precio") , f"{rel}: price: {v}")

    def test_offers_de_productos_llevan_valid_from(self):
        for rel in ["lib/jsonld-top.ts", "app/mejores/[slug]/page.tsx", "app/navidad-mercado-libre/page.tsx"]:
            self.assertIn("validoDesdeLD(", (FRONT / rel).read_text(encoding="utf-8"), rel)
        for rel in ["app/hoy/page.tsx", "app/categoria/[slug]/page.tsx", "app/precio/[slug]/page.tsx"]:
            self.assertIn("validFrom", (FRONT / rel).read_text(encoding="utf-8"), rel)

    def test_sitemap_sin_urls_con_301(self):
        sitemap = (FRONT / "app" / "sitemap.ts").read_text(encoding="utf-8")
        conf = (FRONT / "next.config.mjs").read_text(encoding="utf-8")
        self.assertIn("/mejores/:slug(.*cyber-monday.*)", conf)
        self.assertIn("!c.slug.includes('cyber-monday')", sitemap)


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestTs(unittest.TestCase):
    def test_precio_ld(self):
        r = _node("console.log(JSON.stringify([m.precioLD(1599999.4), m.precioLD(0), m.precioLD(null),"
                  " m.precioLD(NaN), m.precioLD('1000'), m.precioLD(-5)]));")
        self.assertEqual(r, [1599999, None, None, None, None, None])

    def test_valido_desde_ld(self):
        r = _node("console.log(JSON.stringify([m.validoDesdeLD('2026-12-14T09:16:00-03:00'), m.validoDesdeLD(null),"
                  " m.validoDesdeLD('ayer')]));")
        self.assertEqual(r, [{"validFrom": "2026-12-14T12:16:00.000Z"}, {}, {}])

    def test_item_list_sin_precio_no_emite_offer(self):
        js = ("const l = m.itemListLD('x', 'https://cazadordeofertas.com.ar/x', ["
              "{nombre: 'A', url: 'u1', img: null, precio: 1000, visto: '2026-12-14T09:16:00-03:00'},"
              "{nombre: 'B', url: 'u2', img: null, precio: null}, {nombre: 'C', url: 'u3', img: null, precio: NaN}]);"
              "console.log(JSON.stringify(l.itemListElement));")
        a, b, c = _node(js)
        self.assertEqual(a["item"]["offers"]["price"], 1000)
        self.assertEqual(a["item"]["offers"]["validFrom"], "2026-12-14T12:16:00.000Z")
        self.assertNotIn("item", b)
        self.assertNotIn("item", c)


if __name__ == "__main__":
    unittest.main()
