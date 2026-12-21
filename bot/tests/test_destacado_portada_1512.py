"""Regalo destacado arriba de la portada (15/12, pedido de Raifel: la Switch 2 y la guía de regalos bien arriba).

- El precio se muestra solo si se leyó HOY (hora argentina); si no, la tarjeta va sin precio.
- Las cuotas confirmadas a mano valen 3 días; una relectura más nueva con cuotas manda.
- Vencido (después de `hasta`), sin producto en la lista o con config rota: no hay bloque.
- La config real no menciona rallies, concursos ni premios.
"""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

RAIZ = Path(__file__).resolve().parents[2]
FRONT = RAIZ / "frontend"
MOD = FRONT / "lib" / "destacado-portada.ts"
CONFIG = FRONT / "data" / "destacado-portada.json"
NODE = shutil.which("node")

PROD = {"id": "MLA80242025", "titulo": "Consola Nintendo Switch 2", "categoria": "Consolas", "precio": 1599999,
        "precio_tachado": 1889999, "url": "https://www.mercadolibre.com.ar/p/MLA80242025",
        "leido_en": "2026-12-14T09:16:00-03:00", "orden": 1}
CFG = {"id": "MLA80242025", "kicker": "Regalo destacado", "cuotas_sin_interes": 18,
       "cuotas_visto_en": "2026-12-15", "hasta": "2026-12-24"}


def armar(cfg, productos, ahora):
    js = (f"import * as m from {json.dumps(MOD.as_uri())};\n"
          f"console.log(JSON.stringify(m.armarDestacado({json.dumps(cfg)}, {json.dumps(productos)}, new Date({json.dumps(ahora)}))))")
    r = subprocess.run([NODE, "--input-type=module", "-e", js], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


pytestmark = pytest.mark.skipif(NODE is None, reason="node no disponible")


def test_precio_de_otro_dia_va_sin_precio_y_con_cuotas_confirmadas():
    d = armar(CFG, [PROD], "2026-12-16T22:00:00-03:00")
    assert d["mostrarPrecio"] is False
    assert "precio_tachado" not in d["p"]  # sin precio de hoy no hay % OFF
    assert "nota" not in armar(CFG, [dict(PROD, nota="9 cuotas con Mercado Crédito")], "2026-12-16T22:00:00-03:00")["p"]
    assert d["p"]["cuotas_sin_interes"] == 18
    assert d["cuotasVistoEn"] == "2026-12-15"


def test_precio_leido_hoy_se_muestra():
    p = dict(PROD, leido_en="2026-12-16T08:00:00-03:00")
    assert armar(CFG, [p], "2026-12-16T22:00:00-03:00")["mostrarPrecio"] is True


def test_dia_en_hora_argentina():
    # 16/12 23:30 en Buenos Aires es 17/12 en UTC: sigue siendo «hoy» para una lectura del 16/12.
    p = dict(PROD, leido_en="2026-12-16T08:00:00-03:00")
    assert armar(CFG, [p], "2026-12-17T02:30:00Z")["mostrarPrecio"] is True


def test_relectura_mas_nueva_con_cuotas_manda():
    p = dict(PROD, leido_en="2026-12-16T08:00:00-03:00", cuotas_sin_interes=12)
    d = armar(CFG, [p], "2026-12-16T22:00:00-03:00")
    assert d["p"]["cuotas_sin_interes"] == 12
    assert d["cuotasVistoEn"] == "2026-12-16"


def test_cuotas_confirmadas_vencen_a_los_3_dias():
    d = armar(CFG, [PROD], "2026-12-19T12:00:00-03:00")
    assert "cuotas_sin_interes" not in d["p"]
    assert armar(CFG, [PROD], "2026-12-18T12:00:00-03:00")["p"]["cuotas_sin_interes"] == 18


def test_sin_bloque_si_vencio_falta_el_producto_o_config_rota():
    assert armar(CFG, [PROD], "2026-12-25T10:00:00-03:00") is None
    assert armar(CFG, [dict(PROD, id="MLA1")], "2026-12-16T10:00:00-03:00") is None
    assert armar(dict(CFG, id="xx"), [PROD], "2026-12-16T10:00:00-03:00") is None
    assert armar(dict(CFG, hasta="24/12"), [PROD], "2026-12-16T10:00:00-03:00") is None


def test_cuotas_fuera_de_rango_no_se_muestran():
    d = armar(dict(CFG, cuotas_sin_interes=36), [PROD], "2026-12-16T10:00:00-03:00")
    assert "cuotas_sin_interes" not in d["p"]


def test_config_real_valida_y_sin_rallies():
    cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
    # 16/12: la ficha no mostraba cuotas sin interés y Raifel eligió sacarlas; la tarjeta va sin cuotas.
    # 20/12 23:15: el destacado pasó a la Notebook Acer Aspire 14 AI (pedido de Raifel), hasta el 21/12.
    assert cfg["id"] == "MLA83732279" and "cuotas_sin_interes" not in cfg and "cuotas_visto_en" not in cfg
    d = armar(cfg, [dict(PROD, id=cfg["id"], titulo="Notebook Acer Aspire 14 AI", categoria="Notebooks")], "2026-12-16T22:00:00-03:00")
    assert "cuotas_sin_interes" not in d["p"] and d.get("cuotasVistoEn") is None
    assert barra(d, cfg["id"]) == "Ver precio de hoy"
    publico = json.dumps({k: v for k, v in cfg.items() if not k.startswith("_")}, ensure_ascii=False).lower()
    for palabra in ("rally", "rallies", "concurso", "premio"):
        assert palabra not in publico
    lmv = json.loads((FRONT / "data" / "lo-mas-vendido.json").read_text(encoding="utf-8"))
    assert any(p["id"] == cfg["id"] for p in lmv["productos"])


def barra(destacado, id_):
    js = (f"import * as m from {json.dumps(MOD.as_uri())};\n"
          f"console.log(JSON.stringify(m.precioBarraFija({json.dumps(destacado)}, {json.dumps(id_)})))")
    r = subprocess.run([NODE, "--input-type=module", "-e", js], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


def test_barra_fija_sin_precio_viejo_para_el_destacado():
    d = armar(CFG, [PROD], "2026-12-16T22:00:00-03:00")
    assert barra(d, "MLA80242025") == "18 cuotas sin interés"
    assert barra(d, "MLA999999") is None
    hoy = armar(CFG, [dict(PROD, leido_en="2026-12-16T08:00:00-03:00")], "2026-12-16T22:00:00-03:00")
    assert barra(hoy, "MLA80242025") is None
