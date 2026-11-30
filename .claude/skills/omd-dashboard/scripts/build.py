#!/usr/bin/env python3
"""usage: build.py DATA.json OUTPUT.html [VERSION_NUMBER]  - assembles template + data into one self-contained HTML page.
VERSION_NUMBER (for example 1) is shown as the v1 badge in the header; it must match the version in the file names."""
import sys, os, json
here = os.path.dirname(os.path.abspath(__file__)); t = os.path.join(here, '..', 'template')
data = open(sys.argv[1]).read()
json.loads(data)  # validate
data = data.replace('</', '<\\/')  # keep JSON safe inside <script>
js = open(os.path.join(t, 'app.js')).read()
assert '/*DATA*/' in js
html = open(os.path.join(t, 'head.html')).read() + open(os.path.join(t, 'body.html')).read() + '<script>\n' + js.replace('/*DATA*/', data) + '\n</script>\n'
ver = ('v' + sys.argv[3].lstrip('vV')) if len(sys.argv) > 3 else ''
html = html.replace('__DASH_VERSION__', ver)
open(sys.argv[2], 'w').write(html)
print(f'built {sys.argv[2]} ({len(html)//1024} KB)')
