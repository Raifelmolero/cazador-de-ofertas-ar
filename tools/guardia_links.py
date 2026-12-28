"""Guardia antes del deploy: falla si la web, los posts o los datos tienen un link de afiliado que no salió del generador.

Solo valida: no abre Mercado Libre ni genera links. Aprobados = los meli.la anotados en
frontend/data/links-oficiales.json y links-manuales.json (copiados a mano del generador).
Falla con: matt_word/matt_tool armados, meli.la sin anotar, acortadores y /sec/.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
REGISTROS = ("frontend/data/links-oficiales.json", "frontend/data/links-manuales.json")
REGLAS = (
    ("link armado a mano (matt_)", re.compile(r"matt_(?:word|tool)=")),
    ("acortador", re.compile(r"https?://(?:www\.)?(?:bit\.ly|tinyurl\.com|cutt\.ly|t\.ly|is\.gd|rebrand\.ly)/\S+"
                             r"|mercadolibre\.com(?:\.ar)?/sec/\w+")),
)
RE_MELI = re.compile(r"meli\.la/[A-Za-z0-9]{3,}")
COMENTARIO = ("//", "*", "/*", "{/*", "#")
EXTENSIONES = {".json", ".ts", ".tsx", ".js", ".mjs", ".py", ".txt", ".md", ".html", ".xml", ".yml"}


def problemas(texto, aprobados):
    """[(línea, motivo)] de un archivo."""
    codigos = {a.split("meli.la/")[1] for a in aprobados}
    hallados = []
    for n, linea in enumerate(texto.splitlines(), 1):
        if linea.lstrip().startswith(COMENTARIO):
            continue
        hallados += [(n, motivo) for motivo, regla in REGLAS if regla.search(linea)]
        hallados += [(n, f"meli.la no anotado: {m}") for m in RE_MELI.findall(linea) if m.split("/")[1] not in codigos]
    return hallados


def aprobados():
    links = set()
    for ruta in REGISTROS:
        archivo = RAIZ / ruta
        if not archivo.exists():
            continue
        datos = json.loads(archivo.read_text(encoding="utf-8"))
        links |= set(datos.get("links", {}).values()) | set(datos.get("reemplazos", {}).values())
        links |= {p["link"] for p in datos.get("productos", [])}
    return {link for link in links if RE_MELI.search(link)}


def main():
    archivos = subprocess.run(["git", "ls-files", "frontend", "bot"], cwd=RAIZ, capture_output=True,
                              text=True, check=True).stdout.splitlines()
    ok, total, fallas = aprobados(), 0, {}
    for ruta in archivos:
        if ruta.startswith(("bot/tests/", "bot/state/")) or Path(ruta).suffix not in EXTENSIONES:
            continue
        hallados = problemas((RAIZ / ruta).read_text(encoding="utf-8", errors="ignore"), ok)
        if hallados:
            fallas[ruta] = hallados
            total += len(hallados)
    for ruta, hallados in sorted(fallas.items()):
        print(f"{ruta}: {len(hallados)} (línea {hallados[0][0]}: {hallados[0][1]})")
    if total:
        sys.exit(f"GUARDIA DE LINKS: {total} links no permitidos en {len(fallas)} archivos. No se deploya.")
    print("GUARDIA DE LINKS: OK")


if __name__ == "__main__":
    main()
