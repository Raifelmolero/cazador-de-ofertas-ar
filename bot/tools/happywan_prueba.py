"""Prueba image-to-video con HappyWan (Alibaba Wan) via WaveSpeed. NO se usa en produccion.

Fuente (docs publicas, leidas 2026-12-19):
  https://wavespeed.ai/models/alibaba/happywan/image-to-video/llms.txt
  Submit: POST https://api.wavespeed.ai/api/v3/alibaba/happywan/image-to-video
  Result: GET  https://api.wavespeed.ai/api/v3/predictions/{id}/result   (Bearer)
  Params: prompt (req), image (URL o Base64), last_image, resolution 480p/720p/1080p,
          aspect_ratio (9:16 ...), duration 2-45 (int), generate_audio (bool, default true).
  Precio: 720p = USD 0,095/s (lista USD 0,10/s, con descuento vigente; la web avisa que puede
          cambiar). Se usa 0,10 para el tope de costo (conservador).

Clave: SOLO de la variable de entorno WAVESPEED_API_KEY. Nunca se escribe en disco ni se imprime.
"""
import argparse
import base64
import json
import mimetypes
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

BASE = "https://api.wavespeed.ai/api/v3"
MODELO = "alibaba/happywan/image-to-video"
PRECIO_USD_SEG = 0.10          # 720p, precio de lista (el vigente es 0.095)
TOPE_USD = 2.0
SALIDA_DEF = Path(r"C:\Users\pc\Desktop\CAZADOR DE OFERTAS AR\PARA REVISAR\2026-12-19\videos-happywan")
PROMPT_DEF = ("Movimiento de camara suave y lento alrededor del producto, leve zoom in, "
              "luz de estudio limpia, fondo prolijo. Sin texto, sin precios, sin logos, "
              "sin marcas de agua ni subtitulos agregados dentro del video.")
# TODO: confirmar si "image" en Base64 requiere prefijo data:image/...;base64, (la doc no lo aclara).
USAR_DATA_URI = True


def es_url(s):
    return s.lower().startswith(("http://", "https://"))


def costo(segundos):
    return round(segundos * PRECIO_USD_SEG, 4)


def armar_peticion(imagen, prompt, segundos, generate_audio=False):
    """Cuerpo JSON. `imagen` ya es URL o base64. Aspecto 9:16, 720p."""
    return {
        "prompt": prompt,
        "image": imagen,
        "resolution": "720p",
        "aspect_ratio": "9:16",
        "duration": int(segundos),
        "generate_audio": bool(generate_audio),
    }


def preparar_imagen(foto, destino, dry_run):
    """URL -> se manda como URL (la API la acepta) y se baja copia local. Archivo -> base64."""
    if es_url(foto):
        if not dry_run:
            destino.mkdir(parents=True, exist_ok=True)
            req = urllib.request.Request(foto, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=30) as r:
                (destino / "foto-origen.jpg").write_bytes(r.read())
        return foto
    p = Path(foto)
    if not p.is_file():
        sys.exit(f"No existe el archivo de foto: {foto}")
    mime = mimetypes.guess_type(p.name)[0] or "image/jpeg"
    b64 = base64.b64encode(p.read_bytes()).decode()
    return f"data:{mime};base64,{b64}" if USAR_DATA_URI else b64


def http_json(url, key, cuerpo=None, timeout=60):
    data = json.dumps(cuerpo).encode() if cuerpo is not None else None
    req = urllib.request.Request(url, data=data, method="POST" if cuerpo is not None else "GET")
    req.add_header("Authorization", f"Bearer {key}")
    if data:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code} de WaveSpeed: {e.read()[:300].decode(errors='replace')}")


def resumen(cuerpo):
    c = dict(cuerpo)
    img = c["image"]
    c["image"] = img if es_url(img) else f"<base64 {len(img)} caracteres>"
    return c


def main(argv=None, env=None):
    env = os.environ if env is None else env
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--foto", required=True, help="URL publica o ruta de archivo")
    ap.add_argument("--prompt", default=PROMPT_DEF)
    ap.add_argument("--segundos", type=int, default=10)
    ap.add_argument("--salida", default=None, help="nombre de archivo o carpeta; defecto: PARA REVISAR")
    ap.add_argument("--audio", action="store_true", help="generar audio (defecto: no)")
    ap.add_argument("--timeout", type=int, default=600, help="tope de espera en segundos")
    ap.add_argument("--dry-run", action="store_true", help="muestra la peticion sin enviarla")
    a = ap.parse_args(argv)

    if not 10 <= a.segundos <= 15:
        sys.exit("--segundos debe estar entre 10 y 15")
    usd = costo(a.segundos)
    if usd > TOPE_USD:
        sys.exit(f"ABORTO: costo estimado USD {usd} supera el tope de USD {TOPE_USD}")

    key = env.get("WAVESPEED_API_KEY", "").strip()
    if not key and not a.dry_run:
        print("AVISO: falta la variable de entorno WAVESPEED_API_KEY. "
              "Cargala con: setx WAVESPEED_API_KEY \"tu_clave\" y abri una PowerShell nueva. "
              "No se hizo ninguna llamada de red.")
        return 0

    salida = Path(a.salida) if a.salida else SALIDA_DEF
    carpeta = salida if salida.suffix == "" else salida.parent
    archivo = salida if salida.suffix else carpeta / f"happywan-{int(time.time())}.mp4"

    imagen = preparar_imagen(a.foto, carpeta, a.dry_run)
    cuerpo = armar_peticion(imagen, a.prompt, a.segundos, a.audio)

    if a.dry_run:
        print(f"[DRY-RUN] POST {BASE}/{MODELO}")
        print("[DRY-RUN] Authorization: Bearer <WAVESPEED_API_KEY>"
              + ("" if key else " (variable no cargada)"))
        print(json.dumps(resumen(cuerpo), ensure_ascii=False, indent=2))
        print(f"[DRY-RUN] costo estimado USD {usd} (tope {TOPE_USD}); salida: {archivo}")
        return 0

    print(f"Enviando... costo estimado USD {usd}")
    r = http_json(f"{BASE}/{MODELO}", key, cuerpo)
    pid = (r.get("data") or {}).get("id")
    if not pid:
        sys.exit(f"Respuesta sin id: {str(r)[:300]}")
    print(f"Tarea {pid}; consultando cada 3 s (tope {a.timeout} s)")
    t0 = time.time()
    while time.time() - t0 < a.timeout:
        time.sleep(3)
        d = http_json(f"{BASE}/predictions/{pid}/result", key).get("data") or {}
        st = d.get("status")
        if st == "completed":
            outs = d.get("outputs") or []
            if not outs:
                sys.exit("Completo pero sin outputs")
            url = outs[0] if isinstance(outs[0], str) else outs[0].get("url")
            carpeta.mkdir(parents=True, exist_ok=True)
            urllib.request.urlretrieve(url, archivo)
            print(f"Listo: {archivo}")
            return 0
        if st in ("failed", "cancelled", "timeout", "deleted"):
            sys.exit(f"Fallo ({st}): {d.get('error')} {d.get('code')}")
    sys.exit(f"Tope de espera agotado ({a.timeout} s). Tarea {pid}: consultar mas tarde.")


if __name__ == "__main__":
    sys.exit(main())
