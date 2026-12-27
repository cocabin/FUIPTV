"""Android launcher art from the webOS icon: mipmap ic_launcher (192 px, xxxhdpi) and the Android TV banner (320x180).
python tools/make_android_art.py   (needs Pillow; run tools/make_icons.py first)"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RES = os.path.join(ROOT, "android", "app", "src", "main", "res")
src = Image.open(os.path.join(ROOT, "app", "largeIcon.png")).convert("RGBA")

os.makedirs(os.path.join(RES, "mipmap-xxxhdpi"), exist_ok=True)
src.resize((192, 192), Image.LANCZOS).save(os.path.join(RES, "mipmap-xxxhdpi", "ic_launcher.png"))

W, H = 320 * 2, 180 * 2  # drawn at xhdpi size
banner = Image.new("RGBA", (W, H), (18, 7, 10, 255))
d = ImageDraw.Draw(banner)
for x in range(W):  # thin accent line at the bottom, --accent -> --accent2
    t = x / W
    d.line([(x, H - 10), (x, H)], fill=(int(0xA8 + (0xE8 - 0xA8) * t), int(0x2A + (0xB6 - 0x2A) * t), int(0x44 + (0x4C - 0x44) * t), 255))
icon = src.resize((170, 170), Image.LANCZOS)
banner.alpha_composite(icon, (44, (H - 170) // 2))
font = None
for name in ("segoeuib.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf"):
    try: font = ImageFont.truetype(name, 64); break
    except OSError: pass
d.text((240, H // 2), "FUİPTV", font=font, fill=(238, 241, 247, 255), anchor="lm")
os.makedirs(os.path.join(RES, "drawable-xhdpi"), exist_ok=True)
banner.save(os.path.join(RES, "drawable-xhdpi", "banner.png"))
print("android art written")
