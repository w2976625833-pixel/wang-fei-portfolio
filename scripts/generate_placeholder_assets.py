from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import math

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

HOT = (255, 22, 143)
BLUE = (38, 155, 255)
WHITE = (255, 255, 255)


def font(size):
    for name in ["arial.ttf", "segoeui.ttf"]:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()


def background(size, accent=HOT):
    w, h = size
    img = Image.new("RGB", size, (8, 8, 8))
    px = img.load()
    for y in range(h):
        for x in range(w):
            dx = (x - w * 0.72) / w
            dy = (y - h * 0.26) / h
            glow = max(0, 1 - math.sqrt(dx * dx + dy * dy) * 2.8)
            bx = (x - w * 0.18) / w
            by = (y - h * 0.72) / h
            blue = max(0, 1 - math.sqrt(bx * bx + by * by) * 3.2)
            px[x, y] = (
                min(255, int(8 + accent[0] * glow * 0.28 + BLUE[0] * blue * 0.12)),
                min(255, int(8 + accent[1] * glow * 0.28 + BLUE[1] * blue * 0.12)),
                min(255, int(8 + accent[2] * glow * 0.28 + BLUE[2] * blue * 0.12)),
            )
    return img


def draw_grid(draw, size):
    w, h = size
    for x in range(0, w, 64):
        draw.line((x, 0, x, h), fill=(255, 255, 255, 14), width=1)
    for y in range(0, h, 64):
        draw.line((0, y, w, y), fill=(255, 255, 255, 12), width=1)


def save_visual(path, title, subtitle, kind="product", size=(1600, 1200), png=False):
    img = background(size)
    overlay = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    draw_grid(draw, size)
    w, h = size

    if kind == "hero":
        draw.rounded_rectangle((w * 0.20, h * 0.16, w * 0.78, h * 0.86), radius=80, outline=HOT + (190,), width=4, fill=(21, 16, 21, 210))
        draw.ellipse((w * 0.34, h * 0.18, w * 0.64, h * 0.48), outline=WHITE + (120,), width=3, fill=(255, 255, 255, 18))
        draw.rounded_rectangle((w * 0.28, h * 0.48, w * 0.70, h * 0.84), radius=90, fill=(255, 255, 255, 22), outline=(255, 255, 255, 80), width=2)
        draw.line((w * 0.22, h * 0.68, w * 0.76, h * 0.36), fill=HOT + (180,), width=6)
    elif kind == "poster":
        for i in range(8):
            y = h * (0.16 + i * 0.08)
            draw.rectangle((w * 0.16, y, w * (0.80 - i * 0.03), y + h * 0.045), fill=(255, 22, 143, 70 + i * 10))
        draw.polygon([(w * 0.58, h * 0.12), (w * 0.86, h * 0.52), (w * 0.42, h * 0.72)], outline=BLUE + (170,), width=5)
    elif kind == "ui":
        for i in range(3):
            x0 = w * (0.17 + i * 0.18)
            draw.rounded_rectangle((x0, h * 0.18, x0 + w * 0.22, h * 0.82), radius=46, fill=(18, 18, 24, 225), outline=(255, 255, 255, 80), width=2)
            draw.rounded_rectangle((x0 + 42, h * 0.28, x0 + w * 0.22 - 42, h * 0.46), radius=26, fill=HOT + (100,))
            draw.line((x0 + 42, h * 0.56, x0 + w * 0.22 - 42, h * 0.56), fill=(255, 255, 255, 90), width=4)
            draw.line((x0 + 42, h * 0.64, x0 + w * 0.18, h * 0.64), fill=(255, 255, 255, 55), width=4)
    else:
        draw.ellipse((w * 0.20, h * 0.28, w * 0.80, h * 0.72), fill=(255, 255, 255, 18), outline=HOT + (170,), width=4)
        draw.rounded_rectangle((w * 0.30, h * 0.37, w * 0.70, h * 0.63), radius=60, fill=(255, 255, 255, 32), outline=(255, 255, 255, 95), width=3)
        draw.line((w * 0.22, h * 0.72, w * 0.88, h * 0.28), fill=HOT + (130,), width=6)

    draw.text((80, h - 220), title, font=font(74), fill=WHITE + (245,))
    draw.text((84, h - 126), subtitle, font=font(30), fill=(210, 210, 210, 210))
    img = Image.alpha_composite(img.convert("RGBA"), overlay)
    img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=115))
    img.convert("RGB").save(OUT / path, quality=92 if not png else None)


save_visual("hero.png", "WANG FEI", "VISUAL DESIGNER", "hero", size=(1400, 1750), png=True)
save_visual("avatar.jpg", "WANG FEI", "DIGITAL ART / BRAND / UI", "hero", size=(1000, 1250))
save_visual("glasses-cover.jpg", "GLASSES APP", "UI/UX DESIGN", "ui")
save_visual("c4d-cover.jpg", "PROJECTOR VISUAL", "3D PRODUCT DESIGN", "product")
save_visual("poster-cover.jpg", "POSTER DESIGN", "VISUAL DESIGN", "poster")
save_visual("brand-cover.jpg", "BRAND RENDER", "BRAND DESIGN", "product")

(ROOT / "public" / "resume-wang-fei.pdf").write_bytes(
    b"%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n"
    b"2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj\n"
    b"3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj\n"
    b"4 0 obj<</Length 77>>stream\nBT /F1 24 Tf 72 700 Td (WANG FEI - Visual Designer Resume Placeholder) Tj ET\nendstream endobj\n"
    b"5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF"
)
