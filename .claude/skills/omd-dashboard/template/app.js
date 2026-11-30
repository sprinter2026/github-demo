(function(){
'use strict';
const D=/*DATA*/;
let VIEW=location.hash==='#in-depth'?'depth':'home';
const MN_EN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MN_ID=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
let MN=MN_EN,LANG='en';
const I=(en,id)=>LANG==='id'?id:en;
const ID_DICT={"Revenue (before tax)": "Pendapatan (sebelum pajak)", "Revenue (after tax)": "Pendapatan (setelah pajak)","Home": "Beranda", "In-Depth Analysis": "Analisis Mendalam", "EXECUTIVE DASHBOARD": "DASBOR EKSEKUTIF", "IN-DEPTH ANALYSIS": "ANALISIS MENDALAM", "Open in-depth analysis →": "Buka analisis mendalam →", "← Back to Home": "← Kembali ke Beranda", "Platform": "Platform", "Year": "Tahun", "Month": "Bulan", "Revenue": "Pendapatan", "Compare": "Bandingkan", "All": "Semua", "Before tax": "Sebelum pajak", "After tax": "Setelah pajak", "YoY vs prior year": "YoY vs tahun lalu", "Reset filters": "Atur ulang filter", "Select at least one platform, year and month to see results.": "Pilih minimal satu platform, tahun, dan bulan untuk melihat hasil.", "Headlines": "Sorotan utama", "auto-generated from the current filters": "dibuat otomatis dari filter saat ini", "Executive summary": "Ringkasan eksekutif", "OMD Monthly Performance Dashboard": "Dasbor Kinerja Bulanan OMD", "Revenue in IDR · jt = million · M = billion (miliar) · rb = thousand": "Pendapatan dalam IDR · jt = juta · M = miliar · rb = ribu", "1 · Portfolio charts": "1 · Grafik portofolio", "Revenue, productivity, social reach and target tracking across platforms": "Pendapatan, produktivitas, jangkauan sosial, dan pelacakan target lintas platform", "2 · YouTube (All LMK)": "2 · YouTube (Semua LMK)", "3 · Website (tvOnenews.com)": "3 · Website (tvOnenews.com)", "Source sheet: Website": "Sheet sumber: Website", "4 · Social media": "4 · Media sosial", "5 · Monthly average & MoM comparison": "5 · Rata-rata bulanan & perbandingan MoM", "Average = mean of the monthly values in the selected months · MoM compares the latest selected month with the previous calendar month": "Rata-rata = rerata nilai bulanan pada bulan terpilih · MoM membandingkan bulan terpilih terbaru dengan bulan kalender sebelumnya", "Data notes & method": "Catatan data & metode", "Click a KPI card to zoom in; open In-Depth Analysis for charts and tables.": "Klik kartu KPI untuk memperbesar; buka Analisis Mendalam untuk grafik dan tabel.", "Hover any chart for data points.": "Arahkan kursor ke grafik untuk melihat titik data.", "Tracked revenue by platform": "Pendapatan terlacak per platform", "stacked column + YouTube share (line)": "kolom bertumpuk + pangsa YouTube (garis)", "Revenue per content unit": "Pendapatan per unit konten", "line · YouTube per video vs Website per article": "garis · YouTube per video vs Website per artikel", "Social reach by platform": "Jangkauan sosial per platform", "stacked column · impressions / views": "kolom bertumpuk · impresi / views", "Target tracker (reference targets)": "Pelacak target (target acuan)", "bar · achievement % in latest selected month": "batang · % pencapaian pada bulan terpilih terbaru", "Revenue & videos published": "Pendapatan & video dipublikasikan", "column (revenue) + line (videos), dual axis": "kolom (pendapatan) + garis (video), sumbu ganda", "Productivity: revenue per video & views per video": "Produktivitas: pendapatan per video & views per video", "line, dual axis": "garis, sumbu ganda", "Monetisation yield: revenue per 1,000 views & CPM": "Yield monetisasi: pendapatan per 1.000 views & CPM", "Reach funnel: impressions & CTR": "Corong jangkauan: impresi & CTR", "column (impressions) + line (CTR)": "kolom (impresi) + garis (CTR)", "Views & watch time": "Views & waktu tonton", "column (views) + line (watch hours)": "kolom (views) + garis (jam tonton)", "Monetisation: % of views monetised": "Monetisasi: % views termonetisasi", "area (% monetised) + column (monetised views)": "area (% termonetisasi) + kolom (views termonetisasi)", "Ad delivery: ad impressions & ad/views ratio": "Penayangan iklan: impresi iklan & rasio iklan/views", "column + line": "kolom + garis", "Engagement: likes, shares, comments & ER%": "Engagement: likes, shares, komentar & ER%", "stacked column + line": "kolom bertumpuk + garis", "Audience growth: subscribers gained": "Pertumbuhan audiens: subscriber baru", "column + line (subs per 1,000 views)": "kolom + garis (subscriber per 1.000 views)", "FTA vs Non-FTA revenue (before tax)": "Pendapatan FTA vs Non-FTA (sebelum pajak)", "stacked column + Non-FTA share (line)": "kolom bertumpuk + pangsa Non-FTA (garis)", "FTA vs Non-FTA productivity: views per video": "Produktivitas FTA vs Non-FTA: views per video", "line": "garis", "Revenue & pageviews": "Pendapatan & pageviews", "column (revenue) + line (pageviews)": "kolom (pendapatan) + garis (pageviews)", "Productivity: articles published & revenue per article": "Produktivitas: artikel dipublikasikan & pendapatan per artikel", "column (articles) + line (revenue/article)": "kolom (artikel) + garis (pendapatan/artikel)", "Traffic productivity: pageviews per article & revenue per PV": "Produktivitas trafik: pageviews per artikel & pendapatan per PV", "Audience: users, sessions & engagement rate": "Audiens: pengguna, sesi & engagement rate", "grouped column + line": "kolom berkelompok + garis", "Quality: bounce rate & session duration": "Kualitas: bounce rate & durasi sesi", "Channel mix: share of tracked channel pageviews": "Komposisi kanal: pangsa pageviews kanal terlacak", "100% stacked column": "kolom bertumpuk 100%", "Impressions / views by platform": "Impresi / views per platform", "multi-line": "multi-garis", "Engagement rate by platform": "Engagement rate per platform", "multi-line · engagement ÷ impressions": "multi-garis · engagement ÷ impresi", "Posts published by platform": "Posting dipublikasikan per platform", "grouped column": "kolom berkelompok", "Productivity: impressions per post": "Produktivitas: impresi per posting", "line · log scale": "garis · skala log", "Productivity: engagement per post": "Produktivitas: engagement per posting", "Followers by platform": "Pengikut per platform", "Net follower adds per month": "Tambahan pengikut bersih per bulan", "grouped column · change vs previous month": "kolom berkelompok · perubahan vs bulan sebelumnya", "Reach (Instagram & Facebook)": "Jangkauan (Instagram & Facebook)", "Instagram format mix: impressions": "Komposisi format Instagram: impresi", "stacked column · Reel / Carousel / Image": "kolom bertumpuk · Reel / Carousel / Gambar", "Instagram format quality: engagement rate": "Kualitas format Instagram: engagement rate", "Instagram format productivity: impressions per post": "Produktivitas format Instagram: impresi per posting", "column · Reel / Carousel / Image": "kolom · Reel / Carousel / Gambar", "YouTube revenue": "Pendapatan YouTube", "Website programmatic revenue": "Pendapatan programatik Website", "YouTube share of revenue": "Pangsa YouTube dari pendapatan", "YouTube revenue / video": "Pendapatan YouTube / video", "Website revenue / article": "Pendapatan Website / artikel", "Achievement": "Pencapaian", "Same month prior year (vs same target)": "Bulan yang sama tahun lalu (vs target yang sama)", "Videos published": "Video dipublikasikan", "Revenue / video": "Pendapatan / video", "Views / video": "Views / video", "Revenue / 1,000 views": "Pendapatan / 1.000 views", "CPM (as reported)": "CPM (sesuai laporan)", "Impressions": "Impresi", "Views": "Views", "Watch time (hours)": "Waktu tonton (jam)", "Monetised views": "Views termonetisasi", "% views monetised": "% views termonetisasi", "Ad impressions": "Impresi iklan", "Ad impressions per view": "Impresi iklan per view", "Likes": "Likes", "Shares": "Shares", "Comments": "Komentar", "Engagement rate (ER)": "Engagement rate (ER)", "Subscribers gained": "Subscriber baru", "Subs per 1,000 views": "Subscriber per 1.000 views", "FTA revenue": "Pendapatan FTA", "Non-FTA (+mirroring) revenue": "Pendapatan Non-FTA (+mirroring)", "Non-FTA share of revenue": "Pangsa Non-FTA dari pendapatan", "FTA views / video": "Views FTA / video", "Non-FTA views / video": "Views Non-FTA / video", "FTA videos": "Video FTA", "Non-FTA videos": "Video Non-FTA", "Programmatic revenue": "Pendapatan programatik", "Pageviews": "Pageviews", "Articles published": "Artikel dipublikasikan", "Revenue / article": "Pendapatan / artikel", "Pageviews / article": "Pageviews / artikel", "Revenue / pageview": "Pendapatan / pageview", "Total users": "Total pengguna", "Sessions": "Sesi", "Engaged-session rate": "Rasio sesi engaged", "Bounce rate": "Bounce rate", "Avg session duration": "Rata-rata durasi sesi", "News": "Berita", "Sport": "Olahraga", "Others": "Lainnya", "Image": "Gambar", "Total tracked revenue": "Total pendapatan terlacak", "YouTube revenue per video": "Pendapatan YouTube per video", "Website revenue per article": "Pendapatan Website per artikel", "Combined social impressions": "Total impresi media sosial", "Revenue per video": "Pendapatan per video", "Views per video": "Views per video", "Revenue per 1,000 views": "Pendapatan per 1.000 views", "Reported CPM": "CPM yang dilaporkan", "Watch time": "Waktu tonton", "Share of views monetised": "Pangsa views termonetisasi", "Total engagement actions": "Total aksi engagement", "FTA views per video": "Views FTA per video", "Non-FTA views per video": "Views Non-FTA per video", "Revenue per article": "Pendapatan per artikel", "Pageviews per article": "Pageviews per artikel", "Revenue per pageview": "Pendapatan per pageview", "Users": "Pengguna", "Average session duration": "Rata-rata durasi sesi", "Non-FTA revenue": "Pendapatan Non-FTA", "monetised share": "pangsa monetisasi", "bounce rate": "bounce rate", "views": "views", "pageviews": "pageviews", "sessions": "sesi", "revenue": "pendapatan", "videos published": "video yang dipublikasikan", "articles published": "artikel yang dipublikasikan", "output": "output", "yield per article": "yield per artikel", "impressions": "impresi", "engagement rate": "engagement rate", "posting volume": "volume posting", "impressions per post": "impresi per posting", "engagement per post": "engagement per posting", "follower base": "basis pengikut", "reach": "jangkauan", "Articles": "Artikel", "Videos": "Video", "Revenue (after tax)": "Pendapatan (setelah pajak)", "Highest": "Tertinggi", "Lowest": "Terendah", "Avg view duration": "Rata-rata durasi tonton", "Views monetised": "Views termonetisasi", "All engagement actions": "Seluruh aksi engagement", "Pages per session": "Halaman per sesi", "Bounce rate (lower is better)": "Bounce rate (lebih rendah lebih baik)", "Impressions / views": "Impresi / views", "Posts published": "Posting dipublikasikan", "Engagement": "Engagement", "Engagement rate": "Engagement rate", "Impressions / post": "Impresi / posting", "Engagement / post": "Engagement / posting", "Followers": "Pengikut", "Net follower adds": "Tambahan pengikut bersih", "Reach": "Jangkauan", "Posts": "Posting", "YouTube · FTA vs Non-FTA": "YouTube · FTA vs Non-FTA", "Total tracked revenue (YouTube + Website)": "Total pendapatan terlacak (YouTube + Website)", "Website revenue": "Pendapatan Website", "Website pageviews": "Pageviews Website", "YouTube views": "Views YouTube", "Social engagement rate (blended)": "Engagement rate media sosial (gabungan)", "Social impressions per post": "Impresi media sosial per posting", "Social followers (combined)": "Pengikut media sosial (gabungan)", "The video volume of": "Volume video sebesar", "The yield of": "Yield sebesar", "The views per video of": "Views per video sebesar", "The revenue per 1,000 views of": "Pendapatan per 1.000 views sebesar", "The pageviews of": "Pageviews sebesar", "The article volume of": "Volume artikel sebesar", "The pageviews per article of": "Pageviews per artikel sebesar", "The revenue per pageview of": "Pendapatan per pageview sebesar", "The target of": "Target sebesar"};
const L=s=>LANG==='id'&&ID_DICT[s]!==undefined?ID_DICT[s]:s;

const PLAT={web:'Website',yt:'YouTube',ig:'Instagram',fb:'Facebook',tt:'TikTok',x:'X (Twitter)'};
const SOC=['ig','fb','tt','x'];
const PC={yt:'--c8',web:'--c1',ig:'--c5',fb:'--c3',tt:'--c2',x:'--c4'};
const LATEST_Y=String(Math.max(...D.yt.map(r=>+r.m.slice(0,4))));
const state={plat:new Set(Object.keys(PLAT)),years:new Set([LATEST_Y]),months:new Set([1,2,3,4,5,6,7,8,9,10,11,12]),tax:'before',yoy:true};
const $=s=>document.querySelector(s)||document.createElement('div');
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const EXTRA=['#84cc16','#0ea5e9','#a855f7','#64748b'];
const pal=i=>i<8?css('--c'+(i+1)):EXTRA[(i-8)%4];
function alpha(hex,a){hex=hex.replace('#','');if(hex.length===3)hex=hex.split('').map(c=>c+c).join('');const n=parseInt(hex,16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}

/* ---------- formatting ---------- */
const nf=(v,d=0)=>v.toLocaleString(LANG==='id'?'id-ID':'en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const ok=v=>v!=null&&isFinite(v);
function fN(v){if(!ok(v))return '–';const a=Math.abs(v);if(a>=1e9)return nf(v/1e9,2)+' M';if(a>=1e6)return nf(v/1e6,1)+' jt';return nf(v,a<100&&v%1?1:0)}
function fRp(v){if(!ok(v))return '–';const a=Math.abs(v);if(a>=1e9)return 'Rp '+nf(v/1e9,2)+' M';if(a>=1e6)return 'Rp '+nf(v/1e6,1)+' jt';if(a>=1e3)return 'Rp '+nf(v/1e3,1)+' rb';return 'Rp '+nf(v,2)}
function fDur(s){if(!ok(s))return '–';s=Math.round(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
const FK={rp:fRp,n:fN,p1:v=>ok(v)?nf(v*100,1)+'%':'–',p2:v=>ok(v)?nf(v*100,2)+'%':'–',dur:fDur,x:v=>ok(v)?nf(v,2):'–',rpv:v=>ok(v)?'Rp '+nf(v,2):'–',hrs:v=>ok(v)?nf(v,0)+I(' h',' jam'):'–'};
const F=(k,v)=>FK[k](v);
const pc=x=>ok(x)?(x>=0?'+':'−')+nf(Math.abs(x)*100,1)+'%':'n/a';
const pp=x=>ok(x)?(x>=0?'+':'−')+nf(Math.abs(x)*100,2)+' pp':'n/a';
const arrow=x=>x>0?'▲':x<0?'▼':'■';

/* ---------- load & derive ---------- */
function ym(k){const [y,m]=k.split('-').map(Number);return {y,mo:m}}
function prep(arr){arr.sort((a,b)=>a.m<b.m?-1:1);arr.forEach((r,i)=>{const t=ym(r.m);r.y=t.y;r.mo=t.mo;r.l=MN[t.mo-1]+'-'+String(t.y).slice(2);r.idx=t.y*12+t.mo;r.prev=null});
  arr.forEach((r,i)=>{if(i>0&&arr[i-1].idx===r.idx-1)r.prev=arr[i-1]});
  const mp={};arr.forEach(r=>mp[r.m]=r);arr.forEach(r=>{r.py=mp[(r.y-1)+'-'+String(r.mo).padStart(2,'0')]||null});return arr}
Object.keys(D).forEach(k=>{if(k==='_notes'||k==='_meta')return;
  D[k]=D[k].filter(r=>Object.keys(r).some(f=>f!=='m'&&f!=='src'&&typeof r[f]==='number'&&isFinite(r[f])));prep(D[k])});
const COV=k=>{const a=D[k];return a.length?g0(a[0].m)+I(' to ',' sampai ')+g0(a[a.length-1].m):'n/a'};
const div=(a,b)=>ok(a)&&ok(b)&&b!==0?a/b:null;
const REV=()=>state.tax==='before'?'rev':'revAT';
D.yt.forEach(r=>{r.rvid=div(state.tax==='before'?r.rev:r.revAT,r.vid)});
D.web.forEach(r=>{r.rpa=div(r.rev,r.art);r.pva=div(r.pv,r.art);r.engR=div(r.eng,r.sess);r.pps=div(r.pv,r.sess);
  const chs=['news','bola','sport','daerah','lifestyle','ekonomi','religi','wp','video','livestream','comments','others'];r.chSum=chs.reduce((a,c)=>a+(r['ch_'+c]||0),0)});
['ig','fb','tt','x','igc','igi','igr'].forEach(k=>D[k].forEach(r=>{r.er=div(r.eng,r.imp);r.ipp=div(r.imp,r.posts);r.epp=div(r.eng,r.posts);
  r.net=r.prev&&ok(r.fol)&&ok(r.prev.fol)?r.fol-r.prev.fol:null;r.folg=r.prev&&ok(r.fol)&&ok(r.prev.fol)&&r.prev.fol?r.fol/r.prev.fol-1:null;r.rr=div(r.reach,r.fol)}));
D.fta.forEach(r=>{r.nShare=div(r.nRev,r.tRev);r.fvv=div(r.fViews,r.fVid);r.nvv=div(r.nViews,r.nVid);r.nVs=div(r.nViews,r.tViews)});
const byM={};['yt','web','ig','fb','tt','x','igc','igi','igr','fta'].forEach(k=>{byM[k]={};D[k].forEach(r=>byM[k][r.m]=r)});
const g=(s,m)=>byM[s][m]||null;
const v=(s,r,fn)=>{const x=g(s,r.m);return x?fn(x):null};
/* revenue getters honour tax toggle */
function pk(k){const t=ym(k);const i=t.y*12+t.mo-2;return Math.floor(i/12)+'-'+String(i%12+1).padStart(2,'0')}
function syn(k,depth){const t=ym(k);const r={m:k,y:t.y,mo:t.mo,l:MN[t.mo-1]+'-'+String(t.y).slice(2),idx:t.y*12+t.mo,prev:null};
  r.py=null;if(depth<1){const p=pk(k);if(g('yt',p)||g('web',p)||g('x',p))r.prev=syn(p,depth+1);const y=(t.y-1)+'-'+String(t.mo).padStart(2,'0');if(g('yt',y)||g('web',y)||g('x',y))r.py=syn(y,1)}return r}
const mkRows=keys=>keys.map(k=>syn(k,0));
const ytRev=r=>r[REV()];
const ytRvid=r=>div(ytRev(r),r.vid);
const ytRpm=r=>div(ytRev(r),r.views)*1000;

/* ---------- data-check flags (computed from data) ---------- */
const FLAGS={yt:{},web:{}};
(function(){
  const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const m=mean(a);return Math.sqrt(mean(a.map(x=>(x-m)**2)))};
  const rules={yt:{rate:[['ctr','CTR','p1'],['pMon','monetised share','p1']],vol:[['views','views','n']]},web:{rate:[['bounce','bounce rate','p1']],vol:[['pv','pageviews','n'],['sess','sessions','n']]}};
  ['yt','web'].forEach(p=>{const arr=D[p];arr.slice(-6).forEach(r=>{const i=arr.indexOf(r),prior=arr.slice(Math.max(0,i-8),i);if(prior.length<5)return;const msgs=[];
    rules[p].rate.forEach(([f,l,fk])=>{const v=r[f],pr=prior.map(x=>x[f]).filter(ok);if(!ok(v)||pr.length<5)return;const m=mean(pr),s=sd(pr);if(s>0&&m&&Math.abs(v-m)/s>3&&Math.abs(v/m-1)>.35)msgs.push({k:'rate',l,fk,v,m,n:pr.length})});
    rules[p].vol.forEach(([f,l,fk])=>{const v=r[f],q=r.prev?r.prev[f]:null;if(ok(v)&&ok(q)&&q>0&&v/q-1<-.6)msgs.push({k:'drop',l,fk,pct:v/q-1,q,v})});
    if(msgs.length)FLAGS[p][r.m]=msgs})})
})();
const flagStr=ms=>I('Data check: ','Pemeriksaan data: ')+ms.map(x=>x.k==='rate'?I(`${L(x.l)} ${F(x.fk,x.v)} vs ${F(x.fk,x.m)} average of the prior ${x.n} months`,`${L(x.l)} ${F(x.fk,x.v)} vs rata-rata ${F(x.fk,x.m)} dari ${x.n} bulan sebelumnya`):`${L(x.l)} ${pc(x.pct)} MoM (${F(x.fk,x.q)} → ${F(x.fk,x.v)})`).join('; ')+I('. Outside the recent range; verify with the data owner before reading it as a business trend.','. Di luar rentang terbaru; verifikasi dengan pemilik data sebelum menafsirkannya sebagai tren bisnis.');

/* ---------- selection ---------- */
const inSel=r=>state.years.has(String(r.y))&&state.months.has(r.mo);
const sel=s=>D[s].filter(inSel);

/* ---------- stats & text ---------- */
function S(rows,fn){
  const pts=rows.map(r=>({r,v:fn(r)})).filter(p=>ok(p.v));
  if(!pts.length)return null;
  const last=pts[pts.length-1],vals=pts.map(p=>p.v),sum=vals.reduce((a,b)=>a+b,0),avg=sum/vals.length;
  const pv=last.r.prev?fn(last.r.prev):null;
  const pyv0=last.r.py?fn(last.r.py):null,pyv=ok(pyv0)?pyv0:null;
  const both=pts.filter(p=>p.r.py&&ok(fn(p.r.py))),bc=both.length?both.reduce((a,p)=>a+p.v,0)/both.length:null,bp=both.length?both.reduce((a,p)=>a+fn(p.r.py),0)/both.length:null;
  return {py:pyv,yoy:pyv!=null&&pyv!==0?last.v/pyv-1:null,yoyD:pyv!=null?last.v-pyv:null,nB:both.length,avgPY:bp,avgYoY:bp?bc/bp-1:null,avgYoYD:bp!=null?bc-bp:null,n:pts.length,last:last.v,lr:last.r,prev:ok(pv)?pv:null,mom:ok(pv)&&pv!==0?last.v/pv-1:null,avg,sum,
    vsAvg:avg?last.v/avg-1:null,max:pts.reduce((a,b)=>b.v>a.v?b:a),min:pts.reduce((a,b)=>b.v<a.v?b:a),first:pts[0],vals,pts};
}
const verb=(x,t)=>x>t?I('rose','naik'):x<-t?I('fell','turun'):I('was flat','stabil');
function T(name,s,fk,o={}){
  if(!s)return '';name=L(name);
  let m;
  if(s.prev==null)m=I(`${name} was ${F(fk,s.last)} in ${s.lr.l} (no prior month in the file for MoM)`,`${name} sebesar ${F(fk,s.last)} pada ${s.lr.l} (tidak ada bulan sebelumnya dalam file untuk MoM)`);
  else if(o.pp){const d=s.last-s.prev;m=Math.abs(d)<.0005?I(`${name} was flat MoM at ${F(fk,s.last)}`,`${name} stabil secara MoM di ${F(fk,s.last)}`):I(`${name} ${d>0?'rose':'fell'} ${nf(Math.abs(d)*100,2)} pp MoM to ${F(fk,s.last)}`,`${name} ${d>0?'naik':'turun'} ${nf(Math.abs(d)*100,2)} pp MoM menjadi ${F(fk,s.last)}`)}
  else m=Math.abs(s.mom)<.005?I(`${name} was flat MoM at ${F(fk,s.last)}`,`${name} stabil secara MoM di ${F(fk,s.last)}`):I(`${name} ${verb(s.mom,.005)} ${nf(Math.abs(s.mom)*100,1)}% MoM to ${F(fk,s.last)}`,`${name} ${verb(s.mom,.005)} ${nf(Math.abs(s.mom)*100,1)}% MoM menjadi ${F(fk,s.last)}`);
  if(s.n>1&&!o.noAvg){const x=o.pp?pp(s.last-s.avg):pc(s.vsAvg);m+=I(` (${x} vs the ${s.n}-month average of ${F(fk,s.avg)})`,` (${x} vs rata-rata ${s.n} bulan sebesar ${F(fk,s.avg)})`)}
  return m+'. ';
}
const PK=(s,fk)=>s&&s.n>=3?I(`Peak ${s.max.r.l} (${F(fk,s.max.v)}), low ${s.min.r.l} (${F(fk,s.min.v)}). `,`Puncak ${s.max.r.l} (${F(fk,s.max.v)}), terendah ${s.min.r.l} (${F(fk,s.min.v)}). `):'';
function REL(a,b,na,nb){if(!a||!b||a.mom==null||b.mom==null)return '';const same=(a.mom>=0)===(b.mom>=0);na=L(na);nb=L(nb);return same?I(`${na} and ${nb} moved in the same direction MoM. `,`${na} dan ${nb} bergerak ke arah yang sama secara MoM. `):I(`${na} and ${nb} moved in opposite directions MoM. `,`${na} dan ${nb} bergerak ke arah berlawanan secara MoM. `)}
function corr(a,b){const n=a.length;if(n<6)return null;const ma=a.reduce((x,y)=>x+y,0)/n,mb=b.reduce((x,y)=>x+y,0)/n;let sab=0,sa=0,sb=0;for(let i=0;i<n;i++){sab+=(a[i]-ma)*(b[i]-mb);sa+=(a[i]-ma)**2;sb+=(b[i]-mb)**2}return sa&&sb?sab/Math.sqrt(sa*sb):null}
function CORR(rows,f1,f2,n1,n2){const p=rows.map(r=>[f1(r),f2(r)]).filter(x=>ok(x[0])&&ok(x[1]));const r=corr(p.map(x=>x[0]),p.map(x=>x[1]));if(r==null)return '';n1=L(n1);n2=L(n2);const st=Math.abs(r)>=.7?I('strong','kuat'):Math.abs(r)>=.4?I('moderate','sedang'):I('weak','lemah');return I(`Across the ${p.length} selected months, ${n1} and ${n2} show a ${st} ${r>=0?'positive':'negative'} correlation (r = ${nf(r,2)}). `,`Selama ${p.length} bulan terpilih, ${n1} dan ${n2} menunjukkan korelasi ${r>=0?'positif':'negatif'} yang ${st} (r = ${nf(r,2)}). `)}
function flagText(plat,rows){const f=FLAGS[plat]||{};const hit=rows.filter(r=>f[r.m]);return hit.length?hit.map(r=>`⚠ ${r.l}: ${flagStr(f[r.m])}`):[]}

const pyl=r=>r.py?r.py.l:MN[r.mo-1]+'-'+String(r.y-1).slice(2);
const plus12=k=>{const t=ym(k);return g0((t.y+1)+'-'+String(t.mo).padStart(2,'0'))};
function yoyIns(cfg,rows){
  if(!state.yoy)return '';
  const D0=cfg.data.datasets.filter(d=>!d.isPY&&d._py);
  let li=-1;for(let i=rows.length-1;i>=0;i--){if(cfg.data.datasets.some(d=>!d.isPY&&ok(d.data[i]))){li=i;break}}
  if(li<0)return '';
  const r=rows[li],items=[];
  D0.forEach(d=>{const c=d.data[li],p=d._py[li];if(!ok(c)||!ok(p))return;
    if(d.isPP){const y=c-p;items.push({d,c,p,txt:pp(y),score:Math.abs(y)*500})}
    else if(p>0&&c>=0){const y=c/p-1;items.push({d,c,p,txt:pc(y),score:Math.abs(y)*100})}
    else items.push({d,c,p,txt:'n/m',score:0})});
  if(!items.length)return I(`No prior-year data for ${r.l} (${pyl(r)}) in the file, so YoY cannot be shown for this chart.`,`Tidak ada data tahun lalu untuk ${r.l} (${pyl(r)}) dalam file, sehingga YoY tidak dapat ditampilkan untuk grafik ini.`);
  const top=items.length>3?items.slice().sort((a,b)=>b.score-a.score).slice(0,3):items;
  let t=`${r.l} vs ${pyl(r)}: `+top.map(i=>`${i.d.label} ${i.txt} (${F(i.d.fk,i.c)} vs ${F(i.d.fk,i.p)})`).join('; ')+'. ';
  if(items.length>3)t+=I('Largest movers shown. ','Perubahan terbesar ditampilkan. ');
  const f=D0[0];if(f){let n=0,sc=0,sp=0;f.data.forEach((c,i)=>{const p=f._py[i];if(ok(c)&&ok(p)){n++;sc+=c;sp+=p}});
    if(n>=2&&sp){const x=f.isPP?pp(sc/n-sp/n):sp>0?pc(sc/sp-1):null;if(x)t+=I(`Across ${n} comparable months, average ${f.label} is ${x} vs the same months last year.`,`Dari ${n} bulan yang dapat dibandingkan, rata-rata ${f.label} ${x} dibanding bulan yang sama tahun lalu.`)}}
  return t;
}
/* ---------- chart builders ---------- */
let charts={};
function themeOpts(){return {text:css('--muted'),grid:css('--line'),panel:css('--panel'),ink:css('--ink')}}
function ds(rows,label,fn,o={}){
  const c=o.col!=null?o.col:(o.ci||0),color=typeof c==='string'?c:pal(c);
  const type=o.type||'line',data=rows.map(r=>{const x=fn(r);return ok(x)?x:null});
  const mom=rows.map(r=>{if(!r.prev)return null;const a=fn(r),b=fn(r.prev);return ok(a)&&ok(b)?(o.pp?a-b:(b?a/b-1:null)):null});
  const d={type,label:L(label),data,fk:o.fk||'n',mom,isPP:!!o.pp,_fn:fn,yAxisID:o.axis||'y',order:o.order!=null?o.order:(type==='line'?0:1),_color:color};
  if(type==='bar'){d.backgroundColor=alpha(color,.88);d.borderColor=alpha(color,.88);d.borderWidth=0;d.borderRadius=3;if(o.stack)d.stack=o.stack}
  else{d.borderColor=color;d.backgroundColor=o.fill?alpha(color,.22):color;d.fill=!!o.fill;d.tension=.3;d.borderWidth=2.6;d.pointRadius=rows.length>24?0:3;d.pointHoverRadius=7;d.pointBackgroundColor=color;d.borderDash=o.dash||[];if(o.stack){d.stack=o.stack}}
  return d;
}
function pyClone(d,rows){
  if(!state.yoy||!d._fn)return null;
  const data=rows.map(r=>{if(!r.py)return null;const x=d._fn(r.py);return ok(x)?x:null});
  if(!data.some(ok))return null;
  const c={...d,label:d.label+I(' (prior year)',' (tahun lalu)'),data,isPY:true,_of:d.label,_fn:null,mom:[]};
  if(d.type==='bar'){c.backgroundColor=alpha(d._color,.28);c.borderColor=alpha(d._color,.9);c.borderWidth=1.5;c.stack=d.stack?'py-'+d.stack:undefined;c.borderRadius=3}
  else{c.borderDash=[6,4];c.borderWidth=2;c.pointRadius=rows.length>24?0:2.5;c.pointStyle='rectRot';c.fill=false;c.backgroundColor=alpha(d._color,.25);c.borderColor=alpha(d._color,.75);c.pointBackgroundColor=alpha(d._color,.75);c.pointHoverRadius=5}
  d._py=data;return c;
}
function build(rows,datasets,o={}){
  const base=datasets,all=[...base,...base.map(d=>pyClone(d,rows)).filter(Boolean)];
  const t=themeOpts(),scales={x:{stacked:!!o.stacked,grid:{display:false},ticks:{color:t.text,maxRotation:0,autoSkip:true,maxTicksLimit:rows.length>18?12:20}}};
  scales.y={stacked:!!o.stacked,position:'left',type:o.log?'logarithmic':'linear',beginAtZero:!o.log&&!o.noZero,min:o.ymin,max:o.ymax,grid:{color:t.grid},ticks:{color:t.text,callback:function(x){if(o.log){const e=Math.pow(10,Math.floor(Math.log10(x))),m=Math.round(x/e);if(![1,2,5].includes(m))return ''}return F(o.fy||datasets[0].fk,x)}},title:{display:!!o.ty,text:o.ty,color:t.text,font:{size:10}}};
  if(datasets.some(d=>d.yAxisID==='y1'))scales.y1={position:'right',beginAtZero:!o.noZero1,grid:{drawOnChartArea:false},ticks:{color:t.text,callback:x=>F(o.fy1||(datasets.find(d=>d.yAxisID==='y1').fk),x)},title:{display:!!o.ty1,text:o.ty1,color:t.text,font:{size:10}},min:o.y1min,max:o.y1max};
  return {type:'bar',data:{labels:rows.map(r=>r.l),datasets:all},_rows:rows,_plat:o.plat,options:{responsive:true,maintainAspectRatio:false,animation:{duration:350},interaction:{mode:'index',intersect:false},
    plugins:{legend:{position:'bottom',labels:{color:t.text,usePointStyle:true,boxWidth:8,font:{size:11},filter:(it,data)=>!data.datasets[it.datasetIndex].isPY},onClick:(e,it,lg)=>{const ch=lg.chart,i=it.datasetIndex,vis=ch.isDatasetVisible(i),lab=ch.data.datasets[i].label;ch.setDatasetVisibility(i,!vis);ch.data.datasets.forEach((d,j)=>{if(d.isPY&&d._of===lab)ch.setDatasetVisibility(j,!vis)});ch.update()}},
      tooltip:{backgroundColor:t.ink,titleColor:css('--bg'),bodyColor:css('--bg'),padding:10,boxPadding:4,usePointStyle:true,filter:i=>!i.dataset.isPY,
        callbacks:{label:c=>{const d=c.dataset,val=c.parsed.y;if(!ok(val))return ` ${d.label}: ${I('no data','tidak ada data')}`;let s=` ${d.label}: ${F(d.fk,val)}`;const m=d.mom&&d.mom[c.dataIndex];if(ok(m))s+=d.isPP?`   ${arrow(m)} ${pp(m)} MoM`:`   ${arrow(m)} ${pc(m)} MoM`;const p=d._py?d._py[c.dataIndex]:null;if(ok(p)){const y=d.isPP?val-p:(p?val/p-1:null);if(ok(y))return [s,`     YoY ${arrow(y)} ${d.isPP?pp(y):pc(y)}  (${I('prior year','tahun lalu')} ${F(d.fk,p)})`]}return s},
          afterBody:items=>{const r=rows[items[0].dataIndex],f=o.plat&&FLAGS[o.plat]&&r&&FLAGS[o.plat][r.m];return f?['',I('⚠ Data check flagged for this month','⚠ Pemeriksaan data ditandai untuk bulan ini'),I('   (details under the chart)','   (rincian di bawah grafik)')]:[]}}}},
    scales},plugins:o.plugins||[]};
}
function flagMarks(cfg,rows,plat){const f=FLAGS[plat]||{};cfg.data.datasets.forEach(d=>{if(d.isPY)return;rows.forEach((r,i)=>{if(!f[r.m])return;if(d.type==='bar'){d.borderColor=Array.isArray(d.borderColor)?d.borderColor:rows.map(()=>d.backgroundColor);d.borderWidth=Array.isArray(d.borderWidth)?d.borderWidth:rows.map(()=>0);d.borderColor[i]='#ef4444';d.borderWidth[i]=3}else{d.pointRadius=Array.isArray(d.pointRadius)?d.pointRadius:rows.map(()=>d.pointRadius);d.pointBackgroundColor=Array.isArray(d.pointBackgroundColor)?d.pointBackgroundColor:rows.map(()=>d._color);d.pointRadius[i]=8;d.pointBackgroundColor[i]='#ef4444'}})})}

/* ---------- card definitions ---------- */
const defs=[];
function def(sec,id,title,sub,ci,fn,vis){defs.push({sec,id,title,sub,ci,fn,vis:vis||(()=>true)})}
const socSel=()=>SOC.filter(p=>state.plat.has(p));

/* ===== EXEC ===== */
def('exec','e-rev','Tracked revenue by platform','stacked column + YouTube share (line)',0,()=>{
  const ps=['yt','web'].filter(p=>state.plat.has(p));const keys=[...new Set(ps.flatMap(p=>sel(p).map(r=>r.m)))].sort();
  const rows=mkRows(keys);
  const yv=r=>{const x=g('yt',r.m);return x?ytRev(x):null},wv=r=>{const x=g('web',r.m);return x?x.rev:null};
  const A=[];
  if(state.plat.has('yt'))A.push(ds(rows,'YouTube revenue',yv,{type:'bar',col:7,fk:'rp',stack:'rev'}));
  if(state.plat.has('web'))A.push(ds(rows,'Website programmatic revenue',wv,{type:'bar',col:0,fk:'rp',stack:'rev'}));
  const share=r=>ok(yv(r))&&ok(wv(r))?yv(r)/(yv(r)+wv(r)):null;
  if(ps.length===2)A.push(ds(rows,'YouTube share of revenue',share,{type:'line',col:5,fk:'p1',axis:'y1',pp:true}));
  const cfg=build(rows,A,{stacked:true,fy:'rp',fy1:'p1',y1max:1,y1min:0});
  const tot=r=>(state.plat.has('yt')?(yv(r)||0):0)+(state.plat.has('web')?(wv(r)||0):0);
  const st=S(rows,tot);let ins=T('Total tracked revenue',st,'rp')+PK(st,'rp');
  if(ps.length===2){const sh=S(rows,share);if(sh)ins+=I(`YouTube contributed ${F('p1',sh.last)} of tracked revenue in ${sh.lr.l}${sh.n>1?' (average '+F('p1',sh.avg)+')':''}. `,`YouTube menyumbang ${F('p1',sh.last)} dari pendapatan terlacak pada ${sh.lr.l}${sh.n>1?' (rata-rata '+F('p1',sh.avg)+')':''}. `)}
  return {cfg,ins,rows};
},()=>state.plat.has('yt')||state.plat.has('web'));

def('exec','e-prod','Revenue per content unit','line · YouTube per video vs Website per article',1,()=>{
  const rows=mkRows([...new Set(['yt','web'].filter(p=>state.plat.has(p)).flatMap(p=>sel(p).map(r=>r.m)))].sort());
  const A=[];
  if(state.plat.has('yt'))A.push(ds(rows,'YouTube revenue / video',r=>v('yt',r,ytRvid),{col:7,fk:'rp'}));
  if(state.plat.has('web'))A.push(ds(rows,'Website revenue / article',r=>v('web',r,x=>x.rpa),{col:0,fk:'rp'}));
  const cfg=build(rows,A,{fy:'rp'});
  const a=S(rows,r=>v('yt',r,ytRvid)),b=S(rows,r=>v('web',r,x=>x.rpa));
  let ins=(state.plat.has('yt')?T('YouTube revenue per video',a,'rp'):'')+(state.plat.has('web')?T('Website revenue per article',b,'rp'):'');
  if(a&&b)ins+=I(`One YouTube video yielded ${nf(a.last/b.last,1)}× the revenue of one website article in ${a.lr.l}.`,`Satu video YouTube menghasilkan pendapatan ${nf(a.last/b.last,1)}× lipat dibanding satu artikel website pada ${a.lr.l}.`);
  return {cfg,ins,rows};
},()=>state.plat.has('yt')||state.plat.has('web'));

def('exec','e-soc','Social reach by platform','stacked column · impressions / views',3,()=>{
  const rows=sel('x');const ps=socSel();
  const A=ps.map(p=>ds(rows,PLAT[p],r=>v(p,r,x=>x.imp),{type:'bar',col:PC[p].replace('--c','')*1-1,fk:'n',stack:'s'}));
  const cfg=build(rows,A,{stacked:true,fy:'n'});
  const tot=r=>ps.reduce((a,p)=>a+(v(p,r,x=>x.imp)||0),0);
  const st=S(rows,tot);
  let ins=T('Combined social impressions',st,'n');
  const lead=ps.map(p=>({p,v:v(p,st.lr,x=>x.imp)||0})).sort((a,b)=>b.v-a.v)[0];
  if(lead)ins+=I(`${PLAT[lead.p]} delivered ${nf(lead.v/st.last*100,0)}% of them in ${st.lr.l}.`,`${PLAT[lead.p]} menyumbang ${nf(lead.v/st.last*100,0)}% di antaranya pada ${st.lr.l}.`);
  return {cfg,ins,rows};
},()=>socSel().length>0);

def('exec','e-tgt','Target tracker (reference targets)','bar · achievement % in latest selected month',5,()=>{
  const T0={web:[['Articles',9000,r=>r.art,'n'],['Pageviews',51e6,r=>r.pv,'n'],['Revenue',280e6,r=>r.rev,'rp']],yt:[['Videos',9000,r=>r.vid,'n'],['Views',185e6,r=>r.views,'n'],['Revenue (after tax)',775e6,r=>r.revAT,'rp']]};
  const items=[];['web','yt'].forEach(p=>{if(!state.plat.has(p))return;const rs=sel(p);const lr=rs[rs.length-1];if(!lr)return;T0[p].forEach(t=>items.push({l:PLAT[p]+' · '+L(t[0]),ach:t[2](lr)/t[1],val:t[2](lr),tg:t[1],fk:t[3],m:lr.l,pyV:lr.py?t[2](lr.py):null,pyA:lr.py&&ok(t[2](lr.py))?t[2](lr.py)/t[1]:null,pl:pyl(lr)}))});
  if(!items.length)return null;
  const rows=items.map(i=>({l:i.l}));
  const colors=items.map(i=>i.ach>=1?css('--c3'):i.ach>=.8?css('--c6'):i.ach>=.5?css('--c2'):css('--c8'));
  const d={type:'bar',label:L('Achievement'),data:items.map(i=>i.ach),backgroundColor:colors,borderRadius:4,fk:'tgt',mom:[],_items:items};
  const dsets=[d];if(state.yoy&&items.some(i=>ok(i.pyA)))dsets.push({type:'bar',label:L('Same month prior year (vs same target)'),data:items.map(i=>i.pyA),backgroundColor:alpha(css('--muted'),.3),borderColor:alpha(css('--muted'),.9),borderWidth:1.5,borderRadius:4,fk:'tgt',isPY:true,mom:[]});
  const t=themeOpts();
  const cfg={type:'bar',data:{labels:items.map(i=>i.l),datasets:dsets},_rows:rows,options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,animation:{duration:350},
    plugins:{legend:{display:false},tooltip:{backgroundColor:t.ink,titleColor:css('--bg'),bodyColor:css('--bg'),padding:10,filter:q=>!q.dataset.isPY,callbacks:{label:c=>{const i=items[c.dataIndex];const o=[I(` Achievement: ${nf(i.ach*100,1)}%`,` Pencapaian: ${nf(i.ach*100,1)}%`),I(` Actual (${i.m}): ${F(i.fk,i.val)}`,` Aktual (${i.m}): ${F(i.fk,i.val)}`),I(` Reference target: ${F(i.fk,i.tg)}`,` Target acuan: ${F(i.fk,i.tg)}`)];if(state.yoy&&ok(i.pyV))o.push(I(` Prior year (${i.pl}): ${F(i.fk,i.pyV)} = ${nf(i.pyA*100,1)}% of the same target`,` Tahun lalu (${i.pl}): ${F(i.fk,i.pyV)} = ${nf(i.pyA*100,1)}% dari target yang sama`));return o}}}},
    scales:{x:{beginAtZero:true,suggestedMax:1.2,grid:{color:t.grid},ticks:{color:t.text,callback:x=>nf(x*100,0)+'%'}},y:{grid:{display:false},ticks:{color:t.text}}}},
    plugins:[{id:'ref',afterDraw(ch){const x=ch.scales.x,y=ch.scales.y,c=ch.ctx;const px=x.getPixelForValue(1);c.save();c.strokeStyle=css('--ink');c.setLineDash([5,4]);c.lineWidth=1.5;c.beginPath();c.moveTo(px,y.top);c.lineTo(px,y.bottom);c.stroke();c.restore()}}]};
  const below=items.filter(i=>i.ach<.8),worst=items.slice().sort((a,b)=>a.ach-b.ach)[0],best=items.slice().sort((a,b)=>b.ach-a.ach)[0];
  const yb=state.yoy?(()=>{const y=items.filter(i=>ok(i.pyA)&&i.pyV);return y.length?I(`Against the same month last year, actual output is ahead on ${y.filter(i=>i.val>i.pyV).length} of ${y.length} indicators. `,`Dibandingkan bulan yang sama tahun lalu, capaian aktual lebih tinggi pada ${y.filter(i=>i.val>i.pyV).length} dari ${y.length} indikator. `):''})():'';
  const ins=I(`${items.length-below.length} of ${items.length} indicators reach 80% of their reference target; furthest behind: ${worst.l} (${nf(worst.ach*100,0)}%), closest: ${best.l} (${nf(best.ach*100,0)}%). `,`${items.length-below.length} dari ${items.length} indikator mencapai 80% dari target acuannya; paling tertinggal: ${worst.l} (${nf(worst.ach*100,0)}%), paling dekat: ${best.l} (${nf(best.ach*100,0)}%). `)+yb+I(`Targets come from the SUMMARY (Feb) sheet only and are applied here as monthly benchmarks [Medium confidence: the sheet does not state whether they are monthly].`,`Target hanya berasal dari sheet SUMMARY (Feb) dan diterapkan di sini sebagai tolok ukur bulanan [Keyakinan sedang: sheet tidak menyebutkan apakah target tersebut bulanan].`);
  return {cfg,ins,rows};
},()=>(state.plat.has('yt')||state.plat.has('web'))&&!!(D._meta&&D._meta.hasTargets));
FK.tgt=v=>nf(v*100,1)+'%';

/* ===== YOUTUBE ===== */
const yS=()=>sel('yt');
def('yt','y-rev','Revenue & videos published','column (revenue) + line (videos), dual axis',7,()=>{
  const rows=yS();const A=[ds(rows,state.tax==='before'?'Revenue (before tax)':'Revenue (after tax)',ytRev,{type:'bar',col:7,fk:'rp'}),ds(rows,'Videos published',r=>r.vid,{col:3,fk:'n',axis:'y1'})];
  const cfg=build(rows,A,{plat:'yt',fy:'rp',fy1:'n'});flagMarks(cfg,rows,'yt');
  const a=S(rows,ytRev),b=S(rows,r=>r.vid);
  return {cfg,rows,ins:T('Revenue',a,'rp')+T('Videos published',b,'n',{noAvg:true})+REL(a,b,'Revenue','output')+CORR(rows,ytRev,r=>r.vid,'revenue','videos published')+PK(a,'rp')};
});
def('yt','y-prod','Productivity: revenue per video & views per video','line, dual axis',2,()=>{
  const rows=yS();const A=[ds(rows,'Revenue / video',ytRvid,{col:7,fk:'rp'}),ds(rows,'Views / video',r=>div(r.views,r.vid),{col:0,fk:'n',axis:'y1'})];
  const cfg=build(rows,A,{plat:'yt',fy:'rp',fy1:'n'});flagMarks(cfg,rows,'yt');
  const a=S(rows,ytRvid),b=S(rows,r=>div(r.views,r.vid));
  let ins=T('Revenue per video',a,'rp')+T('Views per video',b,'n');
  if(a&&b&&a.mom!=null&&b.mom!=null&&a.mom<0&&b.mom>0)ins+=I('Views per video rose while revenue per video fell, so yield per view weakened (see monetisation chart). ','Views per video naik sementara pendapatan per video turun, sehingga hasil per view melemah (lihat grafik monetisasi). ');
  return {cfg,rows,ins};
});
def('yt','y-rpm','Monetisation yield: revenue per 1,000 views & CPM','line, dual axis',6,()=>{
  const rows=yS();const A=[ds(rows,'Revenue / 1,000 views',ytRpm,{col:5,fk:'rp'}),ds(rows,'CPM (as reported)',r=>r.cpm,{col:6,fk:'rp',axis:'y1'})];
  const cfg=build(rows,A,{plat:'yt',fy:'rp',fy1:'rp'});flagMarks(cfg,rows,'yt');
  const a=S(rows,ytRpm),b=S(rows,r=>r.cpm);
  return {cfg,rows,ins:T('Revenue per 1,000 views',a,'rp')+T('Reported CPM',b,'rp')+PK(a,'rp')};
});
def('yt','y-funnel','Reach funnel: impressions & CTR','column (impressions) + line (CTR)',0,()=>{
  const rows=yS();const A=[ds(rows,'Impressions',r=>r.imp,{type:'bar',col:0,fk:'n'}),ds(rows,'CTR',r=>r.ctr,{col:1,fk:'p1',axis:'y1',pp:true})];
  const cfg=build(rows,A,{plat:'yt',fy:'n',fy1:'p1'});flagMarks(cfg,rows,'yt');
  const a=S(rows,r=>r.imp),b=S(rows,r=>r.ctr),c=S(rows,r=>div(r.views,r.imp));
  return {cfg,rows,ins:T('Impressions',a,'n')+T('CTR',b,'p1',{pp:true})+(c?I(`Views per impression: ${F('p1',c.last)}. `,`Views per impresi: ${F('p1',c.last)}. `):'')};
});
def('yt','y-views','Views & watch time','column (views) + line (watch hours)',3,()=>{
  const rows=yS();const A=[ds(rows,'Views',r=>r.views,{type:'bar',col:3,fk:'n'}),ds(rows,'Watch time (hours)',r=>r.watch,{col:2,fk:'hrs',axis:'y1'})];
  const cfg=build(rows,A,{plat:'yt',fy:'n',fy1:'hrs'});flagMarks(cfg,rows,'yt');
  const a=S(rows,r=>r.views),b=S(rows,r=>r.watch),c=S(rows,r=>r.dur);
  return {cfg,rows,ins:T('Views',a,'n')+T('Watch time',b,'hrs',{noAvg:true})+(c?I(`Average view duration is ${F('dur',c.last)} (${c.n>1?c.mom!=null?(c.mom>=0?'+':'−')+nf(Math.abs(c.mom)*100,1)+'% MoM':'':''}). `,`Rata-rata durasi tonton ${F('dur',c.last)} (${c.n>1?c.mom!=null?(c.mom>=0?'+':'−')+nf(Math.abs(c.mom)*100,1)+'% MoM':'':''}). `).replace(' ()',''):'')};
});
def('yt','y-mon','Monetisation: % of views monetised','area (% monetised) + column (monetised views)',4,()=>{
  const rows=yS();const A=[ds(rows,'Monetised views',r=>r.monViews,{type:'bar',col:4,fk:'n'}),ds(rows,'% views monetised',r=>r.pMon,{col:2,fk:'p1',axis:'y1',pp:true,fill:true})];
  const cfg=build(rows,A,{plat:'yt',fy:'n',fy1:'p1',y1max:1,y1min:0});flagMarks(cfg,rows,'yt');
  const a=S(rows,r=>r.pMon),b=S(rows,r=>r.monViews);
  return {cfg,rows,ins:T('Share of views monetised',a,'p1',{pp:true})+T('Monetised views',b,'n',{noAvg:true})+PK(a,'p1')};
});
def('yt','y-ads','Ad delivery: ad impressions & ad/views ratio','column + line',5,()=>{
  const rows=yS();const A=[ds(rows,'Ad impressions',r=>r.adImp,{type:'bar',col:5,fk:'n'}),ds(rows,'Ad impressions per view',r=>r.adRatio,{col:3,fk:'x',axis:'y1'})];
  const cfg=build(rows,A,{plat:'yt',fy:'n',fy1:'x',noZero1:true});flagMarks(cfg,rows,'yt');
  const a=S(rows,r=>r.adImp),b=S(rows,r=>r.adRatio);
  return {cfg,rows,ins:T('Ad impressions',a,'n')+T('Ad impressions per view',b,'x')};
});
def('yt','y-eng','Engagement: likes, shares, comments & ER%','stacked column + line',1,()=>{
  const rows=yS();const A=[ds(rows,'Likes',r=>r.likes,{type:'bar',col:0,fk:'n',stack:'e'}),ds(rows,'Shares',r=>r.shares,{type:'bar',col:1,fk:'n',stack:'e'}),ds(rows,'Comments',r=>r.comments,{type:'bar',col:2,fk:'n',stack:'e'}),ds(rows,'Engagement rate (ER)',r=>r.er,{col:4,fk:'p2',axis:'y1',pp:true})];
  const cfg=build(rows,A,{plat:'yt',stacked:true,fy:'n',fy1:'p2'});flagMarks(cfg,rows,'yt');
  const a=S(rows,r=>r.actions),b=S(rows,r=>r.er);
  return {cfg,rows,ins:T('Total engagement actions',a,'n',{noAvg:true})+T('ER',b,'p2',{pp:true})+PK(b,'p2')};
});
def('yt','y-subs','Audience growth: subscribers gained','column + line (subs per 1,000 views)',3,()=>{
  const rows=yS();const A=[ds(rows,'Subscribers gained',r=>r.subs,{type:'bar',col:3,fk:'n'}),ds(rows,'Subs per 1,000 views',r=>div(r.subs,r.views)*1000,{col:4,fk:'x',axis:'y1'})];
  const cfg=build(rows,A,{plat:'yt',fy:'n',fy1:'x'});flagMarks(cfg,rows,'yt');
  const a=S(rows,r=>r.subs),b=S(rows,r=>div(r.subs,r.views)*1000);
  return {cfg,rows,ins:T('Subscribers gained',a,'n')+T('Subs per 1,000 views',b,'x',{noAvg:true})+PK(a,'n')};
});
const fS=()=>sel('fta');
def('yt','y-fta','FTA vs Non-FTA revenue (before tax)','stacked column + Non-FTA share (line)',7,()=>{
  const rows=fS();const A=[ds(rows,'FTA revenue',r=>r.fRev,{type:'bar',col:7,fk:'rp',stack:'r'}),ds(rows,'Non-FTA (+mirroring) revenue',r=>r.nRev,{type:'bar',col:1,fk:'rp',stack:'r'}),ds(rows,'Non-FTA share of revenue',r=>r.nShare,{col:3,fk:'p1',axis:'y1',pp:true})];
  const cfg=build(rows,A,{stacked:true,fy:'rp',fy1:'p1',y1min:0});
  const a=S(rows,r=>r.fRev),b=S(rows,r=>r.nRev),c=S(rows,r=>r.nShare);
  let ins=T('FTA revenue',a,'rp',{noAvg:true})+T('Non-FTA revenue',b,'rp',{noAvg:true})+(c?I(`Non-FTA share is ${F('p1',c.last)} (${pp(c.last-c.avg)} vs average). `,`Pangsa Non-FTA sebesar ${F('p1',c.last)} (${pp(c.last-c.avg)} vs rata-rata). `):'');
  const j=g('fta','2026-01'),pre=g('fta','2025-12');if(j&&c&&c.lr.m>='2026-01')ins+=I(`The workbook notes that mirroring stopped in ${g0('2026-01')}. `,`Workbook mencatat bahwa mirroring dihentikan pada ${g0('2026-01')}. `);
  return {cfg,rows,ins};
},()=>D.fta.length>0);
def('yt','y-fta2','FTA vs Non-FTA productivity: views per video','line',6,()=>{
  const rows=fS();const A=[ds(rows,'FTA views / video',r=>r.fvv,{col:7,fk:'n'}),ds(rows,'Non-FTA views / video',r=>r.nvv,{col:1,fk:'n'}),ds(rows,'FTA videos',r=>r.fVid,{type:'bar',col:2,fk:'n',axis:'y1'}),ds(rows,'Non-FTA videos',r=>r.nVid,{type:'bar',col:6,fk:'n',axis:'y1'})];
  const cfg=build(rows,A,{fy:'n',fy1:'n'});
  const a=S(rows,r=>r.fvv),b=S(rows,r=>r.nvv),c=S(rows,r=>r.nVid),d=S(rows,r=>r.fVid);
  return {cfg,rows,ins:T('FTA views per video',a,'n',{noAvg:true})+T('Non-FTA views per video',b,'n',{noAvg:true})+(c&&d?I(`Non-FTA publishes ${F('p1',c.last/(c.last+d.last))} of videos. `,`Non-FTA mempublikasikan ${F('p1',c.last/(c.last+d.last))} dari seluruh video. `):'')+I('FTA/Non-FTA data covers '+COV('fta')+' only. ','Data FTA/Non-FTA hanya mencakup '+COV('fta')+'. ')};
},()=>D.fta.length>0);

/* ===== WEBSITE ===== */
const wS=()=>sel('web');
def('web','w-rev','Revenue & pageviews','column (revenue) + line (pageviews)',0,()=>{
  const rows=wS();const A=[ds(rows,'Programmatic revenue',r=>r.rev,{type:'bar',col:0,fk:'rp'}),ds(rows,'Pageviews',r=>r.pv,{col:4,fk:'n',axis:'y1'})];
  const cfg=build(rows,A,{plat:'web',fy:'rp',fy1:'n'});flagMarks(cfg,rows,'web');
  const a=S(rows,r=>r.rev),b=S(rows,r=>r.pv);
  return {cfg,rows,ins:T('Revenue',a,'rp')+T('Pageviews',b,'n',{noAvg:true})+REL(a,b,'Revenue','pageviews')+CORR(rows,r=>r.rev,r=>r.pv,'revenue','pageviews')};
});
def('web','w-prod','Productivity: articles published & revenue per article','column (articles) + line (revenue/article)',1,()=>{
  const rows=wS();const A=[ds(rows,'Articles published',r=>r.art,{type:'bar',col:1,fk:'n'}),ds(rows,'Revenue / article',r=>r.rpa,{col:0,fk:'rp',axis:'y1'})];
  const cfg=build(rows,A,{plat:'web',fy:'n',fy1:'rp'});flagMarks(cfg,rows,'web');
  const a=S(rows,r=>r.art),b=S(rows,r=>r.rpa);
  return {cfg,rows,ins:T('Articles published',a,'n')+T('Revenue per article',b,'rp')+REL(a,b,'Output','yield per article')+PK(b,'rp')};
});
def('web','w-yield','Traffic productivity: pageviews per article & revenue per PV','column + line',2,()=>{
  const rows=wS();const A=[ds(rows,'Pageviews / article',r=>r.pva,{type:'bar',col:2,fk:'n'}),ds(rows,'Revenue / pageview',r=>r.rpv,{col:4,fk:'rpv',axis:'y1'})];
  const cfg=build(rows,A,{plat:'web',fy:'n',fy1:'rpv'});flagMarks(cfg,rows,'web');
  const a=S(rows,r=>r.pva),b=S(rows,r=>r.rpv);
  return {cfg,rows,ins:T('Pageviews per article',a,'n')+T('Revenue per pageview',b,'rpv')+PK(b,'rpv')};
});
def('web','w-aud','Audience: users, sessions & engagement rate','grouped column + line',3,()=>{
  const rows=wS();const A=[ds(rows,'Total users',r=>r.users,{type:'bar',col:3,fk:'n'}),ds(rows,'Sessions',r=>r.sess,{type:'bar',col:0,fk:'n'}),ds(rows,'Engaged-session rate',r=>r.engR,{col:5,fk:'p1',axis:'y1',pp:true})];
  const cfg=build(rows,A,{plat:'web',fy:'n',fy1:'p1',y1max:1,y1min:0});flagMarks(cfg,rows,'web');
  const a=S(rows,r=>r.users),b=S(rows,r=>r.sess),c=S(rows,r=>r.engR);
  return {cfg,rows,ins:T('Users',a,'n',{noAvg:true})+T('Sessions',b,'n',{noAvg:true})+T('Engaged-session rate',c,'p1',{pp:true})+(b&&a?I(`Sessions per user: ${nf(b.last/a.last,2)}. `,`Sesi per pengguna: ${nf(b.last/a.last,2)}. `):'')};
});
def('web','w-q','Quality: bounce rate & session duration','line, dual axis',5,()=>{
  const rows=wS();const A=[ds(rows,'Bounce rate',r=>r.bounce,{col:7,fk:'p1',pp:true}),ds(rows,'Avg session duration',r=>r.dur,{col:2,fk:'dur',axis:'y1'})];
  const cfg=build(rows,A,{plat:'web',fy:'p1',fy1:'dur',y1max:undefined});flagMarks(cfg,rows,'web');
  const a=S(rows,r=>r.bounce),b=S(rows,r=>r.dur),c=S(rows,r=>r.pps);
  return {cfg,rows,ins:T('Bounce rate',a,'p1',{pp:true})+(a&&a.mom!=null?(a.last>a.prev?I('(higher is worse). ','(lebih tinggi lebih buruk). '):I('(lower is better). ','(lebih rendah lebih baik). ')):'')+T('Average session duration',b,'dur')+(c?I(`Pages per session: ${nf(c.last,2)}. `,`Halaman per sesi: ${nf(c.last,2)}. `):'')};
});
const CH=[['news','News'],['bola','Bola'],['sport','Sport'],['daerah','Daerah'],['lifestyle','Lifestyle'],['ekonomi','Ekonomi'],['religi','Religi'],['wp','WP'],['video','Video'],['livestream','Livestream'],['comments','Comments'],['others','Others']];
def('web','w-ch','Channel mix: share of tracked channel pageviews','100% stacked column',4,()=>{
  const rows=wS();const A=CH.map((c,i)=>ds(rows,c[1],r=>div(r['ch_'+c[0]],r.chSum),{type:'bar',col:i,fk:'p1',stack:'c',pp:true}));
  const cfg=build(rows,A,{plat:'web',stacked:true,fy:'p1',ymax:1,ymin:0});
  const tot=CH.map(c=>({n:L(c[1]),k:c[0],s:rows.reduce((a,r)=>a+(r['ch_'+c[0]]||0),0)}));const all=tot.reduce((a,b)=>a+b.s,0);tot.sort((a,b)=>b.s-a.s);
  let ins=all?I(`Across the selection, ${tot[0].n} is the largest tracked channel (${F('p1',tot[0].s/all)} of channel PV), then ${tot[1].n} (${F('p1',tot[1].s/all)}) and ${tot[2].n} (${F('p1',tot[2].s/all)}). `,`Pada periode terpilih, ${tot[0].n} adalah kanal terlacak terbesar (${F('p1',tot[0].s/all)} dari PV kanal), diikuti ${tot[1].n} (${F('p1',tot[1].s/all)}) dan ${tot[2].n} (${F('p1',tot[2].s/all)}). `):'';
  const lr=rows[rows.length-1];if(lr&&lr.prev&&lr.chSum&&lr.prev.chSum){const mv=CH.map(c=>({n:L(c[1]),d:(lr['ch_'+c[0]]/lr.chSum)-(lr.prev['ch_'+c[0]]/lr.prev.chSum)})).sort((a,b)=>b.d-a.d);ins+=I(`Biggest share gain in ${lr.l}: ${mv[0].n} (${pp(mv[0].d)}); biggest loss: ${mv[mv.length-1].n} (${pp(mv[mv.length-1].d)}). `,`Kenaikan pangsa terbesar pada ${lr.l}: ${mv[0].n} (${pp(mv[0].d)}); penurunan terbesar: ${mv[mv.length-1].n} (${pp(mv[mv.length-1].d)}). `)}
  return {cfg,rows,ins:ins+I('Shares are of the channel columns in the sheet, which do not always sum to total pageviews. ','Pangsa dihitung dari kolom kanal pada sheet, yang tidak selalu berjumlah sama dengan total pageviews. ')};
});

/* ===== SOCIAL ===== */
function socCards(){
 const sc=(id,title,sub,ci,metric,fk,o={})=>def('soc',id,title,sub,ci,()=>{
   const rows=sel('x'),ps=socSel().filter(p=>!o.only||o.only.includes(p));if(!ps.length)return null;
   const A=ps.map(p=>ds(rows,PLAT[p],r=>v(p,r,metric),{type:o.type||'line',col:PC[p].replace('--c','')*1-1,fk,pp:o.pp,stack:o.stack}));
   const cfg=build(rows,A,{fy:fk,log:o.log,stacked:!!o.stack,ty:o.log?I('log scale','skala log'):undefined,noZero:o.noZero});
   const st=ps.map(p=>({p,s:S(rows,r=>v(p,r,metric))})).filter(x=>x.s);
   let ins=o.ins?o.ins(st,fk):'';
   return {cfg,rows,ins};
 },()=>socSel().filter(p=>!o.only||o.only.includes(p)).length>0);
 const rank=(st,fk,name,o={})=>{
   if(!st.length)return '';name=L(name);const s=st.slice().sort((a,b)=>b.s.last-a.s.last);const l=s[0],w=s[s.length-1];
   let t=I(`In ${l.s.lr.l}, ${PLAT[l.p]} led ${name} at ${F(fk,l.s.last)}`+(s.length>1?` and ${PLAT[w.p]} was lowest at ${F(fk,w.s.last)}. `:'. '),`Pada ${l.s.lr.l}, ${PLAT[l.p]} memimpin ${name} sebesar ${F(fk,l.s.last)}`+(s.length>1?` dan ${PLAT[w.p]} terendah sebesar ${F(fk,w.s.last)}. `:'. '));
   const mv=st.filter(x=>x.s.prev!=null).map(x=>({p:x.p,d:o.pp?x.s.last-x.s.prev:x.s.mom})).sort((a,b)=>b.d-a.d);
   if(mv.length>1)t+=I(`Largest MoM ${o.pp?'gain':'increase'}: ${PLAT[mv[0].p]} (${o.pp?pp(mv[0].d):pc(mv[0].d)}); weakest: ${PLAT[mv[mv.length-1].p]} (${o.pp?pp(mv[mv.length-1].d):pc(mv[mv.length-1].d)}). `,`Kenaikan MoM terbesar: ${PLAT[mv[0].p]} (${o.pp?pp(mv[0].d):pc(mv[0].d)}); terlemah: ${PLAT[mv[mv.length-1].p]} (${o.pp?pp(mv[mv.length-1].d):pc(mv[mv.length-1].d)}). `);
   else if(mv.length===1)t+=I(`${PLAT[mv[0].p]} moved ${o.pp?pp(mv[0].d):pc(mv[0].d)} MoM. `,`${PLAT[mv[0].p]} bergerak ${o.pp?pp(mv[0].d):pc(mv[0].d)} secara MoM. `);
   return t};
 sc('s-imp','Impressions / views by platform','multi-line',0,r=>r.imp,'n',{noZero:true,ins:(st,fk)=>rank(st,fk,'impressions')});
 sc('s-er','Engagement rate by platform','multi-line · engagement ÷ impressions',4,r=>r.er,'p2',{pp:true,ins:(st,fk)=>rank(st,fk,'engagement rate',{pp:true})});
 sc('s-post','Posts published by platform','grouped column',1,r=>r.posts,'n',{type:'bar',ins:(st,fk)=>rank(st,fk,'posting volume')});
 sc('s-ipp','Productivity: impressions per post','line · log scale',2,r=>r.ipp,'n',{log:true,ins:(st,fk)=>rank(st,fk,'impressions per post')+I('Log scale keeps small and large accounts comparable. ','Skala logaritmik membuat akun kecil dan besar tetap dapat dibandingkan. ')});
 sc('s-epp','Productivity: engagement per post','line · log scale',3,r=>r.epp,'n',{log:true,ins:(st,fk)=>rank(st,fk,'engagement per post')});
 sc('s-fol','Followers by platform','line',5,r=>r.fol,'n',{noZero:true,ins:(st,fk)=>rank(st,fk,'follower base')});
 sc('s-net','Net follower adds per month','grouped column · change vs previous month',6,r=>r.net,'n',{type:'bar',ins:(st,fk)=>{const s=st.filter(x=>ok(x.s.last));if(!s.length)return '';const b=s.slice().sort((a,c)=>c.s.last-a.s.last)[0];return I(`${PLAT[b.p]} added the most followers in ${b.s.lr.l} (${(b.s.last>=0?'+':'−')+fN(Math.abs(b.s.last))}). `,`${PLAT[b.p]} menambah pengikut terbanyak pada ${b.s.lr.l} (${(b.s.last>=0?'+':'−')+fN(Math.abs(b.s.last))}). `)+s.filter(x=>x.s.last<0).map(x=>I(`${PLAT[x.p]} lost ${fN(Math.abs(x.s.last))}. `,`${PLAT[x.p]} kehilangan ${fN(Math.abs(x.s.last))}. `)).join('')}});
 sc('s-reach','Reach (Instagram & Facebook)','line',7,r=>r.reach,'n',{only:['ig','fb'],noZero:true,ins:(st,fk)=>rank(st,fk,'reach')});
}
socCards();
const FMTS=[['igr','Reel',4],['igc','Carousel',2],['igi','Image',0]];
def('soc','s-fmt','Instagram format mix: impressions','stacked column · Reel / Carousel / Image',4,()=>{
  const rows=sel('igr');const A=FMTS.map(f=>ds(rows,f[1],r=>v(f[0],r,x=>x.imp),{type:'bar',col:f[2],fk:'n',stack:'f'}));
  const cfg=build(rows,A,{stacked:true,fy:'n'});
  const tot=r=>FMTS.reduce((a,f)=>a+(v(f[0],r,x=>x.imp)||0),0);const lr=rows[rows.length-1];
  const sh=FMTS.map(f=>({n:L(f[1]),s:rows.reduce((a,r)=>a+(v(f[0],r,x=>x.imp)||0),0)}));const all=sh.reduce((a,b)=>a+b.s,0);sh.sort((a,b)=>b.s-a.s);
  return {cfg,rows,ins:lr?I(`${sh[0].n} generated ${F('p1',sh[0].s/all)} of Instagram impressions across the selection, ${sh[1].n} ${F('p1',sh[1].s/all)} and ${sh[2].n} ${F('p1',sh[2].s/all)}. Format data covers ${COV('igr')} only. `,`${sh[0].n} menghasilkan ${F('p1',sh[0].s/all)} dari impresi Instagram pada periode terpilih, ${sh[1].n} ${F('p1',sh[1].s/all)} dan ${sh[2].n} ${F('p1',sh[2].s/all)}. Data format hanya mencakup ${COV('igr')}. `):''};
},()=>state.plat.has('ig'));
def('soc','s-fer','Instagram format quality: engagement rate','line',6,()=>{
  const rows=sel('igr');const A=FMTS.map(f=>ds(rows,f[1],r=>v(f[0],r,x=>x.er),{col:f[2],fk:'p2',pp:true}));
  const cfg=build(rows,A,{fy:'p2'});
  const st=FMTS.map(f=>({n:L(f[1]),s:S(rows,r=>v(f[0],r,x=>x.er))})).filter(x=>x.s).sort((a,b)=>b.s.last-a.s.last);
  return {cfg,rows,ins:st.length?I(`In ${st[0].s.lr.l}, ${st[0].n} had the highest engagement rate (${F('p2',st[0].s.last)}) and ${st[st.length-1].n} the lowest (${F('p2',st[st.length-1].s.last)}). `,`Pada ${st[0].s.lr.l}, ${st[0].n} memiliki engagement rate tertinggi (${F('p2',st[0].s.last)}) dan ${st[st.length-1].n} terendah (${F('p2',st[st.length-1].s.last)}). `)+st.map(x=>x.s.prev!=null?`${x.n} ${pp(x.s.last-x.s.prev)} MoM. `:'').join(''):''};
},()=>state.plat.has('ig'));
def('soc','s-fpp','Instagram format productivity: impressions per post','column · Reel / Carousel / Image',7,()=>{
  const rows=sel('igr');const A=FMTS.map(f=>ds(rows,f[1],r=>v(f[0],r,x=>x.ipp),{type:'bar',col:f[2],fk:'n'}));
  const cfg=build(rows,A,{fy:'n'});
  const st=FMTS.map(f=>({n:L(f[1]),s:S(rows,r=>v(f[0],r,x=>x.ipp)),p:S(rows,r=>v(f[0],r,x=>x.posts))})).filter(x=>x.s).sort((a,b)=>b.s.last-a.s.last);
  return {cfg,rows,ins:st.length?I(`${st[0].n} earned ${fN(st[0].s.last)} impressions per post in ${st[0].s.lr.l}, ${nf(st[0].s.last/st[st.length-1].s.last,1)}× the ${st[st.length-1].n} level (${fN(st[st.length-1].s.last)}). Posting volume: `,`${st[0].n} memperoleh ${fN(st[0].s.last)} impresi per posting pada ${st[0].s.lr.l}, ${nf(st[0].s.last/st[st.length-1].s.last,1)}× tingkat ${st[st.length-1].n} (${fN(st[st.length-1].s.last)}). Volume posting: `)+st.map(x=>x.p?`${x.n} ${fN(x.p.last)}`:'').filter(Boolean).join(', ')+'. ':''};
},()=>state.plat.has('ig'));

/* ---------- KPIs ---------- */
function kpis(){
  const out=[];
  const add=(id,label,rows,fn,fk,col,o={},ctx={},ytd=null)=>{const st=S(rows,fn);if(st)out.push({id,label,s:st,fk,col,o,rows,fn,ctx,ytd})};
  const wr=state.plat.has('web')?sel('web'):[],yr=state.plat.has('yt')?sel('yt'):[];
  const ps=socSel(),sx=ps.length?sel('x'):[];
  const ctx={yr,wr,ps,sx};
  if(state.plat.has('yt')&&state.plat.has('web')){const rows=mkRows([...new Set([...wr,...yr].map(r=>r.m))].sort());const f=r=>(g('yt',r.m)?ytRev(g('yt',r.m)):0)+(g('web',r.m)?g('web',r.m).rev:0);
    add('trev',L('Total tracked revenue (YouTube + Website)'),rows,f,'rp','--c4',{},ctx,{kind:'sum',fn:f,base:()=>mkRows([...new Set([...D.yt,...D.web].map(r=>r.m))].sort())})}
  if(yr.length){const B=()=>D.yt;
    add('yrev',L('YouTube revenue'),yr,ytRev,'rp','--c8',{},ctx,{kind:'sum',fn:ytRev,base:B});
    add('yrvid',L('YouTube revenue / video'),yr,ytRvid,'rp','--c2',{},ctx,{kind:'ratio',num:ytRev,den:r=>r.vid,base:B});
    add('yviews',L('YouTube views'),yr,r=>r.views,'n','--c3',{},ctx,{kind:'sum',fn:r=>r.views,base:B});
    add('yvid',L('Videos published'),yr,r=>r.vid,'n','--c1',{},ctx,{kind:'sum',fn:r=>r.vid,base:B})}
  if(wr.length){const B=()=>D.web;
    add('wrev',L('Website revenue'),wr,r=>r.rev,'rp','--c1',{},ctx,{kind:'sum',fn:r=>r.rev,base:B});
    add('wrpa',L('Website revenue / article'),wr,r=>r.rpa,'rp','--c5',{},ctx,{kind:'ratio',num:r=>r.rev,den:r=>r.art,base:B});
    add('wpv',L('Website pageviews'),wr,r=>r.pv,'n','--c7',{},ctx,{kind:'sum',fn:r=>r.pv,base:B});
    add('wart',L('Articles published'),wr,r=>r.art,'n','--c6',{},ctx,{kind:'sum',fn:r=>r.art,base:B})}
  if(ps.length){const rows=sx,B=()=>D.x;
    const tI=r=>ps.reduce((a,p)=>a+(v(p,r,x=>x.imp)||0),0),tE=r=>ps.reduce((a,p)=>a+(v(p,r,x=>x.eng)||0),0),tP=r=>ps.reduce((a,p)=>a+(v(p,r,x=>x.posts)||0),0),tF=r=>ps.reduce((a,p)=>a+(v(p,r,x=>x.fol)||0),0);
    add('simp',I('Social impressions / views ('+ps.length+' platform'+(ps.length>1?'s':'')+')','Impresi / views media sosial ('+ps.length+' platform)'),rows,tI,'n','--c5',{},ctx,{kind:'sum',fn:tI,base:B});
    add('ser',L('Social engagement rate (blended)'),rows,r=>div(tE(r),tI(r)),'p2','--c4',{pp:true},ctx,{kind:'ratio',num:tE,den:tI,base:B,pp:true});
    add('sipp',L('Social impressions per post'),rows,r=>div(tI(r),tP(r)),'n','--c3',{},ctx,{kind:'ratio',num:tI,den:tP,base:B});
    add('sfol',L('Social followers (combined)'),rows,tF,'n','--c7',{},ctx,{kind:'stock',fn:tF,base:B})}
  return out;
}
/* Total YTD: January to the latest selected month of that year, independent of the month filter */
function ytdInfo(k){
  const sp=k.ytd;if(!sp)return null;const L=k.s.lr,y=L.y,mo=L.mo,base=sp.base();
  const part=yy=>base.filter(r=>r.y===yy&&r.mo<=mo);
  const agg=yy=>{const rows=part(yy);
    if(sp.kind==='sum'){let t=0,n=0;rows.forEach(r=>{const x=sp.fn(r);if(ok(x)){t+=x;n++}});return n?{v:t,n}:null}
    if(sp.kind==='ratio'){let a=0,b=0,n=0;rows.forEach(r=>{const x=sp.num(r),z=sp.den(r);if(ok(x)&&ok(z)){a+=x;b+=z;n++}});return n&&b?{v:a/b,n}:null}
    const e=base.find(r=>r.y===yy&&r.mo===mo),st=base.find(r=>r.y===yy-1&&r.mo===12);
    if(e&&st&&ok(sp.fn(e))&&ok(sp.fn(st)))return {v:sp.fn(e)-sp.fn(st),n:mo};return null};
  const c=agg(y),p=agg(y-1);if(!c)return null;
  const label=sp.kind==='sum'?'Total YTD':sp.kind==='ratio'?I('YTD average (weighted)','Rata-rata YTD (tertimbang)'):I('Net adds YTD','Tambahan bersih YTD');
  let chg=null;if(p&&ok(p.v)){chg=sp.pp?c.v-p.v:(p.v?(sp.kind==='stock'?(c.v-p.v)/Math.abs(p.v):c.v/p.v-1):null)}
  return {label,range:'Jan–'+MN[mo-1]+' '+y,val:c.v,py:p?p.v:null,chg,pp:!!sp.pp,kind:sp.kind,n:c.n,pn:p?p.n:0,pyYear:y-1};
}
const fYtd=(k,y,x)=>y.kind==='stock'?(x>=0?'+':'−')+F(k.fk,Math.abs(x)):F(k.fk,x);
function spark(vals,color){if(vals.length<2)return '';
  const iMx=vals.indexOf(Math.max(...vals)),iMn=vals.indexOf(Math.min(...vals));const w=120,h=26,mn=Math.min(...vals),mx=Math.max(...vals),rg=mx-mn||1;const pts=vals.map((x,i)=>[i/(vals.length-1)*(w-4)+2,h-3-(x-mn)/rg*(h-6)]);
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}"/>${vals.length>=3&&iMx!==iMn?`<circle cx="${pts[iMx][0].toFixed(1)}" cy="${pts[iMx][1].toFixed(1)}" r="3.2" fill="${css('--c3')}" stroke="${css('--panel')}" stroke-width="1"/><circle cx="${pts[iMn][0].toFixed(1)}" cy="${pts[iMn][1].toFixed(1)}" r="3.2" fill="${css('--c2')}" stroke="${css('--panel')}" stroke-width="1"/>`:''}<circle cx="${pts[pts.length-1][0]}" cy="${pts[pts.length-1][1]}" r="3" fill="${color}"/></svg>`}

const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ---------- zoom: detailed monthly chart + key insight + recommendation ---------- */
let zoomChart=null,zoomFrom=null,zoomEl=null;
const dim=r=>new Date(r.y,r.mo,0).getDate(),cl=x=>Math.ceil(x-1e-9),mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const nextOf=L=>{let y=L.y,mo=L.mo+1;if(mo>12){mo=1;y++}return {y,mo,l:MN[mo-1]+'-'+String(y).slice(2),name:MN[mo-1],days:new Date(y,mo,0).getDate()}};
/* Target rule: selected-period average +5%; for follower totals (a running stock) latest value + 5% above the average monthly net adds */
function targetOf(k){
  if(k.id==='sfol'){const ps=k.ctx.ps,ns=S(k.ctx.sx,r=>ps.reduce((a,p)=>a+(v(p,r,x=>x.net)||0),0));return k.s.last+1.05*Math.max(0,ns?ns.avg:0)}
  return k.s.avg*1.05;
}
function zoomInsight(k){
  const s=k.s,fk=k.fk,P=!!k.o.pp,B=[],tg=targetOf(k),nx=nextOf(s.lr);
  B.push(T(k.label,s,fk,{pp:P}).trim());
  if(s.n>=3)B.push(I(`Peak ${s.max.r.l} (${F(fk,s.max.v)}); low ${s.min.r.l} (${F(fk,s.min.v)}).`,`Puncak ${s.max.r.l} (${F(fk,s.max.v)}); terendah ${s.min.r.l} (${F(fk,s.min.v)}).`));
  if(s.n>=2){const ab=s.pts.filter(p=>p.v>s.avg),ls=ab.length?' ('+ab.slice(0,8).map(p=>p.r.l).join(', ')+(ab.length>8?', …':'')+')':'';B.push(I(`${ab.length} of ${s.n} months were above the ${s.n}-month average${ls}.`,`${ab.length} dari ${s.n} bulan berada di atas rata-rata ${s.n} bulan${ls}.`))}
  if(s.n>=6){const ma=mean(s.vals.slice(-3)),mb=mean(s.vals.slice(-6,-3)),x=P?pp(ma-mb):pc(mb?ma/mb-1:null);B.push(I(`The last 3 months average ${F(fk,ma)} versus ${F(fk,mb)} in the 3 months before (${x}).`,`Rata-rata 3 bulan terakhir ${F(fk,ma)} dibanding ${F(fk,mb)} pada 3 bulan sebelumnya (${x}).`))}
  if(state.yoy&&s.py!=null){const x=P?pp(s.yoyD):pc(s.yoy);B.push(I(`Against ${pyl(s.lr)}, ${s.lr.l} is ${x} (${F(fk,s.last)} vs ${F(fk,s.py)}).`,`Dibanding ${pyl(s.lr)}, ${s.lr.l} ${x} (${F(fk,s.last)} vs ${F(fk,s.py)}).`))}
  const y=ytdInfo(k);if(y){const c=y.chg!=null?(y.pp?pp(y.chg):pc(y.chg)):null;B.push(I(`${y.label} (${y.range}): ${fYtd(k,y,y.val)}${c?', '+c+' vs the same period of '+y.pyYear:''}.`,`${y.label} (${y.range}): ${fYtd(k,y,y.val)}${c?', '+c+' dibanding periode yang sama tahun '+y.pyYear:''}.`))}
  B.push({blue:true,t:I(`Blue line: the ${nx.l} target of ${F(fk,tg)} would put the month above the average${k.id==='sfol'?' (latest followers plus 5% above the average monthly net adds)':''}.`,`Garis biru: target ${nx.l} sebesar ${F(fk,tg)} akan membuat bulan tersebut berada di atas rata-rata${k.id==='sfol'?' (pengikut terbaru ditambah 5% di atas rata-rata tambahan bersih bulanan)':''}.`)});
  return B;
}
const bestInfo=(rows,fn)=>{const q=rows&&rows.length?S(rows,fn):null;return q?{v:q.max.v,l:q.max.r.l}:null};
const feas=(txt,val,rows,fn,fk)=>{const b=bestInfo(rows,fn);if(!b)return '';txt=L(txt);const w=val<=b.v;return I(`${txt} ${F(fk,val)} is ${w?'within':'above'} your best month in the selection (${F(fk,b.v)} in ${b.l})${w?'':', so treat it as a stretch target'}.`,`${txt} ${F(fk,val)} ${w?'masih dalam':'melampaui'} bulan terbaik Anda pada periode terpilih (${F(fk,b.v)} pada ${b.l})${w?'':', jadi anggap sebagai target tantangan'}.`)};
const unreal=(need,rows,fn)=>{const b=bestInfo(rows,fn);return b&&need>1.5*b.v?b:null};
function recFor(k){
  const s=k.s,fk=k.fk,L=s.lr,P=!!k.o.pp,last=s.last,avg=s.avg,X=k.ctx||{},B=[],tg=targetOf(k),nx=nextOf(L);
  if(s.n<2)return [I('Select at least two months to set an above-average target.','Pilih minimal dua bulan untuk menetapkan target di atas rata-rata.')];
  const f=ok(tg/last)&&tg/last>0?Math.sqrt(tg/last):1,day=n=>nf(n/nx.days,0),lift=pc(f-1);
  B.push(I(`<b>Target for ${nx.l}: ${F(fk,tg)}</b> (${k.id==='sfol'?'the latest value plus 5% above the average monthly net adds':'5% above the '+s.n+'-month average of '+F(fk,avg)}; ${P?pp(tg-last):pc(tg/last-1)} vs ${L.l}'s ${F(fk,last)}). ${last>=tg?L.l+' already exceeds it: hold the level.':'Reaching it puts '+nx.name+' above the average.'}`,
    `<b>Target ${nx.l}: ${F(fk,tg)}</b> (${k.id==='sfol'?'nilai terbaru ditambah 5% di atas rata-rata tambahan bersih bulanan':'5% di atas rata-rata '+s.n+' bulan sebesar '+F(fk,avg)}; ${P?pp(tg-last):pc(tg/last-1)} vs ${L.l} sebesar ${F(fk,last)}). ${last>=tg?L.l+' sudah melampauinya: pertahankan levelnya.':'Mencapainya akan membuat '+nx.name+' berada di atas rata-rata.'}`));
  const yst=X.yr&&X.yr.length?S(X.yr,ytRev):null;
  const more=(need,cur)=>need>cur?I(`, +${fN(need-cur)} vs ${L.l}'s ${fN(cur)}`,`, +${fN(need-cur)} vs ${L.l} sebanyak ${fN(cur)}`):I(`, ${L.l} had ${fN(cur)}`,`, ${L.l} sebanyak ${fN(cur)}`);
  const FE=()=>'<b>'+I('Feasibility:','Kelayakan:')+'</b> ';
  switch(k.id){
    case 'yrev':{const rev=ytRev(L),rvid=rev/L.vid,need=cl(tg/rvid),ub=unreal(need,X.yr,r=>r.vid);
      B.push(ub?I(`<b>Videos route:</b> volume alone cannot reach the target: at the ${L.l} yield of ${fRp(rvid)} per video it would take about ${fN(need)} videos, ${nf(need/ub.v,1)}× your best month (${fN(ub.v)}).`,`<b>Rute video:</b> volume saja tidak cukup untuk mencapai target: dengan yield ${L.l} sebesar ${fRp(rvid)} per video diperlukan sekitar ${fN(need)} video, ${nf(need/ub.v,1)}× bulan terbaik Anda (${fN(ub.v)}).`):I(`<b>Videos route:</b> publish about <b>${fN(need)} videos in ${nx.l}</b> (≈ ${day(need)} per day${more(need,L.vid)}) at the ${L.l} yield of ${fRp(rvid)} per video.`,`<b>Rute video:</b> publikasikan sekitar <b>${fN(need)} video pada ${nx.l}</b> (≈ ${day(need)} per hari${more(need,L.vid)}) dengan yield ${L.l} sebesar ${fRp(rvid)} per video.`));
      B.push(I(`<b>Yield route:</b> at the ${L.l} volume (${fN(L.vid)} videos), revenue per video must reach <b>${fRp(tg/L.vid)}</b> (${pc(tg/L.vid/rvid-1)}). Views per video is ${fN(L.views/L.vid)} and revenue per 1,000 views is ${fRp(rev/L.views*1000)}.`,`<b>Rute yield:</b> pada volume ${L.l} (${fN(L.vid)} video), pendapatan per video harus mencapai <b>${fRp(tg/L.vid)}</b> (${pc(tg/L.vid/rvid-1)}). Views per video ${fN(L.views/L.vid)} dan pendapatan per 1.000 views ${fRp(rev/L.views*1000)}.`));
      B.push(I(`<b>Balanced route:</b> for example about <b>${fN(cl(L.vid*f))} videos</b> (${lift}) at about <b>${fRp(rvid*f)} per video</b> (${lift}) also reaches the target.`,`<b>Rute seimbang:</b> misalnya sekitar <b>${fN(cl(L.vid*f))} video</b> (${lift}) dengan sekitar <b>${fRp(rvid*f)} per video</b> (${lift}) juga mencapai target.`));
      B.push(FE()+feas('The video volume of',need,X.yr,r=>r.vid,'n')+' '+feas('The yield of',tg/L.vid,X.yr,ytRvid,'rp'));break}
    case 'yrvid':{const rev=ytRev(L),rpvw=rev/L.views,vpv=L.views/L.vid;
      B.push(I(`<b>Views route:</b> at the ${L.l} revenue per view (${fRp(rpvw)}), each video needs about <b>${fN(tg/rpvw)} views</b> in ${nx.l} (${L.l}: ${fN(vpv)}).`,`<b>Rute views:</b> pada pendapatan per view ${L.l} (${fRp(rpvw)}), setiap video memerlukan sekitar <b>${fN(tg/rpvw)} views</b> pada ${nx.l} (${L.l}: ${fN(vpv)}).`));
      B.push(I(`<b>Monetisation route:</b> at the current views per video, revenue per 1,000 views must reach <b>${fRp(tg/vpv*1000)}</b> (${L.l}: ${fRp(rpvw*1000)}; ${F('p1',L.pMon)} of views monetised).`,`<b>Rute monetisasi:</b> pada views per video saat ini, pendapatan per 1.000 views harus mencapai <b>${fRp(tg/vpv*1000)}</b> (${L.l}: ${fRp(rpvw*1000)}; ${F('p1',L.pMon)} views termonetisasi).`));
      B.push(I(`<b>Balanced route:</b> about <b>${fN(vpv*f)} views per video</b> (${lift}) and <b>${fRp(rpvw*f*1000)} per 1,000 views</b> (${lift}).`,`<b>Rute seimbang:</b> sekitar <b>${fN(vpv*f)} views per video</b> (${lift}) dan <b>${fRp(rpvw*f*1000)} per 1.000 views</b> (${lift}).`));
      B.push(FE()+feas('The views per video of',tg/rpvw,X.yr,r=>r.views/r.vid,'n')+' '+feas('The revenue per 1,000 views of',tg/vpv*1000,X.yr,ytRpm,'rp'));break}
    case 'yviews':{const vpv=L.views/L.vid,need=cl(tg/vpv),ub=unreal(need,X.yr,r=>r.vid);
      B.push(ub?I(`<b>Videos route:</b> volume alone cannot reach the target: at ${L.l} views per video (${fN(vpv)}) it would take about ${fN(need)} videos, ${nf(need/ub.v,1)}× your best month (${fN(ub.v)}).`,`<b>Rute video:</b> volume saja tidak cukup untuk mencapai target: pada views per video ${L.l} (${fN(vpv)}) diperlukan sekitar ${fN(need)} video, ${nf(need/ub.v,1)}× bulan terbaik Anda (${fN(ub.v)}).`):I(`<b>Videos route:</b> publish about <b>${fN(need)} videos in ${nx.l}</b> (≈ ${day(need)} per day${more(need,L.vid)}) at ${L.l} views per video (${fN(vpv)}).`,`<b>Rute video:</b> publikasikan sekitar <b>${fN(need)} video pada ${nx.l}</b> (≈ ${day(need)} per hari${more(need,L.vid)}) dengan views per video ${L.l} (${fN(vpv)}).`));
      B.push(I(`<b>Reach route:</b> at the ${L.l} volume, views per video must reach <b>${fN(tg/L.vid)}</b> (${pc(tg/L.vid/vpv-1)}). CTR is ${F('p1',L.ctr)} on ${fN(L.imp)} impressions.`,`<b>Rute jangkauan:</b> pada volume ${L.l}, views per video harus mencapai <b>${fN(tg/L.vid)}</b> (${pc(tg/L.vid/vpv-1)}). CTR ${F('p1',L.ctr)} dari ${fN(L.imp)} impresi.`));
      B.push(I(`<b>Balanced route:</b> about <b>${fN(cl(L.vid*f))} videos</b> (${lift}) at about <b>${fN(vpv*f)} views per video</b> (${lift}).`,`<b>Rute seimbang:</b> sekitar <b>${fN(cl(L.vid*f))} video</b> (${lift}) dengan sekitar <b>${fN(vpv*f)} views per video</b> (${lift}).`));
      B.push(FE()+feas('The video volume of',need,X.yr,r=>r.vid,'n')+' '+feas('The views per video of',tg/L.vid,X.yr,r=>r.views/r.vid,'n'));break}
    case 'yvid':{const need=cl(tg),rvid=ytRev(L)/L.vid;
      B.push(I(`<b>Volume target:</b> publish about <b>${fN(need)} videos in ${nx.l}</b> (≈ ${day(need)} per day${more(need,L.vid)}).`,`<b>Target volume:</b> publikasikan sekitar <b>${fN(need)} video pada ${nx.l}</b> (≈ ${day(need)} per hari${more(need,L.vid)}).`));
      if(yst)B.push(I(`<b>Check the yield:</b> at the ${L.l} yield, ${fN(need)} videos correspond to about ${fRp(need*rvid)} revenue, against a revenue target of ${fRp(yst.avg*1.05)} (5% above the average). More videos only help if revenue per video holds.`,`<b>Periksa yield:</b> dengan yield ${L.l}, ${fN(need)} video setara sekitar ${fRp(need*rvid)} pendapatan, dibanding target pendapatan ${fRp(yst.avg*1.05)} (5% di atas rata-rata). Video yang lebih banyak hanya membantu jika pendapatan per video bertahan.`));
      const c=CORR(X.yr,r=>r.vid,ytRev,'videos published','revenue');if(c)B.push(c.trim());
      B.push(FE()+feas('The target of',need,X.yr,r=>r.vid,'n'));break}
    case 'wrev':{const rpa=L.rev/L.art,rpv=L.rev/L.pv,need=cl(tg/rpa),ub=unreal(need,X.wr,r=>r.art);
      B.push(ub?I(`<b>Articles route:</b> volume alone cannot reach the target: at the ${L.l} yield of ${fRp(rpa)} per article it would take about ${fN(need)} articles, ${nf(need/ub.v,1)}× your best month (${fN(ub.v)}).`,`<b>Rute artikel:</b> volume saja tidak cukup untuk mencapai target: dengan yield ${L.l} sebesar ${fRp(rpa)} per artikel diperlukan sekitar ${fN(need)} artikel, ${nf(need/ub.v,1)}× bulan terbaik Anda (${fN(ub.v)}).`):I(`<b>Articles route:</b> publish about <b>${fN(need)} articles in ${nx.l}</b> (≈ ${day(need)} per day${more(need,L.art)}) at the ${L.l} yield of ${fRp(rpa)} per article.`,`<b>Rute artikel:</b> publikasikan sekitar <b>${fN(need)} artikel pada ${nx.l}</b> (≈ ${day(need)} per hari${more(need,L.art)}) dengan yield ${L.l} sebesar ${fRp(rpa)} per artikel.`));
      B.push(I(`<b>Traffic route:</b> at ${L.l} revenue per pageview (Rp ${nf(rpv,2)}), pageviews must reach <b>${fN(tg/rpv)}</b> (${L.l}: ${fN(L.pv)}), about ${nf(tg/rpv/L.art,0)} per article at the current volume (${L.l}: ${nf(L.pv/L.art,0)}).`,`<b>Rute trafik:</b> pada pendapatan per pageview ${L.l} (Rp ${nf(rpv,2)}), pageviews harus mencapai <b>${fN(tg/rpv)}</b> (${L.l}: ${fN(L.pv)}), sekitar ${nf(tg/rpv/L.art,0)} per artikel pada volume saat ini (${L.l}: ${nf(L.pv/L.art,0)}).`));
      B.push(I(`<b>Balanced route:</b> about <b>${fN(cl(L.art*f))} articles</b> (${lift}) at about <b>${fRp(rpa*f)} per article</b> (${lift}).`,`<b>Rute seimbang:</b> sekitar <b>${fN(cl(L.art*f))} artikel</b> (${lift}) dengan sekitar <b>${fRp(rpa*f)} per artikel</b> (${lift}).`));
      B.push(FE()+feas('The article volume of',need,X.wr,r=>r.art,'n')+' '+feas('The pageviews of',tg/rpv,X.wr,r=>r.pv,'n'));break}
    case 'wrpa':{const rpv=L.rev/L.pv,pva=L.pv/L.art;
      B.push(I(`<b>Traffic route:</b> at ${L.l} revenue per pageview (Rp ${nf(rpv,2)}), each article needs about <b>${nf(tg/rpv,0)} pageviews</b> in ${nx.l} (${L.l}: ${nf(pva,0)}).`,`<b>Rute trafik:</b> pada pendapatan per pageview ${L.l} (Rp ${nf(rpv,2)}), setiap artikel memerlukan sekitar <b>${nf(tg/rpv,0)} pageviews</b> pada ${nx.l} (${L.l}: ${nf(pva,0)}).`));
      B.push(I(`<b>Yield route:</b> at the current pageviews per article, revenue per pageview must reach <b>Rp ${nf(tg/pva,2)}</b> (${L.l}: Rp ${nf(rpv,2)}).`,`<b>Rute yield:</b> pada pageviews per artikel saat ini, pendapatan per pageview harus mencapai <b>Rp ${nf(tg/pva,2)}</b> (${L.l}: Rp ${nf(rpv,2)}).`));
      B.push(I(`<b>Balanced route:</b> about <b>${nf(pva*f,0)} pageviews per article</b> (${lift}) at <b>Rp ${nf(rpv*f,2)} per pageview</b> (${lift}).`,`<b>Rute seimbang:</b> sekitar <b>${nf(pva*f,0)} pageviews per artikel</b> (${lift}) dengan <b>Rp ${nf(rpv*f,2)} per pageview</b> (${lift}).`));
      B.push(FE()+feas('The pageviews per article of',tg/rpv,X.wr,r=>r.pv/r.art,'n')+' '+feas('The revenue per pageview of',tg/pva,X.wr,r=>r.rev/r.pv,'rpv'));break}
    case 'wpv':{const pva=L.pv/L.art,need=cl(tg/pva),ub=unreal(need,X.wr,r=>r.art);
      B.push(ub?I(`<b>Articles route:</b> volume alone cannot reach the target: at ${L.l} pageviews per article (${nf(pva,0)}) it would take about ${fN(need)} articles, ${nf(need/ub.v,1)}× your best month (${fN(ub.v)}).`,`<b>Rute artikel:</b> volume saja tidak cukup untuk mencapai target: pada pageviews per artikel ${L.l} (${nf(pva,0)}) diperlukan sekitar ${fN(need)} artikel, ${nf(need/ub.v,1)}× bulan terbaik Anda (${fN(ub.v)}).`):I(`<b>Articles route:</b> publish about <b>${fN(need)} articles in ${nx.l}</b> (≈ ${day(need)} per day${more(need,L.art)}) at ${L.l} pageviews per article (${nf(pva,0)}).`,`<b>Rute artikel:</b> publikasikan sekitar <b>${fN(need)} artikel pada ${nx.l}</b> (≈ ${day(need)} per hari${more(need,L.art)}) dengan pageviews per artikel ${L.l} (${nf(pva,0)}).`));
      B.push(I(`<b>Traffic route:</b> at the ${L.l} volume, each article needs about <b>${nf(tg/L.art,0)} pageviews</b> (${pc(tg/L.art/pva-1)}).`,`<b>Rute trafik:</b> pada volume ${L.l}, setiap artikel memerlukan sekitar <b>${nf(tg/L.art,0)} pageviews</b> (${pc(tg/L.art/pva-1)}).`));
      B.push(I(`<b>Balanced route:</b> about <b>${fN(cl(L.art*f))} articles</b> (${lift}) at about <b>${nf(pva*f,0)} pageviews per article</b> (${lift}).`,`<b>Rute seimbang:</b> sekitar <b>${fN(cl(L.art*f))} artikel</b> (${lift}) dengan sekitar <b>${nf(pva*f,0)} pageviews per artikel</b> (${lift}).`));
      B.push(FE()+feas('The article volume of',need,X.wr,r=>r.art,'n')+' '+feas('The pageviews per article of',tg/L.art,X.wr,r=>r.pv/r.art,'n'));break}
    case 'wart':{const need=cl(tg);
      B.push(I(`<b>Volume target:</b> publish about <b>${fN(need)} articles in ${nx.l}</b> (≈ ${day(need)} per day${more(need,L.art)}).`,`<b>Target volume:</b> publikasikan sekitar <b>${fN(need)} artikel pada ${nx.l}</b> (≈ ${day(need)} per hari${more(need,L.art)}).`));
      const c=CORR(X.wr,r=>r.art,r=>r.pv,'articles published','pageviews');if(c)B.push(c.trim()+I(' Volume alone does not guarantee traffic.',' Volume saja tidak menjamin trafik.'));
      B.push(FE()+feas('The target of',need,X.wr,r=>r.art,'n'));break}
    case 'trev':{const yl=g('yt',L.m),wl=g('web',L.m),gp=tg-last;
      if(yl&&wl&&gp>0){const rv=ytRev(yl)/yl.vid,ra=wl.rev/wl.art,nv=cl(gp/rv),na=cl(gp/ra),bA=bestInfo(X.wr,r=>r.art),un=bA&&na>1.5*bA.v;
        B.push(I(`<b>Close the ${fRp(gp)} gap:</b> about <b>${fN(nv)} more videos</b> in ${nx.l} at the ${L.l} YouTube yield (${fRp(rv)} per video), which is ${nf(nv/yl.vid*100,0)}% on top of ${fN(yl.vid)} videos.${un?` Website volume alone cannot close it: it would take about ${fN(na)} more articles at ${fRp(ra)} per article.`:` The Website alternative is about ${fN(na)} more articles at ${fRp(ra)} per article.`}`,
          `<b>Tutup selisih ${fRp(gp)}:</b> sekitar <b>${fN(nv)} video tambahan</b> pada ${nx.l} dengan yield YouTube ${L.l} (${fRp(rv)} per video), yaitu ${nf(nv/yl.vid*100,0)}% di atas ${fN(yl.vid)} video.${un?` Volume Website saja tidak cukup: diperlukan sekitar ${fN(na)} artikel tambahan dengan ${fRp(ra)} per artikel.`:` Alternatif Website: sekitar ${fN(na)} artikel tambahan dengan ${fRp(ra)} per artikel.`}`))}
      else if(gp<=0)B.push(I(`<b>Maintain:</b> keep total revenue at or above ${fRp(tg)}; the ${L.l} buffer over the target is ${fRp(-gp)}.`,`<b>Pertahankan:</b> jaga total pendapatan di atas atau sama dengan ${fRp(tg)}; kelebihan ${L.l} terhadap target adalah ${fRp(-gp)}.`));
      if(yl&&wl){const sh=ytRev(yl)/(ytRev(yl)+wl.rev);B.push(I(`YouTube provides ${F('p1',sh)} of tracked revenue in ${L.l}, so the total mainly follows YouTube volume and yield (see the YouTube revenue card).`,`YouTube menyumbang ${F('p1',sh)} dari pendapatan terlacak pada ${L.l}, sehingga totalnya terutama mengikuti volume dan yield YouTube (lihat kartu Pendapatan YouTube).`))}break}
    case 'simp':{const ps=X.ps,rws=ps.map(p=>({p,imp:v(p,L,x=>x.imp)||0,posts:v(p,L,x=>x.posts)||0})),ti=rws.reduce((a,b)=>a+b.imp,0),tp=rws.reduce((a,b)=>a+b.posts,0);
      if(tp){const ipp=ti/tp,need=cl(tg/ipp);
        B.push(I(`<b>Posts route:</b> publish about <b>${fN(need)} posts in ${nx.l}</b> (≈ ${day(need)} per day${more(need,tp)}) at the ${L.l} blended ${fN(ipp)} impressions per post.`,`<b>Rute posting:</b> publikasikan sekitar <b>${fN(need)} posting pada ${nx.l}</b> (≈ ${day(need)} per hari${more(need,tp)}) dengan ${fN(ipp)} impresi per posting gabungan ${L.l}.`));
        B.push(I(`<b>Balanced route:</b> about <b>${fN(cl(tp*f))} posts</b> (${lift}) at about <b>${fN(ipp*f)} impressions per post</b> (${lift}).`,`<b>Rute seimbang:</b> sekitar <b>${fN(cl(tp*f))} posting</b> (${lift}) dengan sekitar <b>${fN(ipp*f)} impresi per posting</b> (${lift}).`))}
      const so=rws.filter(r=>r.posts>0).map(r=>({...r,ipp:r.imp/r.posts})).sort((a,b)=>b.ipp-a.ipp);
      if(so.length>1)B.push(I(`<b>Shift volume to higher-reach platforms:</b> ${PLAT[so[0].p]} earns ${fN(so[0].ipp)} impressions per post versus ${fN(so[so.length-1].ipp)} on ${PLAT[so[so.length-1].p]} in ${L.l}.`,`<b>Geser volume ke platform berjangkauan lebih tinggi:</b> ${PLAT[so[0].p]} memperoleh ${fN(so[0].ipp)} impresi per posting dibanding ${fN(so[so.length-1].ipp)} di ${PLAT[so[so.length-1].p]} pada ${L.l}.`));break}
    case 'ser':{const ps=X.ps,rws=ps.map(p=>({p,imp:v(p,L,x=>x.imp)||0,eng:v(p,L,x=>x.eng)||0})),ti=rws.reduce((a,b)=>a+b.imp,0),te=rws.reduce((a,b)=>a+b.eng,0);
      B.push(I(`<b>Engagement route:</b> at impressions equal to ${L.l}'s ${fN(ti)}, total engagement must reach about <b>${fN(tg*ti)}</b> in ${nx.l} (${L.l}: ${fN(te)}).`,`<b>Rute engagement:</b> pada impresi setara ${L.l} sebesar ${fN(ti)}, total engagement harus mencapai sekitar <b>${fN(tg*ti)}</b> pada ${nx.l} (${L.l}: ${fN(te)}).`));
      const so=rws.filter(r=>r.imp>0).map(r=>({...r,er:r.eng/r.imp})).sort((a,b)=>b.er-a.er);
      if(so.length>1)B.push(I(`<b>Lift the weakest platform:</b> ${PLAT[so[so.length-1].p]} has the lowest engagement rate (${F('p2',so[so.length-1].er)}) against ${F('p2',so[0].er)} on ${PLAT[so[0].p]}.`,`<b>Angkat platform terlemah:</b> ${PLAT[so[so.length-1].p]} memiliki engagement rate terendah (${F('p2',so[so.length-1].er)}) dibanding ${F('p2',so[0].er)} di ${PLAT[so[0].p]}.`));break}
    case 'sipp':{const ps=X.ps,rws=ps.map(p=>({p,imp:v(p,L,x=>x.imp)||0,posts:v(p,L,x=>x.posts)||0})).filter(r=>r.posts>0).map(r=>({...r,ipp:r.imp/r.posts})).sort((a,b)=>b.ipp-a.ipp),ti=rws.reduce((a,b)=>a+b.imp,0),tp=rws.reduce((a,b)=>a+b.posts,0);
      if(rws.length>1){const lo=rws[rws.length-1],hi=rws[0];
        B.push(I(`<b>Re-balance the posting mix:</b> ${PLAT[lo.p]} takes ${F('p1',lo.posts/tp)} of posts but delivers only ${F('p1',lo.imp/ti)} of impressions (${fN(lo.ipp)} per post), while ${PLAT[hi.p]} earns ${fN(hi.ipp)} per post.`,`<b>Seimbangkan komposisi posting:</b> ${PLAT[lo.p]} mengambil ${F('p1',lo.posts/tp)} dari posting tetapi hanya menghasilkan ${F('p1',lo.imp/ti)} dari impresi (${fN(lo.ipp)} per posting), sementara ${PLAT[hi.p]} memperoleh ${fN(hi.ipp)} per posting.`));
        const m=(tg*tp-ti)/(hi.ipp-lo.ipp);
        if(m>0&&m<=lo.posts)B.push(I(`<b>Posts route:</b> moving about <b>${fN(cl(m))} posts</b> (${F('p1',m/lo.posts)} of ${PLAT[lo.p]}'s posts) from ${PLAT[lo.p]} to ${PLAT[hi.p]} in ${nx.l} lifts the blended figure to the ${fN(tg)} target without publishing more.`,`<b>Rute posting:</b> memindahkan sekitar <b>${fN(cl(m))} posting</b> (${F('p1',m/lo.posts)} dari posting ${PLAT[lo.p]}) dari ${PLAT[lo.p]} ke ${PLAT[hi.p]} pada ${nx.l} menaikkan angka gabungan ke target ${fN(tg)} tanpa menambah jumlah posting.`));
        else if(m>lo.posts)B.push(I(`<b>Posts route:</b> shifting every ${PLAT[lo.p]} post to ${PLAT[hi.p]} would not be enough to reach ${fN(tg)}; the platform-level reach per post must rise as well.`,`<b>Rute posting:</b> memindahkan seluruh posting ${PLAT[lo.p]} ke ${PLAT[hi.p]} tidak cukup untuk mencapai ${fN(tg)}; jangkauan per posting di tiap platform juga harus naik.`))}
      B.push(I(`<b>Target:</b> ${fN(tg)} impressions per post in ${nx.l} (${L.l}: ${fN(last)}).`,`<b>Target:</b> ${fN(tg)} impresi per posting pada ${nx.l} (${L.l}: ${fN(last)}).`));break}
    case 'sfol':{const ps=X.ps,net=p=>v(p,L,x=>x.net),tot=ps.reduce((a,p)=>a+(net(p)||0),0);
      B.push(I(`<b>Net growth needed:</b> add about <b>${fN(Math.max(0,tg-last))} followers in ${nx.l}</b> across the selected platforms (${L.l} net adds: ${tot>=0?'+':'−'}${fN(Math.abs(tot))}).`,`<b>Pertumbuhan bersih yang dibutuhkan:</b> tambah sekitar <b>${fN(Math.max(0,tg-last))} pengikut pada ${nx.l}</b> di seluruh platform terpilih (tambahan bersih ${L.l}: ${tot>=0?'+':'−'}${fN(Math.abs(tot))}).`));
      const lose=ps.filter(p=>ok(net(p))&&net(p)<0);if(lose.length)B.push(I(`<b>Stop the losses:</b> ${lose.map(p=>`${PLAT[p]} lost ${fN(Math.abs(net(p)))} followers`).join('; ')} in ${L.l}.`,`<b>Hentikan kehilangan:</b> ${lose.map(p=>`${PLAT[p]} kehilangan ${fN(Math.abs(net(p)))} pengikut`).join('; ')} pada ${L.l}.`));
      const best=ps.filter(p=>ok(net(p))).sort((a,b)=>net(b)-net(a))[0];if(best)B.push(I(`<b>Repeat what works:</b> ${PLAT[best]} added the most followers in ${L.l} (+${fN(net(best))}).`,`<b>Ulangi yang berhasil:</b> ${PLAT[best]} menambah pengikut terbanyak pada ${L.l} (+${fN(net(best))}).`));break}
  }
  return B;
}
function openZoom(k,from){
  zoomFrom=from;const s=k.s,rows=s.pts.map(p=>p.r),P=!!k.o.pp,tg=targetOf(k),nx=nextOf(s.lr),yt=ytdInfo(k);
  const lineCol=(k.col==='--c1'||k.col==='--c7')?'--c4':k.col;
  if(!zoomEl){zoomEl=el('div','zoom');zoomEl.hidden=true;zoomEl.setAttribute('role','dialog');zoomEl.setAttribute('aria-modal','true');
    zoomEl.addEventListener('click',e=>{if(e.target===zoomEl)closeZoom()});document.body.appendChild(zoomEl);
    document.addEventListener('keydown',e=>{if(!zoomEl.hidden&&e.key==='Escape')closeZoom()})}
  const stat=(l,val,sub,cls)=>`<div class="zs${cls?' '+cls:''}"><span>${l}</span><b>${val}</b>${sub?`<i>${sub}</i>`:''}</div>`;
  zoomEl.setAttribute('aria-label',k.label);
  const ins=zoomInsight(k).map(x=>typeof x==='string'?`<li>${esc(x)}</li>`:`<li class="tb">${esc(x.t)}</li>`).join('');
  zoomEl.innerHTML=`<div class="zbox"><div class="zhead"><div><h3>${esc(k.label)}</h3><span>${esc(rows[0].l)} ${I('to','sampai')} ${esc(rows[rows.length-1].l)} · ${s.n} ${I('month'+(s.n>1?'s':''),'bulan')} · ${I('target month','bulan target')} ${esc(nx.l)}</span></div><button type="button" class="zclose" aria-label="${I('Close','Tutup')}">✕ ${I('Close','Tutup')}</button></div>
  <div class="zstats">${stat(I('Latest','Terbaru')+' ('+esc(s.lr.l)+')',F(k.fk,s.last),s.prev!=null?(P?pp(s.last-s.prev):pc(s.mom))+' MoM':'')}${stat(I('Average','Rata-rata'),F(k.fk,s.avg))}${stat(L('Highest'),F(k.fk,s.max.v),esc(s.max.r.l))}${stat(L('Lowest'),F(k.fk,s.min.v),esc(s.min.r.l))}${state.yoy&&s.py!=null?stat('vs '+esc(pyl(s.lr)),P?pp(s.yoyD):pc(s.yoy),'YoY'):''}${yt?stat(esc(yt.label),fYtd(k,yt,yt.val),esc(yt.range)+(yt.chg!=null?' · '+(yt.pp?pp(yt.chg):pc(yt.chg))+' vs '+yt.pyYear:'')):''}${stat('Target '+esc(nx.l),F(k.fk,tg),(P?pp(tg-s.last):pc(tg/s.last-1))+' vs '+esc(s.lr.l),'tgt')}</div>
  <div class="zchart"><canvas role="img" aria-label="${esc(k.label)}"></canvas><div class="zmsg" hidden></div></div>
  <div class="ins" style="--cc:${css(lineCol)}"><b>${I('Key insight','Wawasan utama')}</b><ul>${ins}</ul></div>
  <div class="rec" style="--cc:${css('--c1')}"><b>${I('Recommendation','Rekomendasi')}</b><ul>${recFor(k).map(x=>`<li>${x}</li>`).join('')}</ul>
  <p class="fine">${I('Method: the target is the selected-period average plus 5% (for follower totals: the latest value plus 5% above the average monthly net adds). Routes assume the other factor stays at the latest-month level. Planning figures, not a forecast; validate them before setting targets. [Medium confidence]','Metode: target adalah rata-rata periode terpilih ditambah 5% (untuk total pengikut: nilai terbaru ditambah 5% di atas rata-rata tambahan bersih bulanan). Rute mengasumsikan faktor lainnya tetap pada level bulan terbaru. Angka perencanaan, bukan prakiraan; validasi sebelum menetapkan target. [Keyakinan sedang]')}</p></div></div>`;
  zoomEl.hidden=false;document.documentElement.style.overflow='hidden';
  const close=zoomEl.querySelector('.zclose');close.onclick=closeZoom;close.focus();
  if(zoomChart){zoomChart.destroy();zoomChart=null}
  const cv=zoomEl.querySelector('canvas');
  if(typeof Chart==='undefined'){const m=zoomEl.querySelector('.zmsg');m.hidden=false;m.textContent=I('The chart library could not be loaded. The insight and recommendation below are still valid.','Pustaka grafik tidak dapat dimuat. Wawasan dan rekomendasi di bawah tetap berlaku.');cv.style.display='none';return}
  const main=ds(rows,k.label,k.fn,{type:'line',col:css(lineCol),fk:k.fk,pp:P,fill:true});main.label=k.label;
  const avgDs={type:'line',label:I('Average ('+s.n+' months)','Rata-rata ('+s.n+' bulan)'),data:rows.map(()=>s.avg),borderColor:css('--muted'),backgroundColor:css('--muted'),borderDash:[4,4],borderWidth:1.6,pointRadius:0,pointHoverRadius:0,fill:false,fk:k.fk,mom:[],yAxisID:'y',order:0,_color:css('--muted'),_avg:true};
  const cfg=build(rows,[main,avgDs],{fy:k.fk,noZero:true});
  main.pointRadius=rows.map(r=>r===s.max.r||r===s.min.r?8:4);main.pointBackgroundColor=rows.map(r=>r===s.max.r?css('--c3'):r===s.min.r?css('--c2'):css(lineCol));main.pointBorderColor=css('--panel');main.pointBorderWidth=2;
  /* extra slot for the target month; blue line from the latest actual to the target (no embedded label) */
  const n=rows.length,blue=css('--c1');
  cfg.data.labels.push(nx.l+' (target)');
  cfg.data.datasets.forEach(d=>d.data.push(d._avg?s.avg:null));
  cfg.data.datasets.push({type:'line',label:'Target ('+nx.l+')',data:[...rows.map((r,i)=>i===n-1?s.last:null),tg],borderColor:blue,backgroundColor:blue,borderWidth:3.4,pointRadius:[...rows.map(()=>0),8],pointHoverRadius:9,pointBackgroundColor:blue,pointBorderColor:css('--panel'),pointBorderWidth:2,fill:false,tension:0,fk:k.fk,mom:[],yAxisID:'y',order:-1,_color:blue,_tgt:true});
  /* legend-only entries for the highlighted points */
  const mk=(txt,col,r,val)=>({type:'line',label:txt+': '+F(k.fk,val)+' ('+r.l+')',data:[],borderColor:col,backgroundColor:col,pointBackgroundColor:col,pointBorderColor:col,pointStyle:'circle',pointRadius:7,fill:false,fk:k.fk,mom:[],_lg:true});
  cfg.data.datasets.push(mk(L('Highest'),css('--c3'),s.max.r,s.max.v));cfg.data.datasets.push(mk(L('Lowest'),css('--c2'),s.min.r,s.min.v));
  cfg.options.plugins.tooltip.filter=i=>!i.dataset.isPY&&!i.dataset._lg&&(!i.dataset._tgt||i.dataIndex===n);
  cfg.options.plugins.legend.labels.sort=(a,b)=>a.datasetIndex-b.datasetIndex;
  cfg.options.plugins.legend.labels.filter=()=>true;
  cfg.options.layout={padding:{top:8,right:10}};
  zoomChart=new Chart(cv,cfg);
}
function closeZoom(){if(!zoomEl)return;zoomEl.hidden=true;document.documentElement.style.overflow='';if(zoomChart){zoomChart.destroy();zoomChart=null}if(zoomFrom&&zoomFrom.focus)zoomFrom.focus()}

/* ---------- render ---------- */
function renderKPIs(){
  const box=$('#kpis');box.innerHTML='';const list=kpis();
  list.forEach(k=>{const c=css(k.col),s=k.s,d=el('div','kpi');d.style.setProperty('--kc',c);d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label',I('Zoom in on '+k.label+': detailed monthly chart, insight and recommendation','Perbesar '+k.label+': grafik bulanan rinci, wawasan, dan rekomendasi'));d.addEventListener('click',()=>openZoom(k,d));d.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openZoom(k,d)}});
    let mom=`<span class="flat">${I('no prior month','tidak ada bulan sebelumnya')}</span>`;
    if(s.prev!=null){const x=k.o.pp?s.last-s.prev:s.mom,cls=x>0?'up':x<0?'down':'flat';mom=`<span class="${cls}">${arrow(x)} ${k.o.pp?pp(x):pc(x)} MoM</span>`}
    let yo='';if(state.yoy){const x=k.o.pp?s.yoyD:s.yoy;yo=x==null?`<div class="d"><span class="flat">${I(`YoY n/a (no ${pyl(s.lr)})`,`YoY tidak tersedia (tidak ada ${pyl(s.lr)})`)}</span></div>`:`<div class="d"><span class="${x>0?'up':x<0?'down':'flat'}">${arrow(x)} ${k.o.pp?pp(x):pc(x)} YoY</span> <span class="flat">vs ${pyl(s.lr)}</span></div>`}
    const yt=ytdInfo(k);let ytdHtml='';
    if(yt){const cls=yt.chg==null||yt.chg===0?'flat':(yt.chg>0?'up':'down');
      ytdHtml=`<div class="ytd"><span>${yt.label} · ${yt.range}</span><b>${fYtd(k,yt,yt.val)}</b>${yt.chg!=null?`<i class="${cls}">${arrow(yt.chg)} ${yt.pp?pp(yt.chg):pc(yt.chg)} vs YTD ${yt.pyYear}${yt.pn!==yt.n?I(' ('+yt.pn+' of '+yt.n+' months)',' ('+yt.pn+' dari '+yt.n+' bulan)'):''}</i>`:`<i class="flat">${I('no YTD '+yt.pyYear+' to compare','tidak ada YTD '+yt.pyYear+' sebagai pembanding')}</i>`}</div>`}
    d.innerHTML=`<span class="zhint">${I('⤢ Zoom','⤢ Perbesar')}</span><div class="l">${k.label}</div><div class="v">${F(k.fk,s.last)}</div><div class="d">${mom}</div>${yo}<div class="s">${s.lr.l}${s.n>1?I(' · avg ',' · rata-rata ')+F(k.fk,s.avg)+' ('+(k.o.pp?pp(s.last-s.avg):pc(s.vsAvg))+')':''}</div>${ytdHtml}${s.n>=2?`<div class="hilo"><span class="hi">▲ ${L('Highest')} <b>${F(k.fk,s.max.v)}</b> <i>${s.max.r.l}</i></span><span class="lo">▼ ${L('Lowest')} <b>${F(k.fk,s.min.v)}</b> <i>${s.min.r.l}</i></span></div>`:''}${spark(s.vals,c)}`;box.appendChild(d)});
  // headlines
  const hl=$('#hl');const mv=list.filter(k=>k.s.prev!=null&&k.s.mom!=null&&!k.o.pp).sort((a,b)=>Math.abs(b.s.mom)-Math.abs(a.s.mom)).slice(0,3);
  const lines=[];
  if(list.length){const L=list[0].s.lr.l;lines.push(I(`<b>Reporting month ${L}.</b> ${mv.map(k=>`${k.label} ${k.s.mom>=0?'rose':'fell'} ${nf(Math.abs(k.s.mom)*100,1)}% MoM to ${F(k.fk,k.s.last)}`).join('; ')}.`,`<b>Bulan pelaporan ${L}.</b> ${mv.map(k=>`${k.label} ${k.s.mom>=0?'naik':'turun'} ${nf(Math.abs(k.s.mom)*100,1)}% MoM menjadi ${F(k.fk,k.s.last)}`).join('; ')}.`))}
  if(state.yoy){const yy=list.filter(k=>k.s.yoy!=null&&!k.o.pp).sort((a,b)=>Math.abs(b.s.yoy)-Math.abs(a.s.yoy)).slice(0,3);
    if(yy.length)lines.push(I(`<b>Year on year (${yy[0].s.lr.l} vs ${pyl(yy[0].s.lr)}).</b> ${yy.map(k=>`${k.label} ${k.s.yoy>=0?'up':'down'} ${nf(Math.abs(k.s.yoy)*100,1)}% (${F(k.fk,k.s.last)} vs ${F(k.fk,k.s.py)})`).join('; ')}.`,`<b>Tahun ke tahun (${yy[0].s.lr.l} vs ${pyl(yy[0].s.lr)}).</b> ${yy.map(k=>`${k.label} ${k.s.yoy>=0?'naik':'turun'} ${nf(Math.abs(k.s.yoy)*100,1)}% (${F(k.fk,k.s.last)} vs ${F(k.fk,k.s.py)})`).join('; ')}.`));
    else lines.push(I('Year on year: no prior-year month is available in the file for the selected months.','Tahun ke tahun: tidak ada bulan tahun lalu dalam file untuk bulan-bulan terpilih.'))}
  const fl=[];['yt','web'].forEach(p=>{if(state.plat.has(p))flagText(p,sel(p)).forEach(t=>fl.push(t))});
  fl.forEach(t=>lines.push(`<span style="color:var(--warn)">${t}</span>`));
  hl.innerHTML=`<h2>${L('Headlines')} <span class="tag">${L('auto-generated from the current filters')}</span></h2><ul>${lines.map(l=>`<li>${l}</li>`).join('')}</ul>`;
}
function makeCard(d){
  const c=el('div','card');c.style.setProperty('--cc',pal(d.ci));
  c.innerHTML=`<div class="t"><span>${L(d.title)}</span><em>${L(d.sub)}</em></div><div class="cv"><canvas role="img" aria-label="${L(d.title)}"></canvas><div class="empty">${I('No data for this chart in the selected period.','Tidak ada data untuk grafik ini pada periode terpilih.')}</div></div><div class="yn" hidden></div><div class="ins"><b>${I('Key insight','Wawasan utama')}</b><span class="txt"></span></div>`;
  d.card=c;return c}
function hiLo(cfg){
  const labels=cfg.data.labels;if(!labels||labels.length<2)return null;
  let sets=cfg.data.datasets.filter(d=>!d.isPY&&d.data.some(ok));if(!sets.length)return null;
  if(sets.length>4){const m=d=>{const v=d.data.filter(ok);return v.reduce((a,b)=>a+Math.abs(b),0)/v.length};sets=sets.slice().sort((a,b)=>m(b)-m(a)).slice(0,4)}
  return sets.map(d=>{let hi=-Infinity,lo=Infinity,hl='',ll='',n=0;d.data.forEach((x,i)=>{if(!ok(x))return;n++;if(x>hi){hi=x;hl=labels[i]}if(x<lo){lo=x;ll=labels[i]}});
    return n>=2?{label:d.label,color:typeof d._color==='string'?d._color:css('--muted'),fk:d.fk,hi,hl,lo,ll}:null}).filter(Boolean);
}
function renderCharts(){
  Object.values(charts).forEach(c=>c.destroy());charts={};
  defs.forEach(d=>{if(!d.card){d.card=makeCard(d);$('#g-'+d.sec).appendChild(d.card)}});
  defs.forEach(d=>{
    const visible=d.vis();d.card.hidden=!visible;if(!visible)return;
    let res=null;try{res=d.fn()}catch(e){console.error(d.id,e)}
    const txt=d.card.querySelector('.txt'),ins=d.card.querySelector('.ins');
    if(!res||!res.rows||!res.rows.length){d.card.classList.add('noData');txt.textContent=I('No months in the selected filter have data for this chart. Widen the Year or Month selection.','Tidak ada bulan pada filter terpilih yang memiliki data untuk grafik ini. Perluas pilihan Tahun atau Bulan.');return}
    d.card.classList.remove('noData');
    const cv=d.card.querySelector('canvas');charts[d.id]=new Chart(cv,res.cfg);
    const plat=res.cfg._plat;let html=res.ins.trim();
    ins.querySelector('.txt').innerHTML=html.replace(/</g,'&lt;');
    ins.querySelectorAll('.w,.y').forEach(n=>n.remove());
    const yn=d.card.querySelector('.yn'),hasPY=res.cfg.data.datasets.some(q=>q.isPY);
    yn.hidden=!state.yoy;yn.textContent=hasPY?I('Solid = selected months · dashed line / faded bars = same month prior year (YoY)','Garis/batang penuh = bulan terpilih · garis putus-putus / batang pudar = bulan yang sama tahun lalu (YoY)'):I('YoY on: no prior-year data in the file for these months.','YoY aktif: tidak ada data tahun lalu dalam file untuk bulan-bulan ini.');
    d.card.querySelectorAll('.hl2').forEach(n=>n.remove());
    const HL=hiLo(res.cfg);
    if(HL&&HL.length){const bx=el('div','hl2');bx.innerHTML='<div class="hh"><span></span><span>'+L('Highest')+'</span><span>'+L('Lowest')+'</span></div>'+HL.map(h=>`<div class="r"><span><i class="dot" style="background:${h.color}"></i>${esc(h.label)}</span><span>▲ <b>${F(h.fk,h.hi)}</b> <i>${esc(h.hl)}</i></span><span>▼ <b>${F(h.fk,h.lo)}</b> <i>${esc(h.ll)}</i></span></div>`).join('');ins.before(bx)}
    if(state.yoy){const yt=d.id==='e-tgt'?'':yoyIns(res.cfg,res.rows);if(yt){const y=el('span','y');y.innerHTML='<b>YoY</b> '+yt.replace(/</g,'&lt;');ins.appendChild(y)}}
    if(plat)flagText(plat,res.rows).forEach(t=>{const w=el('span','w');w.textContent=t;ins.appendChild(w)});
  });
}
/* ---------- MoM tables ---------- */
const TAB={
 yt:[['Revenue',ytRev,'rp'],['Videos published',r=>r.vid,'n'],['Revenue / video',ytRvid,'rp'],['Revenue / 1,000 views',ytRpm,'rp'],['Views',r=>r.views,'n'],['Views / video',r=>div(r.views,r.vid),'n'],['Impressions',r=>r.imp,'n'],['CTR',r=>r.ctr,'p1','pp'],['Avg view duration',r=>r.dur,'dur'],['Watch time (hours)',r=>r.watch,'hrs'],['Views monetised',r=>r.monViews,'n'],['% views monetised',r=>r.pMon,'p1','pp'],['CPM',r=>r.cpm,'rp'],['Ad impressions',r=>r.adImp,'n'],['Ad impressions per view',r=>r.adRatio,'x'],['Subscribers gained',r=>r.subs,'n'],['Likes',r=>r.likes,'n'],['Shares',r=>r.shares,'n'],['Comments',r=>r.comments,'n'],['All engagement actions',r=>r.actions,'n'],['Engagement rate (ER)',r=>r.er,'p2','pp']],
 fta:[['FTA videos',r=>r.fVid,'n'],['FTA views / video',r=>r.fvv,'n'],['FTA revenue',r=>r.fRev,'rp'],['Non-FTA videos',r=>r.nVid,'n'],['Non-FTA views / video',r=>r.nvv,'n'],['Non-FTA revenue',r=>r.nRev,'rp'],['Non-FTA share of revenue',r=>r.nShare,'p1','pp']],
 web:[['Programmatic revenue',r=>r.rev,'rp'],['Articles published',r=>r.art,'n'],['Revenue / article',r=>r.rpa,'rp'],['Pageviews',r=>r.pv,'n'],['Pageviews / article',r=>r.pva,'n'],['Revenue / pageview',r=>r.rpv,'rpv'],['Total users',r=>r.users,'n'],['Sessions',r=>r.sess,'n'],['Engaged-session rate',r=>r.engR,'p1','pp'],['Pages per session',r=>r.pps,'x'],['Avg session duration',r=>r.dur,'dur'],['Bounce rate (lower is better)',r=>r.bounce,'p1','pp','lb']],
 soc:[['Impressions / views',r=>r.imp,'n'],['Posts published',r=>r.posts,'n'],['Engagement',r=>r.eng,'n'],['Engagement rate',r=>r.er,'p2','pp'],['Impressions / post',r=>r.ipp,'n'],['Engagement / post',r=>r.epp,'n'],['Followers',r=>r.fol,'n'],['Net follower adds',r=>r.net,'n'],['Reach',r=>r.reach,'n']],
 fmt:[['Impressions',r=>r.imp,'n'],['Posts',r=>r.posts,'n'],['Engagement rate',r=>r.er,'p2','pp'],['Impressions / post',r=>r.ipp,'n']]
};
function tableFor(rows,metrics){
  if(!rows.length)return null;const L_=rows[rows.length-1];
  let h=`<div class="tw"><table><thead><tr><th>${I('Metric','Metrik')}</th><th>${I(`Monthly avg (${rows.length} mo)`,`Rata-rata bulanan (${rows.length} bln)`)}</th><th>${L_.prev?L_.prev.l:I('Previous','Sebelumnya')}</th><th>${L_.l}</th><th>MoM</th><th>${I('Latest vs avg','Terbaru vs rata-rata')}</th>${state.yoy?`<th>${pyl(L_)} ${I('(PY)','(thn lalu)')}</th><th>YoY</th><th>${I('Avg PY (same months)','Rata-rata thn lalu (bulan sama)')}</th><th>${I('Avg YoY','YoY rata-rata')}</th>`:''}</tr></thead><tbody>`;
  metrics.forEach(m=>{const s=S(rows,m[1]);if(!s)return;const isPP=m[3]==='pp',lb=m[4]==='lb';
    const x=isPP?(s.prev!=null?s.last-s.prev:null):s.mom,cls=x==null||x===0?'flat':((x>0)!==lb?'up':'down');
    const va=isPP?(s.n>1?s.last-s.avg:null):s.vsAvg,cv=va==null?'flat':((va>0)!==lb?'up':'down');
    h+=`<tr><td>${L(m[0])}</td><td>${F(m[2],s.avg)}</td><td>${s.prev!=null?F(m[2],s.prev):'–'}</td><td>${F(m[2],s.last)}</td><td class="${cls}">${x==null?'n/a':arrow(x)+' '+(isPP?pp(x):pc(x))}</td><td class="${cv}">${va==null||s.n<2?'n/a':(isPP?pp(va):pc(va))}</td>`;
    if(state.yoy){const yx=isPP?s.yoyD:s.yoy,yc=yx==null||yx===0?'flat':((yx>0)!==lb?'up':'down'),ya=isPP?s.avgYoYD:s.avgYoY,yac=ya==null||ya===0?'flat':((ya>0)!==lb?'up':'down');
      h+=`<td>${s.py!=null?F(m[2],s.py):'–'}</td><td class="${yc}">${yx==null?'n/a':arrow(yx)+' '+(isPP?pp(yx):pc(yx))}</td><td>${s.avgPY!=null&&s.nB?F(m[2],s.avgPY)+(s.nB<s.n?I(' ('+s.nB+' mo)',' ('+s.nB+' bln)'):''):'–'}</td><td class="${yac}">${ya==null?'n/a':(isPP?pp(ya):pc(ya))}</td>`}
    h+='</tr>'});
  return h+'</tbody></table></div>'}
function renderTables(){
  const box=$('#tables');box.innerHTML='';
  const add=(title,rows,metrics)=>{const t=tableFor(rows,metrics);if(!t)return;const d=el('details');d.open=true;d.innerHTML=`<summary>${L(title)}<small>${I('latest','terbaru')} ${rows[rows.length-1].l} vs ${rows[rows.length-1].prev?rows[rows.length-1].prev.l:'n/a'}</small></summary>${t}`;box.appendChild(d)};
  if(state.plat.has('yt')){add('YouTube',sel('yt'),TAB.yt);add('YouTube · FTA vs Non-FTA',sel('fta'),TAB.fta)}
  if(state.plat.has('web'))add('Website',sel('web'),TAB.web);
  socSel().forEach(p=>{add(PLAT[p],sel(p),TAB.soc.filter(m=>p==='ig'||p==='fb'||m[0]!=='Reach'));});
  if(state.plat.has('ig'))FMTS.forEach(f=>add('Instagram · '+L(f[1]),sel(f[0]),TAB.fmt));
}
function noteStr(x){
  if(LANG!=='id')return x;let m;
  if(m=x.match(/^Socmed (\w+) (\S+) (\w+): text value '(.+)' converted to (\d+)$/))return `Socmed ${m[1]} ${m[2]} ${m[3]}: nilai teks '${m[4]}' dikonversi menjadi ${m[5]}`;
  if(m=x.match(/^Socmed: date (\S+) normalised to (\S+)$/))return `Socmed: tanggal ${m[1]} dinormalkan menjadi ${m[2]}`;
  if(m=x.match(/^TikTok: (\d+) leading months hold zeros before the account launched; treated as no data$/))return `TikTok: ${m[1]} bulan awal berisi nol sebelum akun diluncurkan; diperlakukan sebagai tidak ada data`;
  return x;
}
function renderNotes(){
  const n=[],hasT=D._meta&&D._meta.hasTargets,fta=D.fta.length>0;
  n.push(`<li><b>${I('Method.','Metode.')}</b> ${I('Monthly average = mean of the monthly values inside your Year/Month selection (ratios such as revenue per video are averaged as monthly ratios). MoM compares the latest selected month with the previous calendar month in the file, even if that month is not selected. Rate metrics (CTR, ER, % monetised, bounce) show MoM in percentage points (pp).','Rata-rata bulanan = rerata nilai bulanan dalam pilihan Tahun/Bulan Anda (rasio seperti pendapatan per video dirata-ratakan sebagai rasio bulanan). MoM membandingkan bulan terpilih terbaru dengan bulan kalender sebelumnya dalam file, meskipun bulan itu tidak dipilih. Metrik rasio (CTR, ER, % termonetisasi, bounce) menampilkan MoM dalam poin persentase (pp).')}</li>`);
  n.push(`<li><b>${I('Revenue basis.','Basis pendapatan.')}</b> ${I('YouTube revenue defaults to before tax with an after-tax toggle. Management summaries have reported YouTube revenue after tax, so use the toggle when reconciling to them.'+(fta?' FTA/Non-FTA revenue is before tax.':''),'Pendapatan YouTube secara default sebelum pajak dengan opsi setelah pajak. Ringkasan manajemen pernah melaporkan pendapatan YouTube setelah pajak, jadi gunakan opsi tersebut saat merekonsiliasi.'+(fta?' Pendapatan FTA/Non-FTA adalah sebelum pajak.':''))}</li>`);
  const cf=`YouTube ${plus12(D.yt[0].m)}, Website ${plus12(D.web[0].m)}, ${I('Social','Media sosial')} ${plus12(D.x[0].m)}${fta?', FTA/Non-FTA '+plus12(D.fta[0].m):''}`;
  n.push(`<li><b>${I('Year on year (YoY).','Tahun ke tahun (YoY).')}</b> ${I(`Every chart, KPI and table compares each month with the same calendar month one year earlier (e.g. Sep-26 vs Sep-25); dashed lines and faded bars show the prior year, and tooltips show the YoY change. Comparable from: ${cf}. Months without a prior-year value show no comparison. Use the “YoY vs prior year” button to switch it off.`,`Setiap grafik, KPI, dan tabel membandingkan tiap bulan dengan bulan kalender yang sama satu tahun sebelumnya (mis. Sep-26 vs Sep-25); garis putus-putus dan batang pudar menunjukkan tahun lalu, dan tooltip menampilkan perubahan YoY. Dapat dibandingkan mulai: ${cf}. Bulan tanpa nilai tahun lalu tidak menampilkan perbandingan. Gunakan tombol “YoY vs tahun lalu” untuk menonaktifkannya.`)}</li>`);
  n.push(`<li><b>${I('Social revenue.','Pendapatan media sosial.')}</b> ${I("Only YouTube and Website carry revenue. Social productivity uses impressions and engagement per post. Engagement rate is recomputed as engagement ÷ impressions (matches the sheet's % ER to within rounding).",'Hanya YouTube dan Website yang memiliki pendapatan. Produktivitas media sosial memakai impresi dan engagement per posting. Engagement rate dihitung ulang sebagai engagement ÷ impresi (sesuai dengan % ER pada sheet hingga pembulatan).')}</li>`);
  FLAGS_ALL().forEach(t=>n.push(`<li><b>⚠ ${I('Data check.','Pemeriksaan data.')}</b> ${t}</li>`));
  n.push(`<li><b>${I('Cleaning applied.','Pembersihan data.')}</b> ${D._notes.map(x=>noteStr(x).replace(/</g,'&lt;')).join('; ')}. ${I('TikTok zero rows (Jan–Jun 2024) are excluded from charts.','Baris nol TikTok (Jan–Jun 2024) dikecualikan dari grafik.')}</li>`);
  n.push(`<li><b>${I('Coverage.','Cakupan.')}</b> YouTube ${COV('yt')} · Website ${COV('web')} · ${I('Social','Media sosial')} ${COV('x')}${fta?' · FTA/Non-FTA '+COV('fta'):''} · ${I('Instagram formats','Format Instagram')} ${COV('igr')}.${hasT?I(' Targets exist only in the SUMMARY (Feb) sheet.',' Target hanya ada pada sheet SUMMARY (Feb).'):''}${fta?'':I(' The workbook no longer contains FTA/Non-FTA or target sheets, so those charts are hidden.',' Workbook tidak lagi memuat sheet FTA/Non-FTA atau target, sehingga grafik tersebut disembunyikan.')}</li>`);
  n.push(`<li><b>${I('Channel mix.','Komposisi kanal.')}</b> ${I('Website channel columns do not always add up to total pageviews, so channel shares are shares of the tracked channels only.','Kolom kanal Website tidak selalu berjumlah sama dengan total pageviews, sehingga pangsa kanal hanya dihitung dari kanal yang terlacak.')}</li>`);
  $('#notes').innerHTML=n.join('');
}
function FLAGS_ALL(){const a=[];['yt','web'].forEach(p=>Object.keys(FLAGS[p]).forEach(m=>a.push(PLAT[p]+' '+g(p,m).l+': '+flagStr(FLAGS[p][m]).replace(/^Data check: |^Pemeriksaan data: /,''))));return a}

/* ---------- filter UI ---------- */
function buildFilters(){
  const set=(host,items,key,all,fmt)=>{
    const h=$(host);h.querySelectorAll('.chip').forEach(c=>c.remove());
    const S_=state[key];
    const allB=el('button','chip',L('All'));allB.type='button';allB.setAttribute('aria-pressed',items.every(i=>S_.has(i[0]))?'true':'false');
    allB.onclick=()=>{if(items.every(i=>S_.has(i[0])))S_.clear();else items.forEach(i=>S_.add(i[0]));update()};h.appendChild(allB);
    items.forEach(i=>{const b=el('button','chip'+(i[2]?' '+i[2]:''),i[1]);b.type='button';b.setAttribute('aria-pressed',S_.has(i[0])?'true':'false');if(i[2])b.title=I('No data in the selected year(s)/platform(s)','Tidak ada data pada tahun/platform terpilih');b.onclick=()=>{if(S_.has(i[0]))S_.delete(i[0]);else S_.add(i[0]);update()};h.appendChild(b)});
  };
  set('#f-plat',Object.keys(PLAT).map(k=>[k,PLAT[k]]),'plat');
  const years=[...new Set(['yt','web','ig'].flatMap(s=>D[s].map(r=>String(r.y))))].sort();
  set('#f-year',years.map(y=>[y,y]),'years');
  const have=new Set();Object.keys(PLAT).filter(p=>state.plat.has(p)).forEach(p=>(D[p]||[]).forEach(r=>{if(state.years.has(String(r.y)))have.add(r.mo)}));
  set('#f-month',MN.map((m,i)=>[i+1,m,have.has(i+1)?'':'nodata']),'months');
  const yx=$('#f-yoy');yx.innerHTML='';{const b=el('button','chip',L('YoY vs prior year'));b.type='button';b.setAttribute('aria-pressed',state.yoy?'true':'false');b.onclick=()=>{state.yoy=!state.yoy;update()};yx.appendChild(b)}
  const tx=$('#f-tax');tx.innerHTML='';[['before','Before tax'],['after','After tax']].forEach(t=>{const b=el('button','chip',L(t[1]));b.type='button';b.setAttribute('aria-pressed',state.tax===t[0]?'true':'false');b.onclick=()=>{state.tax=t[0];update()};tx.appendChild(b)});
}
function update(){
  buildFilters();
  const empty=!state.plat.size||!state.years.size||!state.months.size;
  $('#empty').hidden=!empty;$('#main-home').hidden=empty;$('#main-depth').hidden=empty;
  const act=Object.keys(PLAT).filter(p=>state.plat.has(p));
  const rowsAll=act.flatMap(p=>sel(p));const nm=new Set(rowsAll.map(r=>r.m)).size;
  const keys=[...new Set(rowsAll.map(r=>r.m))].sort();
  $('#status').textContent=empty?'':(keys.length?`${keys.length} ${I('month'+(keys.length>1?'s':''),'bulan')} · ${g0(keys[0])} – ${g0(keys[keys.length-1])}`:I('no data in selection','tidak ada data pada pilihan'));
  if(empty)return;
  $('#s-yt').hidden=!state.plat.has('yt');$('#s-web').hidden=!state.plat.has('web');$('#s-soc').hidden=!socSel().length;
  {const anyP=state.plat.has('yt')||state.plat.has('web')||socSel().length>0;$('#s-exec').hidden=!anyP;$('#s-port').hidden=!anyP}
  $('#exec-sub').textContent=I('Latest selected month vs previous month (MoM), and vs the average of the selected months','Bulan terpilih terbaru vs bulan sebelumnya (MoM), dan vs rata-rata bulan terpilih');
  $('#soc-sub').textContent=I('Source sheet: Socmed · showing ','Sheet sumber: Socmed · menampilkan ')+socSel().map(p=>PLAT[p]).join(', ');
  if(VIEW==='home')renderKPIs();else if(typeof Chart==='undefined'){$('#main-depth').innerHTML='<div class="msg">'+I('The chart library could not be loaded. Check the internet connection and reload the page.','Pustaka grafik tidak dapat dimuat. Periksa koneksi internet lalu muat ulang halaman.')+'</div>'}else{renderCharts();renderTables();renderNotes()}
  saveState();
}
function g0(k){const t=ym(k);return MN[t.mo-1]+'-'+String(t.y).slice(2)}
$('#reset').onclick=()=>{try{localStorage.removeItem(SKEY)}catch(e){}
  state.plat=new Set(Object.keys(PLAT));state.years=new Set([LATEST_Y]);state.months=new Set([1,2,3,4,5,6,7,8,9,10,11,12]);state.tax='before';state.yoy=true;update()};
const SKEY='omd_filters_v2';
function saveState(){try{localStorage.setItem(SKEY,JSON.stringify({plat:[...state.plat],years:[...state.years],months:[...state.months],tax:state.tax,yoy:state.yoy}))}catch(e){}}
function loadState(){try{const o=JSON.parse(localStorage.getItem(SKEY)||'null');if(!o)return;
  const okp=o.plat.filter(p=>PLAT[p]),oky=o.years.filter(y=>D.yt.some(r=>String(r.y)===String(y))||D.web.some(r=>String(r.y)===String(y)));
  state.plat=new Set(okp);state.years=new Set(oky.map(String));state.months=new Set(o.months.filter(m=>m>=1&&m<=12));
  if(o.tax==='before'||o.tax==='after')state.tax=o.tax;if(typeof o.yoy==='boolean')state.yoy=o.yoy}catch(e){}}
const LKEY='omd_lang';
function setMeta(){
  const M=D._meta||{},lastK=[...D.yt,...D.web].map(r=>r.m).sort().pop(),fmt=t=>t?t.replace('T',' ').replace('Z',' UTC'):'n/a',src=M.source||'workbook';
  $('#asof').textContent=I(`Data as of ${g0(lastK)} · source: ${src} · source updated ${fmt(M.sourceModified)} · dashboard built ${fmt(M.extractedAt)}`,`Data per ${g0(lastK)} · sumber: ${src} · sumber diperbarui ${fmt(M.sourceModified)} · dasbor dibuat ${fmt(M.extractedAt)}`);
  $('#foot-src').textContent=I(`Created by AI-Cloud · Source: ${src} (data through ${g0(lastK)})`,`Dibuat oleh AI-Cloud · Sumber: ${src} (data hingga ${g0(lastK)})`);
  $('#yt-src').textContent=I('Source sheets: ','Sheet sumber: ')+((M.sheets||[]).filter(n=>/youtube/i.test(n)).join(', ')||'Youtube(LMK)');
}
function applyStatic(){document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=L(e.getAttribute('data-i'))})}
function setLang(l,persist){
  LANG=l==='id'?'id':'en';MN=LANG==='id'?MN_ID:MN_EN;document.documentElement.lang=LANG;
  Object.keys(D).forEach(k=>{if(k==='_notes'||k==='_meta')return;D[k].forEach(r=>{r.l=MN[r.mo-1]+'-'+String(r.y).slice(2)})});
  applyStatic();
  $('#lang-en').setAttribute('aria-pressed',LANG==='en'?'true':'false');$('#lang-id').setAttribute('aria-pressed',LANG==='id'?'true':'false');
  if(persist){try{localStorage.setItem(LKEY,LANG)}catch(e){}}
}
function switchLang(l){
  if(l===LANG)return;closeZoom();setLang(l,true);
  defs.forEach(d=>{d.card=null});['exec','yt','web','soc'].forEach(x=>{$('#g-'+x).innerHTML=''});
  setMeta();update();
}
function setView(v,fromHash){
  VIEW=v==='depth'?'depth':'home';
  $('#view-home').hidden=VIEW!=='home';$('#view-depth').hidden=VIEW!=='depth';$('#band-home').hidden=VIEW!=='home';$('#band-depth').hidden=VIEW!=='depth';
  $('#nav-home').classList.toggle('on',VIEW==='home');$('#nav-depth').classList.toggle('on',VIEW==='depth');
  $('#foot-hint').setAttribute('data-i',VIEW==='home'?'Click a KPI card to zoom in; open In-Depth Analysis for charts and tables.':'Hover any chart for data points.');applyStatic();
  closeZoom();update();if(!fromHash)window.scrollTo(0,0);
}
function boot(){
  if(typeof Chart!=='undefined'){Chart.defaults.font.family=getComputedStyle(document.body).fontFamily;Chart.defaults.color=css('--muted')}
  let _l='en';try{_l=localStorage.getItem(LKEY)==='id'?'id':'en'}catch(e){}
  setLang(_l,false);setMeta();
  $('#lang-en').onclick=()=>switchLang('en');$('#lang-id').onclick=()=>switchLang('id');
  loadState();window.addEventListener('hashchange',()=>{const v=location.hash==='#in-depth'?'depth':'home';if(v!==VIEW)setView(v,true)});setView(VIEW,true);
  let tm;const re=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(typeof Chart!=='undefined')Chart.defaults.color=css('--muted');if(VIEW==='home')renderKPIs();else if(typeof Chart!=='undefined')renderCharts()},60)};
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',re);
  new MutationObserver(re).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}
boot();
})();
