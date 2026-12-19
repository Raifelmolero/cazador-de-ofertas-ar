"""Guía de regalos caros 18/12: presupuesto, perfiles, tabla y entrega salen de los JSON de datos (sin precios a mano)."""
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
EXCLUIDAS = r"\b(hp|hewlett|omen|victus|omnibook|bgh|vivobook|likon)\b"
PROHIBIDO = r"rally|ranking|concurso|sorteo|premio|afiliad|comisi[oó]n|cup[oó]n|m[ií]nimo hist[oó]rico|mejor precio|lo viste"
ARCHIVOS = ("lib/guia-caros-perfiles.ts", "components/GuiaCarosBloque.tsx")


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def sin_comentarios(src):
    src = re.sub(r"(?m)^import .*$", "", src)
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    return re.sub(r"(?m)^\s*//.*$|\s//\s.*$", "", src)


def datos():
    out = {}
    for f in ("lo-mas-vendido", "notebooks-regalo", "celulares-regalo"):
        for p in json.loads(leer(f"data/{f}.json"))["productos"]:
            out.setdefault(p["id"], p)
    return list(out.values())


def pesos(n):
    return "$" + f"{n:,}".replace(",", ".")


class TestEstatico(unittest.TestCase):
    def test_nada_escrito_a_mano(self):
        for f in ARCHIVOS:
            src = sin_comentarios(leer(f))
            self.assertNotRegex(src, r"\$\s?\d{1,3}\.\d{3}", f"{f}: precio escrito a mano")
            self.assertNotRegex(src, r"\b\d{1,2}/12\b", f"{f}: fecha escrita a mano")
            self.assertNotRegex(src, r"\d\s?% ?(off|de descuento)|descuento|tachado", f)
            self.assertNotRegex(src, r"18 cuotas|cuotas sin inter[eé]s", f)
            self.assertIsNone(re.search(EXCLUIDAS, src, re.I), f)

    def test_textos_sin_palabras_prohibidas(self):
        # la línea legal «Podemos cobrar comisión…» es la que ya usan las páginas de regalos: solo en el componente
        src = sin_comentarios(leer("lib/guia-caros-perfiles.ts"))
        self.assertIsNone(re.search(PROHIBIDO, src, re.I), re.search(PROHIBIDO, src, re.I))
        comp = sin_comentarios(leer("components/GuiaCarosBloque.tsx"))
        sin_legal = comp.replace("Podemos cobrar comisión por estos links: no cambia tu precio.", "")
        self.assertIsNone(re.search(PROHIBIDO, sin_legal, re.I), re.search(PROHIBIDO, sin_legal, re.I))

    def test_link_con_etiqueta_y_rel_sponsored(self):
        comp = leer("components/GuiaCarosBloque.tsx")
        self.assertIn("paginaProducto(p.url)", comp)
        self.assertIn('rel="sponsored nofollow noopener"', comp)
        self.assertIn("textoVisto(p.leido_en)", comp)
        self.assertIn("AVISO_PRECIOS", comp)

    def test_guia_usa_el_bloque_y_lo_deja_en_json_ld(self):
        pag = leer("app/guias/[slug]/page.tsx")
        self.assertIn("<GuiaCarosBloque b={viva.bloque} />", pag)
        self.assertIn("viva?.bloque?.tabla", pag)
        viva = leer("lib/guia-caros-viva.ts")
        self.assertIn("armarBloqueCaros(todos)", viva)
        self.assertIn("bloque.faq", viva)

    def test_guia_fija_sin_notebooks_celulares_consolas_ni_tv_escritos(self):
        src = sin_comentarios(leer("lib/guias-navidad-1313.ts"))
        for palabra in ("MacBook", "ASUS", "Lenovo", "Galaxy S25", "PlayStation", "TCL", "AirPods", "Mario Kart"):
            self.assertNotIn(palabra, src, palabra)

    def test_ids_de_perfiles_existen_en_los_datos(self):
        src = leer("lib/guia-caros-perfiles.ts")
        ids = set(re.findall(r"MLAU?\d{6,}", src))
        vivos = {p["id"] for p in datos()}
        self.assertGreaterEqual(len(ids & vivos), 12)
        for i in ids:
            self.assertIn(i, vivos, f"{i} ya no está en los JSON: sacarlo de lib/guia-caros-perfiles.ts")


def _node(js):
    codigo = f"import * as m from 'file:///{(FRONT / 'lib' / 'guia-caros-perfiles.ts').as_posix()}';\n{js}"
    reg = (FIX / "registrar_alias.mjs").as_uri()
    r = subprocess.run([NODE, "--import", reg, "--input-type=module", "-e", codigo], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestFunciones(unittest.TestCase):
    def setUp(self):
        self.ps = datos()
        self.caros = [p for p in self.ps if p["categoria"].lower() in ("notebooks", "celulares", "consolas", "televisores") and p["precio"] >= 1_000_000]

    def bloque(self, ps=None):
        return _node(f"console.log(JSON.stringify(m.armarBloqueCaros({json.dumps(ps if ps is not None else self.ps)})));")

    def test_franjas_ordenadas_y_cada_producto_en_su_franja(self):
        b = self.bloque()
        total = 0
        for f, (lo, hi) in zip(b["franjas"], [(0, 2_000_000), (2_000_001, 3_000_000), (3_000_001, 10**9)]):
            precios = [p["precio"] for p in f["items"]]
            self.assertEqual(precios, sorted(precios))
            self.assertTrue(all(lo <= x <= hi for x in precios), f["titulo"])
            total += len(precios)
        self.assertEqual(total, len(self.caros))
        self.assertIn(pesos(2_000_000), b["franjas"][0]["titulo"])

    def test_tabla_de_6_a_10_con_precio_del_json_y_sin_herramientas(self):
        b = self.bloque()
        self.assertTrue(6 <= len(b["tabla"]) <= 10)
        porid = {p["id"]: p for p in self.ps}
        for p in b["tabla"]:
            self.assertEqual(p["precio"], porid[p["id"]]["precio"])
            self.assertNotEqual(p["categoria"], "Herramientas")
        precios = [p["precio"] for p in b["tabla"]]
        self.assertEqual(precios, sorted(precios))

    def test_perfiles_solo_con_productos_vigentes(self):
        b = self.bloque()
        self.assertEqual([p["id"] for p in b["perfiles"]], ["estudiar-o-trabajar", "jugar-o-editar", "para-sacar-fotos", "para-la-familia"])
        vivos = {p["id"] for p in self.ps}
        for pf in b["perfiles"]:
            self.assertTrue(all(p["id"] in vivos for p in pf["items"]))
        # sin el TV vigente, «familia» no inventa un reemplazo
        sin_tv = [p for p in self.ps if p["id"] != "MLA70269412"]
        b2 = self.bloque(sin_tv)
        fam = next(p for p in b2["perfiles"] if p["id"] == "para-la-familia")
        self.assertNotIn("MLA70269412", [p["id"] for p in fam["items"]])

    def test_entrega_sale_de_la_nota_y_no_se_inventa(self):
        r = _node("""
const mk = (nota) => ({ id: 'MLA1', titulo: 'Producto de prueba largo', categoria: 'Notebooks', precio: 1, url: 'https://x', leido_en: '2026-12-18T08:00:00-03:00', orden: 1, nota });
console.log(JSON.stringify([
  m.entregaDe(mk('Vendedor: tienda oficial X. Llegaba gratis hoy según la publicación.')),
  m.entregaDe(mk('Vendedor: tienda oficial X. Llegaba gratis el sábado 26 de diciembre según la publicación (después de Navidad).')),
  m.entregaDe(mk('Vendedor: tienda oficial X. Llegaba gratis el lunes según la publicación.')),
  m.entregaDe(mk('Vendedor: tienda oficial X.')),
  m.vendedorDeNota(mk('Vendedor: tienda oficial X (Full). Llegaba hoy.')),
  m.vendedorDeNota(mk('Vendedor tercero (ABC, MercadoLíder), sin tienda oficial de Samsung. Llegaba hoy.')),
]));""")
        self.assertEqual(r[0], {"texto": "Llegaba gratis hoy", "clase": "pronto"})
        self.assertEqual(r[1], {"texto": "Llegaba gratis el sábado 26 de diciembre", "clase": "despues"})
        self.assertEqual(r[2], {"texto": "Llegaba gratis el lunes", "clase": "otra"})
        self.assertIsNone(r[3])
        self.assertEqual(r[4], "Tienda oficial X (Full)")
        self.assertEqual(r[5], "Vendedor tercero (ABC, MercadoLíder), sin tienda oficial de Samsung")

    def test_faq_en_voz_de_persona_con_precios_y_horas_del_dato(self):
        b = self.bloque()
        qs = [f["q"] for f in b["faq"]]
        self.assertIn("¿Qué le regalo a alguien que juega?", qs)
        self.assertIn("¿Llega antes del 24?", qs)
        self.assertTrue(any(q.startswith("¿Qué regalo caro conviene si no quiero pasar de") for q in qs))
        txt = " ".join(f["a"] for f in b["faq"])
        for p in b["franjas"][0]["items"][:2]:
            self.assertIn(pesos(p["precio"]), txt)
        self.assertRegex(txt, r"visto el \d\d/\d\d a las \d\d:\d\d en Mercado Libre")
        self.assertIn("pueden cambiar", txt)
        entrega = next(f["a"] for f in b["faq"] if f["q"] == "¿Llega antes del 24?")
        self.assertIn("Mercado Libre no publica una fecha de corte", entrega)
        # "Después de Navidad" aparece si y solo si alguna nota de los datos lo dice (el 18/12 el TV llegaba el 26/12; el 19/12 llega el lunes)
        hay_tarde = any(re.search(r"despu[eé]s de Navidad", p.get("nota", ""), re.I) for p in self.caros)
        self.assertEqual("Después de Navidad" in entrega, hay_tarde)
        self.assertRegex(entrega, r"las fichas el \d\d/\d\d (a las|entre las) ")
        self.assertNotRegex(txt, r"\d\s?%|18 cuotas")

    def test_pocos_datos_no_arma_el_bloque(self):
        self.assertIsNone(self.bloque(self.caros[:3]))
        self.assertIsNone(self.bloque([]))


if __name__ == "__main__":
    unittest.main()
