"""Render assets/og-image.png (1200x630) and assets/logo-digital.png (1200x240) with headless Chromium.
Usage: python3 scripts/brand/render.py   (needs Python playwright + a Chromium/Chrome install)"""
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    for src, out, w, h in [("og.html", "og-image.png", 1200, 630), ("logo.html", "logo-digital.png", 1200, 240)]:
        pg = b.new_page(viewport={"width": w, "height": h})
        pg.goto((HERE / src).as_uri()); pg.wait_for_timeout(200)
        pg.screenshot(path=str(ROOT / "assets" / out))
    b.close()
print("ok")
