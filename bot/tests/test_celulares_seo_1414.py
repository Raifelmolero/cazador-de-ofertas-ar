"""Páginas nuevas del 14/12: celulares por presupuesto, comparativa S25 Ultra vs Signature 27, regalos de Papá Noel y consolas.
Reglas: precio público con fecha y hora, sin campos internos, sin marcas excluidas, sin palabras prohibidas, SEO (título/descr/FAQ/JSON-LD),
enlaces internos y la barra fija (CtaFijoML) que ya no tapa el último contenido."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

import pytest

RAIZ = Path(__file__).resolve().parents[2]
FRONT = RAIZ / "frontend"
LISTA_TS = FRONT / "lib" / "lo-mas-vendido-lista.ts"
NODE = shutil.which("node")
INTERNOS = ("comision_pct", "ganancia_estimada_por_clic", "fijar_primero")
EXCLUIDAS = r"\b(hp|hewlett|omen|victus|omnibook|bgh|vivobook|likon)\b"
PAGINAS = {
    "app/celulares-para-regalar-segun-presupuesto/page.tsx": "/celulares-para-regalar-segun-presupuesto",
    "app/galaxy-s25-ultra-vs-motorola-signature-27/page.tsx": "/galaxy-s25-ultra-vs-motorola-signature-27",
    "app/regalos-papa-noel/page.tsx": "/regalos-papa-noel",
    "app/consolas-para-regalar-en-navidad/page.tsx": "/consolas-para-regalar-en-navidad",
    "app/notebooks-para-regalar-segun-presupuesto/page.tsx": "/notebooks-para-regalar-segun-presupuesto",
}
NUEVAS = list(PAGINAS)[:4]
PROHIBIDAS = r"rally|ranking|concurso|sorteo|premio"
LEYENDA = "Podemos cobrar comisión por estos links: no cambia tu precio."


def sin_comentarios(src: str) -> str:
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    return re.sub(r"(?m)^\s*//.*$|\s//\s.*$", "", src)


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def visible(ruta):
    src = sin_comentarios(leer(ruta))
    return re.sub(r"(?m)^import .*$", "", src)


def const(src, nombre):
    m = re.search(rf"const {nombre} =\s*'((?:[^'\\]|\\.)*)'", src)
    assert m, nombre
    return m.group(1).replace("\\'", "'")


class TestDatosCelulares(unittest.TestCase):
    def setUp(self):
        self.d = json.loads((FRONT / "data" / "celulares-regalo.json").read_text(encoding="utf-8"))

    def test_precios_publicos_con_fecha_y_hora(self):
        self.assertGreaterEqual(len(self.d["productos"]), 2)
        for p in self.d["productos"]:
            self.assertRegex(p["id"], r"^MLAU?\d+$")
            self.assertRegex(p["leido_en"], r"^2026-12-1\d T?".replace(" ", "") + r"\d{2}:\d{2}(:\d{2})?[+-]\d{2}:\d{2}$")
            self.assertIsInstance(p["precio"], int)
            self.assertTrue(p["url"].startswith("https://www.mercadolibre.com.ar/"))
            self.assertNotIn("matt_", p["url"])
            self.assertIsNone(re.search(EXCLUIDAS, p["titulo"].lower()))
            for k in INTERNOS:
                self.assertNotIn(k, p)

    def test_precios_son_los_publicos_y_no_los_del_cupon_privado(self):
        precios = {p["id"]: p["precio"] for p in self.d["productos"]}
        self.assertEqual(precios["MLA45515203"], 2378080)  # 19/12: relectura 08:56, vendedor tercero rhttecno (18/12 eran 2.500.000)
        self.assertEqual(precios["MLA81055912"], 3158749)  # 19/12: relectura 08:48 (18/12 eran 3.499.999)
        for privado in (1849999, 3426969, 2094995, 3599999):
            self.assertNotIn(privado, precios.values())

    def test_sin_iphone_inferido_ni_vendedor_tercero(self):
        ids = {p["id"] for p in self.d["productos"]}
        self.assertNotIn("MLA1055308781", ids)  # iPhone 17 Pro: precio inferido
        self.assertNotIn("MLA65503984", ids)  # Galaxy S26 Ultra de vendedor tercero
        for f in self.d["fichas"]:
            self.assertIn(f, ids)

    def test_fichas_completas(self):
        for f in self.d["fichas"].values():
            for k in ("almacenamiento", "color", "vendedor", "cuotas", "entrega"):
                self.assertTrue(f[k].strip())
            for k in INTERNOS:
                self.assertNotIn(k, f)


class TestPaginas(unittest.TestCase):
    def test_sin_palabras_prohibidas_ni_internos_ni_marcas(self):
        for f in PAGINAS:
            src = visible(f).replace(LEYENDA, "")
            self.assertIsNone(re.search(PROHIBIDAS, src, re.I), f)
            self.assertIsNone(re.search(r"afiliad|comisi[oó]n", src, re.I), f)
            self.assertIsNone(re.search(EXCLUIDAS, src, re.I), f)
            self.assertNotIn("%", src, f)
            for campo in INTERNOS:
                self.assertNotIn(campo, src, f)
        for f in ("components/TarjetaTop.tsx", "lib/jsonld-top.ts", "lib/lo-mas-vendido-datos.ts"):
            src = visible(f)
            for campo in INTERNOS:
                self.assertNotIn(campo, src, f)
            self.assertIsNone(re.search(PROHIBIDAS, src, re.I), f)

    def test_sin_cupon_privado_ni_cuotas_no_confirmadas(self):
        for f in NUEVAS:
            src = visible(f)
            self.assertNotRegex(src, r"99\s*%|tope \$?100", f)
            self.assertNotIn("18 cuotas sin", src.lower(), f)
        # Switch 2 + Mario Kart: la página toma las cuotas de la nota del JSON (ficha del 18/12: «Mismo precio en 6 cuotas de $266.666,50 con
        # Mercado Crédito»); ya no cita medios de pago que no se releyeron hoy. Nunca «sin interés» ni «18 cuotas» a secas.
        cons = visible("app/consolas-para-regalar-en-navidad/page.tsx")
        self.assertIn("citaDeNota(mk, 'cuotas')", cons)
        self.assertNotIn("hasta 24 cuotas", cons)
        datos = json.loads((FRONT / "data" / "lo-mas-vendido.json").read_text(encoding="utf-8"))
        mk = next(p for p in datos["productos"] if p["id"] == "MLA80242025")
        self.assertIn("«Mismo precio en 6 cuotas de $266.666,50 con Mercado Crédito»", mk["nota"])
        self.assertNotRegex(cons, r"sin inter[eé]s|1\.499\.999")
        self.assertNotRegex(cons, r"NAVIDADNINTENDO|25\.000", "cupón de Nintendo sin confirmar")

    def test_titulo_y_descripcion_dentro_de_los_limites(self):
        for f in PAGINAS:
            src = leer(f)
            self.assertLessEqual(len(const(src, "TITULO")), 60, f)
            self.assertLessEqual(len(const(src, "DESCRIPCION")), 155, f)
            self.assertGreaterEqual(len(const(src, "DESCRIPCION")), 80, f)
            self.assertIn("alternates: { canonical: URL }", src, f)
            self.assertEqual(src.count("<h1"), 1, f)

    def test_faq_entre_3_y_5_con_jsonld(self):
        for f in PAGINAS:
            src = leer(f)
            bloque = re.search(r"const FAQS = \[(.*?)\n\]", src, re.S).group(1)
            n = len(re.findall(r"\bq: ", bloque))
            self.assertTrue(3 <= n <= 5, (f, n))
            for resp in re.findall(r"\ba: [`'](.*?)[`'],?\n", bloque, re.S):
                self.assertLessEqual(len(resp), 330, f)
            self.assertTrue("jsonLdFaq(FAQS)" in src or "jsonLdFaq(faqs)" in src, f)  # faqs = preguntas de los datos + FAQS
            self.assertIn("jsonLdMigas", src, f)
        jl = leer("lib/jsonld-top.ts")
        for t in ("FAQPage", "ItemList", "'Product'", "'Offer'", "priceValidUntil", "BreadcrumbList"):
            self.assertIn(t, jl)
        for f in PAGINAS:
            if "regalos-papa-noel" in f or "consolas" in f or "celulares" in f or "galaxy" in f or "notebooks" in f:
                self.assertIn("jsonLdLista", leer(f), f)

    def test_cada_precio_sale_de_tarjeta_con_fecha_hora_y_etiqueta(self):
        tj = visible("components/TarjetaTop.tsx")
        self.assertIn("textoVisto(p.leido_en)", tj)
        self.assertIn("puede cambiar", tj)
        self.assertIn("paginaProducto(", tj)
        self.assertIn('rel="sponsored nofollow noopener"', tj)
        for f in ("app/celulares-para-regalar-segun-presupuesto/page.tsx", "app/regalos-papa-noel/page.tsx", "app/consolas-para-regalar-en-navidad/page.tsx", "app/galaxy-s25-ultra-vs-motorola-signature-27/page.tsx"):
            src = visible(f)
            self.assertIn("<TarjetaTop", src, f)
            self.assertIn(LEYENDA, leer(f), f)
        # la comparativa muestra el precio con su día y hora
        self.assertIn("textoVisto(s25.leido_en)", visible("app/galaxy-s25-ultra-vs-motorola-signature-27/page.tsx"))

    def test_papa_noel_usa_las_leyendas_leidas_y_no_inventa_fechas(self):
        src = visible("app/regalos-papa-noel/page.tsx")
        self.assertIn("LEYENDAS", src)
        self.assertIn("LECTURA", src)
        self.assertIsNone(re.search(r"hasta el \d{1,2} de diciembre|antes del \d{1,2}/12", src))
        for id_ in ("MLA70269412", "MLA1066172675", "MLA54106888", "MLA80242025"):
            self.assertIn(id_, src)

    def test_papa_noel_solo_ids_con_precio_publico_en_los_json(self):
        src = visible("app/regalos-papa-noel/page.tsx")
        ids = set(re.findall(r"MLA\d+", src))
        vigentes = set()
        for j in ("lo-mas-vendido.json", "notebooks-regalo.json", "celulares-regalo.json"):
            vigentes |= {p["id"] for p in json.loads((FRONT / "data" / j).read_text(encoding="utf-8"))["productos"]}
        # 18/12: salieron de los JSON por mostrar solo «Ver opciones de compra»; la página los filtra sola (porId) y el
        # texto fijo se limpia en el próximo deploy. Cualquier otro id sin lectura pública sigue fallando.
        retirados_1218 = {"MLA63160585", "MLA58745767", "MLA80818979"}
        self.assertEqual(ids - vigentes - retirados_1218, set(), "ningún producto sin precio público confirmado")
        self.assertNotIn("MLA1055308781", ids)
        self.assertNotIn("MLA65503984", ids)

    def test_consolas_solo_las_dos_consolas(self):
        src = visible("app/consolas-para-regalar-en-navidad/page.tsx")
        ids = set(re.findall(r"MLA\d+", src))
        self.assertEqual(ids, {"MLA80242025", "MLA49200061"})
        self.assertNotRegex(src, r"Joy-Con|Portal|Pro Controller|DualSense")

    def test_sitemap_llms_footer_y_enlaces_internos(self):
        for ruta in list(PAGINAS.values())[:4]:
            self.assertIn(ruta, leer("app/sitemap.ts"), ruta)
            self.assertIn(ruta, leer("app/llms.txt/route.ts"), ruta)
        footer = leer("components/Footer.tsx")
        # Desde el 2/1/2027 el pie enlaza lo de temporada (verano, aires, vuelta al cole) y no las páginas de Navidad.
        for ruta in ("/celulares-para-regalar-segun-presupuesto", "/verano", "/guias/vuelta-al-cole-2027-que-comprar-y-cuando"):
            self.assertIn(ruta, footer)
        for origen in ("app/lo-mas-vendido/page.tsx", "app/hoy/page.tsx", "lib/guias-navidad-1313.ts"):
            src = leer(origen)
            for ruta in ("/celulares-para-regalar-segun-presupuesto", "/regalos-papa-noel", "/consolas-para-regalar-en-navidad"):
                self.assertIn(ruta, src, origen)
        self.assertIn("/consolas-para-regalar-en-navidad", leer("lib/guias-tecno-caros.ts"))
        ticket = leer("lib/guias-navidad-ticket-alto.ts")
        self.assertIn("/notebooks-para-regalar-segun-presupuesto", ticket)
        self.assertIn("/celulares-para-regalar-segun-presupuesto", ticket)
        self.assertIn("/galaxy-s25-ultra-vs-motorola-signature-27", ticket)
        self.assertIn("/notebooks-para-regalar-segun-presupuesto", leer("lib/guias-blogs-0712.ts"))
        self.assertIn("/celulares-para-regalar-segun-presupuesto", leer("app/notebooks-para-regalar-segun-presupuesto/page.tsx"))

    def test_fuente_celulares_es_main_con_respaldo(self):
        src = leer("lib/lo-mas-vendido-datos.ts")
        self.assertIn("celulares-regalo.json", src)
        self.assertIn("@/data/celulares-regalo.json", src)
        self.assertIn("revalidate", src)


class TestBarraFija(unittest.TestCase):
    def test_la_barra_se_esconde_antes_de_llegar_al_footer(self):
        src = leer("components/CtaFijoML.tsx")
        self.assertIn("window.innerHeight + alto", src)
        self.assertIn("offsetHeight", src)
        self.assertNotIn("window.innerHeight - 40", src)


def _node(js: str):
    codigo = f"import * as m from {json.dumps(LISTA_TS.as_uri())};\n{js}"
    r = subprocess.run([NODE, "--input-type=module", "-e", codigo], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestValidacionNode(unittest.TestCase):
    def test_fichas_validas_pasan_y_las_rotas_se_descartan(self):
        d = json.loads((FRONT / "data" / "celulares-regalo.json").read_text(encoding="utf-8"))
        malo = {"MLA999999": {"almacenamiento": "1 TB"}, "no-es-id": d["fichas"]["MLA45515203"]}
        r = _node(f"console.log(JSON.stringify(m.validarFichas({json.dumps({**d['fichas'], **malo})})));")
        self.assertEqual(set(r), set(d["fichas"]))
        self.assertEqual(_node("console.log(JSON.stringify(m.validarFichas('x')));"), {})

    def test_lista_de_celulares_valida_y_sin_internos(self):
        d = json.loads((FRONT / "data" / "celulares-regalo.json").read_text(encoding="utf-8"))
        r = _node(f"const r = m.validarLista({json.dumps(d)}, new Date('2026-12-18T12:00:00-03:00')); console.log(JSON.stringify(r));")
        self.assertEqual([p["id"] for p in r["productos"]], ["MLA45515203", "MLA81055912", "MLA1055308917", "MLA1055308835"])
        self.assertEqual(_node(f"console.log(JSON.stringify(m.validarLista({json.dumps(d)}, new Date('2026-12-30T12:00:00-03:00')).productos));"), [])


if __name__ == "__main__":
    unittest.main()


class TestSeoGoogle(unittest.TestCase):
    def test_titulos_y_descripciones_mejorados_sin_marcas_excluidas(self):
        cta = visible("lib/cta-destacados.ts")
        for t in ("¿Qué Samsung conviene, Galaxy A o S?", "Cuál Redmi comprar en 2026", "Mejores celulares para jugar Free Fire (2027)"):
            self.assertIn(t, cta)
        comp = visible("lib/comparador.ts")
        self.assertIn("Comparador de notebooks: precio, RAM y disco de hoy", comp)
        bloque = comp[comp.index("slug: 'notebooks'"):comp.index("slug: 'smart-tv'")] if "slug: 'smart-tv'" in comp else comp
        self.assertIsNone(re.search(EXCLUIDAS, bloque[:1500], re.I))
        self.assertIn("Cuánto sale un ${modelo} hoy:", visible("app/precio-hoy/[slug]/page.tsx"))

    def test_guias_de_regalos_estan_en_guias_y_son_indexables(self):
        guias = visible("lib/guias.ts")
        self.assertIn("...GUIAS_TECNO_CAROS", guias)
        self.assertIn("...GUIAS_NAVIDAD_1313", guias)
        for f, slug in (("lib/guias-tecno-caros.ts", "ps5-o-nintendo-switch-2-cual-regalar"), ("lib/guias-navidad-1313.ts", "regalos-caros-navidad-2026-casa-cocina-tecnologia")):
            src = leer(f)
            i = src.index(f"slug: '{slug}'")
            sig = re.search(r"\n  \{\n    slug:", src[i:])
            bloque = src[i: i + sig.start()] if sig else src[i:]
            self.assertNotIn("equipos:", bloque)
            self.assertNotIn("borrador", bloque)
        self.assertIn("GUIAS.filter(g => guiaIndexable(g)", leer("app/sitemap.ts"))

    def test_refuerzo_de_enlaces_hacia_las_dos_guias(self):
        for origen in ("app/lo-mas-vendido/page.tsx", "app/hoy/page.tsx", "lib/lomasbuscado.ts", "app/regalos-papa-noel/page.tsx", "app/consolas-para-regalar-en-navidad/page.tsx", "app/galaxy-s25-ultra-vs-motorola-signature-27/page.tsx"):
            src = leer(origen)
            self.assertTrue("/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia" in src or "/guias/ps5-o-nintendo-switch-2-cual-regalar" in src, origen)
