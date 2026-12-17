"""Sección «Notebooks que te recomendamos para este resultado» de las calculadoras: datos y textos."""
import json
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
RAW = (FRONT / "data" / "calculadora-notebooks-ofertas.json").read_text(encoding="utf-8")
D = json.loads(RAW)
COMP = (FRONT / "components" / "NotebooksCalculadora.tsx").read_text(encoding="utf-8")
PAGINAS = ["calculadora-cuotas-sin-interes", "calculadora-de-comisiones", "calculadora-envio-gratis", "calculadora-precio-de-venta"]
PROHIBIDAS = re.compile(r"rally|ranking|concurso|sorteo|premio|comisi[oó]n|afiliad|origen caf", re.I)
ISO = re.compile(r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?-03:00$")


class TestCalcNotebooks(unittest.TestCase):
    def test_estructura_y_productos(self):
        ids = [p["id"] for p in D["productos"]]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertLessEqual(len(ids), 10)
        for p in D["productos"]:
            self.assertRegex(p["id"], r"^MLA\d+$")
            self.assertGreater(p["precio"], 1_000_000)
            self.assertRegex(p["leido_en"], ISO)
            self.assertTrue(p["url"].startswith("https://www.mercadolibre.com.ar/"))
            self.assertTrue(p["url"].endswith("/" + p["id"]) or p["id"] in p["url"])

    def test_cada_perfil_tiene_2_o_3_ofertas(self):
        ids = {p["id"] for p in D["productos"]}
        self.assertGreaterEqual(len(D["perfiles"]), 2)
        for pf in D["perfiles"]:
            self.assertIn(len(pf["ids"]), (2, 3), pf["id"])
            self.assertEqual(len(pf["ids"]), len(set(pf["ids"])))
            self.assertTrue(set(pf["ids"]) <= ids, pf["id"])

    def test_sin_precio_con_cupon_ni_tachados(self):
        self.assertNotIn("cupon", RAW.lower().replace("cupón", "cupon").split('"_nota"')[1].split('"actualizado"')[0].replace("con cupon", "").replace("nunca", ""))
        for p in D["productos"]:
            self.assertNotIn("precio_tachado", p)
            self.assertNotRegex(json.dumps(p, ensure_ascii=False), r"(?i)cup[oó]n")

    def test_textos_sin_palabras_prohibidas(self):
        for p in D["productos"]:
            self.assertIsNone(PROHIBIDAS.search(p["titulo"] + " " + p.get("nota", "")), p["id"])
        for pf in D["perfiles"]:
            self.assertIsNone(PROHIBIDAS.search(pf["titulo"] + " " + pf["detalle"]), pf["id"])

    def test_componente_y_paginas(self):
        self.assertIn("Notebooks que te recomendamos para este resultado", COMP)
        self.assertIn("puede cambiar", COMP)
        # la única mención de comisión es la línea legal existente
        self.assertEqual(len(re.findall(r"comisi[oó]n", COMP, re.I)), 1)
        for pag in PAGINAS:
            src = (FRONT / "app" / pag / "page.tsx").read_text(encoding="utf-8")
            self.assertIn("<NotebooksCalculadora", src, pag)

    def test_lectura_por_datos_sin_precios_en_codigo(self):
        self.assertNotRegex(COMP, r"\d\.\d{3}\.\d{3}")
        loader = (FRONT / "lib" / "lo-mas-vendido-datos.ts").read_text(encoding="utf-8")
        self.assertIn("raw.githubusercontent.com/Raifelmolero/cazador-de-ofertas-ar/main/frontend/data/", loader)
        self.assertIn("calculadora-notebooks-ofertas.json", loader)


if __name__ == "__main__":
    unittest.main()
