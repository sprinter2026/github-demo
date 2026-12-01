from common import *
TITLE = ("Understanding the Calculation Method and How to Read the Charts", "Memahami Metode Perhitungan dan Cara Membaca Grafik")
SUB = ("A beginner's guide to the numbers and charts of the OMD Monthly Performance Dashboard", "Panduan pemula untuk angka dan grafik pada OMD Monthly Performance Dashboard")
def build(d):
    d.h1(("Before You Start","Sebelum Memulai"))
    d.p(("This document is for readers who are new to data analytics. It explains, in plain language, where every number on the dashboard comes from and how to read each chart. No statistics background is needed. All worked examples use real figures from the October 2026 data (YouTube revenue is used most often).","Dokumen ini untuk pembaca yang baru mengenal analitik data. Dokumen menjelaskan dengan bahasa sederhana asal setiap angka pada dasbor dan cara membaca setiap grafik. Tidak diperlukan latar belakang statistik. Semua contoh perhitungan memakai angka nyata dari data Oktober 2026 (pendapatan YouTube paling sering dipakai)."))
    d.callout('tip',("Read chapters 1 to 3 first, then use chapters 4 to 6 as a reference while looking at the dashboard.","Baca bab 1 sampai 3 terlebih dahulu, lalu gunakan bab 4 sampai 6 sebagai acuan sambil melihat dasbor."))
    d.h1(("Basic Ideas of Data Analytics","Konsep Dasar Analitik Data"))
    d.table([("Idea","Konsep"),("Plain meaning","Arti sederhana"),("Example","Contoh")],[
        (("Metric","Metrik"),("A number that measures something.","Angka yang mengukur sesuatu."),("Revenue, views, videos published.","Pendapatan, views, video yang dipublikasikan.")),
        (("Month-on-month (MoM)","Bulan ke bulan (MoM)"),("Latest month compared with the month right before it.","Bulan terbaru dibandingkan dengan bulan tepat sebelumnya."),("Oct vs Sep.","Okt vs Sep.")),
        (("Year-on-year (YoY)","Tahun ke tahun (YoY)"),("Latest month compared with the same month last year. It removes seasonality.","Bulan terbaru dibandingkan dengan bulan yang sama tahun lalu. Menghilangkan pengaruh musiman."),("Oct 2026 vs Oct 2025.","Okt 2026 vs Okt 2025.")),
        (("Year-to-date (YTD)","Sejak awal tahun (YTD)"),("Everything from 1 January to the latest month.","Seluruhnya dari 1 Januari sampai bulan terbaru."),("Jan to Oct 2026.","Jan sampai Okt 2026.")),
        (("Average (mean)","Rata-rata"),("Add the values, divide by how many there are. It shows the typical level.","Jumlahkan nilai, bagi dengan banyaknya. Menunjukkan tingkat yang lazim."),("(10 months added) ÷ 10.","(10 bulan dijumlahkan) ÷ 10.")),
        (("Percentage change","Perubahan persentase"),("(new − old) ÷ old × 100.","(baru − lama) ÷ lama × 100."),("From 100 to 110 is +10%.","Dari 100 ke 110 adalah +10%.")),
        (("Percentage point (pp)","Poin persentase (pp)"),("The plain difference between two percentages. Used for rates.","Selisih biasa antara dua persentase. Dipakai untuk rasio."),("CTR from 4% to 5% is +1 pp, not +25%.","CTR dari 4% ke 5% adalah +1 pp, bukan +25%.")),
        (("Ratio / productivity","Rasio / produktivitas"),("One number divided by another to show efficiency.","Satu angka dibagi angka lain untuk menunjukkan efisiensi."),("Revenue ÷ videos = revenue per video.","Pendapatan ÷ video = pendapatan per video.")),
        (("Correlation","Korelasi"),("Whether two numbers tend to move together. It does not prove that one causes the other.","Apakah dua angka cenderung bergerak bersama. Tidak membuktikan yang satu menyebabkan yang lain."),("More videos and more revenue in the same months.","Video lebih banyak dan pendapatan lebih besar pada bulan yang sama."))],[3.6,7.4,6],small=True)
    d.callout('warn',("Percentage of a percentage is a common trap. When a metric is already a percentage (CTR, engagement rate, bounce rate) the dashboard shows the change in percentage points (pp).","Persentase dari persentase adalah jebakan umum. Bila metrik sudah berupa persentase (CTR, engagement rate, bounce rate) dasbor menampilkan perubahan dalam poin persentase (pp)."))
    d.h1(("How the Dashboard Selects Data","Cara Dasbor Memilih Data"))
    d.ann('filters',16.5,("Figure 3.1. The filters that decide which months are used.","Gambar 3.1. Filter yang menentukan bulan yang dipakai."))
    d.numbered([("You choose Platform, Year and Month in the filters.","Anda memilih Platform, Tahun, dan Bulan pada filter."),
                ("The latest selected month is the “reporting month”. Example: if you select January to October 2026, the reporting month is October 2026.","Bulan terpilih terakhir adalah “bulan pelaporan”. Contoh: bila Anda memilih Januari sampai Oktober 2026, bulan pelaporan adalah Oktober 2026."),
                ("MoM compares with the calendar month before it, even if you did not select that month.","MoM membandingkan dengan bulan kalender sebelumnya, walau bulan itu tidak Anda pilih."),
                ("YoY compares with the same month one year earlier.","YoY membandingkan dengan bulan yang sama setahun sebelumnya."),
                ("The Average is calculated from the months you selected.","Rata-rata dihitung dari bulan yang Anda pilih."),
                ("Total YTD ignores the Month filter and always runs from January to the reporting month.","Total YTD mengabaikan filter Bulan dan selalu dari Januari sampai bulan pelaporan.")])
    d.h1(("Worked Examples","Contoh Perhitungan Langkah demi Langkah"))
    d.p(("The examples below use YouTube data. Money is in Indonesian rupiah (Rp); jt = million (juta), rb = thousand (ribu), M = billion (miliar).","Contoh di bawah memakai data YouTube. Uang dalam rupiah (Rp); jt = juta, rb = ribu, M = miliar."))
    d.h2(("Example 1: MoM and YoY","Contoh 1: MoM dan YoY"))
    d.table([("Step","Langkah"),("Calculation","Perhitungan"),("Result","Hasil")],[
        (("Latest value (Oct-26)","Nilai terbaru (Okt-26)"),("—","—"),("Rp 593.5 jt","Rp 593,5 jt")),
        (("Previous month (Sep-26)","Bulan sebelumnya (Sep-26)"),("—","—"),("Rp 554.4 jt","Rp 554,4 jt")),
        (("MoM","MoM"),("(593.5 − 554.4) ÷ 554.4","(593,5 − 554,4) ÷ 554,4"),("+7.1%","+7,1%")),
        (("Same month last year (Oct-25)","Bulan sama tahun lalu (Okt-25)"),("—","—"),("Rp 680.7 jt","Rp 680,7 jt")),
        (("YoY","YoY"),("(593.5 − 680.7) ÷ 680.7","(593,5 − 680,7) ÷ 680,7"),("−12.8%","−12,8%"))],[5.5,6.5,5])
    d.p(("Reading: revenue rose compared with September, but is still lower than a year ago. Both views are needed: MoM shows momentum, YoY shows the real trend.","Pembacaan: pendapatan naik dibanding September, tetapi masih lebih rendah dari setahun lalu. Keduanya diperlukan: MoM menunjukkan momentum, YoY menunjukkan tren sebenarnya."))
    d.h2(("Example 2: Average and position against the average","Contoh 2: Rata-rata dan posisi terhadap rata-rata"))
    d.p(("The average of the 10 months January to October 2026 is Rp 632.3 jt. October (Rp 593.5 jt) is (593.5 − 632.3) ÷ 632.3 = −6.1%, that is, 6.1% below the average. “Above average” therefore means a value higher than 632.3.","Rata-rata 10 bulan Januari sampai Oktober 2026 adalah Rp 632,3 jt. Oktober (Rp 593,5 jt) adalah (593,5 − 632,3) ÷ 632,3 = −6,1%, yaitu 6,1% di bawah rata-rata. “Di atas rata-rata” berarti nilai lebih tinggi dari 632,3."))
    d.h2(("Example 3: Productivity (revenue per video)","Contoh 3: Produktivitas (pendapatan per video)"))
    d.p(("October: 7,098 videos produced Rp 593.5 jt. Revenue per video = 593,500,000 ÷ 7,098 = about Rp 83.6 rb. This ratio tells whether revenue grows because you publish more, or because each video earns more.","Oktober: 7.098 video menghasilkan Rp 593,5 jt. Pendapatan per video = 593.500.000 ÷ 7.098 = sekitar Rp 83,6 rb. Rasio ini menunjukkan apakah pendapatan tumbuh karena Anda memublikasikan lebih banyak, atau karena setiap video menghasilkan lebih banyak."))
    d.h2(("Example 4: The target for next month","Contoh 4: Target bulan berikutnya"))
    d.table([("Step","Langkah"),("Calculation","Perhitungan"),("Result","Hasil")],[
        (("Average of selected months","Rata-rata bulan terpilih"),("—","—"),("Rp 632.3 jt","Rp 632,3 jt")),
        (("Target (average + 5%)","Target (rata-rata + 5%)"),("632.3 × 1.05","632,3 × 1,05"),("Rp 663.9 jt","Rp 663,9 jt")),
        (("Videos needed (videos route)","Video yang dibutuhkan (rute video)"),("663.9 jt ÷ Rp 83.6 rb","663,9 jt ÷ Rp 83,6 rb"),("≈ 7,940 videos","≈ 7.940 video")),
        (("Extra versus October","Tambahan dibanding Oktober"),("7,940 − 7,098","7.940 − 7.098"),("≈ +842 videos","≈ +842 video"))],[5.5,6.5,5])
    d.p(("Why +5%? The target must be above the average, so it is set slightly higher than the typical level. It is a planning figure, not a forecast. The dashboard also offers a yield route (earn more per video) and a balanced route (a little more of both).","Mengapa +5%? Target harus di atas rata-rata sehingga ditetapkan sedikit di atas tingkat yang lazim. Ini angka perencanaan, bukan prakiraan. Dasbor juga menawarkan rute yield (menghasilkan lebih banyak per video) dan rute seimbang (sedikit lebih banyak keduanya)."))
    d.h2(("Example 5: Total YTD","Contoh 5: Total YTD"))
    d.p(("YouTube revenue January to October 2026 adds up to Rp 6.32 M. The same ten months of 2025 gave a higher total, so the YTD change is −26.1%. YTD smooths out single good or bad months.","Pendapatan YouTube Januari sampai Oktober 2026 berjumlah Rp 6,32 M. Sepuluh bulan yang sama pada 2025 memberi total lebih tinggi sehingga perubahan YTD adalah −26,1%. YTD meredam bulan tunggal yang sangat baik atau buruk."))
    d.h2(("Example 6: Rates and weighted ratios","Contoh 6: Rasio dan rasio tertimbang"))
    d.bullets([("**Engagement rate** = engagement ÷ impressions. October's blended rate across platforms is 2.91% against an average of 2.20%, a difference of +0.71 pp (not +32%).","**Engagement rate** = engagement ÷ impresi. Rasio gabungan Oktober lintas platform adalah 2,91% terhadap rata-rata 2,20%, selisih +0,71 pp (bukan +32%)."),
               ("**Weighted YTD ratio.** For YTD revenue per video the dashboard divides total YTD revenue by total YTD videos (Rp 85.3 rb). Averaging the ten monthly ratios gives Rp 85.5 rb. The weighted figure is more accurate because busy months count more.","**Rasio YTD tertimbang.** Untuk pendapatan per video YTD dasbor membagi total pendapatan YTD dengan total video YTD (Rp 85,3 rb). Merata-ratakan sepuluh rasio bulanan memberi Rp 85,5 rb. Angka tertimbang lebih akurat karena bulan yang ramai bobotnya lebih besar.")])
    d.h1(("KPI Reference","Acuan KPI"))
    d.ann('kpi',8.2,("Figure 5.1. One KPI card with its numbers marked.","Gambar 5.1. Satu kartu KPI dengan angka-angkanya ditandai."))
    d.p(("What each KPI card shows and how it is calculated.","Apa yang ditampilkan setiap kartu KPI dan bagaimana dihitung."))
    d.table([("KPI","KPI"),("Meaning / formula","Arti / rumus")],[(k[0],k[1]) for k in KPI_ROWS] if all(len(k)==2 for k in KPI_ROWS) else [(k[0],k[-1]) for k in KPI_ROWS],[4.5,12.5],small=True)
    d.h1(("How to Read the Charts","Cara Membaca Grafik"))
    d.h2(("Parts of every chart","Bagian setiap grafik"))
    d.ann('card_dual',11.5,("Figure 6.1. A chart card from the In-Depth view with its parts marked.","Gambar 6.1. Kartu grafik dari tampilan Mendalam dengan bagian-bagiannya ditandai."))
    d.table([("Part","Bagian"),("What to look for","Yang perlu dilihat")],[
        (("Title and subtitle","Judul dan subjudul"),("The title says what is measured; the subtitle gives the unit and the idea behind it.","Judul menyebut apa yang diukur; subjudul memberi satuan dan maksudnya.")),
        (("Horizontal axis","Sumbu horizontal"),("Time, one point per month, oldest on the left.","Waktu, satu titik per bulan, terlama di kiri.")),
        (("Vertical axis","Sumbu vertikal"),("The size of the value. Check the unit (Rp, %, count). Some charts have two vertical axes.","Besar nilai. Periksa satuannya (Rp, %, jumlah). Beberapa grafik memiliki dua sumbu vertikal.")),
        (("Legend","Legenda"),("Explains each colour and line style. Click an item to hide or show it.","Menjelaskan setiap warna dan gaya garis. Klik item untuk menyembunyikan atau menampilkannya.")),
        (("Tooltip","Tooltip"),("Hover (mouse) or tap a point to see exact values.","Arahkan kursor atau ketuk titik untuk melihat nilai pasti.")),
        (("Highest and Lowest","Tertinggi dan Terendah"),("Marked points show the best and worst month in the selection.","Titik bertanda menunjukkan bulan terbaik dan terburuk pada pilihan.")),
        (("Key Insight","Wawasan Utama"),("Text under the chart written from the shown numbers; it changes with the filters.","Teks di bawah grafik yang ditulis dari angka yang tampil; berubah mengikuti filter."))],[4,13])
    d.h2(("Chart types","Jenis grafik"))
    d.table([("Chart type","Jenis grafik"),("Use it to see","Gunakan untuk melihat"),("How to read","Cara membaca")],[
        (("Line","Garis"),("Trend over time","Tren dari waktu ke waktu"),("Up is more, down is less. Look at the slope, not just the last point.","Naik berarti lebih banyak, turun berarti lebih sedikit. Perhatikan kemiringan, bukan hanya titik terakhir.")),
        (("Column","Kolom"),("Size in each month","Besar pada tiap bulan"),("Compare heights; the tallest column is the biggest month.","Bandingkan tinggi; kolom tertinggi adalah bulan terbesar.")),
        (("Grouped column","Kolom berkelompok"),("Side-by-side comparison","Perbandingan berdampingan"),("Bars of one month stand next to each other, for example platforms.","Batang satu bulan berdampingan, misalnya antar platform.")),
        (("Stacked column","Kolom bertumpuk"),("Total and its parts","Total dan bagiannya"),("The full height is the total; each colour is a part.","Tinggi penuh adalah total; setiap warna adalah bagian.")),
        (("100% stacked","100% bertumpuk"),("Share (mix) of the total","Pangsa (komposisi) dari total"),("All columns have the same height; read the thickness of each colour as a share.","Semua kolom sama tinggi; baca ketebalan tiap warna sebagai pangsa.")),
        (("Area","Area"),("Volume accumulating over time","Volume yang menumpuk dari waktu ke waktu"),("The filled size shows the magnitude.","Ukuran yang terisi menunjukkan besarnya.")),
        (("Dual axis","Sumbu ganda"),("Two metrics of different size","Dua metrik dengan skala berbeda"),("Left axis for one series, right axis for the other. Compare the direction, not the heights.","Sumbu kiri untuk satu seri, sumbu kanan untuk yang lain. Bandingkan arah, bukan tinggi.")),
        (("Log scale","Skala log"),("Series of very different size","Seri dengan ukuran sangat berbeda"),("Each step up is ten times bigger. Small series stay visible next to large ones.","Setiap langkah ke atas sepuluh kali lebih besar. Seri kecil tetap terlihat di samping seri besar.")),
        (("Net adds (followers)","Tambahan bersih (pengikut)"),("Growth per month","Pertumbuhan per bulan"),("Above zero: gained followers; below zero: lost followers.","Di atas nol: pengikut bertambah; di bawah nol: pengikut berkurang.")),
        (("Sparkline","Sparkline"),("A tiny trend inside a card","Tren kecil di dalam kartu"),("Shape only; no axis. Use the zoom view for detail.","Hanya bentuk; tanpa sumbu. Gunakan tampilan zoom untuk detail."))],[3.2,5,8.8],small=True)
    d.p(("Examples of other chart types from the dashboard follow. The same numbered markers apply to the parts of each card.","Berikut contoh jenis grafik lain dari dasbor. Penanda bernomor yang sama berlaku untuk bagian setiap kartu."))
    d.ann('card_stacked',11.5,("Figure 6.2. Stacked column: the total and its parts (portfolio revenue).","Gambar 6.2. Kolom bertumpuk: total dan bagiannya (pendapatan portofolio)."))
    d.ann('card_area',11.5,("Figure 6.3. Area chart.","Gambar 6.3. Grafik area."))
    d.ann('card_share100',11.5,("Figure 6.4. 100% stacked column: share of each channel.","Gambar 6.4. Kolom 100% bertumpuk: pangsa tiap kanal."))
    d.ann('card_log',11.5,("Figure 6.5. Logarithmic scale: very different series on one chart.","Gambar 6.5. Skala logaritmik: seri yang sangat berbeda dalam satu grafik."))
    d.ann('card_net',11.5,("Figure 6.6. Net follower adds: above zero = gained, below zero = lost.","Gambar 6.6. Tambahan pengikut bersih: di atas nol = bertambah, di bawah nol = berkurang."))
    d.h2(("Special lines and marks","Garis dan tanda khusus"))
    d.table([("Mark","Tanda"),("Meaning","Arti")],[
        (("Solid coloured line","Garis berwarna padat"),("The selected period.","Periode terpilih.")),
        (("Dashed line (prior year)","Garis putus-putus (tahun lalu)"),("The same months a year earlier. Where the solid line is above the dashed one, you are ahead of last year.","Bulan yang sama setahun sebelumnya. Bila garis padat di atas garis putus-putus, Anda lebih unggul dari tahun lalu.")),
        (("Grey line","Garis abu-abu"),("The average of the selected months.","Rata-rata bulan terpilih.")),
        (("Red line / marks","Garis / tanda merah"),("Reference line in the zoom chart, and the lowest point.","Garis acuan pada grafik zoom, dan titik terendah.")),
        (("Blue line","Garis biru"),("The target for next month (average + 5%) in the zoom view.","Target bulan berikutnya (rata-rata + 5%) pada tampilan zoom.")),
        (("Highest / Lowest dots","Titik Tertinggi / Terendah"),("The best and worst month of the series.","Bulan terbaik dan terburuk pada seri.")),
        (("Red outline on a month","Garis tepi merah pada bulan"),("Data check: the value is unusual and should be verified with the data owner.","Pemeriksaan data: nilainya tidak lazim dan perlu diverifikasi dengan pemilik data."))],[5,12])
    d.h2(("A 5-step routine for any chart","Rutinitas 5 langkah untuk grafik apa pun"))
    d.numbered([("Read the title and the unit.","Baca judul dan satuannya."),
                ("Find the direction: up, down or flat over the period.","Temukan arahnya: naik, turun, atau datar sepanjang periode."),
                ("Find the highest and lowest months.","Temukan bulan tertinggi dan terendah."),
                ("Compare with the average line and the prior-year dashed line.","Bandingkan dengan garis rata-rata dan garis putus-putus tahun lalu."),
                ("Read the Key Insight, then check the exact values with the tooltip.","Baca Wawasan Utama, lalu cek nilai pasti dengan tooltip.")])
    d.h1(("Reading the Insight, Correlation and Flags","Membaca Wawasan, Korelasi, dan Tanda"))
    d.bullets([("**Correlation (r)** is a number from −1 to +1. Near 0 means weak; 0.4 or more is moderate; 0.7 or more is strong. Strong correlation shows two things move together; it does not prove cause.","**Korelasi (r)** adalah angka dari −1 sampai +1. Dekat 0 berarti lemah; 0,4 atau lebih sedang; 0,7 atau lebih kuat. Korelasi kuat menunjukkan dua hal bergerak bersama; tidak membuktikan sebab."),
               ("**Data-check flags** mark months that are far from normal (rates more than 3 standard deviations and 35% away from the previous eight months, or traffic falling more than 60% in a month). A flag is a question, not an accusation: verify the source first.","**Tanda pemeriksaan data** menandai bulan yang jauh dari normal (rasio lebih dari 3 simpangan baku dan 35% dari delapan bulan sebelumnya, atau trafik turun lebih dari 60% dalam sebulan). Tanda adalah pertanyaan, bukan tuduhan: verifikasi sumber terlebih dahulu."),
               ("**Confidence.** Targets and routes are arithmetic from the latest month. Treat them as planning guides of medium confidence.","**Keyakinan.** Target dan rute adalah aritmetika dari bulan terbaru. Perlakukan sebagai pedoman perencanaan dengan keyakinan sedang.")])
    d.h1(("Common Mistakes","Kesalahan Umum"))
    d.table([("Mistake","Kesalahan"),("Better practice","Cara yang lebih baik")],[
        (("Judging by one month only","Menilai dari satu bulan saja"),("Look at the average, YoY and YTD together.","Lihat rata-rata, YoY, dan YTD bersamaan.")),
        (("Treating pp as %","Menganggap pp sebagai %"),("CTR 4% → 5% is +1 pp.","CTR 4% → 5% adalah +1 pp.")),
        (("Reading dual-axis heights","Membaca tinggi pada sumbu ganda"),("Compare direction only.","Bandingkan arahnya saja.")),
        (("Ignoring the scale","Mengabaikan skala"),("Check the axis start and unit; check for log scale.","Periksa awal sumbu dan satuan; cek skala log.")),
        (("Assuming cause from correlation","Menganggap sebab dari korelasi"),("Use it as a clue to investigate.","Gunakan sebagai petunjuk untuk diselidiki.")),
        (("Comparing a short and a long selection","Membandingkan pilihan pendek dan panjang"),("Averages change with the months selected; keep the selection the same when comparing.","Rata-rata berubah mengikuti bulan terpilih; samakan pilihan saat membandingkan.")),
        (("Treating the target as a promise","Menganggap target sebagai janji"),("It is a planning level, above average by 5%.","Target adalah tingkat perencanaan, 5% di atas rata-rata."))],[5.5,11.5])
    d.h1(("Practice Exercises","Latihan"))
    d.numbered([("Revenue was Rp 80 jt last month and Rp 92 jt this month. What is the MoM change?","Pendapatan Rp 80 jt bulan lalu dan Rp 92 jt bulan ini. Berapa perubahan MoM?"),
                ("CTR moved from 3.2% to 3.8%. What is the change, and in which unit?","CTR bergerak dari 3,2% ke 3,8%. Berapa perubahannya, dan dalam satuan apa?"),
                ("The average is Rp 200 jt. What is the next-month target by the dashboard's rule?","Rata-rata Rp 200 jt. Berapa target bulan berikutnya menurut aturan dasbor?"),
                ("200 articles earned Rp 30 jt. What is revenue per article? To reach Rp 33 jt with the same yield, how many articles are needed?","200 artikel menghasilkan Rp 30 jt. Berapa pendapatan per artikel? Untuk mencapai Rp 33 jt dengan yield sama, berapa artikel yang dibutuhkan?"),
                ("On a chart the solid line is below the dashed line in most months. What does it say?","Pada grafik garis padat berada di bawah garis putus-putus pada sebagian besar bulan. Apa artinya?")])
    d.h2(("Answers","Jawaban"))
    d.numbered([("(92 − 80) ÷ 80 = +15%.","(92 − 80) ÷ 80 = +15%."),
                ("+0.6 percentage points (pp), not +18.75%.","+0,6 poin persentase (pp), bukan +18,75%."),
                ("200 × 1.05 = Rp 210 jt.","200 × 1,05 = Rp 210 jt."),
                ("Rp 30 jt ÷ 200 = Rp 150 rb per article. 33 jt ÷ 150 rb = 220 articles (+20).","Rp 30 jt ÷ 200 = Rp 150 rb per artikel. 33 jt ÷ 150 rb = 220 artikel (+20)."),
                ("Performance is mostly below the same months of last year (a negative YoY trend).","Kinerja sebagian besar di bawah bulan yang sama tahun lalu (tren YoY negatif).")])
    d.h1(("Glossary","Glosarium"))
    d.table([("Term","Istilah"),("Meaning","Arti")],[(g[0],g[1]) for g in GLOSS] if all(len(g)==2 for g in GLOSS) else [(g[0],g[-1]) for g in GLOSS],[4.5,12.5],small=True)
