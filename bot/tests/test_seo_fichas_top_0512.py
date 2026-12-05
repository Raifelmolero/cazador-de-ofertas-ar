"""SEO de fichas top (lote 5/12): title «X: precio hoy en Argentina» ≤ 60, respuesta GEO,
ItemList en /precio-hoy y lastmod real en el sitemap."""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
leer = lambda rel: (FRONT / rel).read_text(encoding="utf-8")

# Copia de los formatos de lib/seo.ts tituloPrecioHoy (sin recorte: los nombres top tienen que entrar enteros).
FORMATOS = [
    "{n}: precio hoy en Argentina ({mes})",
    "{n}: precio hoy en Argentina",
    "{n} precio hoy en Argentina",
    "{n}: precio hoy ({mes})",
    "{n}: precio hoy",
]


def titulo(n, mes="diciembre 2026"):
    return next((f.format(n=n, mes=mes) for f in FORMATOS if len(f.format(n=n, mes=mes)) <= 60), None)


class FichasTop(unittest.TestCase):
    def test_formatos_en_lib(self):
        seo = leer("lib/seo.ts")
        for f in FORMATOS:
            self.assertIn(f.replace("{n}", "${n}").replace("{mes}", "${mes}"), seo)
        self.assertIn("MAX_TITULO_TOP = 60", seo)
        self.assertIn("MAX_DESCRIPCION_TOP = 155", seo)

    def test_nintendo_con_argentina(self):
        src = leer("lib/seguidos-manuales.ts")
        for id_ in ("MLA80242025", "MLA31000132", "MLA63980306", "MLA48921521"):
            bloque = src[src.index(f"id: '{id_}'"):]
            st = re.search(r"seoTitulo: [\"'](.+?)[\"'],", bloque).group(1)
            t = titulo(st.split(":")[0])
            self.assertIsNotNone(t, st)
            self.assertIn("precio hoy en Argentina", t, t)

    def test_ficha_usa_plantilla_y_geo(self):
        p = leer("app/precio/[slug]/page.tsx")
        self.assertIn("tituloPrecioHoy(nombreTop(s, dif), ultimo[0])", p)
        self.assertIn("respuestaTop", p)
        # sin palabras prohibidas en lo nuevo
        bloque = p[p.index("const respuestaTop"):p.index("«¿Es buen momento")]
        self.assertNotRegex(bloque, r"(?i)m[ií]nimo|%|cup[oó]n")

    def test_precio_hoy_itemlist_y_sitemap(self):
        self.assertIn("'@type': 'ItemList'", leer("app/precio-hoy/[slug]/page.tsx"))
        self.assertIn("lastModified: ultimaVista(p) ?? lastModified", leer("app/sitemap.ts"))


if __name__ == "__main__":
    unittest.main()
