"""Guías «Regalos para él» y «Regalos para ella» (19/12/2026): datos, links oficiales, páginas montadas y palabras prohibidas."""
import json
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
SLUG_EL = "regalos-para-el-navidad-2026-tecnologia-gaming-celulares"
SLUG_ELLA = "regalos-para-ella-navidad-2026-notebooks-celulares-tecnologia"
PROHIBIDO = r"rally|concurso|sorteo|premio|ranking|afiliad|comisi[oó]n|mejor precio|lo viste a|m[ií]nimo hist[oó]rico|duendemeli|regalosanta|\bbgh\b|likon|sin inter[eé]s|%"


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def datos():
    return json.loads(leer("data/guias-regalos-1219.json"))["productos"]


def texto_guias():
    return re.sub(r"^\s*//.*$", "", leer("lib/guias-regalos-1219.ts"), flags=re.M)


class TestGuiasRegalos1219(unittest.TestCase):
    def test_minimo_cuatro_productos_por_guia(self):
        for para in ("el", "ella"):
            self.assertGreaterEqual(len([p for p in datos() if p["para"] == para]), 4, para)

    def test_ids_con_link_oficial_meli_la(self):
        links = json.loads(leer("data/links-oficiales.json"))["links"]
        for p in datos():
            self.assertIn(p["id"], links, p["id"])
            self.assertRegex(links[p["id"]], r"^https://meli\.la/[A-Za-z0-9]{4,20}$")

    def test_campos_y_precio_publico(self):
        ids = set()
        for p in datos():
            self.assertNotIn(p["id"], ids)
            ids.add(p["id"])
            self.assertIn(p["para"], ("el", "ella"))
            self.assertIsInstance(p["precio"], int)
            self.assertGreater(p["precio"], 100000, "ticket alto")
            self.assertRegex(p["leido_en"], r"^2026-12-(19|20|23)T\d\d:\d\d:\d\d-03:00$")
            self.assertTrue(p["entrega"], "solo con entrega leída en la ficha")
            self.assertNotIn("precio_tachado", p, "sin descuentos ni %")
            self.assertIsNone(re.search(r"sin inter[eé]s", p.get("cuotas", ""), re.I), p["id"])
            self.assertIsNone(re.search(r"bgh|likon", p["titulo"], re.I))

    def test_precios_coinciden_con_lectura(self):
        # Mismos precios que la sección «Llegan antes del 24» (lectura 10:36-10:38 del 19/12) para los ids en común.
        llegan = {p["id"]: p for p in json.loads(leer("data/llegan-antes-del-24.json"))["productos"]}
        for p in datos():
            if p["id"] in llegan and p["leido_en"][:10] == llegan[p["id"]]["leido_en"][:10]:
                self.assertAlmostEqual(p["precio"], llegan[p["id"]]["precio"], delta=p["precio"] * 0.01, msg=p["id"])  # lecturas de horas distintas del mismo día: deriva menor al 1 %

    def test_sin_palabras_prohibidas(self):
        for texto in (texto_guias(), leer("components/GuiaRegalosBloque.tsx").split("Podemos cobrar")[0], json.dumps(datos(), ensure_ascii=False)):
            m = re.search(PROHIBIDO, texto, re.I)
            self.assertIsNone(m, m and texto[max(0, m.start() - 30): m.end() + 30])

    def test_linea_legal_solo_en_el_componente(self):
        self.assertIn("Podemos cobrar comisión por estos links: no cambia tu precio.", leer("components/GuiaRegalosBloque.tsx"))

    def test_textos_de_precio_y_entrega(self):
        comp = leer("components/GuiaRegalosBloque.tsx")
        self.assertIn("Precio visto el {diaHora(p.leido_en)} en Mercado Libre, puede cambiar", comp)
        self.assertIn("Entrega leída el {diaHora(p.leido_en)}", comp)
        self.assertIn("puede cambiar", comp)
        self.assertIn("min-h-12", leer("components/PartesTarjeta.tsx"))  # BOTON_ML: 48 px de alto
        self.assertIn("rel=\"sponsored nofollow noopener\"", comp)
        self.assertIn("href={p.link}", comp)

    def test_frescura_24_y_48_horas(self):
        lib = leer("lib/guias-regalos-1219.ts")
        self.assertRegex(lib, r"HORAS_OCULTAR = 48")
        self.assertRegex(lib, r"HORAS_ENTREGA = 24")
        self.assertIn("horas > HORAS_OCULTAR", lib)
        self.assertIn("horas <= HORAS_ENTREGA", lib)
        self.assertIn("linkOficial(base.url)", lib)

    def test_seo_dentro_de_los_limites(self):
        src = texto_guias()
        for t in re.findall(r"seoTitulo: '([^']+)'", src):
            self.assertLessEqual(len(t), 60, t)
        for d in re.findall(r"seoDescripcion:\s*'([^']+)'", src):
            self.assertLessEqual(len(d), 158, d)
        self.assertEqual(len(re.findall(r"seoTitulo:", src)), 2)

    def test_paginas_montadas(self):
        guias = leer("lib/guias.ts")
        self.assertIn("...GUIAS_REGALOS_1219", guias)
        self.assertIn("...FECHAS_GUIAS_REGALOS_1219", guias)  # sitemap y Article JSON-LD
        page = leer("app/guias/[slug]/page.tsx")
        self.assertIn("<GuiaRegalosBloque", page)
        self.assertIn("cargarRegalos1219", page)
        self.assertIn("MIN_REGALOS_VIGENTES", page)  # noindex si quedan pocos vigentes
        self.assertIn("GUIAS_REGALOS_1219", leer("app/regalos-navidad/page.tsx"))
        self.assertIn("GUIAS_REGALOS_1219", leer("app/llms.txt/route.ts"))
        hoy = leer("app/hoy/page.tsx")
        self.assertIn("SLUG_REGALOS_EL", hoy)
        self.assertIn("SLUG_REGALOS_ELLA", hoy)
        sitemap = leer("app/sitemap.ts")
        self.assertIn("GUIAS.filter", sitemap)

    def test_enlaces_internos_existen(self):
        src = texto_guias()
        guias_slugs = set(re.findall(r"slug:\s*'([^']+)'", "".join(leer(f"lib/{f}") for f in ("guias.ts", "guias-navidad-1313.ts"))))
        guias_slugs |= {SLUG_EL, SLUG_ELLA}
        for h in re.findall(r"href: '([^']+)'", src):
            if h.startswith("/guias/"):
                self.assertIn(h.removeprefix("/guias/"), guias_slugs, h)
            else:
                self.assertTrue((FRONT / "app" / h.strip("/")).is_dir(), h)
        for h in re.findall(r"href: `/guias/\$\{(\w+)\}`", src):
            self.assertIn(h, ("SLUG_REGALOS_EL", "SLUG_REGALOS_ELLA"))

    def test_las_dos_guias_se_enlazan_entre_si_y_desde_la_guia_cara(self):
        src = texto_guias()
        self.assertIn(f"/guias/${{SLUG_REGALOS_ELLA}}", src)
        self.assertIn(f"/guias/${{SLUG_REGALOS_EL}}", src)
        caros = leer("lib/guias-navidad-1313.ts")
        self.assertIn(SLUG_EL, caros)
        self.assertIn(SLUG_ELLA, caros)


if __name__ == "__main__":
    unittest.main()
