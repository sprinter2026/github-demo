#!/usr/bin/env python3
"""usage: make_standalone.py DASHBOARD.html CHART_UMD.js OUTPUT.html

Makes a single self-contained HTML file for sharing by email or drive: inlines Chart.js and removes the
Google Fonts link (system fonts are used instead), so it opens offline in any modern browser.
CHART_UMD.js is chart.js's dist/chart.umd.js (same version as the CDN tag in the page).
"""
import re, sys
src, chart_path, out = sys.argv[1:4]
h = open(src, encoding='utf-8').read()
chart = open(chart_path, encoding='utf-8').read()
if '</script' in chart.lower(): sys.exit('Chart.js file contains a closing script tag; cannot inline safely')
h, n = re.subn(r'<script src="https://cdnjs\.cloudflare\.com/ajax/libs/Chart\.js/[^"]+"></script>', lambda m: '<script>\n' + chart + '\n</script>', h, count=1)
if n != 1: sys.exit('CDN Chart.js tag not found in the dashboard HTML')
h = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>', '', h)
if not h.lstrip().lower().startswith('<meta charset'): h = '<meta charset="utf-8">\n' + h
assert 'cdnjs.cloudflare.com' not in h and 'fonts.googleapis.com' not in h
open(out, 'w', encoding='utf-8').write(h)
print(f'standalone {out} ({len(h)//1024} KB)')
