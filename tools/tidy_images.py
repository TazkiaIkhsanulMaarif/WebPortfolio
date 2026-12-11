"""Tidy the project screenshots into clean, consistent visuals.

For every project below it writes, next to the source screenshots:
  preview.webp  1600x1000 dashboard board: the key charts laid out in a
                justified grid (no empty gaps, nothing cropped or stretched)
  g-N.webp      each chart on its own 1600x1000 canvas with even padding,
                so every gallery / showreel frame has the same size

Sources are the raw screenshots already in assets/projects/<folder>/.
Run from the project root:  python tools/tidy_images.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent / "assets" / "projects"
W, H = 1600, 1000
CANVAS = (238, 241, 245)
CARD = (255, 255, 255)
INK = (24, 32, 44)
SUB = (100, 112, 128)
FONT = "C:/Windows/Fonts/segoeuib.ttf"
FONT_R = "C:/Windows/Fonts/segoeui.ttf"

# folder -> board title, tool label, board rows (file names), gallery files.
# A file may carry a crop box: ("v4.webp", (x0, y0, x1, y1)).
PROJECTS = {
    "retail": dict(
        title="Retail Sales Performance & Forecast", tool="Tableau · Random Forest",
        rows=[["v7.webp", ("v4.webp", (4, 4, 545, 312))], ["v5.webp", "v1.webp", "v2.webp", "v6.webp"]],
        gallery=["v7.webp", ("v4.webp", (4, 4, 545, 312)), "v5.webp", "v1.webp", "v2.webp", "v6.webp"],
    ),
    "cyclistic": dict(
        title="Cyclistic — Members vs Casual Riders", tool="Power BI",
        rows=[["v2.webp", "v1.webp", "v3.webp"], ["v4.webp", "v5.webp"]],
        gallery=["v2.webp", "v1.webp", "v4.webp", "v3.webp", "v5.webp"],
    ),
    "fmcg": dict(
        title="FMCG Multi-Country Retail Analytics", tool="Power BI",
        rows=[["dash1.webp"]],
        gallery=["dash1.webp", "dash2.webp", "dash3.webp"],
    ),
    "macro": dict(
        title="Macroeconomic & Inflation Analysis", tool="Python · Time Series",
        rows=[["c138.webp", "forecast.webp"], ["c145.webp", "c188.webp"]],
        gallery=["c138.webp", "c112.webp", "c145.webp", "forecast.webp", "c188.webp", "c183.webp"],
    ),
    "bellabeat": dict(
        title="Bellabeat — Daily Activity & Sleep Summary", tool="Excel",
        # the KPI strip split into its 4 KPI cards (the product photo stays in the gallery only)
        rows=[[("dash.webp", (0, 0, 350, 228)), ("dash.webp", (350, 0, 700, 228))], [("dash.webp", (700, 0, 1050, 228)), ("dash.webp", (1050, 0, 1400, 228))]],
        gallery=["dash.webp", "cover.webp"],
    ),
}


def load(folder, item):
    name, box = (item, None) if isinstance(item, str) else item
    im = Image.open(ROOT / folder / name).convert("RGB")
    return im.crop(box) if box else im


def card(img, im, x, y, w, h, radius=14):
    """Place im (already sized w x h) on a white rounded card with a soft shadow."""
    pad = 10
    shadow = Image.new("RGBA", img.size, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((x - pad, y - pad + 6, x + w + pad, y + h + pad + 6), radius, fill=(15, 23, 42, 40))
    shadow = shadow.filter(ImageFilter.GaussianBlur(14))
    img.paste(shadow, (0, 0), shadow)
    ImageDraw.Draw(img).rounded_rectangle((x - pad, y - pad, x + w + pad, y + h + pad), radius, fill=CARD, outline=(222, 227, 233), width=1)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w, h), 8, fill=255)
    img.paste(im.resize((w, h), Image.LANCZOS), (x, y), mask)


def board(folder, cfg):
    img = Image.new("RGB", (W, H), CANVAS)
    d = ImageDraw.Draw(img)
    M, GAP, top = 56, 28, 120
    d.text((M, 40), cfg["title"], font=ImageFont.truetype(FONT, 34), fill=INK)
    d.text((M, 84), cfg["tool"], font=ImageFont.truetype(FONT_R, 20), fill=SUB)

    rows = [[load(folder, it) for it in r] for r in cfg["rows"]]
    avail_w, avail_h = W - 2 * M, H - top - M
    # justified rows: each row's height makes its images exactly fill the width
    hs = [(avail_w - GAP * (len(r) - 1)) / sum(i.width / i.height for i in r) for r in rows]
    total = sum(hs) + GAP * (len(rows) - 1)
    s = min(1, avail_h / total)  # shrink everything if too tall, then center
    y = top + (avail_h - total * s) / 2
    for r, h in zip(rows, hs):
        h *= s
        row_w = sum(i.width / i.height * h for i in r) + GAP * (len(r) - 1)
        x = M + (avail_w - row_w) / 2
        for im in r:
            w = im.width / im.height * h
            card(img, im, int(x), int(y), int(w), int(h))
            x += w + GAP
        y += h + GAP
    img.save(ROOT / folder / "preview.webp", "WEBP", quality=90, method=6)


def single(folder, item, n):
    img = Image.new("RGB", (W, H), CANVAS)
    im = load(folder, item)
    M = 90
    s = min((W - 2 * M) / im.width, (H - 2 * M) / im.height)
    w, h = int(im.width * s), int(im.height * s)
    card(img, im, (W - w) // 2, (H - h) // 2, w, h)
    img.save(ROOT / folder / f"g-{n}.webp", "WEBP", quality=90, method=6)


if __name__ == "__main__":
    for folder, cfg in PROJECTS.items():
        board(folder, cfg)
        for n, item in enumerate(cfg["gallery"], 1):
            single(folder, item, n)
        print(folder, "preview +", len(cfg["gallery"]), "gallery")
