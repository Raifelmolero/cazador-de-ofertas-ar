"""/lo-mas-vendido (14/12): esquema del JSON, reglas de texto de la página y script nocturno (con fixtures, sin pegarle a ML)."""
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pytest

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "bot"))
sys.path.insert(0, str(RAIZ / "bot" / "tools"))
import actualizar_lo_mas_vendido as S  # noqa: E402
from marcas import marca_excluida  # noqa: E402

FRONT = RAIZ / "frontend"
JSON_PATH = FRONT / "data" / "lo-mas-vendido.json"
LISTA_TS = FRONT / "lib" / "lo-mas-vendido-lista.ts"
FIXTURE = Path(__file__).parent / "fixtures" / "lo_mas_vendido_lecturas.json"
NODE = shutil.which("node")
AR = timezone(timedelta(hours=-3))
INTERNOS = ("comision_pct", "ganancia_estimada_por_clic", "fijar_primero")
# Excepción 17/12/2026: HP, Hewlett, Omen, Victus, Omnibook y Vivobook se permiten; solo BGH y Likon se excluyen.
EXCLUIDAS = r"\b(bgh|likon)\b"


def sin_comentarios(src: str) -> str:
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    return re.sub(r"(?m)^\s*//.*$|\s//\s.*$", "", src)


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def datos():
    return json.loads(JSON_PATH.read_text(encoding="utf-8"))


class TestEsquemaJson(unittest.TestCase):
    def test_estructura_y_campos(self):
        d = datos()
        self.assertIn("actualizado", d)
        ps = d["productos"]
        self.assertTrue(8 <= len(ps) <= 20, len(ps))
        for p in ps:
            for k in ("id", "titulo", "categoria", "precio", "comision_pct", "ganancia_estimada_por_clic", "url", "leido_en", "orden"):
                self.assertIn(k, p, f"{p.get('id')}: falta {k}")
            self.assertRegex(p["id"], r"^MLAU?\d+$")
            self.assertIsInstance(p["precio"], int)
            self.assertGreater(p["precio"], 0)
            self.assertTrue(p["url"].startswith("https://www.mercadolibre.com.ar/"), p["url"])
            self.assertNotIn("matt_", p["url"], "el JSON guarda el link sin etiqueta: la página la agrega")
            if "imagen" in p:
                self.assertRegex(p["imagen"], r"^https://http2\.mlstatic\.com/")
            self.assertNotIn("�", p["titulo"] + p["categoria"])

    def test_cada_precio_tiene_fecha_hora_con_zona(self):
        for p in datos()["productos"]:
            self.assertRegex(p["leido_en"], r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?[+-]\d{2}:\d{2}$")
            datetime.fromisoformat(p["leido_en"])

    def test_sin_marcas_excluidas(self):
        for p in datos()["productos"]:
            self.assertFalse(marca_excluida(p["titulo"]), p["titulo"])
            self.assertIsNone(re.search(EXCLUIDAS, p["titulo"], re.I), p["titulo"])

    def test_orden_consecutivo_y_por_ganancia(self):
        ps = sorted(datos()["productos"], key=lambda p: p["orden"])
        self.assertEqual([p["orden"] for p in ps], list(range(1, len(ps) + 1)))
        fijos = [p for p in ps if p.get("fijar_primero")]
        self.assertEqual(ps[: len(fijos)], fijos, "los fijados van primero")
        self.assertEqual([p["fijar_primero"] for p in fijos], sorted(p["fijar_primero"] for p in fijos))
        resto = ps[len(fijos):]
        self.assertEqual(resto, sorted(resto, key=S.clave_orden), "orden = grupo y luego puntaje")

    def test_ids_sin_repetir(self):
        ids = [p["id"] for p in datos()["productos"]]
        self.assertEqual(len(ids), len(set(ids)))

    def test_comision_y_ganancia_coinciden_con_el_script(self):
        for p in datos()["productos"]:
            pct = S.comision_pct(p["titulo"], p["categoria"])
            self.assertEqual(p["comision_pct"], pct, p["id"])
            self.assertEqual(p["ganancia_estimada_por_clic"], S.ganancia_por_clic(p["precio"], pct), p["id"])


class TestPaginaSinInternosNiPalabrasProhibidas(unittest.TestCase):
    ARCHIVOS = (
        "app/lo-mas-vendido/page.tsx",
        "lib/lo-mas-vendido-datos.ts",
        "components/TarjetaTop.tsx",
        "app/notebooks-para-regalar-segun-presupuesto/page.tsx",
        "app/hasta-cuando-comprar-para-navidad/page.tsx",
        "lib/jsonld-top.ts",
    )
    PAGINAS = ARCHIVOS[:1] + ARCHIVOS[2:5]

    def test_campos_internos_no_estan_en_la_pagina(self):
        for f in self.ARCHIVOS:
            src = sin_comentarios(leer(f))
            for campo in INTERNOS:
                self.assertNotIn(campo, src, f)

    def test_lista_solo_los_menciona_para_descartarlos(self):
        src = sin_comentarios(LISTA_TS.read_text(encoding="utf-8"))
        # nunca se copian al producto público
        self.assertNotRegex(src, r"const \{[^}]*comision_pct")
        m = re.search(r"export interface ProductoTop \{(.*?)\n\}", src, re.S)
        for campo in INTERNOS:
            self.assertNotIn(campo, m.group(1))

    def test_sin_palabras_prohibidas(self):
        for f in self.PAGINAS:
            src = sin_comentarios(leer(f))
            src = re.sub(r"(?m)^import .*$", "", src)  # identificadores de código, no texto visible
            sin_leyenda = src.replace("Podemos cobrar comisión por estos links: no cambia tu precio.", "")
            self.assertIsNone(re.search(r"rally|concurso|sorteo|premio|afiliad|comisi[oó]n|m[ií]nimo hist[oó]rico", sin_leyenda, re.I), f)
            self.assertIsNone(re.search(EXCLUIDAS, src, re.I), f)
            if f == "components/TarjetaTop.tsx":
                # 15/12 (pedido de Raifel): la tarjeta muestra el % OFF, pero SOLO el calculado contra el precio
                # tachado de la misma lectura (descuentoPct). Ver test_tarjetas_foto_1512.py.
                src = src.replace("-{off}%", "").replace("{off}% OFF", "")
            self.assertNotIn("%", src, f)

    def test_precio_con_fecha_aviso_y_etiqueta(self):
        src = sin_comentarios(leer("components/TarjetaTop.tsx"))
        self.assertIn("textoVisto(p.leido_en)", src)
        self.assertIn("puede cambiar", src)
        self.assertIn('rel="sponsored nofollow noopener"', src)
        self.assertIn("paginaProducto(", src)  # solo links a mano (lib/links-oficiales)
        self.assertIn("SIN_LINK", leer("lib/links-oficiales.ts"))
        self.assertIn("visto el ${diaHora(iso)} en Mercado Libre", sin_comentarios(LISTA_TS.read_text(encoding="utf-8")))

    def test_hasta_cuando_solo_cita_leyendas_leidas(self):
        src = sin_comentarios(leer("lib/hasta-cuando-navidad.ts"))
        self.assertIn("2026-12-14T07:35:00-03:00", src)
        pag = leer("app/hasta-cuando-comprar-para-navidad/page.tsx")
        self.assertIn("no encontramos una fecha", pag.lower().replace("no encontramos una fecha de corte", "no encontramos una fecha"))
        self.assertIn('rel="sponsored nofollow noopener"', pag)
        # ninguna fecha límite inventada: no hay días de diciembre salvo la lectura
        self.assertIsNone(re.search(r"hasta el \d{1,2} de diciembre|antes del \d{1,2}/12", pag))

    def test_notebooks_regalo_json(self):
        d = json.loads((FRONT / "data" / "notebooks-regalo.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(d["productos"]), 6)
        for p in d["productos"]:
            self.assertRegex(p["leido_en"], r"^2026-12-(1\d|2[0-3])")
            self.assertIsNone(re.search(EXCLUIDAS, p["titulo"].lower()), p["titulo"])
            for k in INTERNOS:
                self.assertNotIn(k, p)

    def test_titulos_fijos(self):
        src = leer("app/lo-mas-vendido/page.tsx")
        self.assertRegex(src, r"const TITULO = '[^'$]+'")
        self.assertRegex(src, r"const H1 = '[^'$]+'")
        self.assertRegex(src, r"const DESCRIPCION =\s*'[^'$]+'")
        self.assertIn("export const metadata", src)

    def test_jsonld_y_sitemap_y_enlaces(self):
        src = leer("app/lo-mas-vendido/page.tsx") + leer("lib/jsonld-top.ts")
        for t in ("BreadcrumbList", "ItemList", "'Product'", "'Offer'", "priceValidUntil", "FAQPage"):
            self.assertIn(t, src)
        self.assertIn("/lo-mas-vendido", leer("app/sitemap.ts"))
        self.assertIn("/lo-mas-vendido", leer("components/Footer.tsx"))
        self.assertIn("/lo-mas-vendido", leer("components/LoMasVendido.tsx"))
        self.assertIn("/lo-mas-vendido", leer("app/hoy/page.tsx"))
        self.assertIn("/lo-mas-vendido", leer("lib/guias-navidad-1313.ts"))
        for ruta in ("/notebooks-para-regalar-segun-presupuesto", "/hasta-cuando-comprar-para-navidad"):
            for f in ("app/sitemap.ts", "components/Footer.tsx", "app/llms.txt/route.ts", "lib/guias-navidad-1313.ts"):
                if f == "components/Footer.tsx" and "navidad" in ruta:
                    continue  # 2/1/2027: el pie ya no manda a «hasta cuándo comprar para Navidad»
                self.assertIn(ruta, leer(f), f)
        self.assertIn("/lo-mas-vendido", leer("lib/calc-ofertas.ts"))

    def test_fuente_es_el_json_de_main_con_revalidate(self):
        src = leer("lib/lo-mas-vendido-datos.ts")
        self.assertIn("/main/frontend/data/", src)
        self.assertIn("lo-mas-vendido.json", src)
        self.assertIn("revalidate", src)
        self.assertIn("@/data/lo-mas-vendido.json", src)  # respaldo incluido en el build


def _node(js: str):
    codigo = f"import * as m from {json.dumps(LISTA_TS.as_uri())};\n{js}"
    r = subprocess.run([NODE, "--input-type=module", "-e", codigo], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestValidacionTs(unittest.TestCase):
    AHORA = "2026-12-23T23:30:00-03:00"  # después de las lecturas del 20/12 23:15 (el 18/12 de las consolas sigue dentro de los 7 días)

    def _lista(self, productos, extra=""):
        doc = {"actualizado": "2026-12-14T00:00:00-03:00", "productos": productos}
        js = f"const r = m.validarLista({json.dumps(doc)}, new Date('{self.AHORA}')); {extra}"
        return js

    def test_producto_real_pasa_y_los_internos_no_llegan(self):
        ps = datos()["productos"]
        # el sembrado es del 13/12 15:00: con «ahora» del 14/12 es reciente
        r = _node(self._lista(ps, "console.log(JSON.stringify(r));"))
        self.assertEqual(len(r["productos"]), len(ps))
        for p in r["productos"]:
            for campo in INTERNOS:
                self.assertNotIn(campo, p)
        self.assertEqual([p["orden"] for p in r["productos"]], sorted(p["orden"] for p in ps))

    def test_descarta_marcas_excluidas_precio_viejo_y_links_ajenos(self):
        base = dict(datos()["productos"][0])
        malos = [
            {**base, "id": "MLA111111", "titulo": "Smart TV BGH 50 4K"},
            {**base, "id": "MLA222222", "titulo": "Aire acondicionado Likon 3000f"},
            {**base, "id": "MLA333333", "leido_en": "2026-12-01T10:00:00-03:00"},
            {**base, "id": "MLA444444", "url": "https://ejemplo.com/x"},
            {**base, "id": "MLA555555", "precio": -5},
            {**base, "id": "MLA666666", "leido_en": "2026-12-25T10:00:00-03:00"},
            {**base, "id": "MLA777777", "titulo": "Compresor 1/2 HP silencioso"},  # potencia: sí pasa
            {**base, "id": "MLA888888", "titulo": "Notebook HP Victus Gamer RTX"},  # excepción 17/12: sí pasa
        ]
        r = _node(self._lista([base] + malos, "console.log(JSON.stringify(r.productos.map(p => p.id)));"))
        self.assertIn(base["id"], r)
        self.assertIn("MLA777777", r)
        self.assertIn("MLA888888", r)
        for i in ("MLA111111", "MLA222222", "MLA333333", "MLA444444", "MLA555555", "MLA666666"):
            self.assertNotIn(i, r)

    def test_sin_productos_validos_la_lista_queda_vacia(self):
        r = _node(self._lista([], "console.log(JSON.stringify(r));"))
        self.assertEqual(r["productos"], [])
        self.assertIsNone(_node("console.log(JSON.stringify(m.validarLista({productos: 'x'})));"))

    def test_formato_de_fecha_en_hora_argentina(self):
        r = _node("console.log(JSON.stringify([m.diaHora('2026-12-13T15:00:00-03:00'), m.diaHora('2026-12-13T18:05:00Z'), m.textoVisto('2026-12-13T15:00:00-03:00'), m.validoHasta('2026-12-13T15:00:00-03:00')]));")
        self.assertEqual(r[0], "13/12 a las 15:00")
        self.assertEqual(r[1], "13/12 a las 15:05")
        self.assertEqual(r[2], "visto el 13/12 a las 15:00 en Mercado Libre")
        self.assertEqual(r[3], "2026-12-15")


class TestScript(unittest.TestCase):
    AHORA = datetime(2026, 12, 14, 23, 0, tzinfo=AR)

    def _actual(self):
        return datos()["productos"]

    def _fix(self):
        d = json.loads(FIXTURE.read_text(encoding="utf-8"))
        return lambda p: S.lector_fixture(FIXTURE)(p)

    def test_precios_del_fixture_reordenan_y_sacan_no_disponibles(self):
        # la lista tiene más productos que el tope de relecturas por corrida: se lee todo para no depender de qué fichas son las más viejas
        res = S.actualizar(self._actual(), [], S.lector_fixture(FIXTURE), self.AHORA, max_lecturas=100)
        ids = [p["id"] for p in res["productos"]]
        self.assertNotIn("MLAU126361700", ids)  # no disponible
        self.assertTrue(any(p["id"] == "MLAU126361700" for p, _ in res["salieron"]))
        lec = {p["id"]: p for p in res["productos"]}
        self.assertEqual(lec["MLA78830231"]["precio"], 2650000)
        self.assertEqual(lec["MLA78830231"]["leido_en"], self.AHORA.isoformat())
        self.assertEqual(lec["MLA45515203"]["precio_tachado"], 2300000)
        # salto de precio de más de 50 %: no se acepta
        self.assertNotIn("MLA63094251", lec)  # 22/12: sacada de la lista (la ficha ya no es tienda oficial)
        libres = [p for p in res["productos"] if not p.get("fijar_primero")]
        self.assertEqual(libres, sorted(libres, key=S.clave_orden))
        self.assertEqual([p.get("fijar_primero") for p in res["productos"][:2]], [1, 2])  # Switch 2 primero
        self.assertEqual([p["orden"] for p in res["productos"]], list(range(1, len(res["productos"]) + 1)))

    def test_bloqueo_corta_y_deja_lo_demas_como_estaba(self):
        llamadas = []

        def leer(p):
            llamadas.append(p["id"])
            if len(llamadas) == 3:
                raise S.Bloqueo("captcha")
            return {"precio": p["precio"], "disponible": True}

        res = S.actualizar(self._actual(), [], leer, self.AHORA)
        self.assertEqual(len(llamadas), 3)  # no insiste
        self.assertEqual(res["bloqueo"], "captcha")
        self.assertEqual(len(res["productos"]), len(self._actual()))
        self.assertEqual(sum(p["leido_en"] == self.AHORA.isoformat() for p in res["productos"]), 2)

    def test_tope_de_lecturas_y_pausas_entre_fichas(self):
        pausas = []
        res = S.actualizar(self._actual(), [], lambda p: {"precio": p["precio"], "disponible": True}, self.AHORA, pausar=lambda: pausas.append(1), max_lecturas=4)
        self.assertEqual(len(pausas), 3)  # una pausa entre cada ficha, ninguna antes de la primera
        self.assertEqual(sum(p["leido_en"] == self.AHORA.isoformat() for p in res["productos"]), 4)

    def test_marcas_excluidas_y_candidatos(self):
        cand = [
            {"id": "MLA900001", "titulo": "Smart TV BGH 50 4K", "categoria": "Notebooks", "precio": 1599999, "url": "https://www.mercadolibre.com.ar/x/p/MLA900001", "imagen": "https://http2.mlstatic.com/a.webp", "leido_en": self.AHORA.isoformat()},
            {"id": "MLA900002", "titulo": "Notebook Lenovo IdeaPad Slim 3 8/128", "categoria": "Notebooks", "precio": 699999, "url": "https://www.mercadolibre.com.ar/x/p/MLA900002?matt_word=web", "imagen": "https://http2.mlstatic.com/b.webp", "leido_en": self.AHORA.isoformat()},
            {"id": "MLA900003", "titulo": "Sin precio", "categoria": "Notebooks", "url": "https://www.mercadolibre.com.ar/x/p/MLA900003", "imagen": "https://http2.mlstatic.com/c.webp", "leido_en": self.AHORA.isoformat()},
        ]
        res = S.actualizar(self._actual(), cand, lambda p: {"precio": p["precio"], "disponible": True}, self.AHORA, max_lista=20, max_lecturas=0)
        ids = [p["id"] for p in res["productos"]]
        self.assertIn("MLA900002", ids)
        self.assertNotIn("MLA900001", ids)
        self.assertNotIn("MLA900003", ids)
        nuevo = next(p for p in res["productos"] if p["id"] == "MLA900002")
        self.assertNotIn("matt_", nuevo["url"])
        self.assertEqual(nuevo["comision_pct"], 7.0)

    def test_tasas_de_comision(self):
        self.assertEqual(S.comision_pct("Taladro percutor DeWalt 20v"), 15.0)
        self.assertEqual(S.comision_pct("Samsung Galaxy S25 Ultra 512gb", "Celulares"), 7.0)
        self.assertEqual(S.comision_pct("Cafetera espresso Oster"), 7.0)
        self.assertEqual(S.comision_pct("Arbol de Navidad 2,10 m"), 2.5)

    def test_parsear_ficha_y_deteccion_de_bloqueo(self):
        ld = '{"@type":"Product","name":"X","offers":{"@type":"Offer","price":"1234999","availability":"https://schema.org/InStock"}}'
        html = f'<html><script type="application/ld+json">{ld}</script></html>'
        self.assertEqual(S.parsear_ficha(html)["precio"], 1234999)
        agotado = html.replace("InStock", "OutOfStock")
        self.assertFalse(S.parsear_ficha(agotado)["disponible"])
        with self.assertRaises(S.Bloqueo):
            S.parsear_ficha("<html><title>captcha</title>verifica</html>")
        with self.assertRaises(S.SinLectura):
            S.parsear_ficha("<html>nada</html>")

    def test_dry_run_no_escribe_y_corrida_real_si(self):
        with tempfile.TemporaryDirectory() as t:
            tmp = Path(t)
            j = tmp / "lmv.json"
            j.write_text(JSON_PATH.read_text(encoding="utf-8"), encoding="utf-8")
            antes = j.read_text(encoding="utf-8")
            reg = tmp / "registro"
            rc = S.main(["--dry-run", "--fixture", str(FIXTURE), "--json", str(j), "--registro-dir", str(reg)])
            self.assertEqual(rc, 0)
            self.assertEqual(j.read_text(encoding="utf-8"), antes)
            self.assertFalse(reg.exists())
            rc = S.main(["--fixture", str(FIXTURE), "--json", str(j), "--registro-dir", str(reg), "--max-lecturas", "100"])
            self.assertEqual(rc, 0)
            nuevo = json.loads(j.read_text(encoding="utf-8"))
            self.assertNotEqual(json.dumps(nuevo), antes)
            self.assertTrue(all(k in nuevo["productos"][0] for k in INTERNOS))
            archivos = list(reg.glob("*.md"))
            self.assertEqual(len(archivos), 1)
            self.assertRegex(archivos[0].name, r"^\d{4}-\d{2}-\d{2}\.md$")
            txt = archivos[0].read_text(encoding="utf-8")
            self.assertIn("Se sacaron", txt)
            self.assertIn("MLAU126361700", txt)

    def test_falla_ruidosa_si_el_json_esta_roto(self):
        with tempfile.TemporaryDirectory() as t:
            j = Path(t) / "x.json"
            j.write_text("{roto", encoding="utf-8")
            self.assertEqual(S.main(["--dry-run", "--fixture", str(FIXTURE), "--json", str(j)]), 2)



class TestPrioridadCategorias(unittest.TestCase):
    def _p(self, id_, cat, precio, titulo="X", pct=None):
        pct = pct if pct is not None else S.comision_pct(titulo, cat)
        return {"id": id_, "titulo": titulo, "categoria": cat, "precio": precio, "comision_pct": pct,
                "ganancia_estimada_por_clic": S.ganancia_por_clic(precio, pct)}

    def test_top_antes_que_herramientas_aunque_den_mas_comision(self):
        lista = [self._p("H", "Herramientas", 900000, "Taladro"), self._p("N", "Notebooks", 1200000, "Notebook"),
                 self._p("C", "Celulares", 1500000, "Celular"), self._p("K", "Consolas", 2000000, "PS5")]
        ids = [p["id"] for p in sorted(lista, key=S.clave_orden)]
        self.assertEqual(ids[-1], "H")
        self.assertEqual(set(ids[:3]), {"N", "C", "K"})

    def test_adornos_y_baratos_nunca_en_los_primeros_lugares(self):
        lista = [self._p("A", "Adornos", 400000, "Arbol"), self._p("B", "Cocina", 80000, "Freidora"),
                 self._p("T", "Televisores", 1300000, "TV"), self._p("N", "Notebooks", 1000000, "Notebook")]
        ids = [p["id"] for p in sorted(lista, key=S.clave_orden)]
        self.assertEqual(ids[0], "N")
        self.assertEqual(set(ids[-2:]), {"A", "B"})

    def test_notebook_barata_no_es_destacada(self):
        self.assertFalse(S.es_top(self._p("N", "Notebooks", 250000, "Notebook")))
        self.assertTrue(S.es_top(self._p("N", "Notebooks", 600000, "Notebook")))

    def test_puntaje_usa_precio_comision_y_factor(self):
        p = self._p("N", "Notebooks", 1000000, "Notebook")
        self.assertAlmostEqual(S.puntaje(p), 1000000 * 7 / 100 * S.FACTOR_CATEGORIA["notebooks"])

    def test_json_real_primeros_son_tecnologia_cara(self):
        ps = sorted(datos()["productos"], key=lambda p: p["orden"])
        for p in ps[:5]:
            self.assertTrue(p.get("fijar_primero") or S.es_top(p), p["titulo"])


if __name__ == "__main__":
    unittest.main()
