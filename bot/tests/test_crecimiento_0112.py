"""Crecimiento 1/12/2026 (rama crecimiento-3011).

- Auditoría post Cyber Monday / Black Friday: ningún texto presenta los eventos como futuros.
- 3 guías de Navidad de ticket alto (lib/guias-navidad-ticket-alto.ts): sin precios escritos a mano,
  sin marcas excluidas, registradas en GUIAS.
"""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
EXCLUIDAS = re.compile(r"\b(hp|omen|victus|omnibook|bgh|vivobook|likon)\b", re.I)
SLUGS = [
    "notebook-para-regalar-en-navidad-2026",
    "celular-para-regalar-en-navidad-2026",
    "smart-tv-para-navidad-2026",
]


def _leer(rel: str) -> str:
    return (FRONT / rel).read_text(encoding="utf-8")


def _sin_comentarios(src: str) -> str:
    return re.sub(r"(?<!:)//.*", "", re.sub(r"/\*.*?\*/", "", src, flags=re.S))


class TestGuiasNavidadTicketAlto(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.mod = _leer("lib/guias-navidad-ticket-alto.ts")
        cls.guias = _leer("lib/guias.ts")

    def test_tres_guias_registradas(self):
        self.assertEqual(re.findall(r"^    slug: '([a-z0-9-]+)'", self.mod, re.M), SLUGS)
        self.assertIn("...GUIAS_NAVIDAD_TICKET_ALTO,", self.guias.split("export const GUIAS: Guia[] = [", 1)[1])
        self.assertIn("...FECHAS_GUIAS_NAVIDAD_TICKET_ALTO,", self.guias)

    def test_slugs_unicos(self):
        otros = "".join(_leer(f"lib/{f}") for f in ("guias.ts", "guias-long-tail.ts", "guias-tecno.ts",
                                                    "guias-ticket-alto.ts", "guias-bf-2026.ts", "guias-diciembre-2026.ts"))
        for s in SLUGS:
            self.assertNotIn(f"slug: '{s}'", otros, s)

    def test_seo_y_sin_precios_inventados(self):
        titulos = re.findall(r"seoTitulo: '([^']+)'", self.mod)
        descs = re.findall(r"seoDescripcion:\s*'([^']+)'", self.mod)
        self.assertEqual((len(titulos), len(descs)), (3, 3))
        self.assertTrue(all(len(t) <= 60 for t in titulos), titulos)
        self.assertTrue(all(len(d) <= 158 for d in descs), descs)
        codigo = _sin_comentarios(self.mod)
        self.assertNotRegex(codigo, r"\$\s?\d|\d+\s*%|MLA\d+")
        self.assertNotRegex(codigo, r"\btú\b|\btienes\b|\bpuedes\b")

    def test_marcas_excluidas_solo_en_el_filtro(self):
        # La única mención de las marcas es la regex SIN_EXCLUIDAS que las saca de la lista de equipos.
        sin_regex = re.sub(r"const SIN_EXCLUIDAS = .*", "", _sin_comentarios(self.mod))
        self.assertNotRegex(sin_regex, EXCLUIDAS)
        self.assertEqual(self.mod.count("excluye: SIN_EXCLUIDAS"), 3)

    def test_equipos_y_enlaces_a_mejores(self):
        for bloque in self.mod.split("\n  {\n    slug: ")[1:]:
            self.assertIn("equipos: {", bloque)
            self.assertTrue(any(h.startswith("/mejores/") for h in re.findall(r"href: '([^']+)'", bloque)))
            self.assertIn("'/regalos-navidad'", bloque)


class TestPostCyberMonday(unittest.TestCase):
    def test_sin_fechas_futuras_del_evento(self):
        for rel in ("lib/guias-tecno.ts", "lib/landings.ts", "lib/comparativas-contenido.ts", "app/black-friday/page.tsx"):
            src = _leer(rel)
            self.assertNotRegex(src, r"Cyber Monday \(30/11\)", rel)
            self.assertNotIn("Black Friday (27/11) y Cyber", src, rel)
        guias = _leer("lib/guias.ts")
        self.assertNotIn("El Black Friday 2026 es el viernes 27 de noviembre", guias)
        self.assertIn("fue el viernes 27 de noviembre", guias)

    def test_fichas_precio_hoy_sin_antes_del_bf(self):
        src = _sin_comentarios(_leer("app/precio-hoy/[slug]/page.tsx"))
        for frase in ("antes del Black Friday", "Compará antes del Black Friday", "llegar al Black Friday"):
            self.assertNotIn(frase, src)

    def test_hoy_sin_previa_del_bf(self):
        self.assertNotIn("Previa del Black Friday", _leer("app/hoy/page.tsx"))

    def test_cuadro_destacados_pasa_a_navidad(self):
        mod = _leer("lib/navidad-post-bf.ts")
        self.assertIn("export function textoCtaPostBF(", mod)
        self.assertIn("'para Navidad'", mod)
        comp = _leer("components/CtaOfertaDestacada.tsx")
        self.assertEqual(comp.count("textoCtaPostBF("), 3)

    def test_enlaces_a_bf_dicen_despues(self):
        for rel in ("app/comparador/[slug]/page.tsx", "app/vs/[slug]/page.tsx", "lib/nichos.ts"):
            src = _leer(rel)
            self.assertIn("Después del Black Friday", src, rel)
            self.assertNotIn("¿bajan de verdad", src, rel)


if __name__ == "__main__":
    unittest.main()
