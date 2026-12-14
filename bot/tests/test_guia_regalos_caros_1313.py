"""Guía «Regalos caros de Navidad» del 13/12: precios == lectura de ML, sin palabras prohibidas, links que existen."""
import json
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
GUIA = FRONT / "lib" / "guias-navidad-1313.ts"
SLUG = "regalos-caros-navidad-2026-casa-cocina-tecnologia"

# Lectura en la ficha viva de ML, 13/12/2026 ~15:00 (id -> precio entero, sin centavos).
PRECIOS = {
    "MLA25678472": 179999, "MLA62547858": 269999, "MLA59170863": 227990, "MLA63174092": 200823,
    "MLA87785420": 91049, "MLAU5863815148": 50430, "MLAU151426342": 426654, "MLA36816568": 187649,
    "MLA82853602": 1245999, "MLA63908884": 1444999, "MLAU126361700": 940910, "MLAU269365028": 838756,
    "MLA78830231": 2701328, "MLA45515203": 1949999, "MLA63094251": 2099999,
}
# Lectura en ficha, 14/12/2026 07:35 (sin cupón de cuenta). No tienen ficha /precio/: linkean a /lo-mas-vendido.
PRECIOS_1412 = {"MLA1066172675": 1999999, "MLA80705739": 3499999, "MLA63160585": 4599999, "MLA70269412": 1299999, "AIRPODS": 599000}
EXCLUIDAS = r"\b(hp|hewlett|omen|victus|omnibook|bgh|vivobook|likon)\b"
PROHIBIDO = r"rally|concurso|sorteo|premio|afiliad|comisi[oó]n|m[ií]nimo hist[oó]rico|%"


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def cuerpo():
    return re.sub(r"^\s*//.*$", "", leer("lib/guias-navidad-1313.ts"), flags=re.M)


def pesos(texto):
    return {int(m.replace(".", "")) for m in re.findall(r"\$(\d{1,3}(?:\.\d{3})+)", texto)}


class TestGuiaRegalosCaros1313(unittest.TestCase):
    def test_precios_del_texto_son_los_leidos(self):
        usados = pesos(cuerpo())
        self.assertEqual(usados, set(PRECIOS.values()) | set(PRECIOS_1412.values()))

    def test_cada_precio_lleva_fecha_y_aviso(self):
        src = cuerpo()
        self.assertIn("visto el 13/12 a las 15:00 en Mercado Libre", src)
        self.assertIn("visto el 14/12 a las 07:35 en Mercado Libre", src)
        self.assertRegex(src, r"pueden? (haber )?cambia")

    def test_sin_palabras_prohibidas(self):
        src = cuerpo()
        self.assertIsNone(re.search(PROHIBIDO, src, re.I), re.search(PROHIBIDO, src, re.I))
        self.assertIsNone(re.search(EXCLUIDAS, src, re.I))
        self.assertNotRegex(src, r"60 ?%")
        self.assertNotRegex(src, r"se agot[oó]|agotad[oa]s?\b")

    def test_taladros_dicen_llega_en_1_dia(self):
        src = cuerpo()
        for ini in ("Herramientas: taladro Bosch", "Taladro percutor DeWalt"):
            sec = src.split(f"h: '{ini}", 1)[1].split("\n      },", 1)[0]
            self.assertIn("llega en 1 día", sec)
        tabla = re.findall(r"\['(?:Taladro[^']*)', 'Herramientas', '[^']*', '([^']*)'\]", src)
        self.assertEqual(tabla, ["Llega en 1 día", "Llega en 1 día"])

    def test_seo_dentro_de_los_limites(self):
        src = cuerpo()
        titulo = re.search(r"seoTitulo: '([^']+)'", src).group(1)
        desc = re.search(r"seoDescripcion:\s*'([^']+)'", src).group(1)
        self.assertLessEqual(len(titulo), 60)
        self.assertLessEqual(len(desc), 158)

    def test_links_internos_existen(self):
        src = cuerpo()
        manuales = leer("lib/seguidos-manuales.ts") + leer("lib/seguidos-regalos-1313.ts")
        seg = json.loads(leer("data/seguimiento.json"))["items"]
        slugs_ok = {s["slug"] for s in seg.values()} | set(re.findall(r"slug:\s*'([^']+)'", manuales))
        guias = "".join(leer(f"lib/{f}") for f in ("guias.ts", "guias-diciembre-2026.ts", "guias-navidad-ticket-alto.ts"))
        slugs_guia = set(re.findall(r"slug:\s*'([^']+)'", guias)) | {SLUG}
        cats = set(re.findall(r"slug: '([a-z0-9-]+)'", leer("lib/categorias.ts")))
        hrefs = re.findall(r"href: '([^']+)'", src)
        precios = [h for h in hrefs if h.startswith("/precio/")]
        self.assertEqual(len(precios), len(PRECIOS))
        for h in hrefs:
            if h.startswith("/precio/"):
                self.assertIn(h.removeprefix("/precio/"), slugs_ok, h)
            elif h.startswith("/guias/"):
                self.assertIn(h.removeprefix("/guias/"), slugs_guia, h)
            elif h.startswith("/categoria/"):
                self.assertIn(h.removeprefix("/categoria/"), cats, h)
            else:
                self.assertTrue((FRONT / "app" / h.strip("/")).is_dir(), h)

    def test_fichas_nuevas_con_precio_y_link_de_afiliado(self):
        self.assertIn("...SEGUIDOS_REGALOS_1313", leer("lib/seguidos-manuales.ts"))
        man = leer("lib/seguidos-regalos-1313.ts")
        for i, precio in PRECIOS.items():
            m = re.search(r"id: '" + i + r"',(.*?)\n  \},", man, re.S)
            if not m:
                continue  # ya la sigue el bot (seguimiento.json)
            ficha = m.group(1)
            self.assertIn("matt_tool=37267219", ficha, i)
            self.assertNotRegex(ficha, r"tracking|matt_campaign|reco_", i)
            self.assertIn(f"['2026-12-13', {precio}]", ficha, i)
            self.assertNotRegex(ficha, EXCLUIDAS)
        nuevas = [i for i in PRECIOS if f"id: '{i}'," in man]
        self.assertEqual(len(nuevas), 11)

    def test_registrada_y_enlazada(self):
        self.assertIn("...GUIAS_NAVIDAD_1313", leer("lib/guias.ts"))
        self.assertIn("...FECHAS_GUIAS_NAVIDAD_1313", leer("lib/guias.ts"))
        self.assertIn("GUIAS_NAVIDAD_1313.map", leer("app/llms.txt/route.ts"))
        self.assertIn("GUIAS_NAVIDAD_1313.map", leer("app/regalos-navidad/page.tsx"))


if __name__ == "__main__":
    unittest.main()
