"""Links internos rotos (17/12/2026): ningún link escrito en el código del sitio puede apuntar a una página
que no existe ni a una URL que redirige, y el sitemap no lista rutas inexistentes ni con 301.
El chequeo es scripts/chequeo-links-internos.mjs (sin red, sin build)."""
import shutil
import subprocess
from pathlib import Path

import pytest

RAIZ = Path(__file__).resolve().parents[2]
NODE = shutil.which("node")


@pytest.mark.skipif(not NODE, reason="sin node")
def test_sin_links_internos_rotos():
    r = subprocess.run(
        [NODE, "--import", "../scripts/ts-register.mjs", "../scripts/chequeo-links-internos.mjs"],
        cwd=RAIZ / "frontend", capture_output=True, text=True, encoding="utf-8", timeout=180,
    )
    assert r.returncode == 0, r.stdout + r.stderr
