"""Draw numbered red markers on captured shots. usage: draw.py <annot_dir> <out_dir>"""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont
A, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)

RED = (225, 29, 72)
for F in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf'):
    if os.path.exists(F): FONT = ImageFont.truetype(F, 30); break
else: FONT = ImageFont.load_default()
# marker -> (shot name): list of (box index, number). badge: 'tl' top-left, 'r' right-centre, 'l' left-centre
PLAN = {
 'home':      dict(marks=[(0,1),(2,2),(3,3),(4,4),(5,5),(6,6),(7,7),(8,8)], badge={4:'tl',5:'tl',7:'r',8:'tl'}, crop=1250),
 'nav':       dict(marks=[(0,1),(1,2),(2,3)]),
 'filters':   dict(marks=[(0,1),(1,2),(2,3),(3,4),(4,5),(5,6),(6,7)], badge={0:'r',1:'r',2:'r',3:'l',4:'r',5:'tl',6:'tl'}),
 'headlines': dict(marks=[(0,1),(1,2),(2,3),(3,4)], badge={0:'tl',1:'r',2:'r',3:'r'}),
 'kpi':       dict(marks=[(0,1),(1,2),(2,3),(3,4),(4,5),(5,6),(6,7),(7,8)], badge={0:'r',1:'l',2:'l',3:'l',4:'l',5:'l',6:'l',7:'l'}, up=2, M=60, pad=3, lw=4, outl=True),
 'zoom':      dict(marks=[(0,1),(1,2),(2,3),(3,4),(4,5)], badge={i:'tl' for i in range(5)}),
 'depth_top': dict(marks=[(0,1),(1,2),(2,3),(3,4)], badge={}, crop=1050),
 'table':     dict(marks=[(0,1),(1,2),(2,3),(3,4),(4,5)], badge={0:'tl',1:'tl',2:'tl',3:'tl',4:'r'}),
}
for c in ('dual','stacked','area','share100','log','net'):
    PLAN['card_'+c] = dict(marks=[(0,1),(1,2),(2,3),(3,4),(4,5)], badge={0:'tl',1:'tl',2:'r',3:'r',4:'r'})
for lang in ('en', 'id'):
    B = json.load(open(f'{A}/boxes_{lang}.json'))
    for name, plan in PLAN.items():
        raw = Image.open(f'{A}/raw_{lang}_{name}.png').convert('RGB')
        up = plan.get('up', 1); S = 1.5*up; M = plan.get('M', 26); pad = plan.get('pad', 7); lw = plan.get('lw', 5)
        if up != 1: raw = raw.resize((raw.width*up, raw.height*up), Image.LANCZOS)
        im = Image.new('RGB', (raw.width + 2*M, raw.height + 2*M), 'white'); im.paste(raw, (M, M))
        d = ImageDraw.Draw(im)
        for bi, num in plan['marks']:
            b = B[name]['m'][bi]
            if b is None: print('MISSING', lang, name, bi); continue
            x, y, w, h = b['x']*S+M, b['y']*S+M, b['w']*S, b['h']*S
            d.rounded_rectangle([x-pad, y-pad, x+w+pad, y+h+pad], radius=22, outline=RED, width=lw)
            mode = plan.get('badge', {}).get(bi, 'tl'); r = 21
            if mode == 'r': cx, cy = x+w+pad+2, y+h/2
            elif mode == 'l': cx, cy = (M/2 if plan.get('outl') else x-pad-2), y+h/2
            else: cx, cy = x-pad, y-pad
            d.ellipse([cx-r, cy-r, cx+r, cy+r], fill=RED, outline='white', width=3)
            tw = d.textlength(str(num), font=FONT); d.text((cx-tw/2, cy-18), str(num), fill='white', font=FONT)
        if plan.get('crop'): im = im.crop((0, 0, im.width, int(plan['crop']*S)+2*M))
        im.save(f'{OUT}/{lang}_{name}.png', optimize=True)
