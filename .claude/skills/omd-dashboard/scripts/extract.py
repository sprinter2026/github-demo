#!/usr/bin/env python3
"""Extract the OMD performance workbook into clean JSON for the dashboard.

usage: python3 -I extract.py INPUT.xlsx OUTPUT.json [--source-name NAME] [--source-modified ISO]

Header-driven (finds columns by their labels, not by fixed cell addresses) so that
new months, inserted rows and shifted blocks do not break it. Exits non-zero with a
clear message when a required sheet or column label is missing. Prints a JSON
summary (latest months, schema notes, warnings) to stdout.
"""
import sys, re, json, datetime, argparse
import openpyxl

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--source-name', default=''); ap.add_argument('--source-modified', default='')
args = ap.parse_args()

warnings, notes = [], []
def die(msg):
    print(json.dumps({'ok': False, 'error': msg})); sys.exit(2)

def norm(v):
    return re.sub(r'\s+', '', str(v)).lower() if v is not None else ''

def num(v, where=''):
    if v is None or v == '': return None
    if isinstance(v, bool): return None
    if isinstance(v, (int, float)): return float(v)
    if isinstance(v, datetime.time): return float(v.hour*3600 + v.minute*60 + v.second)
    s = str(v).strip()
    if re.fullmatch(r'\d{1,3}(\.\d{3})+', s):
        notes.append(f"{where}: text value '{s}' converted to {s.replace('.', '')}")
        return float(s.replace('.', ''))
    try: return float(s.replace(',', ''))
    except ValueError: return None

def mkey(v):
    if isinstance(v, (datetime.datetime, datetime.date)): return f"{v.year:04d}-{v.month:02d}"
    if isinstance(v, (int, float)) and len(str(int(v))) == 6: s = str(int(v)); return f"{s[:4]}-{s[4:]}"
    if isinstance(v, str):
        m = re.fullmatch(r'\s*(\d{4})[-/](\d{1,2})(?:[-/]\d{1,2})?(?:[ T].*)?\s*', v)
        if m: return f"{int(m.group(1)):04d}-{int(m.group(2)):02d}"
    return None

wb = openpyxl.load_workbook(args.src, data_only=True)
def sheet(*needles, required=True):
    for n in wb.sheetnames:
        if all(x in norm(n) for x in needles): return wb[n]
    if required: die(f"Required sheet not found (looking for {needles}); sheets present: {wb.sheetnames}")
    return None

def colmap(row_cells, table, sheetname, required):
    """row_cells: list of header values. table: {normalised label(s): field}."""
    out = {}
    for ci, v in enumerate(row_cells):
        f = table.get(norm(v))
        if f and f not in out: out[f] = ci
    missing = [f for f in required if f not in out]
    if missing: die(f"Sheet '{sheetname}': column(s) not found by label: {missing}. Header seen: {[str(c) for c in row_cells if c is not None]}")
    return out

out = {}
# ---------------- YouTube ----------------
ws = sheet('youtube', 'lmk')
rows = list(ws.iter_rows(values_only=True))
hdr = None
for i, r in enumerate(rows[:6]):
    if any(norm(c) == 'ctr' for c in r): hdr = i; break
if hdr is None: die("YouTube sheet: header row (with 'CTR') not found")
YT = {'all(beforetax)': 'rev', 'all(aftertax)': 'revAT', 'totalvideopublished': 'vid', 'impression': 'imp', 'views': 'views',
      'views/video': 'vpv', 'ctr': 'ctr', 'avg.viewsduration': 'dur', 'wacthtime(hours)': 'watch', 'watchtime(hours)': 'watch',
      'views(monetise)': 'monViews', '%monet': 'pMon', 'cpm': 'cpm', 'adimpression': 'adImp', 'rasioad/views': 'adRatio',
      'subsgain': 'subs', 'likes': 'likes', 'dislikes': 'dislikes', 'shares': 'shares', 'comments': 'comments',
      'allaction': 'actions', 'er(%)': 'er'}
cm = colmap(rows[hdr], YT, ws.title, ['rev', 'revAT', 'vid', 'imp', 'views', 'ctr', 'dur', 'watch', 'monViews', 'pMon', 'cpm'])
yt = []
for r in rows[hdr+1:]:
    k = mkey(r[0]) if not isinstance(r[0], str) else None
    if not k: continue
    d = {'m': k}
    for f, ci in cm.items(): d[f] = num(r[ci], f"YouTube {k} {f}")
    yt.append(d)
out['yt'] = yt

# ---------------- Website ----------------
ws = sheet('website')
rows = list(ws.iter_rows(values_only=True))
hdr = next((i for i, r in enumerate(rows[:6]) if any(norm(c) == 'pageviews' for c in r)), None)
if hdr is None: die("Website sheet: header row (with 'Pageviews') not found")
WEB = {'revenueprogrammatic': 'rev', 'revenueprog': 'rev', 'articlepublish': 'art', 'pageviews': 'pv', 'revenue/pv': 'rpv', 'totalusers': 'users',
       'sessions': 'sess', 'engagedsessions': 'eng', 'avg.sessdur': 'dur', 'bouncerate': 'bounce'}
CH = ['news', 'bola', 'sport', 'daerah', 'lifestyle', 'ekonomi', 'religi', 'wp', 'video', 'livestream', 'comments', 'others']
for c in CH: WEB[c] = 'ch_' + c
cm = colmap(rows[hdr], WEB, ws.title, ['rev', 'art', 'pv', 'users', 'sess', 'eng', 'dur', 'bounce'])
web = []
for r in rows[hdr+1:]:
    k = mkey(r[0]) if not isinstance(r[0], str) else None
    if not k: continue
    d = {'m': k}
    for f, ci in cm.items(): d[f] = num(r[ci], f"Website {k} {f}")
    web.append(d)
out['web'] = web

# ---------------- Socmed ----------------
ws = sheet('socmed')
grid = [list(r) for r in ws.iter_rows(values_only=True)]
def cell(r, c): return grid[r][c] if r < len(grid) and c < len(grid[r]) else None
SM = {'monthly': 'm', 'month': 'm', 'impression': 'imp', 'impressions': 'imp', 'views': 'imp', 'engagement': 'eng', 'totalposting': 'posts',
      'totalpost': 'posts', 'followers': 'fol', 'reach': 'reach'}
def read_block(title_r, c0, c1, month_col, where):
    """header row is title_r+1; reads labelled columns in [c0,c1)."""
    labels = {}
    for c in range(c0, c1):
        f = SM.get(norm(cell(title_r+1, c)))
        if f and f != 'm' and f not in labels: labels[f] = c
    if 'imp' not in labels or 'eng' not in labels: die(f"Socmed block '{where}': Impression/Engagement columns not found by label")
    res = []; r = title_r + 2
    while r < len(grid):
        k = mkey(cell(r, month_col))
        if not k: break
        d = {'m': k}
        for f, c in labels.items(): d[f] = num(cell(r, c), f"Socmed {where} {k} {f}")
        if isinstance(cell(r, month_col), (datetime.datetime, datetime.date)) and cell(r, month_col).day != 1:
            notes.append(f"Socmed: date {cell(r, month_col).date()} normalised to {k}")
        res.append(d); r += 1
    return res
PLAT = [('twitter', 'x'), ('instagram', 'ig'), ('tiktok', 'tt'), ('facebook', 'fb')]
FMT = [('carousel', 'igc'), ('gambar', 'igi'), ('image', 'igi'), ('reel', 'igr')]
found = {}
titles = []
for r in range(len(grid)):
    for c in range(len(grid[r])):
        v = grid[r][c]
        if isinstance(v, str) and v.strip():
            t = v.strip().lower()
            for pre, key in PLAT:
                if t.startswith(pre) and key not in found and norm(cell(r+1, c)) in ('monthly', 'month'): titles.append((r, c, key, False)); found[key] = 1
            for pre, key in FMT:
                if t.startswith(pre) and 'ig' in t and key not in found: titles.append((r, c, key, True)); found[key] = 1
missing = [k for _, k in PLAT if k not in found]
if missing: die(f"Socmed: platform block(s) not found: {missing}. Expected titles like 'Twitter','Instagram','Tiktok','Facebook'.")
for key in ('igc', 'igi', 'igr'):
    if key not in found: warnings.append(f"Socmed: Instagram format block '{key}' not found; its charts will be empty")
for (r, c, key, is_fmt) in titles:
    if not is_fmt:
        c1 = c
        while cell(r+1, c1) not in (None, ''): c1 += 1
        out[key] = read_block(r, c, c1, c, key)
    else:
        # month column: nearest 'Month' label to the left in the header row; columns run until next title / blank
        mc = next((cc for cc in range(c, -1, -1) if norm(cell(r+1, cc)) in ('month', 'monthly')), None)
        if mc is None: die(f"Socmed format block '{key}': Month column not found")
        c1 = c + 1
        while cell(r+1, c1) not in (None, '') and not (isinstance(cell(r, c1), str) and cell(r, c1).strip()): c1 += 1
        out[key] = read_block(r, c, c1, mc, key)
# TikTok leading zero rows = account not launched yet
tt = out['tt']; first = next((i for i, d in enumerate(tt) if (d.get('imp') or 0) > 0), 0)
for d in tt[:first]:
    for f in ('imp', 'posts', 'eng', 'fol', 'reach'):
        if f in d: d[f] = None
if first: notes.append(f"TikTok: {first} leading months hold zeros before the account launched; treated as no data")

# ---------------- optional sheets ----------------
fta = {}
ws = sheet('fta&non', required=False)
if ws is not None and 'breakdown' not in norm(ws.title):
    for r in ws.iter_rows(min_row=3, values_only=True):
        k = mkey(r[0]) if not isinstance(r[0], str) else None
        if not k or r[1] is None: continue
        f = lambda i: num(r[i])
        fta[k] = dict(m=k, tVid=f(1), tViews=f(2), tRev=f(8), fVid=f(9), fViews=f(10), fPmon=f(12), fRev=f(16), nVid=f(17), nViews=f(18), nPmon=f(20), nRev=f(24))
ws = sheet('breakdown', required=False)
if ws is not None:
    for r in ws.iter_rows(min_row=3, values_only=True):
        k = mkey(r[0]) if not isinstance(r[0], str) else None
        if not k or r[1] is None or k in fta: continue
        f = lambda i: num(r[i])
        fta[k] = dict(m=k, tVid=f(1), tViews=f(2), tRev=f(4), fVid=f(5), fViews=f(6), fPmon=None, fRev=f(8), nVid=f(9), nViews=f(10), nPmon=None, nRev=f(12))
out['fta'] = sorted(fta.values(), key=lambda x: x['m'])
has_targets = sheet('summary', required=False) is not None
if not out['fta']: warnings.append("No FTA/Non-FTA sheet in the workbook: the two FTA vs Non-FTA YouTube charts are hidden")
if not has_targets: warnings.append("No SUMMARY (targets) sheet in the workbook: the target tracker is hidden")

# ---------------- sanity ----------------
for key in ('yt', 'web', 'x', 'ig', 'tt', 'fb'):
    rows_ = out[key]
    if not rows_: die(f"No data rows extracted for '{key}'")
    ks = [d['m'] for d in rows_]
    if len(set(ks)) != len(ks): warnings.append(f"{key}: duplicate month keys")
    ks_sorted = sorted(ks)
    def idx(k): y, m = k.split('-'); return int(y)*12 + int(m)
    gaps = [(a, b) for a, b in zip(ks_sorted, ks_sorted[1:]) if idx(b) - idx(a) != 1]
    if gaps: warnings.append(f"{key}: missing month(s) between {gaps[:3]}")
out['_notes'] = sorted(set(notes))
meta = {'source': args.source_name, 'sourceModified': args.source_modified,
        'extractedAt': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'sheets': wb.sheetnames,
        'hasFta': bool(out['fta']), 'hasTargets': has_targets}
out['_meta'] = meta
json.dump(out, open(args.out, 'w'), separators=(',', ':'))

def lastrow(k):
    d = [x for x in out[k] if any(isinstance(v, float) for kk, v in x.items() if kk != 'm')]
    return d[-1] if d else None
def mom(k, f):
    d = [x for x in out[k] if isinstance(x.get(f), float)]
    return round(d[-1][f] / d[-2][f] - 1, 4) if len(d) > 1 and d[-2][f] else None
summary = {'ok': True, 'sheets': wb.sheetnames, 'latestMonth': {k: (lastrow(k) or {}).get('m') for k in ('yt', 'web', 'x', 'ig', 'tt', 'fb', 'igr', 'fta') if k in out},
           'rows': {k: len(v) for k, v in out.items() if isinstance(v, list)},
           'latestMoM': {'yt_rev': mom('yt', 'rev'), 'yt_views': mom('yt', 'views'), 'yt_vid': mom('yt', 'vid'), 'web_rev': mom('web', 'rev'), 'web_pv': mom('web', 'pv'), 'web_art': mom('web', 'art')},
           'warnings': warnings, 'cleaning': out['_notes']}
print(json.dumps(summary, indent=1))
