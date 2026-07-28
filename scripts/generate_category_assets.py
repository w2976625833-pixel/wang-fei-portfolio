from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import math

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images" / "categories"
OUT.mkdir(parents=True, exist_ok=True)

HOT = (255, 22, 143)
CYAN = (28, 210, 255)
WHITE = (255, 255, 255)

items = [
    ("poster-design.jpg", "POSTER", "海报设计"),
    ("layout-design.jpg", "LAYOUT", "版式设计"),
    ("packaging-design.jpg", "PACKAGING", "包装设计"),
    ("brand-design.jpg", "BRAND", "品牌设计"),
    ("ui-design.jpg", "UI", "UI设计"),
    ("ip-design.jpg", "IP", "IP设计"),
    ("vd-design.jpg", "VD", "VD设计"),
    ("banner-design.jpg", "BANNER", "Banner设计"),
    ("video.jpg", "VIDEO", "视频"),
]


def font(size):
    for name in ["arialbd.ttf", "arial.ttf", "segoeui.ttf"]:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()


def make(path, title, cn, index):
    w, h = 1200, 900
    img = Image.new("RGB", (w, h), (7, 3, 8))
    px = img.load()
    for y in range(h):
        for x in range(w):
            d1 = math.hypot((x - w * (0.18 + index * 0.04 % 0.55)) / w, (y - h * 0.20) / h)
            d2 = math.hypot((x - w * 0.80) / w, (y - h * 0.74) / h)
            glow = max(0, 1 - d1 * 3.1)
            cool = max(0, 1 - d2 * 3.4)
            px[x, y] = (
                min(255, int(8 + HOT[0] * glow * 0.35 + CYAN[0] * cool * 0.18)),
                min(255, int(4 + HOT[1] * glow * 0.35 + CYAN[1] * cool * 0.18)),
                min(255, int(10 + HOT[2] * glow * 0.35 + CYAN[2] * cool * 0.18)),
            )

    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    for gx in range(0, w, 56):
        draw.line((gx, 0, gx, h), fill=(255, 255, 255, 16))
    for gy in range(0, h, 56):
        draw.line((0, gy, w, gy), fill=(255, 22, 143, 16))

    for i in range(5):
        x0 = 120 + i * 138
        y0 = 180 + (i % 2) * 72
        draw.rounded_rectangle((x0, y0, x0 + 250, y0 + 340), radius=28, fill=(255, 255, 255, 20), outline=(255, 255, 255, 70), width=2)
        draw.rectangle((x0 + 30, y0 + 42, x0 + 220, y0 + 128), fill=HOT + (90,))
        draw.line((x0 + 30, y0 + 180, x0 + 210, y0 + 180), fill=WHITE + (90,), width=4)
        draw.line((x0 + 30, y0 + 224, x0 + 170, y0 + 224), fill=WHITE + (60,), width=4)

    draw.line((80, 690, 1080, 690), fill=HOT + (220,), width=5)
    draw.text((80, 710), title, font=font(92), fill=WHITE + (245,))
    draw.text((84, 820), cn, font=font(34), fill=HOT + (235,))
    img = Image.alpha_composite(img.convert("RGBA"), layer).filter(ImageFilter.UnsharpMask(radius=1.1, percent=120))
    img.convert("RGB").save(OUT / path, quality=92)


for index, item in enumerate(items):
    make(*item, index)
