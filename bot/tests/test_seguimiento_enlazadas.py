"""El recorte de seguimiento.json no borra fichas que el sitio enlaza (9/12)."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import cazador_bot as bot  # noqa: E402


def test_detecta_enlaces_del_sitio():
    slugs = bot.slugs_enlazados()
    assert "colchon-cannon-espuma-exclusive-2-plazas-140x190x25-color-beige-mla15539858" in slugs  # slug: '…'
    assert "combo-taladro-percutor-20v-stanley-baterias-cargador-caja-mla22329091" in slugs  # '/precio/…'


def test_enlazada_vieja_sobrevive_al_tope(tmp_path, monkeypatch):
    items = {
        "A": {"slug": "enlazada-mla111111", "ultimo_visto": "2026-01-01", "serie": []},
        "B": {"slug": "nueva-mla222222", "ultimo_visto": "2026-12-09", "serie": []},
        "C": {"slug": "otra-mla333333", "ultimo_visto": "2026-12-08", "serie": []},
    }
    ruta = tmp_path / "seguimiento.json"
    ruta.write_text(json.dumps({"items": items}), encoding="utf-8")
    monkeypatch.setattr(bot, "slugs_enlazados", lambda: {"enlazada-mla111111"})
    monkeypatch.setattr(bot, "SEGUIMIENTO_MAX_ITEMS", 2)
    data = bot.update_seguimiento([], {}, "1", path=ruta, today="2026-12-09")
    assert set(data["items"]) == {"A", "B"}
