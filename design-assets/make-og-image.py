"""Draws the 1200 x 627 link preview image at public/og-image.png.

Run from the project root:  python3 design-assets/make-og-image.py
Reads the text from src/data/profile.js (role, chips, tagline) so the preview matches the site.
Needs Pillow and the Avenir Next system font (macOS).
"""
import json
import re
import subprocess
from PIL import Image, ImageDraw, ImageFont

FONT = '/System/Library/Fonts/Avenir Next.ttc'
W, H, S = 1200, 627, 2
WHITE, PANEL, INK, MUTED, BURGUNDY = '#FFFFFF', '#E1E3E6', '#1E2126', '#4B515A', '#7A1F3D'


def font(size, want):
    for i in range(12):
        try:
            f = ImageFont.truetype(FONT, size * S, index=i)
            if want.lower() in ' '.join(f.getname()).lower():
                return f
        except Exception:
            break
    return ImageFont.truetype(FONT, size * S, index=0)


# pull the live text out of profile.js
data = json.loads(subprocess.run(
    ['node', '-e', "import('./src/data/profile.js').then(m=>console.log(JSON.stringify(m.personal)))"],
    capture_output=True, text=True, check=True).stdout)
role, stack = data['role'].split(' · ')
chips = [c.strip() for c in stack.split(',')]
tagline = data['tagline']

img = Image.new('RGB', (W * S, H * S), WHITE)
d = ImageDraw.Draw(img)

# photo in a circle
D = 400
photo = Image.open('public/hero.png').convert('RGB').resize((D * S, D * S), Image.LANCZOS)
mask = Image.new('L', (D * S, D * S), 0)
ImageDraw.Draw(mask).ellipse([0, 0, D * S - 1, D * S - 1], fill=255)
img.paste(photo, (70 * S, 113 * S), mask)

# gray panel
px0, py0, px1, py1 = 520, 34, 1140, 594
d.rounded_rectangle([px0 * S, py0 * S, px1 * S, py1 * S], radius=60 * S, fill=PANEL)
x = 572
inner = px1 - 52 - x


def text(x, y, s, f, fill):
    d.text((x * S, y * S), s, font=f, fill=fill)


def width(s, f):
    return d.textlength(s, font=f) / S


text(x, 62, 'Ankush', font(54, 'Bold'), INK)
text(x, 114, 'Chaudhary', font(54, 'Bold'), BURGUNDY)
for dx in range(0, 135, 14):                      # dashed rule
    d.line([(x + dx) * S, 202 * S, (x + dx + 8) * S, 202 * S], fill=BURGUNDY, width=2 * S)
text(x, 222, role, font(28, 'Demi'), INK)

# chips (wrap to a second row if needed)
cf, cx, cy, ch = font(20, 'Demi'), x, 270, 40
for c in chips:
    cw = width(c, cf) + 28
    if cx + cw > x + inner:
        cx, cy = x, cy + ch + 10
    d.rounded_rectangle([cx * S, cy * S, (cx + cw) * S, (cy + ch) * S], radius=14 * S, fill=WHITE)
    text(cx + 14, cy + 7, c, cf, BURGUNDY)
    cx += cw + 10

# tagline, wrapped
tf, ty = font(24, 'Regular'), cy + ch + 24
line = ''
for word in tagline.split():
    trial = (line + ' ' + word).strip()
    if width(trial, tf) > inner and line:
        text(x, ty, line, tf, MUTED)
        ty, line = ty + 33, word
    else:
        line = trial
text(x, ty, line, tf, MUTED)
text(x, 546, 'ankush1699.github.io/portfolio', font(20, 'Regular'), MUTED)

img.resize((W, H), Image.LANCZOS).save('public/og-image.png', optimize=True)
print('wrote public/og-image.png; tagline ends at y =', ty + 33, '(URL line starts at 546)')
