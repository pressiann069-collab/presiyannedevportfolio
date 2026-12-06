import sys, glob, subprocess, os
from PIL import Image
pdf, out = sys.argv[1], sys.argv[2]
tmp = '/tmp/claude-0/s/701263322475/scratchpad/sheet-tmp'
os.makedirs(tmp, exist_ok=True)
for f in glob.glob(tmp + '/*'): os.remove(f)
subprocess.run(['pdftoppm', '-r', '30', '-png', pdf, tmp + '/p'], check=True)
fs = sorted(glob.glob(tmp + '/p-*.png')); ims = [Image.open(f) for f in fs]
w, h = ims[0].size; cols = 6; rows = (len(ims) + cols - 1) // cols
o = Image.new('RGB', (w * cols, h * rows), 'gray')
for i, im in enumerate(ims): o.paste(im, ((i % cols) * w, (i // cols) * h))
o.save(out); print(len(ims), 'pages')
