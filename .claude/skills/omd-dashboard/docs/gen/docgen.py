# Document builder: cover with logos, legal notice, contents, numbered headings, tables, images, callouts, header/footer.
import os, datetime
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDIGO = RGBColor(0x4F, 0x46, 0xE5); INK = RGBColor(0x14, 0x21, 0x2B); MUTED = RGBColor(0x56, 0x65, 0x74)
COPY = "Copyright © 2026 Awan Karnadjaya-MKN"
LEGAL = {
 'en': ("Copyright and Legal Notice", [
  ("Copyright © 2026 Awan Karnadjaya-MKN. All rights reserved.", True),
  ("This document, the OMD Monthly Performance Dashboard and its related software, source code, design, layout, text, graphics, calculation methods, templates and documentation (together, the “Work”) are protected by copyright and other intellectual property laws.", False),
  ("Prohibited use. No part of the Work may be copied, reproduced, photographed, scanned, translated, adapted, modified, stored in a retrieval system, transmitted, distributed, published, sold, licensed, sub-licensed or otherwise made available to third parties, in any form or by any means, electronic or mechanical, and the Work may not be reverse engineered, decompiled or used to create derivative works, without the prior written permission of the copyright holder. Permitted use is limited to internal reading and viewing by the authorised recipient, for the purpose for which the Work was provided.", False),
  ("Confidentiality. The dashboard and this documentation may refer to non-public business and performance data. Recipients must keep them confidential, must not disclose them to unauthorised persons, and must delete them on request of the copyright holder.", False),
  ("Trademarks. tvOne, OMD, PT. One Media Digital and all other names and logos mentioned are trademarks or brand names of their respective owners. They are shown for identification only and do not imply ownership, sponsorship or endorsement by the copyright holder or by those owners.", False),
  ("Disclaimer. The Work is provided “as is”, without warranty of any kind. Figures are calculated from the source workbook supplied by the data owner. Targets, recommendations and insights are planning aids based on simple arithmetic; they are not forecasts, guarantees, or financial, legal or investment advice. The copyright holder is not liable for decisions taken on the basis of the Work.", False),
  ("Enforcement. Unauthorised use may result in civil and/or criminal action under the applicable law. This notice is a general statement and is not legal advice; seek professional legal advice for your specific situation.", False)]),
 'id': ("Hak Cipta dan Pemberitahuan Hukum", [
  ("Hak Cipta © 2026 Awan Karnadjaya-MKN. Seluruh hak dilindungi.", True),
  ("Dokumen ini, OMD Monthly Performance Dashboard beserta perangkat lunak, kode sumber, desain, tata letak, teks, grafik, metode perhitungan, templat, dan dokumentasi terkait (secara bersama-sama disebut “Karya”) dilindungi oleh hak cipta dan hukum kekayaan intelektual lainnya.", False),
  ("Penggunaan yang dilarang. Tidak ada bagian dari Karya yang boleh disalin, digandakan, difoto, dipindai, diterjemahkan, diadaptasi, diubah, disimpan dalam sistem penyimpanan data, ditransmisikan, disebarluaskan, diterbitkan, dijual, dilisensikan, disublisensikan, atau disediakan kepada pihak ketiga dengan cara apa pun, baik elektronik maupun mekanik. Karya juga tidak boleh direkayasa balik (reverse engineering), didekompilasi, atau digunakan untuk membuat karya turunan tanpa izin tertulis terlebih dahulu dari pemegang hak cipta. Penggunaan yang diizinkan terbatas pada membaca dan melihat secara internal oleh penerima yang berwenang, sesuai tujuan Karya ini diberikan.", False),
  ("Kerahasiaan. Dasbor dan dokumentasi ini dapat memuat data bisnis dan kinerja yang tidak dipublikasikan. Penerima wajib menjaga kerahasiaannya, tidak mengungkapkannya kepada pihak yang tidak berwenang, dan menghapusnya atas permintaan pemegang hak cipta.", False),
  ("Merek dagang. tvOne, OMD, PT. One Media Digital, serta semua nama dan logo lain yang disebutkan adalah merek dagang atau nama merek milik pemiliknya masing-masing. Semuanya ditampilkan hanya untuk identifikasi dan tidak berarti kepemilikan, sponsor, atau dukungan dari pemegang hak cipta maupun dari para pemilik tersebut.", False),
  ("Sanggahan. Karya disediakan “apa adanya” tanpa jaminan dalam bentuk apa pun. Angka dihitung dari workbook sumber yang diberikan oleh pemilik data. Target, rekomendasi, dan wawasan adalah alat bantu perencanaan berdasarkan aritmetika sederhana; semuanya bukan prakiraan, jaminan, ataupun nasihat keuangan, hukum, atau investasi. Pemegang hak cipta tidak bertanggung jawab atas keputusan yang diambil berdasarkan Karya ini.", False),
  ("Penegakan. Penggunaan tanpa izin dapat dikenakan tindakan perdata dan/atau pidana sesuai peraturan perundang-undangan yang berlaku, termasuk Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta. Pemberitahuan ini bersifat umum dan bukan nasihat hukum; untuk kondisi spesifik Anda, mintalah nasihat dari penasihat hukum profesional.", False)]),
}
UI = {'en': dict(contents="Table of Contents", dashver="Dashboard version", docver="Document version", date="Date", lang="Language", owner="Copyright holder", langname="English (ENG)", page="Page", of="of", tip="Tip", note="Note", warn="Important", prepared="Created with AI-Cloud", datestr="1 December 2026"),
      'id': dict(contents="Daftar Isi", dashver="Versi dasbor", docver="Versi dokumen", date="Tanggal", lang="Bahasa", owner="Pemegang hak cipta", langname="Bahasa Indonesia (IND)", page="Halaman", of="dari", tip="Tips", note="Catatan", warn="Penting", prepared="Dibuat dengan AI-Cloud", datestr="1 Desember 2026")}

def shade(cell, hexfill):
    tcPr = cell._tc.get_or_add_tcPr(); sh = OxmlElement('w:shd'); sh.set(qn('w:val'), 'clear'); sh.set(qn('w:color'), 'auto'); sh.set(qn('w:fill'), hexfill); tcPr.append(sh)
def borders(table, color="D9E0E8", sz=4):
    tbl = table._tbl; tblPr = tbl.tblPr; b = OxmlElement('w:tblBorders')
    for e in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        x = OxmlElement(f'w:{e}'); x.set(qn('w:val'), 'single'); x.set(qn('w:sz'), str(sz)); x.set(qn('w:space'), '0'); x.set(qn('w:color'), color); b.append(x)
    tblPr.append(b)
def cell_margins(table, top=60, bottom=60, left=100, right=100):
    tblPr = table._tbl.tblPr; m = OxmlElement('w:tblCellMar')
    for k, v in (('top', top), ('left', left), ('bottom', bottom), ('right', right)):
        x = OxmlElement(f'w:{k}'); x.set(qn('w:w'), str(v)); x.set(qn('w:type'), 'dxa'); m.append(x)
    tblPr.append(m)
def field(run, instr):
    for t, txt in (('begin', None), (None, instr), ('end', None)):
        if t:
            e = OxmlElement('w:fldChar'); e.set(qn('w:fldCharType'), t); run._r.append(e)
        else:
            e = OxmlElement('w:instrText'); e.set(qn('xml:space'), 'preserve'); e.text = txt; run._r.append(e)
def repeat_header(row):
    trPr = row._tr.get_or_add_trPr(); e = OxmlElement('w:tblHeader'); e.set(qn('w:val'), 'true'); trPr.append(e)
def no_split(row):
    trPr = row._tr.get_or_add_trPr(); e = OxmlElement('w:cantSplit'); e.set(qn('w:val'), 'true'); trPr.append(e)

class Builder:
    def __init__(self, lang, title, subtitle, ref):
        self.lang = lang; self.title = title; self.subtitle = subtitle; self.ref = ref; self.blocks = []
    def t(self, x): return x[0] if self.lang == 'en' and isinstance(x, tuple) else (x[1] if isinstance(x, tuple) else x)
    # ---- content API (pairs are (en, id)) ----
    def h1(self, x): self.blocks.append(('h1', x))
    def h2(self, x): self.blocks.append(('h2', x))
    def h3(self, x): self.blocks.append(('h3', x))
    def p(self, x, bold_lead=None): self.blocks.append(('p', x))
    def bullets(self, items): self.blocks.append(('bul', items))
    def numbered(self, items): self.blocks.append(('num', items))
    def table(self, header, rows, widths=None, small=False): self.blocks.append(('tbl', header, rows, widths, small))
    def img(self, name, width_cm, caption=None): self.blocks.append(('img', name, width_cm, caption))
    def ann(self, name, width_cm, caption):
        from common import ANN
        self.blocks.append(('img', 'annot/out/%s_' % self.lang + name + '.png', width_cm, caption))
        hdr = [("No.", "No."), ("Part", "Bagian"), ("What it shows / does", "Fungsinya")]
        rows = [((str(i+1), str(i+1)), pt, ds) for i, (pt, ds) in enumerate(ANN[name])]
        self.blocks.append(('tbl', hdr, rows, [1.2, 4.3, 11.5], True))
    def callout(self, kind, x): self.blocks.append(('call', kind, x))
    def pagebreak(self): self.blocks.append(('pb',))
    # ---- rendering ----
    def render(self, path):
        L = self.lang; U = UI[L]; doc = Document(); self.doc = doc
        sec = doc.sections[0]; sec.page_width = Cm(21); sec.page_height = Cm(29.7)
        sec.left_margin = sec.right_margin = Cm(2.0); sec.top_margin = Cm(2.2); sec.bottom_margin = Cm(2.0)
        st = doc.styles['Normal']; st.font.name = 'Arial'; st.font.size = Pt(10.5); st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial')
        st.paragraph_format.space_after = Pt(6); st.paragraph_format.line_spacing = 1.25
        for name, size, color, before, after in (('Heading 1', 18, INDIGO, 18, 8), ('Heading 2', 14, INK, 14, 6), ('Heading 3', 11.5, INDIGO, 10, 4)):
            h = doc.styles[name]; h.font.name = 'Arial'; h.font.size = Pt(size); h.font.bold = True; h.font.color.rgb = color
            h.element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial'); h.element.rPr.rFonts.set(qn('w:ascii'), 'Arial'); h.element.rPr.rFonts.set(qn('w:hAnsi'), 'Arial')
            h.paragraph_format.space_before = Pt(before); h.paragraph_format.space_after = Pt(after); h.paragraph_format.keep_with_next = True
        # header / footer
        hp = sec.header.paragraphs[0]; hp.text = ''; r = hp.add_run(self.t(self.title) + '   |   ' + ('ENG' if L == 'en' else 'IND')); r.font.size = Pt(8.5); r.font.color.rgb = MUTED
        fp = sec.footer.paragraphs[0]; fp.text = ''
        r = fp.add_run(COPY + '   |   ' + U['page'] + ' '); r.font.size = Pt(8.5); r.font.color.rgb = MUTED
        r2 = fp.add_run(); r2.font.size = Pt(8.5); r2.font.color.rgb = MUTED; field(r2, 'PAGE')
        r3 = fp.add_run(' ' + U['of'] + ' '); r3.font.size = Pt(8.5); r3.font.color.rgb = MUTED
        r4 = fp.add_run(); r4.font.size = Pt(8.5); r4.font.color.rgb = MUTED; field(r4, 'NUMPAGES')
        sec.different_first_page_header_footer = True
        # ---- cover ----
        self._sp(Pt(8)); pp = doc.add_paragraph(); pp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        pp.add_run().add_picture(os.path.join(BASE, 'cover_logos.png'), width=Cm(12.5))
        self._sp(Pt(70))
        p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(self.t(self.title)); r.font.size = Pt(32); r.font.bold = True; r.font.color.rgb = INDIGO
        p.paragraph_format.space_after = Pt(6)
        p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run('OMD Monthly Performance Dashboard'); r.font.size = Pt(15); r.font.bold = True; r.font.color.rgb = INK
        p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(self.t(self.subtitle)); r.font.size = Pt(11.5); r.font.color.rgb = MUTED
        self._sp(Pt(40))
        meta = [(U['dashver'], 'v6'), (U['docver'], '2.0'), (U['date'], U['datestr']), (U['lang'], U['langname']), (U['owner'], 'Awan Karnadjaya-MKN')]
        tb = doc.add_table(rows=0, cols=2); tb.alignment = WD_TABLE_ALIGNMENT.CENTER; borders(tb); cell_margins(tb, 70, 70, 140, 140)
        for k, v in meta:
            row = tb.add_row(); row.cells[0].width = Cm(5); row.cells[1].width = Cm(7)
            row.cells[0].text = ''; row.cells[1].text = ''
            a = row.cells[0].paragraphs[0].add_run(k); a.bold = True; a.font.size = Pt(10); shade(row.cells[0], 'EEF0FF')
            b = row.cells[1].paragraphs[0].add_run(v); b.font.size = Pt(10)
        self._sp(Pt(40))
        p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(COPY); r.bold = True; r.font.size = Pt(11)
        p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(U['prepared']); r.font.size = Pt(9); r.font.color.rgb = MUTED
        p.paragraph_format.space_after = Pt(10)
        p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.add_run().add_picture(os.path.join(BASE, 'logo_mkn.png'), width=Cm(4.2))
        doc.add_page_break()
        # ---- legal ----
        head, paras = LEGAL[L]
        doc.add_paragraph(head, style='Heading 1')
        for txt, bold in paras:
            p = doc.add_paragraph(); r = p.add_run(txt); r.bold = bold; r.font.size = Pt(10); p.paragraph_format.space_after = Pt(7)
        doc.add_page_break()
        # ---- contents ----
        doc.add_paragraph(U['contents'], style='Heading 1')
        n1 = n2 = 0
        for b in self.blocks:
            if b[0] == 'h1':
                n1 += 1; n2 = 0; p = doc.add_paragraph(); r = p.add_run(f"{n1}.  {self.t(b[1])}"); r.bold = True; r.font.size = Pt(10.5); p.paragraph_format.space_after = Pt(2); p.paragraph_format.space_before = Pt(4)
            elif b[0] == 'h2':
                n2 += 1; p = doc.add_paragraph(); p.paragraph_format.left_indent = Cm(0.9); r = p.add_run(f"{n1}.{n2}  {self.t(b[1])}"); r.font.size = Pt(9.5); r.font.color.rgb = MUTED; p.paragraph_format.space_after = Pt(0); p.paragraph_format.line_spacing = 1.1
        doc.add_page_break()
        # ---- body ----
        n1 = n2 = 0
        for b in self.blocks:
            k = b[0]
            if k == 'h1': n1 += 1; n2 = 0; doc.add_paragraph(f"{n1}. {self.t(b[1])}", style='Heading 1')
            elif k == 'h2': n2 += 1; doc.add_paragraph(f"{n1}.{n2} {self.t(b[1])}", style='Heading 2')
            elif k == 'h3': doc.add_paragraph(self.t(b[1]), style='Heading 3')
            elif k == 'p': self._rich(doc.add_paragraph(), self.t(b[1]))
            elif k in ('bul', 'num'):
                for it in b[1]:
                    p = doc.add_paragraph(style='List Bullet' if k == 'bul' else 'List Number'); self._rich(p, self.t(it)); p.paragraph_format.space_after = Pt(3)
            elif k == 'tbl': self._table(b[1], b[2], b[3], b[4])
            elif k == 'img': self._img(b[1], b[2], b[3])
            elif k == 'call': self._call(b[1], self.t(b[2]))
            elif k == 'pb': doc.add_page_break()
        doc.core_properties.title = self.t(self.title); doc.core_properties.author = 'Awan Karnadjaya-MKN'; doc.core_properties.comments = COPY
        doc.save(path)
    def _sp(self, pt):
        p = self.doc.add_paragraph(); p.paragraph_format.space_after = pt; p.paragraph_format.space_before = Pt(0)
    def _rich(self, p, text):
        # **bold** markup
        parts = text.split('**')
        for i, s in enumerate(parts):
            if s: r = p.add_run(s); r.bold = (i % 2 == 1)
    def _table(self, header, rows, widths, small):
        fs = Pt(8.5 if small else 9.5); n = len(header)
        t = self.doc.add_table(rows=1, cols=n); borders(t); cell_margins(t); t.alignment = WD_TABLE_ALIGNMENT.CENTER
        for i, h in enumerate(header):
            c = t.rows[0].cells[i]; c.text = ''; r = c.paragraphs[0].add_run(self.t(h)); r.bold = True; r.font.size = fs; r.font.color.rgb = RGBColor(255, 255, 255); shade(c, '4F46E5')
        repeat_header(t.rows[0])
        for ri, row in enumerate(rows):
            cells = t.add_row().cells; no_split(t.rows[-1])
            for i, v in enumerate(row):
                c = cells[i]; c.text = ''; self._rich(c.paragraphs[0], self.t(v))
                for r in c.paragraphs[0].runs: r.font.size = fs
                c.paragraphs[0].paragraph_format.space_after = Pt(0); c.paragraphs[0].paragraph_format.line_spacing = 1.1
                if ri % 2 == 1: shade(c, 'F5F7FB')
        if widths:
            t.autofit = False
            for i, w in enumerate(widths): t.columns[i].width = Cm(w)
            for row in t.rows:
                for i, w in enumerate(widths): row.cells[i].width = Cm(w)
        self.doc.add_paragraph().paragraph_format.space_after = Pt(2)
    def _img(self, name, width_cm, caption):
        path = os.path.join(BASE, name) if os.path.exists(os.path.join(BASE, name)) else os.path.join(BASE, 'shots', f'{self.lang}_{name}.png')
        p = self.doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.keep_with_next = bool(caption)
        p.add_run().add_picture(path, width=Cm(width_cm))
        if caption:
            c = self.doc.add_paragraph(); c.alignment = WD_ALIGN_PARAGRAPH.CENTER; r = c.add_run(self.t(caption)); r.italic = True; r.font.size = Pt(8.5); r.font.color.rgb = MUTED
    def _call(self, kind, text):
        U = UI[self.lang]; label = {'tip': U['tip'], 'note': U['note'], 'warn': U['warn']}[kind]
        fill = {'tip': 'E6F7EF', 'note': 'EAF1FE', 'warn': 'FFF4D6'}[kind]; bar = {'tip': '10B981', 'note': '3B82F6', 'warn': 'F59E0B'}[kind]
        t = self.doc.add_table(rows=1, cols=1); t.alignment = WD_TABLE_ALIGNMENT.CENTER; cell_margins(t, 90, 90, 160, 160)
        c = t.rows[0].cells[0]; shade(c, fill); c.text = ''
        tcPr = c._tc.get_or_add_tcPr(); bd = OxmlElement('w:tcBorders'); lf = OxmlElement('w:left'); lf.set(qn('w:val'), 'single'); lf.set(qn('w:sz'), '36'); lf.set(qn('w:color'), bar); bd.append(lf); tcPr.append(bd)
        p = c.paragraphs[0]; r = p.add_run(label + '. '); r.bold = True; r.font.size = Pt(9.5); self._rich(p, text)
        for r in p.runs[1:]: r.font.size = Pt(9.5)
        p.paragraph_format.space_after = Pt(0)
        self.doc.add_paragraph().paragraph_format.space_after = Pt(2)
