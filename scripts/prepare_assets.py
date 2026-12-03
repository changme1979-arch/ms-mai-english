import os
import shutil
from PIL import Image, ImageDraw, ImageFilter

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "assets")
SRC_IMAGE = r"C:/Users/tanho/.gemini/antigravity/brain/dd83ca1a-b8b9-41f4-a173-5060602262d9/.user_uploaded/media_1794558830053_886a10fc.jpg"


def horizontal_interpolate_rect(img: Image.Image, x1: int, y1: int, x2: int, y2: int):
    """Smoothly fills a vertical strip/rectangle by interpolating row-by-row from left & right pixels."""
    px = img.load()
    w, h = img.size
    x1 = max(1, x1)
    x2 = min(w - 2, x2)
    y1 = max(0, y1)
    y2 = min(h, y2)
    span = max(1, x2 - x1)
    for y in range(y1, y2):
        # Average a few pixels outside left & right for smoothness
        l_samples = [px[max(0, x1 - k), y] for k in range(1, 6)]
        r_samples = [px[min(w - 1, x2 + k), y] for k in range(1, 6)]
        lr = sum(c[0] for c in l_samples) / len(l_samples)
        lg = sum(c[1] for c in l_samples) / len(l_samples)
        lb = sum(c[2] for c in l_samples) / len(l_samples)
        rr = sum(c[0] for c in r_samples) / len(r_samples)
        rg = sum(c[1] for c in r_samples) / len(r_samples)
        rb = sum(c[2] for c in r_samples) / len(r_samples)
        for x in range(x1, x2 + 1):
            t = (x - x1) / span
            # Smoothstep for organic cloud curve
            t = t * t * (3 - 2 * t)
            r = int(lr * (1 - t) + rr * t)
            g = int(lg * (1 - t) + rg * t)
            b = int(lb * (1 - t) + rb * t)
            px[x, y] = (r, g, b)


def prepare_assets():
    os.makedirs(ASSETS_DIR, exist_ok=True)
    if not os.path.exists(SRC_IMAGE):
        raise FileNotFoundError(f"Source image not found: {SRC_IMAGE}")

    shutil.copy2(SRC_IMAGE, os.path.join(ASSETS_DIR, "mockup-reference.jpg"))
    img = Image.open(SRC_IMAGE).convert("RGB")
    w, h = img.size  # 976 x 1024

    # 1. Crop exact thumbnail inside "Ngữ pháp Tiếng Anh Cơ bản" card (no header text!)
    thumb_box = (
        int(w * 252 / 976),
        int(h * 930 / 1024),
        int(w * 375 / 976),
        int(h * 985 / 1024),
    )
    thumb = img.crop(thumb_box)
    thumb.save(os.path.join(ASSETS_DIR, "course-grammar-thumb.jpg"), quality=95)

    # 2. Prepare clean Hero School Background
    # Crop from y=54 to y=665
    hero = img.crop((0, 54, w, 665)).copy()
    hw, hh = hero.size  # 976 x 611

    # Remove baked-in top-left text + red button ("Bắt đầu học ngay" is around y=195..255)
    sky_patch = hero.crop((545, 0, 590, 265)).resize((565, 265), Image.Resampling.BICUBIC)
    mask = Image.new("L", (565, 265), 0)
    draw = ImageDraw.Draw(mask)
    draw.rectangle((14, 0, 550, 248), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(14))
    hero.paste(sky_patch, (0, 0), mask)
    # Extra clean pass specifically over the old red pill button area
    horizontal_interpolate_rect(hero, 55, 198, 240, 255)

    # Smoothly interpolate across the center login box area (x: 342..638, y: 205..611)
    horizontal_interpolate_rect(hero, 342, 205, 638, hh)
    # Apply gentle gaussian blur ONLY inside the filled center strip to erase any horizontal banding
    center_strip = hero.crop((336, 200, 644, hh)).filter(ImageFilter.GaussianBlur(6))
    center_mask = Image.new("L", (644 - 336, hh - 200), 0)
    draw_m = ImageDraw.Draw(center_mask)
    draw_m.rectangle((10, 10, (644 - 336) - 10, (hh - 200)), fill=255)
    center_mask = center_mask.filter(ImageFilter.GaussianBlur(10))
    hero.paste(center_strip, (336, 200), center_mask)

    hero.save(os.path.join(ASSETS_DIR, "hero-school-bg.jpg"), quality=94)
    print("Refined assets saved.")


if __name__ == "__main__":
    prepare_assets()
