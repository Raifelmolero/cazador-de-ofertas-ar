"""Conversión diciembre (1/12): puntos 2-5 de EQUIPO-GROK/conversion-diciembre.md, en PR #111.

No cubre /pro (bloqueado: falta link de cobro, precio y OK de Raifel).
"""
import re
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
FRONT = RAIZ / "frontend"


def _leer(rel: str) -> str:
    return (FRONT / rel).read_text(encoding="utf-8")


class TestComparativasCortas(unittest.TestCase):
    def test_boton_grande_si_hay_menos_de_cuatro(self):
        src = _leer("app/mejores/[slug]/page.tsx")
        self.assertIn("productos.length < 4", src)
        self.assertIn("busquedaML(", src)
        self.assertIn("Ver {c.nombre} en Mercado Libre", src)
        # No decir «0 en la comparativa»
        self.assertIn("productos.length > 0 && ` · ${productos.length} en la comparativa`", src)


class TestGuiasSinProductosAjenos(unittest.TestCase):
    def test_reserva_por_categoria_no_minimos_globales(self):
        src = _leer("app/guias/[slug]/page.tsx")
        self.assertIn("ofertasDeCategoriaGuia(g, getOfertas())", src)
        self.assertNotIn("getOfertas().filter(p => p.minimo_historico)", src)
        q = _leer("lib/queconviene.ts")
        self.assertIn("export function ofertasDeCategoriaGuia", q)
        self.assertIn("precioReciente", q)

    def test_auriculares_y_soldadora_tienen_comparativa(self):
        self.assertIn("comparativa: 'mejores-auriculares'", _leer("lib/guias-long-tail.ts"))
        self.assertIn("comparativa: 'mejores-soldadoras'", _leer("lib/guias.ts"))
        self.assertIn("comparativa: 'mejores-auriculares'", _leer("lib/guias-diciembre-2026.ts"))

    def test_limpiadora_fuera_de_aires(self):
        cats = _leer("lib/categorias.ts")
        bloque = cats.split("slug: 'aire-acondicionado'")[1].split("slug:")[0]
        self.assertIn("limpiadora", bloque)
        self.assertIn("limpiador", bloque)

    def test_pc_armada_fuera_de_monitores(self):
        cats = _leer("lib/categorias.ts")
        # el id del rubro de pantallas
        self.assertTrue(
            "pc gamer" in cats and "pc armada" in cats,
            "las exclusiones de PC armada tienen que estar en categorias.ts",
        )


class TestTopDeLaSemana(unittest.TestCase):
    def test_titulo_y_fuente_viva(self):
        self.assertIn("Top de la semana", _leer("components/TopConcurso.tsx"))
        self.assertNotIn("Top del finde", _leer("components/TopConcurso.tsx"))
        src = _leer("lib/topconcurso.ts")
        self.assertIn("getOfertas()", src)
        self.assertIn("DIAS_PRECIO_RECIENTE", src)
        self.assertIn("MIN_TOP", src)
        # El JSON del concurso 21-23/11 ya no es la lista que se muestra
        self.assertNotRegex(src, r"export function topConcurso\(\)[^{]*\{\s*return TOP\s*\}")


class TestPuenteCalcml(unittest.TestCase):
    def test_bloque_no_desaparece_sin_productos(self):
        src = _leer("lib/calc-ofertas.ts")
        self.assertIn("productos.length || enlaces?.length", src)
        self.assertIn("/verano", src)
        self.assertIn("utm_source=calcml", _leer("lib/afiliado.ts") + src or "")
        # los enlaces pasan por desdeCalculadora
        self.assertIn("ENLACES_CALCULADORA.map(e => ({ ...e, href: desdeCalculadora(e.href) }))", src)

    def test_cta_sin_productos_sigue_con_enlaces(self):
        src = _leer("components/CtaOfertaDestacada.tsx")
        self.assertIn("cta.productos.length === 0 && !cta.enlaces?.length", src)

    def test_rubros_ya_no_son_herramientas_y_freidoras(self):
        src = _leer("lib/calc-ofertas.ts")
        # recorte del array RUBROS_CALC
        m = re.search(r"export const RUBROS_CALC = \[([^\]]+)\]", src)
        self.assertTrue(m)
        rubros = m.group(1)
        self.assertNotIn("herramientas", rubros)
        self.assertNotIn("freidoras", rubros)
        self.assertIn("black-friday-notebooks", rubros)
        self.assertIn("black-friday-celulares", rubros)
        self.assertIn("black-friday-aires-acondicionados", rubros)


if __name__ == "__main__":
    unittest.main()
