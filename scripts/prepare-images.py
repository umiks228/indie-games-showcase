"""Подготовка обложек игр для «Инди-полки».

Скачивает ключевой арт из Steam CDN и сохраняет адаптивные версии
в AVIF / WebP / JPEG (несколько ширин) в public/images/games/.

Запуск (нужен Python 3.10+ и Pillow с поддержкой AVIF/WebP):
    python scripts/prepare-images.py

Требования: Pillow >= 11.3 (встроенный AVIF). Скрипт не входит в рантайм
сайта — он нужен только для повторной генерации медиа.
"""
from __future__ import annotations

import io
import os
import sys
import tempfile
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "images", "games")
CACHE_DIR = os.path.join(tempfile.gettempdir(), "indie-polka-media-cache")

ASPECT = 616 / 353  # пропорции карточек Steam (capsule_616x353)

# slug, appid, файл в Steam CDN, область кропа (доли 0..1) или None
SOURCES = [
    ("stardew-valley", 413150, "capsule_616x353.jpg", None),
    ("undertale", 391540, "capsule_616x353.jpg", None),
    ("hotline-miami", 219150, "capsule_616x353.jpg", None),
    ("cuphead", 268910, "capsule_616x353.jpg", None),
    ("dead-cells", 588650, "capsule_616x353.jpg", None),
    ("firewatch", 383870, "capsule_616x353.jpg", None),
    ("peak", 3527290, "library_hero.jpg", (200 / 1920, 0.0, 1282 / 1920, 1.0)),
    ("ultrakill", 1229490, "capsule_616x353.jpg", None),
]

BASE = "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/{appid}/{file}"


def fetch(url: str, dest: str) -> None:
    if os.path.exists(dest) and os.path.getsize(dest) > 1000:
        return
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    data = urllib.request.urlopen(req, timeout=60).read()
    with open(dest, "wb") as f:
        f.write(data)


def process(slug: str, appid: int, filename: str, crop, cache_dir: str) -> list[int]:
    url = BASE.format(appid=appid, file=filename)
    src_path = os.path.join(cache_dir, f"{appid}_{filename}")
    fetch(url, src_path)

    im = Image.open(src_path).convert("RGB")
    if crop:
        w, h = im.size
        im = im.crop((round(crop[0] * w), round(crop[1] * h), round(crop[2] * w), round(crop[3] * h)))

    # подгоняем под 616:353 без искажений (кроп по центру)
    w, h = im.size
    if abs(w / h - ASPECT) > 0.01:
        if w / h > ASPECT:
            new_w = round(h * ASPECT)
            left = (w - new_w) // 2
            im = im.crop((left, 0, left + new_w, h))
        else:
            new_h = round(w / ASPECT)
            top = (h - new_h) // 2
            im = im.crop((0, top, w, top + new_h))

    widths = [320, 480, 616]
    if im.width >= 1000:
        widths += [800, 1024]
    widths = [x for x in widths if x <= im.width or x == 616]
    widths = sorted(set(widths))

    os.makedirs(OUT_DIR, exist_ok=True)
    for width in widths:
        height = round(width / ASPECT)
        resized = im if im.width == width else im.resize((width, height), Image.Resampling.LANCZOS)

        resized.save(os.path.join(OUT_DIR, f"{slug}-{width}.avif"), "AVIF", quality=52, speed=6)
        resized.save(os.path.join(OUT_DIR, f"{slug}-{width}.webp"), "WEBP", quality=76, method=6)
        if width == 616:
            resized.save(
                os.path.join(OUT_DIR, f"{slug}-{width}.jpg"),
                "JPEG",
                quality=80,
                optimize=True,
                progressive=True,
            )
    return widths


def main() -> int:
    os.makedirs(CACHE_DIR, exist_ok=True)
    for slug, appid, filename, crop in SOURCES:
        widths = process(slug, appid, filename, crop, CACHE_DIR)
        files = sorted(f for f in os.listdir(OUT_DIR) if f.startswith(slug + "-"))
        total = sum(os.path.getsize(os.path.join(OUT_DIR, f)) for f in files)
        print(f"{slug:15s} widths={widths} files={len(files)} total={total/1024:.0f} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
