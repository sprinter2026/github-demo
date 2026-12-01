import sys, importlib, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen'))
import docgen
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')
os.makedirs(OUT, exist_ok=True)
DOCS = [('um', 'OMD_Dashboard_1_User_Manual'), ('ug', 'OMD_Dashboard_2_User_Guide'), ('td', 'OMD_Dashboard_3_Technical_Documentation'), ('mt', 'OMD_Dashboard_4_Calculation_Method_and_Reading_Charts')]
only = sys.argv[1:] 
for mod, base in DOCS:
    if only and mod not in only: continue
    try: m = importlib.import_module(mod)
    except ModuleNotFoundError: print('skip', mod); continue
    for lang in ('en', 'id'):
        d = docgen.Builder(lang, m.TITLE, m.SUB, mod); m.build(d)
        path = os.path.join(OUT, f"{base}_{'ENG' if lang=='en' else 'IND'}_v7.docx"); d.render(path); print('built', os.path.basename(path), os.path.getsize(path)//1024, 'KB')
