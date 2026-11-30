#!/usr/bin/env python3
"""Build the OMD dashboard as ONE HTML file (Home and In-Depth Analysis views in the same page).

usage: build.py DATA.json OUT.html --version N [--fragment] [--standalone CHART_UMD.js]

  --fragment     no <html> wrapper (only for the main page of a published Artifact, which adds its own skeleton)
  --standalone   inline Chart.js (dist/chart.umd.js) and drop the web-font link so the single file works offline
Default output is a complete HTML document (doctype, charset, viewport, [hidden] reset). The company logos
(template/assets/*.png) are embedded as data URIs, so the output is self-contained.
"""
import sys, os, re, json, base64, argparse
ap = argparse.ArgumentParser()
ap.add_argument('data'); ap.add_argument('out')
ap.add_argument('--version', default='')
ap.add_argument('--fragment', action='store_true'); ap.add_argument('--standalone')
a = ap.parse_args()
t = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'template')
rd = lambda n: open(os.path.join(t, n), encoding='utf-8').read()
uri = lambda n: 'data:image/png;base64,' + base64.b64encode(open(os.path.join(t, 'assets', n), 'rb').read()).decode()
data = open(a.data, encoding='utf-8').read(); json.loads(data)
data = data.replace('</', '<\\/')
head = rd('head.html'); body = rd('body.html'); js = rd('app.js')
assert '/*DATA*/' in js
js = js.replace('/*DATA*/', data)
cdn = re.search(r'<script src="https://cdnjs\.cloudflare\.com/ajax/libs/Chart\.js/[^"]+"></script>', head)
assert cdn, 'Chart.js CDN tag missing in head.html'
if a.standalone:
    chart = open(a.standalone, encoding='utf-8').read()
    if '</script' in chart.lower(): sys.exit('Chart.js file contains a closing script tag; cannot inline safely')
    head = head.replace(cdn.group(0), '<script>\n' + chart + '\n</script>')
    head = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>', '', head)
ver = ('v' + a.version.lstrip('vV')) if a.version else ''
body = body.replace('__DASH_VERSION__', ver).replace('__LOGO_TVONE__', uri('logo_tvone.png')).replace('__LOGO_OMD__', uri('logo_omd.png'))
assert '__LOGO' not in body and '__DASH' not in body, 'unreplaced placeholder'
if a.fragment:
    doc = head + body + '<script>\n' + js + '\n</script>\n'
else:
    head = head.replace('<meta name="claude:viewport-fit-sides" content="cover">', '')
    reset = ('<style>:root{color-scheme:light;padding-block:env(safe-area-inset-top,0px) env(safe-area-inset-bottom,0px)}'
             'html{-webkit-text-size-adjust:100%}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>')
    doc = ('<!doctype html><html lang="en"><head><meta charset="utf-8">'
           '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + head + reset + '</head><body>'
           + body + '<script>\n' + js + '\n</script>\n</body></html>\n')
open(a.out, 'w', encoding='utf-8').write(doc)
print(f'built {a.out} ({len(doc)//1024} KB{", fragment" if a.fragment else ""}{", standalone" if a.standalone else ""})')
