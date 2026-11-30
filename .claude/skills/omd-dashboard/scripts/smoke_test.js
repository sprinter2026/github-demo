// usage: [OFFLINE=1] node smoke_test.js DASHBOARD.html [CHART_UMD.js] [SCREENSHOT.png]
// Renders the single-file dashboard in headless Chromium (Playwright is preinstalled), swapping the CDN Chart.js
// for a local copy when one is given. Checks both views (Home, In-Depth Analysis), the zoom view, the ENG/IND
// switch, the copyright line, the two logos and phone-width overflow. Prints a JSON result; exit code 1 on failure.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [html, chartPath, shot] = [process.argv[2], process.argv[3], process.argv[4]];
  const page_html = fs.readFileSync(html, 'utf8'), chart = chartPath ? fs.readFileSync(chartPath, 'utf8') : null;
  const b = await chromium.launch(); const errs = []; const out = { widths: {} };
  for (const w of [1280, 420]) {
    const p = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage();
    p.on('pageerror', e => errs.push(`${w}px PAGEERR ${e.message}`));
    p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|Failed to load resource/.test(m.text())) errs.push(`${w}px ${m.text()}`) });
    await p.route('**/*', r => { const u = r.request().url();
      if (chart && u.includes('chart.umd.min.js')) return r.fulfill({ body: chart, contentType: 'application/javascript' });
      if (u.split('#')[0] === 'http://local/') return r.fulfill({ body: page_html, contentType: 'text/html; charset=utf-8' });
      return (chart || process.env.OFFLINE) ? r.abort() : r.continue() });
    await p.goto('http://local/'); await p.waitForTimeout(1500);
    const common = () => ({ overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      hiddenShown: [...document.querySelectorAll('[hidden]')].filter(e => getComputedStyle(e).display !== 'none').length,
      quirks: document.compatMode === 'BackCompat' });
    const r = { home: await p.evaluate(() => ({ kpis: document.querySelectorAll('.kpi').length, ytd: document.querySelectorAll('.kpi .ytd').length,
      copyright: document.body.innerText.includes('Copyright © 2026 Awan Karnadjaya-MKN'),
      logos: [...document.querySelectorAll('.logo img')].map(i => ({ ok: i.complete && i.naturalWidth > 0, h: Math.round(i.getBoundingClientRect().height), w: Math.round(i.getBoundingClientRect().width) })),
      asof: (document.querySelector('#asof') || {}).textContent, status: document.querySelector('#status').textContent })) };
    Object.assign(r, await p.evaluate(common));
    if (w === 1280) {
      await p.locator('.kpi').first().click(); await p.waitForTimeout(600);
      r.zoom = await p.evaluate(() => { const z = document.querySelector('.zoom'); return !!z && !z.hidden && z.querySelectorAll('.rec li').length >= 2 && !/NaN|undefined|Infinity/.test(z.textContent) && (typeof Chart === 'undefined' || (z.querySelector('canvas') || {}).offsetWidth > 100) });
      await p.keyboard.press('Escape'); await p.waitForTimeout(150);
      r.zoomCloses = await p.evaluate(() => document.querySelector('.zoom').hidden);
      await p.locator('#lang-id').click(); await p.waitForTimeout(500);
      const id = await p.evaluate(() => ({ nav: document.querySelector('.nav a').textContent, txt: document.body.innerText, bad: /NaN|undefined|Infinity/.test(document.body.innerText) }));
      await p.locator('#lang-en').click(); await p.waitForTimeout(500);
      const en = await p.evaluate(() => document.querySelector('.nav a').textContent);
      r.lang = id.nav === 'Beranda' && en === 'Home' && !id.bad && /Pendapatan|Impresi/.test(id.txt);
    }
    await p.locator('#nav-depth').click(); await p.waitForTimeout(1500);
    r.depth = await p.evaluate(() => ({ charts: [...document.querySelectorAll('#view-depth .card:not([hidden]) canvas')].filter(c => c.offsetParent && !c.closest('.noData')).length,
      tables: document.querySelectorAll('#tables details').length, homeHidden: document.querySelector('#view-home').hidden, hash: location.hash }));
    Object.assign(r, { depthCommon: await p.evaluate(common) });
    if (shot && w === 1280) await p.screenshot({ path: shot, fullPage: true });
    await p.locator('#nav-home').click(); await p.waitForTimeout(500);
    r.backHome = await p.evaluate(() => !document.querySelector('#view-home').hidden && location.hash === '#home');
    out.widths[w] = r;
  }
  await b.close();
  const w1 = out.widths[1280], w4 = out.widths[420], lg = w1.home.logos;
  out.logoCheck = lg.length === 2 && lg.every(l => l.ok) && Math.abs(lg[0].w * lg[0].h - lg[1].w * lg[1].h) / Math.max(lg[0].w * lg[0].h, lg[1].w * lg[1].h) < 0.15;
  out.errors = errs;
  out.ok = errs.length === 0 && !w1.overflowX && !w4.overflowX && !w1.depthCommon.overflowX && !w4.depthCommon.overflowX && w1.hiddenShown === 0 && w1.depthCommon.hiddenShown === 0 &&
    !w1.quirks && w1.home.kpis >= 4 && w1.home.ytd === w1.home.kpis && w1.home.copyright && out.logoCheck && w1.zoom === true && w1.zoomCloses === true && w1.lang === true &&
    w1.depth.charts >= 15 && w1.depth.homeHidden === true && w1.depth.hash === '#in-depth' && w1.backHome === true;
  console.log(JSON.stringify(out, null, 1)); process.exit(out.ok ? 0 : 1);
})();
