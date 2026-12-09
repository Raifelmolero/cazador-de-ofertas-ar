"""SEO/GEO del 8/12 (rama seo-0812): botón de ML sano en HTML, robots, llms.txt, guías y opiniones."""
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"


def _leer(*parts: str) -> str:
    return FRONT.joinpath(*parts).read_text(encoding="utf-8")


class TestSeoGeo0812(unittest.TestCase):
    def test_partes_tarjeta_no_es_modulo_cliente(self):
        # Con 'use client', BOTON_ML llegaba a los componentes de servidor como función y el class salía roto.
        self.assertFalse(_leer("components", "PartesTarjeta.tsx").lstrip().startswith("'use client'"))

    def test_robots_buscadores_e_ia(self):
        src = _leer("app", "robots.ts")
        for ua in ("Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot",
                   "Claude-SearchBot", "PerplexityBot", "Google-Extended", "'Applebot'"):
            self.assertIn(ua, src)
        self.assertIn("sitemap.xml", src)

    def test_llms_sin_textos_prohibidos(self):
        txt = _leer("app", "llms.txt", "route.ts").lower()
        for p in ("afiliad", "mínimo histórico", "% off", "concurso", "premio"):
            self.assertNotIn(p, txt)

    def test_guias_fecha_visible_y_relacionadas(self):
        src = _leer("app", "guias", "[slug]", "page.tsx")
        self.assertNotIn("{guiaBF && (\n            <p className=\"mt-2 text-xs text-zinc-500\">", src)
        self.assertIn("Guías relacionadas", src)
        self.assertIn(".slice(0, 3)", src)

    def test_ficha_remite_a_opiniones_de_ml_sin_rating(self):
        src = _leer("app", "precio", "[slug]", "page.tsx")
        self.assertIn("Leé las opiniones en Mercado Libre", src)
        self.assertNotIn("aggregateRating:", src)


if __name__ == "__main__":
    unittest.main()
