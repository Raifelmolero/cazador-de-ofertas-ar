"""GEO 14/12: «Respuesta directa» + preguntas frecuentes de las páginas de regalos caros, sacadas de los mismos datos."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

import pytest

FRONT = Path(__file__).resolve().parents[2] / "frontend"
FIX = Path(__file__).parent / "fixtures"
NODE = shutil.which("node")
PAGINAS = {
    "app/regalos-papa-noel/page.tsx": "/regalos-papa-noel",
    "app/notebooks-para-regalar-segun-presupuesto/page.tsx": "/notebooks-para-regalar-segun-presupuesto",
    "app/celulares-para-regalar-segun-presupuesto/page.tsx": "/celulares-para-regalar-segun-presupuesto",
    "app/consolas-para-regalar-en-navidad/page.tsx": "/consolas-para-regalar-en-navidad",
    "app/lo-mas-vendido/page.tsx": "/lo-mas-vendido",
}
GUIA = "/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia"
EXCLUIDAS = r"\b(hp|hewlett|omen|victus|omnibook|bgh|vivobook|likon)\b"
PROHIBIDO = r"rally|ranking|concurso|sorteo|premio|afiliad|comisi[oó]n|cup[oó]n"
NUEVOS = ("components/RespuestaDirecta.tsx", "lib/respuesta-directa.ts", "lib/para-quien-regalo.ts", "lib/guia-caros-viva.ts")


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def sin_comentarios(src):
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    return re.sub(r"(?m)^\s*//.*$|\s//\s.*$", "", src)


def datos():
    out = {}
    for f in ("lo-mas-vendido", "notebooks-regalo", "celulares-regalo"):
        for p in json.loads(leer(f"data/{f}.json"))["productos"]:
            out.setdefault(p["id"], p)
    return out


class TestPaginas(unittest.TestCase):
    def test_cada_pagina_usa_el_bloque_y_la_misma_faq_en_html_y_jsonld(self):
        for ruta in PAGINAS:
            src = leer(ruta)
            self.assertIn("<RespuestaDirecta", src, ruta)
            self.assertIn("jsonLdFaq(faqs)", src, ruta)
            self.assertIn("{faqs.map(f => (", src, ruta)
            self.assertNotIn("jsonLdFaq(FAQS)", src, ruta)
            self.assertIn("faqHastaCuando(", src, ruta)
            # el bloque va antes de la lista y después del H1
            self.assertLess(src.index("{H1}"), src.index("<RespuestaDirecta"), ruta)

    def test_el_bloque_muestra_precio_hora_para_quien_y_fecha(self):
        src = sin_comentarios(leer("components/RespuestaDirecta.tsx"))
        for pedazo in ("pesos(p.precio)", "textoVisto(p.leido_en)", "Conviene para", "Última actualización", "<time dateTime={actualizado}>", "AVISO_PRECIOS"):
            self.assertIn(pedazo, src)

    def test_precios_y_fechas_no_se_escriben_a_mano(self):
        for f in ("components/RespuestaDirecta.tsx", "lib/respuesta-directa.ts", "lib/guia-caros-viva.ts"):
            src = sin_comentarios(leer(f))
            self.assertNotRegex(src, r"\$\s?\d{1,3}\.\d{3}", f"{f}: precio escrito a mano")
            self.assertNotRegex(src, r"\b\d{1,2}/12\b(?! a las)", f"{f}: fecha escrita a mano") if f != "lib/respuesta-directa.ts" else None

    def test_guia_arma_respuesta_y_preguntas_con_los_datos(self):
        pag = leer("app/guias/[slug]/page.tsx")
        self.assertIn("guiaCarosViva()", pag)
        self.assertIn("respuestaCorta: viva.respuestaCorta", pag)
        self.assertIn("modificada: viva.modificada", pag)
        viva = leer("lib/guia-caros-viva.ts")
        for f in ("cargarLoMasVendido", "cargarNotebooksRegalo", "cargarCelularesRegalo"):
            self.assertIn(f, viva)
        # sin datos recientes la guía conserva su texto fijo
        self.assertIn("return null", viva)

    def test_textos_nuevos_sin_palabras_prohibidas(self):
        for f in NUEVOS:
            src = sin_comentarios(leer(f))
            self.assertIsNone(re.search(PROHIBIDO, src, re.I), f"{f}: {re.search(PROHIBIDO, src, re.I)}")
            self.assertIsNone(re.search(EXCLUIDAS, src, re.I), f)
            self.assertNotRegex(src, r"18 cuotas sin inter[eé]s|18 sin inter[eé]s")
            self.assertNotRegex(src, r"\d\s?%")

    def test_enlaces_internos_cruzados(self):
        lista = [r for r in PAGINAS.values()] + ["/hasta-cuando-comprar-para-navidad", GUIA]
        for ruta, propia in PAGINAS.items():
            src = leer(ruta)
            for otra in lista:
                if otra == propia:
                    continue
                self.assertTrue(f'href="{otra}"' in src, f"{ruta} no enlaza a {otra}")
        enlaces_guia = leer("lib/guias-navidad-1313.ts")
        for otra in PAGINAS.values():
            self.assertIn(f"href: '{otra}'", enlaces_guia)

    def test_sitemap_y_llms(self):
        sm = leer("app/sitemap.ts")
        llms = leer("app/llms.txt/route.ts")
        full = leer("app/llms-full.txt/route.ts")
        for ruta in list(PAGINAS.values()) + ["/hasta-cuando-comprar-para-navidad"]:
            self.assertIn(ruta, sm, ruta)
            self.assertIn(f"https://cazadordeofertas.com.ar{ruta}", llms, ruta)
            self.assertIn(f"${{DEALS_URL}}{ruta}", full, ruta)
        self.assertIn("GUIAS_NAVIDAD_1313.map", llms)
        self.assertIn(GUIA, full)
        self.assertIn("Regalos caros de Navidad 2026", full)


class TestParaQuien(unittest.TestCase):
    def test_ids_existen_y_texto_limpio(self):
        src = leer("lib/para-quien-regalo.ts")
        ids = re.findall(r"^\s+(MLAU?\d+):\s*'([^']+)'", src, flags=re.M)
        self.assertGreaterEqual(len(ids), 15)
        d = datos()
        for i, frase in ids:
            self.assertIn(i, d, f"{i} no está en ningún JSON de datos")
            self.assertLessEqual(len(frase), 100, i)
            self.assertIsNone(re.search(EXCLUIDAS, frase, re.I), i)
            self.assertIsNone(re.search(PROHIBIDO, frase, re.I), i)
        self.assertEqual(len({i for i, _ in ids}), len(ids), "id repetido")

    def test_todo_producto_de_los_json_tiene_frase(self):
        src = leer("lib/para-quien-regalo.ts")
        for i, p in datos().items():
            if p["categoria"] in ("Notebooks", "Celulares", "Consolas", "Televisores", "Audio"):
                self.assertIn(i, src, f"falta «para quién» de {p['titulo']}")


def _node(js):
    codigo = f"import * as m from 'file:///{(FRONT / 'lib' / 'respuesta-directa.ts').as_posix()}';\n{js}"
    reg = (FIX / "registrar_alias.mjs").as_uri()
    r = subprocess.run([NODE, "--import", reg, "--input-type=module", "-e", codigo], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestFunciones(unittest.TestCase):
    def _prods(self, archivo="notebooks-regalo"):
        return json.loads(leer(f"data/{archivo}.json"))["productos"]

    def test_respuesta_conviene_usa_precio_fecha_y_para_quien_del_dato(self):
        ps = self._prods()
        r = _node(f"const ps = {json.dumps(ps)}; console.log(JSON.stringify(m.respuestaConviene(m.elegirPara(ps, ['MLA52884644','MLA1066172675','MLA80705739']))));")
        for i in ("MLA52884644", "MLA1066172675", "MLA80705739"):
            p = next(x for x in ps if x["id"] == i)
            self.assertIn("$" + f"{p['precio']:,}".replace(",", "."), r)
        self.assertIn("visto el 14/12 a las 07:35 en Mercado Libre", r)
        self.assertIn("conviene para", r)
        self.assertIn("pueden cambiar", r)

    def test_elegir_completa_si_falta_un_preferido(self):
        ps = self._prods()
        ids = _node(f"const ps = {json.dumps(ps)}; console.log(JSON.stringify(m.elegirPara(ps, ['MLA00000001','MLA63160585'], 3).map(p => p.id)));")
        self.assertEqual(ids[0], "MLA63160585")
        self.assertEqual(len(ids), 3)
        self.assertEqual(len(set(ids)), 3)

    def test_hasta_cuando_cita_leyendas_literales(self):
        r = _node("console.log(JSON.stringify(m.faqHastaCuando(['MLA1066172675','MLA52884644'], 'una notebook')));")
        self.assertEqual(r["q"], "¿Hasta cuándo conviene comprar una notebook para que llegue antes del 24?")
        self.assertIn("no publica una fecha de corte", r["a"])
        self.assertIn("«Llega antes de Navidad»", r["a"])
        self.assertIn("sábado 26 de diciembre", r["a"])
        self.assertIn("14/12 a las 07:35", r["a"])
        # sin leyendas de esos modelos: no inventa ninguna fecha
        r2 = _node("console.log(JSON.stringify(m.faqHastaCuando(['MLA99999999'], 'un regalo caro')));")
        self.assertNotIn("Llega antes de Navidad", r2["a"])
        self.assertNotIn("26 de diciembre", r2["a"])

    def test_respuesta_guia_necesita_dos_y_toma_la_fecha_mas_reciente(self):
        todos = list({p["id"]: p for f in ("lo-mas-vendido", "notebooks-regalo", "celulares-regalo") for p in self._prods(f)}.values())
        r = _node(f"const ps = {json.dumps(todos)}; console.log(JSON.stringify(m.respuestaGuiaCaros(ps)));")
        self.assertIsNotNone(r)
        ids = ("MLA1066172675", "MLA45515203", "MLA63094251")
        for i in ids:
            p = next(x for x in todos if x["id"] == i)
            self.assertIn("$" + f"{p['precio']:,}".replace(",", "."), r["texto"])
        self.assertEqual(r["fecha"], max(next(x for x in todos if x["id"] == i)["leido_en"] for i in ids))
        self.assertIn("Última lectura", r["texto"])
        self.assertIsNone(_node(f"console.log(JSON.stringify(m.respuestaGuiaCaros({json.dumps(todos[:1])})));"))
