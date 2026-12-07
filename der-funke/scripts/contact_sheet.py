"""1 fps contact sheet from a rendered video: one tile per second, labelled with time and frame."""
import subprocess, sys, tempfile, glob, os
from PIL import Image, ImageDraw
src = sys.argv[1] if len(sys.argv) > 1 else 'out/draft_half.mp4'
dst = sys.argv[2] if len(sys.argv) > 2 else 'out/contact_sheet.jpg'
tmp = tempfile.mkdtemp()
# sample the middle of each second
subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', 'select=eq(mod(n\\,30)\\,15),scale=180:320', '-vsync', 'vfr', f'{tmp}/s%04d.png'], check=True)
fs = sorted(glob.glob(f'{tmp}/s*.png'))
cols = 12
w, h, lab = 180, 320, 22
rows = (len(fs) + cols - 1) // cols
sheet = Image.new('RGB', (cols * w, rows * (h + lab)), (7, 8, 10))
d = ImageDraw.Draw(sheet)
for i, p in enumerate(fs):
    x, y = (i % cols) * w, (i // cols) * (h + lab)
    sheet.paste(Image.open(p).convert('RGB'), (x, y + lab))
    d.text((x + 6, y + 5), f'{i:3d}.5 s  f{i*30+15}', fill=(230, 230, 230))
sheet.save(dst, quality=86)
print(dst, len(fs), 'tiles')
