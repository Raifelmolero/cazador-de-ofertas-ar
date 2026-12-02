"""Open Graph / Twitter en /precio y /guias + página /ofertas-de-la-semana (deploy 2/12/2026).
Chequeos sobre el código fuente: no hace falta node."""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
leer = lambda r: (FRONT / r).read_text(encoding="utf-8")

PRECIO = leer("app/precio/[slug]/page.tsx")
GUIA = leer("app/guias/[slug]/page.tsx")
SEMANA = leer("app/ofertas-de-la-semana/page.tsx")
BANNER = leer("components/EnlaceNavidad.tsx")
HOY = leer("app/hoy/page.tsx")
SITEMAP = leer("app/sitemap.ts")
ELEGIDOS = leer("lib/mas-elegidos-regalar.ts")
PROHIBIDAS = re.compile(r"mínimo histórico|cupón|cupones|\bHP\b|OMEN|Victus|Omnibook|BGH|Vivobook|Likon", re.I)


class OgPrecioGuias(unittest.TestCase):
    def test_precio_twitter_e_imagen_en_ambos_caminos(self):
        meta = PRECIO.split("export async function generateMetadata")[1].split("export default")[0]
        self.assertEqual(meta.count("summary_large_image"), 2)
        self.assertEqual(meta.count("imagenesOg(s.img"), 4)
        self.assertIn("/hoy/opengraph-image", PRECIO)

    def test_guias_twitter_e_imagen_existente(self):
        self.assertIn("summary_large_image", GUIA)
        self.assertIn("/guias/${g.slug}/opengraph-image", GUIA)
        self.assertTrue((FRONT / "app/guias/[slug]/opengraph-image.tsx").exists())

    def test_sin_generador_nuevo_bajo_precio(self):
        self.assertEqual(list((FRONT / "app/precio").rglob("opengraph-image*")), [])


class OfertasDeLaSemana(unittest.TestCase):
    def test_existe_y_en_sitemap(self):
        self.assertIn("/ofertas-de-la-semana`", SITEMAP)
        self.assertIn("canonical: URL", SEMANA)
        self.assertIn("${DEALS_URL}/ofertas-de-la-semana", SEMANA)
        self.assertIn("DEALS_URL = 'https://cazadordeofertas.com.ar'", SEMANA)
        self.assertIn("summary_large_image", SEMANA)
        self.assertFalse(list((FRONT / "app/ofertas-de-la-semana").glob("opengraph-image*")))

    def test_slugs_existen(self):
        datos = leer("data/seguimiento.json") + leer("lib/seguidos-manuales.ts")
        slugs = re.findall(r"slug: '([^']+)'", ELEGIDOS)
        self.assertTrue(slugs)
        for s in slugs:
            self.assertIn(s, datos, s)

    def test_monto_solo_con_precio(self):
        self.assertIn("sinPrecioRegistrado ? 0", SEMANA)
        self.assertIn("i.precio > 0 &&", SEMANA)
        self.assertIn("Ver el precio de hoy", SEMANA)
        self.assertIn("esMarcaExcluida", SEMANA)

    def test_enlazada_desde_hoy_y_banner(self):
        self.assertIn('href="/ofertas-de-la-semana"', BANNER)
        self.assertIn("<EnlaceNavidad", HOY)
        self.assertNotIn("ofertas-de-la-semana", leer("app/page.tsx"))

    def test_textos_nuevos_limpios(self):
        etiquetas = "\n".join(re.findall(r"etiqueta: '([^']+)'", ELEGIDOS))  # los comentarios viejos no cuentan
        for nombre, txt in (("pagina", SEMANA), ("etiquetas", etiquetas)):
            self.assertIsNone(PROHIBIDAS.search(txt), nombre)
        self.assertNotIn("%", SEMANA)
        self.assertNotIn("%", BANNER.split("Ofertas de la semana")[0].split("</Link>")[-1])


if __name__ == "__main__":
    unittest.main()
