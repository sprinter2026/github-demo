from common import *
TITLE = ("User Guide", "Panduan Pengguna (User Guide)")
SUB = ("Quick, task-based steps for everyday use of the OMD Monthly Performance Dashboard", "Langkah cepat berbasis tugas untuk penggunaan sehari-hari OMD Monthly Performance Dashboard")
def build(d):
    d.h1(("About this Guide","Tentang Panduan Ini"))
    d.p(("This guide shows, step by step, how to do the things people most often need from the dashboard. Each recipe is short and starts from the Home view. If you want to know what a number means in depth, open the User Manual; if you are new to data analysis, read “Understanding the Method of Calculation and How to Read the Charts” first.","Panduan ini menunjukkan, langkah demi langkah, cara melakukan hal-hal yang paling sering dibutuhkan dari dasbor. Setiap resep singkat dan dimulai dari tampilan Beranda. Jika Anda ingin memahami arti suatu angka secara mendalam, buka User Manual; jika Anda baru mengenal analisis data, baca terlebih dahulu “Memahami Metode Perhitungan dan Cara Membaca Grafik”."))
    d.callout('note',("Everything in this guide works the same in the offline file and in the live link, and in both languages (ENG / IND).","Semua isi panduan ini berlaku sama pada file offline dan tautan langsung, serta pada kedua bahasa (ENG / IND)."))

    d.h1(("Quick Start in Five Steps","Mulai Cepat dalam Lima Langkah"))
    d.numbered([("**Open** the file (double-click) or the live link. You land on **Home**.","**Buka** file (klik dua kali) atau tautan langsung. Anda masuk ke **Beranda**."),
                ("**Choose the language** with **ENG / IND** at the right of the menu.","**Pilih bahasa** dengan **ENG / IND** di sisi kanan menu."),
                ("**Read the Headlines** box: it tells you what moved most this month and what to verify.","**Baca kotak Sorotan utama**: kotak ini memberi tahu apa yang paling bergerak bulan ini dan apa yang perlu diverifikasi."),
                ("**Scan the KPI cards**: green ▲ is up, red ▼ is down; compare each card with its average and last year.","**Pindai kartu KPI**: ▲ hijau naik, ▼ merah turun; bandingkan setiap kartu dengan rata-ratanya dan tahun lalu."),
                ("**Click a card** to zoom in for the detailed chart, the explanation and the target for next month.","**Klik sebuah kartu** untuk memperbesar dan melihat grafik rinci, penjelasan, dan target bulan depan.")])
    d.ann('home',16.5,("Figure 1. Home view: headlines and KPI cards.","Gambar 1. Tampilan Beranda: sorotan utama dan kartu KPI."))

    d.h1(("Task Recipes","Resep Tugas"))
    d.h2(("Check this month at a glance","Melihat kinerja bulan ini sekilas"))
    d.numbered([("Open **Home**. Make sure **Reset filters** was used if you want the default view (latest year, all months).","Buka **Beranda**. Pastikan **Atur ulang filter** digunakan bila Anda ingin tampilan bawaan (tahun terbaru, semua bulan)."),
                ("Read the first Headlines bullet: it names the reporting month and the three biggest MoM movers.","Baca butir pertama Sorotan utama: butir itu menyebut bulan pelaporan dan tiga pergerakan MoM terbesar."),
                ("Look at the **Total tracked revenue** card (first card) for the combined result.","Lihat kartu **Total pendapatan terlacak** (kartu pertama) untuk hasil gabungan.")])
    d.h2(("Compare with last month and with last year","Membandingkan dengan bulan lalu dan tahun lalu"))
    d.bullets([("On each card the line with ▲ or ▼ and **MoM** is the change versus last month.","Pada setiap kartu, baris dengan ▲ atau ▼ dan **MoM** adalah perubahan dibanding bulan lalu."),
               ("The next line with **YoY** is the change versus the same month last year. If it is missing, check that **YoY vs prior year** is switched on in the filters.","Baris berikutnya dengan **YoY** adalah perubahan dibanding bulan yang sama tahun lalu. Jika tidak ada, pastikan **YoY vs tahun lalu** aktif pada filter."),
               ("The **Total YTD** box compares January to now with the same period last year.","Kotak **Total YTD** membandingkan Januari hingga sekarang dengan periode yang sama tahun lalu.")])
    d.h2(("Find the best and the weakest month","Menemukan bulan terbaik dan terlemah"))
    d.bullets([("On a card read **Highest** and **Lowest**; the green and orange dots on the mini trend show where they are.","Pada kartu, baca **Tertinggi** dan **Terendah**; titik hijau dan oranye pada tren mini menunjukkan posisinya."),
               ("In **In-Depth Analysis**, every chart has a **Highest / Lowest** panel under it.","Pada **Analisis Mendalam**, setiap grafik memiliki panel **Tertinggi / Terendah** di bawahnya.")])
    d.h2(("Look at one platform only","Melihat satu platform saja"))
    d.numbered([("In the **Platform** row click **All** once to clear every platform.","Pada baris **Platform**, klik **Semua** sekali untuk mengosongkan semua platform."),
                ("Click the platform you want, for example **YouTube**.","Klik platform yang diinginkan, misalnya **YouTube**."),
                ("Open **In-Depth Analysis**: only the YouTube section and tables remain.","Buka **Analisis Mendalam**: hanya bagian dan tabel YouTube yang tersisa.")])
    d.ann('filters',16.5,("Figure 2. The filter bar.","Gambar 2. Bilah filter."))
    d.h2(("Look at a different period","Melihat periode yang berbeda"))
    d.bullets([("Change **Year** and **Month**: for example choose 2025 and January–June to see the first half of 2025.","Ubah **Tahun** dan **Bulan**: misalnya pilih 2025 dan Januari–Juni untuk melihat semester pertama 2025."),
               ("Choose two years to see them side by side. With YoY on, each month also shows the year before.","Pilih dua tahun untuk melihatnya berdampingan. Dengan YoY aktif, setiap bulan juga menampilkan tahun sebelumnya.")])
    d.h2(("View YouTube revenue after tax","Melihat pendapatan YouTube setelah pajak"))
    d.p(("In the **Revenue** row click **After tax**. All YouTube revenue figures, the total tracked revenue, the Total YTD and the targets change. Click **Before tax** to return.","Pada baris **Pendapatan**, klik **Setelah pajak**. Semua angka pendapatan YouTube, total pendapatan terlacak, Total YTD, dan target ikut berubah. Klik **Sebelum pajak** untuk kembali."))
    d.h2(("Understand why a number changed","Memahami mengapa suatu angka berubah"))
    d.numbered([("Click the card (for example **YouTube revenue**).","Klik kartunya (misalnya **Pendapatan YouTube**)."),
                ("Look at the chart: is the latest month a dip or part of a trend? Is it above or below the grey average line? How far from the dashed last-year line?","Lihat grafiknya: apakah bulan terbaru merupakan penurunan sesaat atau bagian dari tren? Apakah di atas atau di bawah garis rata-rata abu-abu? Seberapa jauh dari garis putus-putus tahun lalu?"),
                ("Read the **Key insight** bullets for the facts in words.","Baca butir **Wawasan utama** untuk fakta dalam kalimat."),
                ("For the reason behind a change, open **In-Depth Analysis**: the productivity charts (revenue per video, views per video, pageviews per article) show whether volume or yield moved.","Untuk alasan di balik perubahan, buka **Analisis Mendalam**: grafik produktivitas (pendapatan per video, views per video, pageviews per artikel) menunjukkan apakah volume atau yield yang bergerak.")])
    d.ann('zoom',16.0,("Figure 3. The zoom view of a KPI card.","Gambar 3. Tampilan zoom sebuah kartu KPI."))
    d.h2(("Plan the target for next month","Merencanakan target bulan depan"))
    d.numbered([("Click the card of the indicator you manage.","Klik kartu indikator yang Anda kelola."),
                ("Read the **Target** box and the first **Recommendation** bullet: it names the target for next month (average +5%).","Baca kotak **Target** dan butir **Rekomendasi** pertama: butir itu menyebut target bulan depan (rata-rata +5%)."),
                ("Pick a route: more **volume** (videos, articles, posts), a better **yield** per unit, or a **balanced** mix of both.","Pilih rute: **volume** lebih banyak (video, artikel, posting), **yield** per unit yang lebih baik, atau campuran **seimbang** keduanya."),
                ("Check **Feasibility**: if the text says volume alone cannot reach the target, focus on yield (for example revenue per video or per article).","Periksa **Kelayakan**: jika teks menyatakan volume saja tidak cukup, fokuslah pada yield (misalnya pendapatan per video atau per artikel).")])
    d.callout('tip',("The target is the average of the months you selected plus 5%. If you select a different set of months, the target changes. Choose the period that fairly represents normal performance (for example the whole year).","Target adalah rata-rata bulan yang Anda pilih ditambah 5%. Jika Anda memilih himpunan bulan yang berbeda, target berubah. Pilih periode yang mewakili kinerja normal secara adil (misalnya satu tahun penuh)."))
    d.h2(("Review the ⚠ data-check warnings","Meninjau peringatan pemeriksaan data ⚠"))
    d.numbered([("Warnings appear in the Headlines (yellow-brown text), under the chart and in the Data notes.","Peringatan muncul pada Sorotan utama (teks cokelat kekuningan), di bawah grafik, dan pada Catatan data."),
                ("Do not treat a warning as a business result. Send it to the data owner and ask whether the number is correct.","Jangan menganggap peringatan sebagai hasil bisnis. Kirimkan kepada pemilik data dan tanyakan apakah angkanya benar."),
                ("Until it is confirmed, read the affected month with care and avoid using it for averages and targets if it is clearly an error.","Sebelum dikonfirmasi, baca bulan terkait dengan hati-hati dan hindari memakainya untuk rata-rata dan target jika jelas keliru.")])
    d.h2(("Switch the language","Mengganti bahasa"))
    d.p(("Click **ENG** for English or **IND** for Bahasa Indonesia at the right of the menu. Everything changes immediately, including the charts, insights and recommendations, and the choice is remembered.","Klik **ENG** untuk bahasa Inggris atau **IND** untuk Bahasa Indonesia di sisi kanan menu. Semuanya berubah seketika, termasuk grafik, wawasan, dan rekomendasi, dan pilihan diingat."))
    d.h2(("Share the dashboard safely","Membagikan dasbor dengan aman"))
    d.numbered([("Send the **single .html file**; it is the only file you need.","Kirim **satu file .html**; hanya itu file yang Anda perlukan."),
                ("Tell the recipient that it is a snapshot as of the date at the top and that it is confidential.","Beri tahu penerima bahwa file itu cuplikan per tanggal di bagian atas dan bersifat rahasia."),
                ("Share only with authorised people. Do not copy, edit or forward it without permission (see the Copyright and Legal Notice).","Bagikan hanya kepada orang yang berwenang. Jangan menyalin, mengubah, atau meneruskannya tanpa izin (lihat Hak Cipta dan Pemberitahuan Hukum).")])
    d.h2(("Ask for a refresh with new data","Meminta refresh dengan data baru"))
    d.numbered([("Make sure the Google Drive workbook has the new month and is saved.","Pastikan workbook Google Drive sudah memuat bulan baru dan telah disimpan."),
                ("Ask the dashboard owner: “Refresh the OMD dashboard.”","Minta kepada pemilik dasbor: “Refresh dasbor OMD.”"),
                ("You receive an updated live link and a new single offline file. The “Data as of” line shows the new month.","Anda menerima tautan langsung yang diperbarui dan file offline tunggal yang baru. Baris “Data per” menunjukkan bulan baru.")])

    d.h1(("Reading Tips and Symbols","Tips Membaca dan Simbol"))
    d.table([("Symbol or colour","Simbol atau warna"),("Meaning","Arti")],[
        (("▲ green","▲ hijau"),("The value went up (good for most metrics).","Nilai naik (baik untuk sebagian besar metrik).")),
        (("▼ red","▼ merah"),("The value went down.","Nilai turun.")),
        (("pp","pp"),("Percentage points: the difference between two percentages.","Poin persentase: selisih dua persentase.")),
        (("Green dot / orange dot","Titik hijau / titik oranye"),("Highest month / lowest month.","Bulan tertinggi / bulan terendah.")),
        (("Dashed line or faded bar","Garis putus-putus atau batang pudar"),("The same month last year.","Bulan yang sama tahun lalu.")),
        (("Grey dashed line (zoom)","Garis putus-putus abu-abu (zoom)"),("Average of the selected months.","Rata-rata bulan terpilih.")),
        (("Blue line (zoom)","Garis biru (zoom)"),("Target for next month.","Target bulan depan.")),
        (("Red outline on a point or bar","Garis tepi merah pada titik atau batang"),("The month has a ⚠ data-check warning.","Bulan tersebut memiliki peringatan pemeriksaan data ⚠.")),
        (("jt / M / rb","jt / M / rb"),("Million / billion / thousand (juta / miliar / ribu).","Juta / miliar / ribu."))],[5.5,11.5])
    d.callout('tip',("Read a card in this order: value → MoM → YoY → against the average → Highest / Lowest. If all of them point the same way, the signal is strong.","Bacalah kartu dengan urutan: nilai → MoM → YoY → terhadap rata-rata → Tertinggi / Terendah. Jika semuanya menunjuk arah yang sama, sinyalnya kuat."))

    d.h1(("Do and Don’t","Yang Boleh dan Tidak Boleh"))
    d.table([("Do","Lakukan"),("Don’t","Jangan")],[
        (("Check the “Data as of” line before quoting numbers.","Periksa baris “Data per” sebelum mengutip angka."),("Don’t compare numbers from two files with different data dates.","Jangan membandingkan angka dari dua file dengan tanggal data berbeda.")),
        (("Use a full year of months when you set targets.","Gunakan satu tahun penuh saat menetapkan target."),("Don’t set targets from one or two months only.","Jangan menetapkan target dari satu atau dua bulan saja.")),
        (("Verify ⚠ warnings with the data owner.","Verifikasi peringatan ⚠ dengan pemilik data."),("Don’t explain a ⚠ month as a business trend before it is confirmed.","Jangan menjelaskan bulan ⚠ sebagai tren bisnis sebelum dikonfirmasi.")),
        (("Look at both MoM and YoY.","Lihat MoM dan YoY sekaligus."),("Don’t judge a month on MoM alone: seasonality can mislead.","Jangan menilai suatu bulan hanya dari MoM: musiman dapat menyesatkan.")),
        (("Keep the file confidential and unmodified.","Jaga kerahasiaan file dan jangan diubah."),("Don’t forward, copy or edit it without permission.","Jangan meneruskan, menyalin, atau mengubahnya tanpa izin."))],[8.5,8.5])

    d.h1(("Keyboard and Touch Help","Bantuan Keyboard dan Sentuhan"))
    d.table([("Action","Aksi"),("How","Cara")],[
        (("Open a KPI zoom","Membuka zoom KPI"),("Click or tap the card; or press Tab to focus it and Enter.","Klik atau ketuk kartu; atau tekan Tab untuk memfokuskan lalu Enter.")),
        (("Close the zoom","Menutup zoom"),("Esc, the Close button, or click outside the window.","Esc, tombol Tutup, atau klik di luar jendela.")),
        (("Read a tooltip","Membaca tooltip"),("Hover over a chart; on touch screens tap a point.","Arahkan kursor ke grafik; pada layar sentuh ketuk sebuah titik.")),
        (("Hide a series","Menyembunyikan seri"),("Click its name in the legend; click again to show it.","Klik namanya pada legenda; klik lagi untuk menampilkannya.")),
        (("Move between views","Berpindah tampilan"),("Click the Home or In-Depth Analysis tab, or the link in the coloured band.","Klik tab Beranda atau Analisis Mendalam, atau tautan pada pita berwarna."))],[5.5,11.5])

    d.h1(("Common Messages and What to Do","Pesan Umum dan Tindakannya"))
    d.table([("Message","Pesan"),("What to do","Tindakan")],[
        (("Select at least one platform, year and month to see results.","Pilih minimal satu platform, tahun, dan bulan untuk melihat hasil."),("Click **Reset filters**.","Klik **Atur ulang filter**.")),
        (("No data for this chart in the selected period.","Tidak ada data untuk grafik ini pada periode terpilih."),("Select more months or another year.","Pilih lebih banyak bulan atau tahun lain.")),
        (("YoY on: no prior-year data in the file for these months.","YoY aktif: tidak ada data tahun lalu dalam file untuk bulan-bulan ini."),("Normal for early data (for example social media in 2024). Nothing to fix.","Wajar untuk data awal (misalnya media sosial pada 2024). Tidak ada yang perlu diperbaiki.")),
        (("The chart library could not be loaded.","Pustaka grafik tidak dapat dimuat."),("Only for the live link: check the internet connection and reload. The offline file never shows this.","Hanya untuk tautan langsung: periksa koneksi internet lalu muat ulang. File offline tidak pernah menampilkannya."))],[7.5,9.5])

    d.h1(("Support and Feedback","Dukungan dan Masukan"))
    d.p(("For questions, corrections or requests (new months, a new indicator, a design change), contact the dashboard owner, Awan Karnadjaya-MKN. When you report a problem, please send: the file name and version (for example v6), the data date shown at the top, the language, the filters you used and, if possible, a screenshot.","Untuk pertanyaan, koreksi, atau permintaan (bulan baru, indikator baru, perubahan desain), hubungi pemilik dasbor, Awan Karnadjaya-MKN. Saat melaporkan masalah, mohon kirimkan: nama dan versi file (misalnya v6), tanggal data yang tertera di bagian atas, bahasa, filter yang Anda gunakan, dan bila mungkin tangkapan layar."))
