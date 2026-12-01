from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math

W, H = 1200, 630
out = Path("public/images/og-default.png")
out.parent.mkdir(parents=True, exist_ok=True)

img = Image.new("RGB", (W, H), "#0b1525")
draw = ImageDraw.Draw(img, "RGBA")

# Vertical gradient
for y in range(H):
    t = y / H
    r = int(11 + 10 * t)
    g = int(21 + 19 * t)
    b = int(37 + 29 * t)
    draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

# Grid
for x in range(0, W, 48):
    draw.line([(x, 0), (x, H)], fill=(148, 163, 184, 18), width=1)
for y in range(0, H, 48):
    draw.line([(0, y), (W, y)], fill=(148, 163, 184, 18), width=1)

# Radial glow
for radius in range(360, 0, -12):
    alpha = int(1.2 * (360 - radius) / 360 * 22)
    draw.ellipse([(880 - radius, 100 - radius), (880 + radius, 100 + radius)], fill=(56, 189, 248, alpha))

font_cn = "C:/Windows/Fonts/msyh.ttc"
font_cn_bold = "C:/Windows/Fonts/msyhbd.ttc"
font_mono = "C:/Windows/Fonts/consola.ttf"
if not Path(font_cn).exists():
    font_cn = "C:/Windows/Fonts/simhei.ttf"
if not Path(font_cn_bold).exists():
    font_cn_bold = font_cn

f_kicker = ImageFont.truetype(font_mono, 19)
f_title = ImageFont.truetype(font_cn_bold, 92)
f_sub = ImageFont.truetype(font_cn, 30)
f_body = ImageFont.truetype(font_cn, 23)
f_stat = ImageFont.truetype(font_mono, 27)
f_small = ImageFont.truetype(font_mono, 17)

# Brand avatar
cx, cy, radius = 1005, 235, 125
draw.ellipse([cx - radius - 24, cy - radius - 24, cx + radius + 24, cy + radius + 24], outline=(56, 189, 248, 45), width=1)
draw.ellipse([cx - radius - 12, cy - radius - 12, cx + radius + 12, cy + radius + 12], outline=(56, 189, 248, 90), width=1)
avatar = Image.open("public/images/avatar.webp").convert("RGB").resize((radius * 2, radius * 2), Image.LANCZOS)
avatar_mask = Image.new("L", (radius * 2, radius * 2), 0)
ImageDraw.Draw(avatar_mask).ellipse([0, 0, radius * 2 - 1, radius * 2 - 1], fill=255)
img.paste(avatar, (cx - radius, cy - radius), avatar_mask)
draw.ellipse([cx - radius, cy - radius, cx + radius, cy + radius], outline=(56, 189, 248, 220), width=4)

# Text
draw.text((72, 74), "CLASH CONNECT INTELLIGENCE  /  2026", font=f_kicker, fill=(125, 211, 252))
draw.text((68, 150), "机场 Clash", font=f_title, fill=(248, 250, 252))
draw.text((72, 272), "找到适合你的机场，掌握每一次连接。", font=f_sub, fill=(195, 214, 232))
draw.text((72, 330), "机场推荐 · Clash 客户端 · 品牌数据 · 套餐决策", font=f_body, fill=(126, 151, 176))

stats = [("32", "品牌档案"), ("24", "客户端"), ("123", "当前套餐"), ("80", "测速记录")]
x = 72
for value, label in stats:
    draw.rounded_rectangle([x, 408, x + 246, 512], radius=12, fill=(16, 32, 53, 230), outline=(43, 72, 102, 255), width=1)
    draw.text((x + 18, 424), value, font=f_stat, fill=(248, 250, 252))
    draw.text((x + 18, 468), label, font=ImageFont.truetype(font_cn, 18), fill=(126, 151, 176))
    x += 258

draw.text((72, 560), "jichangclash.my", font=f_kicker, fill=(56, 189, 248))
draw.text((1110, 560), "DATA / CLIENTS / DECISIONS", font=f_small, fill=(95, 122, 150), anchor="ra")

# Watermark
draw.text((W - 52, H - 44), "机场 CLASH", font=ImageFont.truetype(font_cn, 16), fill=(255, 255, 255, 28), anchor="ra")

img.save(out, "PNG", optimize=True)
print(f"Wrote {out} ({out.stat().st_size} bytes)")
