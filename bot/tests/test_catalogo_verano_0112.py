"""Lote de catálogo de verano/Navidad (frontend/data/verano-navidad-0112.json, deploy del 2/12/2026).

- El lote existe, se mezcla con productos_rentables.json en lib/productos.ts (gana el precio visto
  más nuevo) y, si el archivo no está, el sitio sigue igual (se prueba en node con productos.ts transpilado).
- Los 4 precios reconfirmados en la ficha viva de ML el 1/12 quedan tal cual.
- Alcanza para las vidrieras: ≥20 aires, ≥15 ventiladores, ≥10 piletas; ninguna marca excluida.
- /hoy enlaza /verano y /regalos-navidad arriba, y black-friday-gaming quedó a intención de diciembre.
"""
import json
import re
import shutil
import subprocess
import tempfile
import unicodedata
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
FRONT = RAIZ / "frontend"
LOTE = FRONT / "data" / "verano-navidad-0112.json"
BASE = FRONT / "data" / "productos_rentables.json"
PRODUCTOS = FRONT / "lib" / "productos.ts"
TS = FRONT / "node_modules" / "typescript"
HAY_NODE = bool(shutil.which("node")) and TS.exists()

RECONFIRMADOS = {
    "MLA79555067": 741211,  # Gadnic AIRCON3X
    "MLA25837063": 237999,  # Avenli 360x76
    "MLA60733070": 178999,  # Liliana 28"
    "MLA80722855": 494990,  # combo árbol 1,80 m + adornos + 200 LED
}
EXCLUIDAS = re.compile(r"\b(hp|omen|victus|omnibook|bgh|vivobook|likon)\b", re.I)


def _norm(t: str) -> str:
    return unicodedata.normalize("NFD", t.lower()).encode("ascii", "ignore").decode()


def _lote():
    return json.loads(LOTE.read_text(encoding="utf-8"))["items"]


# productos.ts transpilado, con los alias @/lib/* que no hacen al merge reemplazados por stubs.
NODE = r"""
const ts = require(process.argv[1]);
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText;
const stubs = {
  '@/lib/categorias': { normalizar: s => s },
  '@/lib/costosml': { CARGO_REFERENCIA: 15, costoFijo: () => 0, netoML: p => p },
  '@/lib/links-oficiales': { conOficial: u => u, linkOficial: () => null },
  '@/lib/frescura': { precioVencido: () => false },
};
const m = { exports: {} };
new Function('require', 'module', 'exports', js)(n => stubs[n] ?? require(n), m, m.exports);
process.chdir(process.argv[3]);
const P = m.exports;
const ids = ['MLA80722855', 'MLA79555067'];
console.log(JSON.stringify({
  total: P.getProductos().length,
  ofertas: P.getOfertas().length,
  porId: Object.fromEntries(ids.map(i => [i, P.getProductoById(i) ? { precio: P.getProductoById(i).precio_actual, visto: P.getProductoById(i).precio_visto } : null])),
}));
"""


class TestLote(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.items = _lote()
        cls.titulos = [_norm(p["titulo"]) for p in cls.items]

    def test_existe_y_se_mezcla_en_productos(self):
        self.assertTrue(LOTE.exists())
        src = PRODUCTOS.read_text(encoding="utf-8")
        self.assertIn("'verano-navidad-0112.json'", src)
        self.assertIn("leerData('productos_rentables.json')", src)

    def test_reconfirmados_en_ml(self):
        por_id = {p["id_ml"]: p for p in self.items}
        for i, precio in RECONFIRMADOS.items():
            self.assertEqual(int(por_id[i]["precio_actual"]), precio, i)
            self.assertEqual(por_id[i]["precio_visto"], "2026-12-01", i)

    def test_alcanza_para_las_vidrieras(self):
        aires = [t for t in self.titulos if t.startswith("aire acondicionado")]
        ventiladores = [t for t in self.titulos if "ventilador" in t]
        piletas = [
            t for t in self.titulos
            if re.search(r"\b(pileta|piscina|alberca)\b", t)
            and not re.match(r"(ionizador|boya|lona|colchon|soldadora)", t)
        ]
        self.assertGreaterEqual(len(aires), 20, aires)
        self.assertGreaterEqual(len(ventiladores), 15, ventiladores)
        self.assertGreaterEqual(len(piletas), 10, piletas)

    def test_sin_marcas_excluidas(self):
        for p in self.items:
            self.assertNotRegex(p["titulo"], EXCLUIDAS, p["id_ml"])

    def test_links_de_afiliado(self):
        for p in self.items:
            self.assertIn("matt_tool=37267219", p["url_producto"], p["id_ml"])


@unittest.skipUnless(HAY_NODE, "sin node o sin frontend/node_modules/typescript")
class TestMergeEnNode(unittest.TestCase):
    def _correr(self, cwd: Path) -> dict:
        out = subprocess.run(
            ["node", "-e", NODE, str(TS), str(PRODUCTOS), str(cwd)],
            capture_output=True, text=True, timeout=60, check=True,
        ).stdout
        return json.loads(out)

    def test_gana_el_precio_visto_mas_nuevo(self):
        r = self._correr(FRONT)
        base = {p["id_ml"] for p in json.loads(BASE.read_text(encoding="utf-8"))["items"]}
        otro = json.loads((FRONT / "data" / "precios-1112.json").read_text(encoding="utf-8"))["items"]
        nuevos = {p["id_ml"] for p in _lote() + otro} - base
        self.assertEqual(r["total"], len(base) + len(nuevos))
        # El árbol estaba en el catálogo del bot con precio visto el 22/11: lo pisa el del lote.
        # El bot puede volver a ver el árbol más tarde (2/12): alcanza con que el visto sea del 1/12 o posterior.
        for i, precio in (("MLA80722855", 494990), ("MLA79555067", 741211)):
            self.assertEqual(r["porId"][i]["precio"], precio)
            self.assertGreaterEqual(r["porId"][i]["visto"], "2026-12-01")

    def test_sin_el_lote_el_sitio_sigue_igual(self):
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "data").mkdir()
            shutil.copy(BASE, Path(tmp) / "data" / BASE.name)
            r = self._correr(Path(tmp))
        base = json.loads(BASE.read_text(encoding="utf-8"))["items"]
        self.assertEqual(r["total"], len(base))
        self.assertIsNone(r["porId"]["MLA79555067"])


class TestPaginas(unittest.TestCase):
    def test_hoy_enlaza_verano_y_navidad_arriba(self):
        src = (FRONT / "app" / "hoy" / "page.tsx").read_text(encoding="utf-8")
        hero = src[src.index('id="hero-titulo"'):src.index("<BannerTemporada")]
        self.assertIn('href="/verano"', hero)
        self.assertIn('href="/regalos-navidad"', hero)
        # En «Ofertas más buscadas» van primero Navidad y Verano; el BF, al final.
        buscadas = src[src.index("Ofertas más buscadas hoy"):src.index("Comparativas antes de comprar")]
        self.assertLess(buscadas.index("'/regalos-navidad'"), buscadas.index('href="/black-friday"'))
        self.assertLess(buscadas.index("'/verano'"), buscadas.index('href="/black-friday"'))
        # Las comparativas del BF ya no encabezan la lista.
        self.assertIn("...COMPARATIVAS.filter(c => esBF(c.slug)),\n          ].map", src)
        self.assertNotRegex(src, r"\b(tú|tienes|puedes)\b")

    def test_black_friday_gaming_a_diciembre(self):
        src = (FRONT / "lib" / "black-friday-landings.ts").read_text(encoding="utf-8")
        b = src.split("slug: 'black-friday-gaming',", 1)[1].split("\n  {\n    slug:", 1)[0]
        for campo in ("h1", "titulo"):
            v = re.search(rf"{campo}: '([^']+)'", b).group(1)
            self.assertRegex(v.lower(), r"diciembre|navidad", campo)
            self.assertNotIn("black friday", v.lower(), campo)
        self.assertIn("href: '/regalos-navidad#para-gamers'", b)
        self.assertIn("href: '/mejores/mejores-notebooks'", b)
        comp = (FRONT / "lib" / "comparativas.ts").read_text(encoding="utf-8")
        self.assertIn("slug: 'black-friday-gaming',", comp)
        cb = comp.split("slug: 'black-friday-gaming',", 1)[1].split("\n  {\n", 1)[0]
        self.assertRegex(re.search(r"titulo: `([^`]+)`", cb).group(1).lower(), r"diciembre|navidad")


if __name__ == "__main__":
    unittest.main()
