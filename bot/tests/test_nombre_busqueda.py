"""lib/nombrebusqueda.ts: el nombre «como se busca» sale solo de lo que dice el título."""
import json
import shutil
import subprocess
import unittest
from pathlib import Path

LIB = Path(__file__).resolve().parents[2] / "frontend" / "lib" / "nombrebusqueda.ts"

CASOS = {
    "Notebook HP Victus 15.6 I5 Rtx3050 16gb 512gb Ssd 144hz": "Notebook i5 16GB RAM 512GB SSD RTX 3050",
    "Samsung Galaxy A36 5g 256gb 8gb Ram": "Celular Samsung Galaxy A36 256GB 8GB RAM 5G",
    "Apple iPhone 14 (128 GB) - Medianoche - Excelente (Reacondicionado)": "iPhone 14 reacondicionado 128GB",
    "Smart Tv Samsung 65 4k Led U8000h": "Smart TV 65 4K Samsung",
    "Aire Acondicionado Split Inverter Sansei Frío Calor 3000 Frigorías": "Aire acondicionado split inverter 3000 frigorías",
    "Heladera Samsung Rt42cg6720s9 Inverter 407 L Inox": "Heladera inverter Samsung 407 litros",
    "Notebook Gadnic Intel Celeron N4500 RAM 4GB SSD 128GB": "Notebook Celeron 4GB RAM 128GB SSD",
    "Notebook Samsung Intel Core 7 150u Superior a Core i7 16gb Ram": "Notebook Samsung Core 7 16GB RAM",
    "Celular Motorola Moto G06 64 Gb 4gb Ram": "Celular Motorola Moto G06 64GB 4GB RAM",
    "Heladera Eléctrica Vöhler 24L Frío Calor": None,
    "Tablet Samsung Galaxy Tab S10 Lite De 128 Gb": None,
    "Funda Para iPhone 15 Silicona": None,
    "Combo Smart Tv Tcl 50 Qled + Consola": None,
}


@unittest.skipUnless(shutil.which("node"), "sin node")
class NombreBusqueda(unittest.TestCase):
    def test_casos(self):
        js = (f"import({json.dumps(LIB.as_uri())}).then(m=>console.log(JSON.stringify("
              f"{json.dumps(list(CASOS))}.map(t=>m.nombreBusqueda(t)))))")
        r = subprocess.run(["node", "--experimental-strip-types", "-e", js], capture_output=True, text=True, encoding="utf-8")
        if "bad option" in r.stderr:
            self.skipTest("node sin soporte de TypeScript")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(json.loads(r.stdout), list(CASOS.values()))


if __name__ == "__main__":
    unittest.main()
