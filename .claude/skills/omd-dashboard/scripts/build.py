#!/usr/bin/env python3
"""Build one page of the OMD dashboard (Home or In-Depth Analysis) from the extracted data.

usage: build.py DATA.json OUT.html --page home|depth --version N --home-href URL --depth-href URL
                [--fragment] [--standalone CHART_UMD.js]

  --fragment     no <html> wrapper (use only for the MAIN page of a published Artifact, which adds its own skeleton)
  --standalone   inline Chart.js (dist/chart.umd.js) and drop the web-font link so the file works offline
Default output is a complete HTML document (doctype, charset, viewport, [hidden] reset). The Home page never loads
Chart.js (its KPI sparklines are plain SVG).
"""
import sys, os, re, json, argparse
ap = argparse.ArgumentParser()
ap.add_argument('data'); ap.add_argument('out')
ap.add_argument('--page', choices=['home', 'depth'], required=True)
ap.add_argument('--version', default='')
ap.add_argument('--home-href', required=True); ap.add_argument('--depth-href', required=True)
ap.add_argument('--fragment', action='store_true'); ap.add_argument('--standalone')
a = ap.parse_args()
t = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'template')
rd = lambda n: open(os.path.join(t, n), encoding='utf-8').read()
data = open(a.data, encoding='utf-8').read(); json.loads(data)
data = data.replace('</', '<\\/')
head = rd('head.html'); body = rd('body_home.html' if a.page == 'home' else 'body_depth.html'); js = rd('app.js')
assert '/*DATA*/' in js and "'__PAGE__'" in js
js = js.replace('/*DATA*/', data).replace("'__PAGE__'", "'%s'" % a.page)
cdn = re.search(r'<script src="https://cdnjs\.cloudflare\.com/ajax/libs/Chart\.js/[^"]+"></script>', head)
assert cdn, 'Chart.js CDN tag missing in head.html'
if a.page == 'home': head = head.replace(cdn.group(0), '')
elif a.standalone:
    chart = open(a.standalone, encoding='utf-8').read()
    if '</script' in chart.lower(): sys.exit('Chart.js file contains a closing script tag; cannot inline safely')
    head = head.replace(cdn.group(0), '<script>\n' + chart + '\n</script>')
if a.standalone: head = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>', '', head)
if a.page == 'depth': head = head.replace('<title>OMD Performance Dashboard · Created by AI-Cloud</title>', '<title>OMD In-Depth Analysis · Created by AI-Cloud</title>')
ver = ('v' + a.version.lstrip('vV')) if a.version else ''
body = (body.replace('__DASH_VERSION__', ver).replace('__HOME_HREF__', a.home_href).replace('__DEPTH_HREF__', a.depth_href)
        .replace('__NAV_HOME__', 'on' if a.page == 'home' else '').replace('__NAV_DEPTH__', 'on' if a.page == 'depth' else ''))
assert '__' not in re.sub(r'<script>.*', '', body, flags=re.S).replace('__DASH', ''), 'unreplaced placeholder in body'
doc = head + body + '<script>\n' + js + '\n</script>\n'
if not a.fragment:
    head = head.replace('<meta name="claude:viewport-fit-sides" content="cover">', '')
    reset = ('<style>:root{color-scheme:light;padding-block:env(safe-area-inset-top,0px) env(safe-area-inset-bottom,0px)}'
             'html{-webkit-text-size-adjust:100%}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>')
    doc = ('<!doctype html><html lang="en"><head><meta charset="utf-8">'
           '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + head + reset + '</head><body>'
           + body + '<script>\n' + js + '\n</script>\n</body></html>\n')
open(a.out, 'w', encoding='utf-8').write(doc)
print(f'built {a.out} ({len(doc)//1024} KB, page={a.page}{", fragment" if a.fragment else ""}{", standalone" if a.standalone else ""})')
