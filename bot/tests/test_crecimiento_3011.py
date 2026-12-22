"""Crecimiento 30/11/2026 (rama crecimiento-3011, meta $10M/mes).

- /regalos-navidad: bloques de ticket alto sin marcas excluidas y con las marcas que más dejan primero;
  colchones en «Para la casa»; enlaces a colchones, hidrolavadoras, bicis y a las guías de diciembre.
- Verano: mejores-ventiladores en LANDINGS_VERANO; chips de ventiladores y piletas en /hoy.
- /precio-hoy/iphone: title/meta post-BF orientados a la compra, ≤ 60 / ≤ 158.
- 6 guías de diciembre (lib/guias-diciembre-2026.ts) exportadas en GUIAS.
- Marcas excluidas: fuera de lo destacado (esMarcaExcluida), pero el buscador de /hoy las encuentra.
"""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"

SLUGS_DICIEMBRE = [
    "que-notebook-regalar-en-navidad",
    "mejor-celular-calidad-precio-2026",
    "que-smart-tv-regalar-en-navidad",
    "regalos-tecnologicos-para-hombre",
    "regalos-tecnologicos-para-mujer",
    "ventilador-o-aire-portatil",
    "mejor-aire-acondicionado-2026",
    "mejor-pileta-estructural",
    "regalos-tecnologicos-para-chicos",
    "mejores-auriculares-para-regalar",
    "mejor-smartwatch-calidad-precio",
    "regalos-de-navidad-hasta-100-mil",
    "regalos-de-navidad-por-presupuesto",
    "mejores-regalos-tech-para-navidad-2026",
    "que-iphone-regalar-en-navidad",
    "regalos-gamer-navidad-2026",
    "regalos-para-papa-navidad-2026",
    "regalos-para-mama-navidad-2026",
    "regalos-de-navidad-hasta-100000-pesos",
    "que-auto-a-bateria-comprar-para-chicos",
    "regalos-para-la-casa-navidad-2026",
    "amigo-invisible-ideas-por-presupuesto-2026",
    "que-bicicleta-regalar-navidad-2026",
    "preparar-la-casa-para-el-verano-2026",
]
EXCLUIDAS = re.compile(r"\b(hp|omen|victus|omnibook|bgh|vivobook|likon)\b", re.I)
DESDE = " desde $1.234.567"


def _leer(rel: str) -> str:
    return (FRONT / rel).read_text(encoding="utf-8")


def _sin_comentarios(src: str) -> str:
    return re.sub(r"(?<!:)//.*", "", re.sub(r"/\*.*?\*/", "", src, flags=re.S))


class TestGuiasDiciembre(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.mod = _leer("lib/guias-diciembre-2026.ts")
        cls.guias = _leer("lib/guias.ts")

    def test_guias_en_el_modulo_y_en_GUIAS(self):
        self.assertEqual(re.findall(r"^    slug: '([a-z0-9-]+)'", self.mod, re.M), SLUGS_DICIEMBRE)
        self.assertIn("import { FECHAS_GUIAS_DICIEMBRE_2026, GUIAS_DICIEMBRE_2026 } from './guias-diciembre-2026'", self.guias)
        self.assertIn("...GUIAS_DICIEMBRE_2026,", self.guias.split("export const GUIAS: Guia[] = [", 1)[1])
        self.assertIn("...FECHAS_GUIAS_DICIEMBRE_2026,", self.guias)
        self.assertIn("publicada: '2026-11-30', modificada: '2026-11-30'", self.mod)

    def test_slugs_no_duplicados(self):
        otros = "".join(_leer(f"lib/{f}") for f in ("guias.ts", "guias-long-tail.ts", "guias-tecno.ts", "guias-ticket-alto.ts", "guias-bf-2026.ts"))
        for s in SLUGS_DICIEMBRE:
            self.assertNotIn(f"slug: '{s}'", otros, s)

    def test_seo_y_contenido_honesto(self):
        titulos = re.findall(r"seoTitulo: '([^']+)'", self.mod)
        descs = re.findall(r"seoDescripcion:\s*'([^']+)'", self.mod)
        self.assertEqual(len(titulos), 24)
        self.assertEqual(len(descs), 24)
        for t in titulos:
            self.assertLessEqual(len(t), 60, t)
        for d in descs:
            self.assertLessEqual(len(d), 158, d)
        codigo = _sin_comentarios(self.mod)
        self.assertNotRegex(codigo, r"\$\s?\d|\d+\s*%|MLA\d+")
        self.assertNotRegex(codigo, EXCLUIDAS)
        self.assertNotRegex(codigo, r"\btú\b|\btienes\b|\bpuedes\b")

    def test_enlaces_a_precio_y_mejores(self):
        for bloque in self.mod.split("\n  {\n    slug: ")[1:]:
            hrefs = re.findall(r"href: '([^']+)'", bloque)
            self.assertTrue(any(h.startswith(("/mejores/", "/regalos-navidad")) for h in hrefs), bloque[:40])
        for h in ("/precio-hoy/iphone", "/precio-hoy/notebook", "/mejores/mejores-ventiladores", "/mejores/mejores-aires-acondicionados", "/mejores/mejores-smart-tv"):
            self.assertIn(f"'{h}'", self.mod)

    def test_enlazadas_desde_regalos_y_hoy(self):
        hub = _leer("app/regalos-navidad/page.tsx")
        self.assertIn("GUIAS_DICIEMBRE_2026.map(", hub)
        self.assertIn("GUIAS.map(", _leer("app/hoy/page.tsx"))


class TestIphoneCtr(unittest.TestCase):
    def test_title_y_meta_reescritos(self):
        src = _leer("app/precio-hoy/[slug]/page.tsx")
        bloque = src[src.index("  iphone: {"): src.index("'smart-tv-32-pulgadas': {")]
        codigo = _sin_comentarios(bloque)
        self.assertNotIn("iPhone: precio hoy", codigo)
        self.assertNotIn("avisoBFVigente", codigo)
        titulos = [t.replace("${modelo}", "iPhone").replace("${desde}", DESDE).replace("${mesCorto(cuando)}", "dic 2026") for t in re.findall(r"\(\) => [`']([^`']+)[`']", codigo)]
        self.assertEqual(len(titulos), 3)
        self.assertTrue(all(len(t) <= 60 for t in titulos), titulos)
        self.assertIn("Cuánto sale un iPhone", titulos[0])
        d = re.search(r"descripcion: \(desde, n, modelo\) =>\s*`([^`]+)`", codigo).group(1)
        self.assertIn(" nuevo desde ", d)
        d = d.replace("${desde}", "$2.999.999").replace("${ofertas(n)}", "15 ofertas")
        self.assertLessEqual(len(d), 158, d)


class TestVerano(unittest.TestCase):
    def test_ventiladores_en_landings_y_chips(self):
        verano = _leer("lib/verano-ticket-alto.ts")
        bloque = verano.split("export const LANDINGS_VERANO", 1)[1].split("export const getLandingVerano", 1)[0]
        self.assertIn("slug: 'mejores-ventiladores'", bloque)
        rubros = _leer("lib/rubros-filtro.ts")
        chips = re.findall(r"slug: '([a-z-]+)', label", rubros.split("export const RUBROS_FILTRO", 1)[1].split("] as const", 1)[0])
        for s in ("ventiladores", "piletas", "aire-acondicionado", "notebooks", "celulares", "smart-tv"):
            self.assertIn(s, chips)
        categorias = _leer("lib/categorias.ts")
        for s in ("ventiladores", "piletas"):
            self.assertIn(f"slug: '{s}'", categorias)


class TestMarcasExcluidas(unittest.TestCase):
    def test_destacado_notebooks_usa_esMarcaExcluida(self):
        src = _sin_comentarios(_leer("components/DestacadoML.tsx"))
        self.assertIn("import { esMarcaExcluida } from '@/lib/prioridades'", src)
        self.assertIn("!esMarcaExcluida(p.titulo)", src)
        self.assertNotIn("HP_EXCLUIDA", src)

    def test_bloques_ticket_alto_usan_esMarcaExcluida_y_preferidas(self):
        src = _sin_comentarios(_leer("lib/regalos-ticket-alto.ts"))
        self.assertIn("esMarcaExcluida(p.titulo)", src)
        self.assertIn("ofertasDeCategoria", src)
        for marca in ("gigabyte", "acer", "lenovo", "asus", "iphone", "galaxy", "noblex"):
            self.assertIn(marca, src)

    def test_regalos_por_presupuesto_y_persona_sin_excluidas(self):
        for rel in ("app/regalos-navidad/page.tsx", "app/regalos-navidad/[presupuesto]/page.tsx"):
            self.assertIn("esMarcaExcluida(p.titulo)", _sin_comentarios(_leer(rel)), rel)

    def test_busqueda_no_filtra_marcas(self):
        grid = _leer("components/OfertasGrid.tsx")
        self.assertNotIn("esMarcaExcluida", grid)
        self.assertNotIn("esExcluidaDeDestacados", grid)
        hoy = _sin_comentarios(_leer("lib/ofertashoy.ts"))
        # las excluidas bajan al final de la grilla pero siguen en la lista (el buscador las encuentra)
        self.assertNotIn("sinOmen(", hoy)
        self.assertIn("...sacar]", hoy)

    def test_regex_solo_bgh_y_likon(self):
        # Excepción 17/12/2026: HP & co. permitidas (ya no hace falta distinguir «1 hp» de potencia).
        prio = _leer("lib/prioridades.ts")
        self.assertIn(r"const MARCAS_EXCLUIDAS = /\b(bgh|likon)\b/", prio)


class TestRegalosVariedad(unittest.TestCase):
    def test_colchones_hidrolavadoras_bicis_y_anclas(self):
        hub = _leer("app/regalos-navidad/page.tsx")
        for ancla in ("para-el", "para-ella", "para-chicos", "para-tech", "para-gamers", "para-verano", "para-la-casa"):
            self.assertIn(f"id: '{ancla}'", hub)
        self.assertIn("categorias: ['colchones',", hub)
        for slug in ("mejores-colchones", "mejores-hidrolavadoras", "mejores-bicicletas"):
            self.assertIn(f"'{slug}'", hub)
        comparativas = _leer("lib/comparativas.ts")
        for slug in ("mejores-colchones", "mejores-hidrolavadoras", "mejores-bicicletas", "mejores-celulares-gama-alta", "mejores-tv-55-65-pulgadas", "mejores-notebooks"):
            self.assertIn(f"slug: '{slug}'", comparativas)


if __name__ == "__main__":
    unittest.main()


class TestIphoneCtr1217(unittest.TestCase):
    """17/12: /precio-hoy/iphone (4.648 impresiones, 0 clics): título/meta con el modelo más barato de hoy."""

    PAGINA = Path(__file__).resolve().parents[2] / "frontend" / "app" / "precio-hoy" / "[slug]" / "page.tsx"
    PROHIBIDAS = re.compile(r"comisi[oó]n|afiliad|rally|ranking|concurso|sorteo|premio|imperdible|origen caf|cup[oó]n|cuotas", re.I)

    def _bloque(self):
        src = self.PAGINA.read_text(encoding="utf-8")
        return _sin_comentarios(src[src.index("  iphone: {"): src.index("'smart-tv-32-pulgadas': {")])

    def test_longitudes_y_palabras_prohibidas(self):
        b = self._bloque()
        for modelo in ("iPhone 16 128 GB", "iPhone 17 Pro Max 256 GB", "iPhone"):
            for desde in (" desde $1.999.999", " desde $12.999.999"):
                titulos = [t.replace("${modelo}", modelo).replace("${desde}", desde)
                           for t in re.findall(r"\(\) => [`']([^`']+)[`']", b)]
                self.assertEqual(len(titulos), 3)
                # con un modelo largo el primer formato no entra y tituloSeo cae al siguiente
                if modelo != "iPhone 17 Pro Max 256 GB":
                    self.assertLessEqual(len(titulos[0]), 60, titulos[0])
                self.assertTrue(all(len(x) <= 60 for x in titulos[1:]), titulos)
                self.assertIn(modelo, titulos[0])
                self.assertNotRegex(" ".join(titulos), self.PROHIBIDAS)
            d = re.search(r"descripcion: \(desde, n, modelo\) =>\s*`([^`]+)`", b).group(1)
            d = d.replace("${modelo}", modelo).replace("${desde}", "$1.999.999").replace("${ofertas(n)}", "15 ofertas")
            self.assertLessEqual(len(d), 155, d)
            self.assertNotRegex(d, self.PROHIBIDAS)

    def test_modelo_sale_de_la_oferta_mas_barata_de_hoy(self):
        src = self.PAGINA.read_text(encoding="utf-8")
        self.assertIn("modeloIphone((hoyOfertas.length ? hoyOfertas : vigentes)[0]?.titulo)", src)
        self.assertIn("especial.titulo(desde, cuando, modelo)", src)
