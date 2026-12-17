"""Prepare site assets from the supplied profile card image.

Input : .cloud-attachments/395485b9137cee5930440edc40f64b6f5ccaeba432f0141b0be47737be653a7c.jpg
Output: public/images/portrait.jpg, public/images/mit-wpu-logo.png, app/favicon.ico, app/icon.png

Run with: python3 scripts/prepare_assets.py
Requires Pillow.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / ".cloud-attachments" / "395485b9137cee5930440edc40f64b6f5ccaeba432f0141b0be47737be653a7c.jpg"
PUBLIC_IMAGES = ROOT / "public" / "images"
APP_DIR = ROOT / "app"
PUBLIC_IMAGES.mkdir(parents=True, exist_ok=True)
APP_DIR.mkdir(parents=True, exist_ok=True)

card = Image.open(SOURCE).convert("RGB")

# --- Portrait: square crop inside the circular profile ring -----------------
# The CSS frame clips this square to a circle, so the old ring is not visible.
portrait = card.crop((194, 292, 718, 816))
portrait = portrait.resize((760, 760), Image.LANCZOS)
portrait = portrait.filter(ImageFilter.UnsharpMask(radius=1.4, percent=75, threshold=3))
portrait.save(PUBLIC_IMAGES / "portrait.jpg", "JPEG", quality=88, optimize=True, progressive=True)

# --- MIT-WPU logo: crop, then remove the off-white paper background ---------
logo = card.crop((180, 50, 745, 225)).convert("RGB")
w, h = logo.size
px = logo.load()
bg = (237, 234, 227)
out = Image.new("RGBA", (w, h))
opx = out.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        d = max(abs(r - bg[0]), abs(g - bg[1]), abs(b - bg[2]))
        if d <= 10:
            opx[x, y] = (r, g, b, 0)
            continue
        alpha = min(1.0, (d - 10) / 42.0)
        # Un-mix the paper colour from partially transparent edge pixels.
        nr = max(0, min(255, int((r - (1 - alpha) * bg[0]) / alpha)))
        ng = max(0, min(255, int((g - (1 - alpha) * bg[1]) / alpha)))
        nb = max(0, min(255, int((b - (1 - alpha) * bg[2]) / alpha)))
        opx[x, y] = (nr, ng, nb, int(alpha * 255))
# Tight trim to visible pixels, with a small transparent margin.
bbox = out.getbbox()
out = out.crop(bbox)
pad = 8
canvas = Image.new("RGBA", (out.width + pad * 2, out.height + pad * 2), (0, 0, 0, 0))
canvas.paste(out, (pad, pad))
target_width = 760
target_height = round(canvas.height * target_width / canvas.width)
canvas = canvas.resize((target_width, target_height), Image.LANCZOS)
# Limited palette keeps the transparent PNG small enough for the navbar.
canvas = canvas.quantize(colors=160, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
canvas.save(PUBLIC_IMAGES / "mit-wpu-logo.png", "PNG", optimize=True)

# --- Favicon: rounded royal-blue tile with a gold "NK" monogram --------------
def make_icon(size: int) -> Image.Image:
    scale = 4
    s = size * scale
    icon = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    draw = ImageDraw.Draw(icon)
    radius = int(s * 0.22)
    # Vertical royal gradient.
    grad = Image.new("RGBA", (s, s))
    gp = grad.load()
    for y in range(s):
        t = y / (s - 1)
        r = int(11 + (18 - 11) * t)
        g = int(61 + (84 - 61) * t)
        b = int(145 + (196 - 145) * t)
        for x in range(s):
            gp[x, y] = (r, g, b, 255)
    mask = Image.new("L", (s, s), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, s - 1, s - 1), radius=radius, fill=255)
    icon.paste(grad, (0, 0), mask)
    d = ImageDraw.Draw(icon)
    # Gold arc accent in the top-right corner.
    d.ellipse((s * 0.58, -s * 0.30, s * 1.30, s * 0.42), fill=(245, 166, 35, 235), outline=None)
    d.ellipse((s * 0.58, -s * 0.30, s * 1.30, s * 0.42), fill=None)
    # Redraw the rounded mask to clip the circle accent inside the tile.
    clipped = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    clipped.paste(icon, (0, 0), mask)
    icon = clipped
    d = ImageDraw.Draw(icon)
    # Monogram using simple geometric strokes (no font dependency).
    lw = max(2, int(s * 0.085))
    left, right = s * 0.21, s * 0.79
    top, bottom = s * 0.30, s * 0.74
    white = (255, 255, 255, 255)
    gold = (255, 213, 138, 255)
    # N: left stem, diagonal, right stem.
    n_mid = left + (right - left) * 0.40
    d.line((left, top, left, bottom), fill=white, width=lw)
    d.line((left, top, n_mid, bottom), fill=white, width=lw)
    d.line((n_mid, bottom, n_mid, top), fill=white, width=lw)
    # K: stem and two arms.
    kx = left + (right - left) * 0.58
    d.line((kx, top, kx, bottom), fill=gold, width=lw)
    d.line((kx, (top + bottom) / 2, right, top), fill=gold, width=lw)
    d.line((kx, (top + bottom) / 2, right, bottom), fill=gold, width=lw)
    return icon.resize((size, size), Image.LANCZOS)

icon_512 = make_icon(512)
icon_512.save(APP_DIR / "icon.png", "PNG", optimize=True)
icon_512.save(
    APP_DIR / "favicon.ico",
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48)],
)
print("Assets written:")
for path in [
    PUBLIC_IMAGES / "portrait.jpg",
    PUBLIC_IMAGES / "mit-wpu-logo.png",
    APP_DIR / "icon.png",
    APP_DIR / "favicon.ico",
]:
    with Image.open(path) as img:
        print(f"  {path.relative_to(ROOT)}  {img.size}  {path.stat().st_size / 1024:.1f} KB")
