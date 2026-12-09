"""calcml → sitio de ofertas (9/12/2026): panel ML 1-8/12, calcml 324 clics y 0 ventas.

Cada calculadora tiene un bloque arriba y una tarjeta bajo el resultado con links internos
al sitio de ofertas (utm_source=calcml, components/AvisoOfertasCalculadora).
"""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
PROHIBIDAS = re.compile(
    r"rally|concurso|premio|afiliad|ganancia|\d\s*%|m[ií]nimo hist|la m[aá]s barata|m[aá]s bajo|"
    r"[uú]ltimas unidades|solo hoy|apur[aá]|\b(hp|omen|victus|omnibook|bgh|vivobook|likon)\b",
    re.I,
)

# página → texto que demuestra que la calculadora sigue ahí
PAGINAS = {
    "app/page.tsx": "<ProductsGrid",
    "app/calculadora/[id]/page.tsx": "<ProfitCalculator",
    "app/calculadora-de-comisiones/page.tsx": "<CalculadoraComisiones",
    "app/calculadora-precio-de-venta/page.tsx": "<CalculadoraPrecioVenta",
    "app/calculadora-envio-gratis/page.tsx": "<CalculadoraEnvioGratis",
    "app/calculadora-cuotas-sin-interes/page.tsx": "<CalculadoraCuotas",
    "app/calculadora-consumo-electrico/page.tsx": "<CalculadoraConsumo",
    "app/calculadora-frigorias/page.tsx": "<CalculadoraFrigorias",
}
CON_RESULTADO = (
    "CalculadoraComisiones", "CalculadoraPrecioVenta", "CalculadoraEnvioGratis", "CalculadoraCuotas",
    "ProfitCalculator", "CtaCalculadora",  # CtaCalculadora: resultado de consumo y frigorías
)


def _leer(rel: str) -> str:
    return (FRONT / rel).read_text(encoding="utf-8")


class TestCalcmlOfertas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.aviso = _leer("components/AvisoOfertasCalculadora.tsx")
        cls.codigo = re.sub(r"//.*|/\*\*.*?\*/", "", cls.aviso.replace("https://", ""))

    def test_bloque_en_todas_las_paginas(self):
        header = _leer("components/CalcHeader.tsx")
        self.assertIn("<AvisoOfertasCalculadora />", header)
        for pagina, calculadora in PAGINAS.items():
            src = _leer(pagina)
            self.assertIn(calculadora, src, pagina)
            self.assertTrue("<CalcHeader" in src or "<AvisoOfertasCalculadora />" in src, pagina)
            bloque = "<CalcHeader" if "<CalcHeader" in src else "<AvisoOfertasCalculadora />"
            self.assertLess(src.index(bloque), src.index(calculadora), pagina)

    def test_tarjeta_bajo_el_resultado(self):
        for nombre in CON_RESULTADO:
            self.assertIn("<TarjetaOfertasCalc", _leer(f"components/{nombre}.tsx"), nombre)
        cta = _leer("components/CtaCalculadora.tsx")
        # El sitio va antes que el botón a ML.
        self.assertLess(cta.index("<TarjetaOfertasCalc"), cta.index("href={ml.href}"))
        self.assertLess(cta.index("internos.map"), cta.index("href={ml.href}"))

    def test_links_internos_con_utm(self):
        rutas = re.findall(r"desdeCalculadora\(`\$\{DEALS_URL\}(/[^`]+)`\)", self.aviso)
        for ruta in ("/hoy", "/regalos-navidad", "/navidad-mercado-libre", "/verano"):
            self.assertIn(ruta, rutas)
        self.assertEqual(self.aviso.count("href: desdeCalculadora(") + 1, len(rutas))  # todos, más /hoy
        self.assertIn("UTM_CALC = 'calcml'", _leer("lib/afiliado.ts"))
        self.assertNotIn("mercadolibre", self.codigo)

    def test_las_guias_enlazadas_existen(self):
        libs = "".join(p.read_text(encoding="utf-8") for p in (FRONT / "lib").glob("guias*.ts") if "borrador" not in p.name)
        guias = re.findall(r"\$\{DEALS_URL\}/guias/([a-z0-9-]+)`", self.aviso)
        self.assertGreaterEqual(len(guias), 6)
        for slug in guias:
            self.assertIn(f"slug: '{slug}'", libs)
            self.assertNotIn("rally", slug)

    def test_textos_sin_palabras_prohibidas(self):
        textos = re.findall(r"texto: '([^']+)'", self.codigo) + re.findall(r">\s*([^<>{}=]*[a-záéíóú][^<>{}=]*?)\s*<", self.codigo)
        self.assertGreaterEqual(len(textos), 15)
        for t in textos:
            self.assertNotRegex(t, PROHIBIDAS)


if __name__ == "__main__":
    unittest.main()
