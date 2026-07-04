from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import os

out = Path('assets/images/Heartfelt_Horizons_Cover.png')
out.parent.mkdir(parents=True, exist_ok=True)

w, h = 900, 1350
img = Image.new('RGB', (w, h), '#FFF8F2')
draw = ImageDraw.Draw(img)

for y in range(h):
    t = y / h
    r = int(245 + (36 * t))
    g = int(248 + (14 * t))
    b = int(242 + (20 * t))
    draw.line([(0, y), (w, y)], fill=(r, g, b))

for x, y, r, color in [
    (680, 240, 180, '#F2B6C4'),
    (230, 320, 150, '#E8C0E0'),
    (700, 990, 220, '#E8AFC7'),
]:
    draw.ellipse((x-r, y-r, x+r, y+r), fill=color)

for y in range(850, 950):
    alpha = (y - 850) / 100
    fill = (255 - int(20 * alpha), 243 - int(8 * alpha), 240 - int(5 * alpha))
    draw.line([(0, y), (w, y)], fill=fill)

points = [(0, 910), (120, 900), (220, 915), (360, 900), (520, 920), (680, 900), (820, 910), (900, 900)]
draw.line(points, fill='#D7A6B4', width=6)

sun = (650, 310)
draw.ellipse((sun[0]-90, sun[1]-90, sun[0]+90, sun[1]+90), fill='#FFD77A')
draw.ellipse((sun[0]-70, sun[1]-70, sun[0]+70, sun[1]+70), fill='#FFB347')

points2 = [(390, 690), (360, 630), (320, 590), (280, 600), (250, 650), (250, 720), (315, 780), (390, 840)]
points3 = [(390, 690), (420, 630), (460, 590), (500, 600), (530, 650), (530, 720), (465, 780), (390, 840)]
path = points2 + list(reversed(points3))
draw.polygon(path, fill='#A93D63')

font = None
for f in ['C:/Windows/Fonts/Georgia.ttf', 'C:/Windows/Fonts/Times New Roman.ttf', 'C:/Windows/Fonts/arial.ttf']:
    if os.path.exists(f):
        font = ImageFont.truetype(f, 58)
        break
if font is None:
    font = ImageFont.load_default()

text = 'Heartfelt Horizons'
text_w = draw.textbbox((0, 0), text, font=font)[2]
start_x = (w - text_w) // 2
draw.text((start_x, 1080), text, fill='#4A2D3A', font=font)

sub_font = ImageFont.load_default()
draw.text((280, 1160), 'A tender story of hope, healing, and love.', fill='#6A4A56', font=sub_font)
small_font = ImageFont.load_default()
draw.text((310, 1230), 'By Maame', fill='#8A5C6B', font=small_font)

img.save(out)
print(out)
