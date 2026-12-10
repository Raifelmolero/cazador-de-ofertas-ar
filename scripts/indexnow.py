"""Envía a IndexNow una lista puntual de URLs (clave y host de bot/tools/indexnow.py).

Uso: python scripts/indexnow.py [--dry-run] URL... | @archivo_con_una_url_por_linea
"""
import json
import sys
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "bot" / "tools"))
from indexnow import HOST, KEY, UA  # noqa: E402


def main(args: list[str]) -> int:
    urls: list[str] = []
    for a in args:
        if a != "--dry-run":
            urls += Path(a[1:]).read_text(encoding="utf-8").split() if a.startswith("@") else [a]
    ajenas = [u for u in urls if not u.startswith(f"https://{HOST}")]
    if not urls or ajenas:
        print(f"[indexnow] pasá URLs de https://{HOST} (rechazadas: {ajenas[:3]})")
        return 1
    cuerpo = {"host": HOST, "key": KEY, "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls[:10000]}
    if "--dry-run" in args:
        print(f"[indexnow] dry-run: {len(cuerpo['urlList'])} URLs, no se envía nada")
        return 0
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=json.dumps(cuerpo).encode(),
                                 headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        print(f"[indexnow] {len(cuerpo['urlList'])} URLs enviadas -> HTTP {r.status}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
