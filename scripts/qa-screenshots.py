#!/usr/bin/env python3
"""Captures de contrôle d'une page : desktop, mobile et mouvement réduit.

Usage :
  pip install playwright && python -m playwright install chromium
  python scripts/qa-screenshots.py http://localhost:3000 --out qa-shots [--steps 10] [--chrome /usr/bin/google-chrome]

Pour chaque profil, la page est parcourue en `steps` arrêts répartis sur toute sa hauteur.
Le script affiche : erreurs console / page, débordement horizontal (doit être 0), hauteur de page.
Code de sortie 1 si une erreur console ou un débordement est détecté.
"""
import argparse, asyncio, pathlib, sys
from playwright.async_api import async_playwright

PROFILES = [
    ("desktop", 1440, 900, "no-preference"),
    ("mobile", 390, 844, "no-preference"),
    ("reduced", 1440, 900, "reduce"),
]

async def run(url, out, steps, chrome):
    out.mkdir(parents=True, exist_ok=True)
    failed = False
    async with async_playwright() as p:
        opts = {"args": ["--autoplay-policy=no-user-gesture-required", "--ignore-gpu-blocklist"]}
        if chrome:
            opts["executable_path"] = chrome
        browser = await p.chromium.launch(**opts)
        for name, w, h, motion in PROFILES:
            mobile = w < 700
            ctx = await browser.new_context(viewport={"width": w, "height": h}, reduced_motion=motion, is_mobile=mobile, has_touch=mobile)
            page = await ctx.new_page()
            errors = []
            page.on("console", lambda m: errors.append(f"{m.type}: {m.text}") if m.type == "error" else None)
            page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
            await page.goto(url, wait_until="networkidle")
            await page.wait_for_timeout(2500)
            total = await page.evaluate("document.documentElement.scrollHeight - window.innerHeight")
            for i in range(steps + 1):
                y = round(total * i / steps)
                await page.evaluate(f"window.scrollTo(0, {y})")
                await page.wait_for_timeout(1400)
                await page.screenshot(path=str(out / f"{name}-{i:02d}.jpg"), type="jpeg", quality=72)
            overflow = await page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            print(f"[{name}] hauteur={total + h}px débordement-x={overflow}px erreurs={len(errors)}")
            for e in errors[:15]:
                print("   ", e)
            failed |= bool(errors) or overflow > 0
            await ctx.close()
        await browser.close()
    return failed

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("url")
    ap.add_argument("--out", default="qa-shots")
    ap.add_argument("--steps", type=int, default=10)
    ap.add_argument("--chrome", default=None, help="Chemin d'un Chrome installé (sinon Chromium de Playwright)")
    a = ap.parse_args()
    sys.exit(1 if asyncio.run(run(a.url, pathlib.Path(a.out), a.steps, a.chrome)) else 0)
