from common import *
TITLE=("Mockup: annotated screenshots","Mockup: Screenshot Beranotasi")
SUB=("Sample page only, for approval","Contoh satu halaman, untuk persetujuan")
def build(d):
    d.h1(("Home Screen Overview","Gambaran Layar Beranda"))
    d.p(("Each red circle with a number marks a part of the screen. The number is explained in the table below the picture.","Setiap lingkaran merah bernomor menandai satu bagian layar. Nomornya dijelaskan pada tabel di bawah gambar."))
    d.img('annotated_id.png',16.5,("Figure 3.1. Home view with numbered markers.","Gambar 3.1. Tampilan Beranda dengan penanda bernomor."))
    d.table([("No.","No."),("Part","Bagian"),("What it does","Fungsinya")],[
      (("1","1"),("Company logos","Logo perusahaan"),("tvOne and OMD logos, shown on every page.","Logo tvOne dan OMD, tampil di setiap halaman.")),
      (("2","2"),("Language switch","Pilihan bahasa"),("Click ENG or IND to change every label and sentence.","Klik ENG atau IND untuk mengganti seluruh label dan kalimat.")),
      (("3","3"),("Menu tabs","Tab menu"),("Home (executive summary) and In-Depth Analysis (all charts and tables).","Beranda (ringkasan eksekutif) dan Analisis Mendalam (semua grafik dan tabel).")),
      (("4","4"),("Filters","Filter"),("Choose Platform, Year, Month, revenue basis and YoY comparison; Reset restores defaults.","Pilih Platform, Tahun, Bulan, dasar pendapatan, dan pembandingan YoY; Atur ulang memulihkan bawaan.")),
      (("5","5"),("Headlines","Sorotan utama"),("Automatic bullets about the latest month, year-on-year and data checks.","Poin otomatis tentang bulan terbaru, tahun ke tahun, dan pemeriksaan data.")),
      (("6","6"),("KPI card","Kartu KPI"),("Latest value, MoM, YoY and average. Click the card to zoom.","Nilai terbaru, MoM, YoY, dan rata-rata. Klik kartu untuk memperbesar.")),
      (("7","7"),("Total YTD box","Kotak Total YTD"),("January to latest month, with the change versus last year.","Januari sampai bulan terbaru, beserta perubahan terhadap tahun lalu.")),
      (("8","8"),("Copyright line","Baris hak cipta"),("Copyright notice shown at the top of each page.","Pemberitahuan hak cipta di bagian atas setiap halaman."))],[1.4,4.2,11.4])
    d.callout('tip',("Tip: the same marker style will be used for every screen, menu and chart in all four documents, in both languages.","Tips: gaya penanda yang sama akan dipakai untuk setiap layar, menu, dan grafik pada keempat dokumen, dalam kedua bahasa."))
