// usage: [OFFLINE=1] node smoke_test.js DASHBOARD.html [CHART_UMD.js] [SCREENSHOT.png]
// OFFLINE=1 blocks every external request (use it to prove a standalone file works with no internet).
// Renders the dashboard in headless Chromium (Playwright is preinstalled), swapping the CDN Chart.js for a local copy
// when one is given, and fails on script errors or missing charts. Prints a JSON result.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [html, chartPath, shot] = [process.argv[2], process.argv[3], process.argv[4]];
  const page_html = fs.readFileSync(html, 'utf8'), chart = chartPath ? fs.readFileSync(chartPath, 'utf8') : null;
  const b = await chromium.launch(); const errs = [];
  const out = { widths: {} };
  for (const w of [1280, 420]) {
    const p = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage();
    p.on('pageerror', e => errs.push(`${w}px PAGEERR ${e.message}`));
    p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|Failed to load resource/.test(m.text())) errs.push(`${w}px ${m.text()}`) });
    await p.route('**/*', r => { const u = r.request().url();
      if (chart && u.includes('chart.umd.min.js')) return r.fulfill({ body: chart, contentType: 'application/javascript' });
      if (u === 'http://local/') return r.fulfill({ body: page_html, contentType: 'text/html; charset=utf-8' });
      return (chart || process.env.OFFLINE) ? r.abort() : r.continue() });
    await p.goto('http://local/'); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => ({ charts: [...document.querySelectorAll('.card:not([hidden]) canvas')].filter(c => c.offsetParent && !c.closest('.noData')).length,
      noData: document.querySelectorAll('.card.noData:not([hidden])').length, kpis: document.querySelectorAll('.kpi').length, tables: document.querySelectorAll('#tables details').length,
      overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, hiddenShown: [...document.querySelectorAll('[hidden]')].filter(e => getComputedStyle(e).display !== 'none').length, navLinks: document.querySelectorAll('.nav a').length, copyright: document.body.innerText.includes('2026 Copyright - Awan Karnadjaya'), ytdCards: document.querySelectorAll('.kpi .ytd').length, quirks: document.compatMode === 'BackCompat', asof: (document.querySelector('#asof') || {}).textContent, status: document.querySelector('#status').textContent }));
    if (w === 1280 && r.kpis > 0) {
      await p.locator('.kpi').first().click(); await p.waitForTimeout(600);
      r.zoom = await p.evaluate(() => { const z = document.querySelector('.zoom'); return !!z && !z.hidden && z.querySelectorAll('.rec li').length >= 2 && !/NaN|undefined|Infinity/.test(z.textContent) && (typeof Chart === 'undefined' || (z.querySelector('canvas') || {}).offsetWidth > 100) });
      await p.keyboard.press('Escape'); await p.waitForTimeout(150);
      r.zoomCloses = await p.evaluate(() => document.querySelector('.zoom').hidden);
    }
    if (w === 1280) {
      await p.locator('#lang-id').click(); await p.waitForTimeout(500);
      const id = await p.evaluate(() => ({ nav: document.querySelector('.nav a').textContent, txt: document.body.innerText, bad: /NaN|undefined|Infinity/.test(document.body.innerText) }));
      await p.locator('#lang-en').click(); await p.waitForTimeout(500);
      const en = await p.evaluate(() => document.querySelector('.nav a').textContent);
      r.lang = id.nav === 'Beranda' && en === 'Home' && !id.bad && /Pendapatan|Impresi/.test(id.txt) && !/Highest|Lowest/.test(id.txt.split('\n').filter(l => /Tertinggi/.test(l)).join(' '));
    }
    out.widths[w] = r;
    if (shot && w === 1280) await p.screenshot({ path: shot, fullPage: true });
  }
  await b.close();
  out.errors = errs; const w1 = out.widths[1280], isHome = w1.kpis > 0 && w1.charts === 0;
  out.page = isHome ? 'home' : 'depth';
  out.ok = errs.length === 0 && !out.widths[420].overflowX && w1.hiddenShown === 0 && (isHome ? (w1.kpis >= 4 && w1.zoom === true && w1.zoomCloses === true) : w1.charts >= 15) && w1.navLinks === 2 && w1.copyright === true && w1.lang === true && (!isHome || w1.ytdCards === w1.kpis);
  console.log(JSON.stringify(out, null, 1)); process.exit(out.ok ? 0 : 1);
})();
