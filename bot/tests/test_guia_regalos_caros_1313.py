"""Guía «Regalos caros de Navidad» (13/12, precios releídos el 18/12): precios == lectura de ML, sin palabras prohibidas, links que existen."""
import json
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
GUIA = FRONT / "lib" / "guias-navidad-1313.ts"
SLUG = "regalos-caros-navidad-2026-casa-cocina-tecnologia"

# Lectura en la ficha viva de ML, 18/12/2026 entre las 08:03 y las 09:34 (id -> precio entero, sin centavos): columna pública «En cuotas»,
# nunca el «Mejor precio» de la cuenta lectora (ahí estaban los precios viejos del 13/12 de copas, Oster y PS5).
# Notebooks, celulares, consolas y TV ya NO están escritos en la guía: los arma el bloque vivo con los JSON (tests/test_guia_caros_perfiles_1218.py).
# Acá quedan los regalos de la casa, con su lectura fija.
PRECIOS = {
    "MLA62547858": 269999, "MLA59170863": 239990, "MLA63174092": 200823, "MLAU5863815148": 50430,
    "MLAU151426342": 489449, "MLA82853602": 1365798, "MLA63908884": 1444999, "MLAU126361700": 940910,
    "MLAU269365028": 838756,
}
PRECIOS_LV = {}
# Sacados el 18/12: sin compra directa pública o publicación no disponible.
SACADOS = r"legion|rocig|cortina de luces|freidora"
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
        self.assertEqual(usados, set(PRECIOS.values()))

    def test_cada_precio_lleva_fecha_y_aviso(self):
        src = cuerpo()
        self.assertIn("a las ${hora} en Mercado Libre", src)
        self.assertIn("visto el 18/12 a las", src)
        self.assertNotRegex(src, r"13/12 (a las )?15:00|14/12 (a las )?07:35")
        self.assertNotRegex(src, SACADOS, "productos sacados el 18/12")
        self.assertRegex(src, r"pueden? (haber )?cambia")

    def test_sin_palabras_prohibidas(self):
        src = cuerpo()
        self.assertIsNone(re.search(PROHIBIDO, src, re.I), re.search(PROHIBIDO, src, re.I))
        self.assertIsNone(re.search(EXCLUIDAS, src, re.I))
        self.assertNotRegex(src, r"60 ?%")
        self.assertNotRegex(src, r"se agot[oó]|agotad[oa]s?\b")

    def test_lo_vendido_json_coincide_con_la_guia(self):
        datos = {p["id"]: p for p in json.loads(leer("data/lo-mas-vendido.json"))["productos"]}
        for i, precio in PRECIOS_LV.items():
            self.assertEqual(datos[i]["precio"], precio, i)
        self.assertEqual(datos["MLAU126361700"]["precio"], PRECIOS["MLAU126361700"])

    def test_entrega_de_los_que_llegan_tarde(self):
        src = cuerpo()
        self.assertNotIn("26 de diciembre", src)  # el TV y los AirPods los arma el bloque vivo con la nota de cada ficha
        tabla = re.findall(r"\['(?:Taladro[^']*)', 'Herramientas', '[^']*', '([^']*)'\]", src)
        self.assertEqual(tabla, ["Llega gratis hoy", "Llega gratis hoy"])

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
        guias = "".join(leer(f"lib/{f}") for f in ("guias.ts", "guias-diciembre-2026.ts", "guias-navidad-ticket-alto.ts", "guias-tecno-caros.ts", "guias-regalos-1219.ts"))
        slugs_guia = set(re.findall(r"slug:\s*'([^']+)'", guias)) | {SLUG, "regalos-para-el-navidad-2026-tecnologia-gaming-celulares", "regalos-para-ella-navidad-2026-notebooks-celulares-tecnologia"}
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
            self.assertIn(f"['2026-12-18', {precio}]", ficha, i)
            self.assertIn("ultimo_visto: '2026-12-18'", ficha, i)
            self.assertNotRegex(ficha, EXCLUIDAS)
        nuevas = [i for i in PRECIOS if f"id: '{i}'," in man]
        self.assertEqual(len(nuevas), 8)
        for i in ("MLA25678472", "MLA87785420"):
            self.assertNotIn(f"id: '{i}',", man, i)

    def test_registrada_y_enlazada(self):
        self.assertIn("...GUIAS_NAVIDAD_1313", leer("lib/guias.ts"))
        self.assertIn("...FECHAS_GUIAS_NAVIDAD_1313", leer("lib/guias.ts"))
        self.assertIn("GUIAS_NAVIDAD_1313.map", leer("app/llms.txt/route.ts"))
        self.assertIn("GUIAS_NAVIDAD_1313.map", leer("app/regalos-navidad/page.tsx"))


if __name__ == "__main__":
    unittest.main()
