---
name: omd-dashboard
description: Rebuild and republish the OMD Monthly Performance Dashboard (YouTube, tvOnenews.com website, Instagram, Facebook, TikTok, X; MoM and YoY) from the Google Drive workbook. Use when asked to refresh, update, rerun or check the OMD / tvOne performance dashboard, when new monthly data has been added to the Drive file, or when a scheduled refresh fires.
---

# OMD Monthly Performance Dashboard: refresh from Google Drive

Rebuilds the single-page interactive dashboard (created by AI-Cloud) from the Drive workbook and republishes it to the **same artifact link**. All settings are in `config.json` next to this file (Drive file ID, artifact URL).

The dashboard is a static page with the data embedded. It does not read Drive itself, so it updates only when this skill runs. Drive cannot push change notifications here; "automatic" means a scheduled run that first checks whether the file changed (see Scheduling).

## Run it

Work in the session scratchpad (`$WORK`), not in the repo. `SKILL` = this skill's directory.

1. **Load tools.** `ToolSearch` query `select:mcp__Google_Drive__get_file_metadata,mcp__Google_Drive__download_file_content`.
2. **Check the source.** `get_file_metadata` with `driveFileId`. Confirm `title` matches `expectedFileTitle` and note `modifiedTime`. If the title differs, the file was renamed or replaced: continue, but tell the user the new name. If the file is not found or access is denied, stop and tell the user (the file must stay shared with the connected Google account).
3. **Skip if unchanged.** If memory has a note `omd-dashboard-state` whose `sourceModified` equals `modifiedTime` and the user did not ask to force a rebuild, report "no change since <time>" and stop. If memory is unavailable, rebuild (it is safe and repeatable).
4. **Download.** `download_file_content` with `driveFileId`. The result says "saved to <path>.xlsx". Copy that file to `$WORK/source.xlsx` (do not run anything from the download folder).
5. **Extract.** `python3 -I $SKILL/scripts/extract.py $WORK/source.xlsx $WORK/data.json --source-name "<title>" --source-modified <modifiedTime>`
   - Exit code 2 / `"ok": false` means the workbook layout changed (a sheet or column label is missing). **Stop. Do not publish.** Tell the user exactly which label is missing. The extractor finds columns by their header labels, so added months, added rows and moved blocks are fine; renamed or deleted headers are not.
   - Read `warnings` in the summary. Missing optional sheets (FTA/Non-FTA, SUMMARY targets) are allowed: the matching charts hide themselves.
6. **Build ONE file** (Home and In-Depth Analysis are two views inside the same page, switched from the menu). `N` = `dashboardVersion`; file names come from `config.json` `files` with `{N}` replaced. Chart.js for `--standalone` and for testing: `cd $WORK && npm pack chart.js@<chartJs> && tar xzf chart.js-*.tgz` gives `package/dist/chart.umd.js`.
   - Live (main page of the artifact): `python3 -I $SKILL/scripts/build.py $WORK/data.json $WORK/art/<artifactMain> --version N --fragment`
   - Offline (for sharing): `python3 -I $SKILL/scripts/build.py $WORK/data.json $WORK/share/<standalone> --version N --standalone $WORK/package/dist/chart.umd.js`
7. **Test both files.** Live: `node $SKILL/scripts/smoke_test.js <wrapped live file> $WORK/package/dist/chart.umd.js $WORK/shot.png` (wrap the fragment in `<!doctype html><html><head><meta charset="utf-8"></head><body>…</body></html>` first; the CDN may be blocked in the sandbox, so the local Chart.js is swapped in). Offline: `OFFLINE=1 node $SKILL/scripts/smoke_test.js $WORK/share/<standalone> "" $WORK/shot2.png`. Each must print `"ok": true`: no script errors, not in quirks mode, no hidden element showing, KPI cards with Total YTD, zoom view opens and closes, ENG/IND switch works, copyright line present, both logos load and have similar visual size, In-Depth view shows 15+ charts and the Home link returns, no horizontal scroll on a phone. Never publish a failing build. Look at one screenshot.
8. **Guard against regressions.** Compare `latestMonth` in the extract summary with the last published month (memory note, or the "Data as of" line). If the new latest month is **earlier**, or a platform lost many rows, stop and ask the user.
9. **Publish to the same link.** `Artifact` with `action: "read"` on `artifactUrl` (required before updating), then publish with `url: <artifactUrl>` (always pass it), `file_path: $WORK/art/<artifactMain>` and `files: {"in-depth.html": null}` (removes the old second page from earlier versions). Do not pass `icon`. The menu uses `#home` and `#in-depth` hash links, which the artifact viewer allows; tell the user to click both menu tabs once after the first publish of a new version.
10. **Deliver the single offline file** with `SendUserFile` (`display: "attach"`).
11. **Save state.** Create or update the memory note `omd-dashboard-state` with: source `modifiedTime`, latest data month per platform, build time, artifact URL.
12. **Report** in plain business English (formal, neutral):
    - Source file, last modified time, latest data month, and which months are new since the last run.
    - 3 to 5 headline movements (MoM and YoY) taken from `latestMoM` and the page's Headlines box.
    - Every item in `warnings` and any "Data check" flags the page raised (for example a sudden traffic drop). State these as items to verify with the data owner, with a confidence label; do not explain causes the workbook does not give.
    - The artifact link. Remind the user the link is private until shared.
    - For the standalone file, state: it is a snapshot (does not update; send a new copy after each refresh), it contains all the data and revenue figures so share it only with people cleared to see them, and it uses system fonts.

## Versioning

Every file name carries the dashboard version, for example `OMD_Performance_Dashboard_Home_standalone_v2.html`. The version is `dashboardVersion` in `config.json`. **Increase it by 1 whenever the dashboard design or content is revised at the user's request** (template change), then use the new number in all four file names and the build commands. **Do not increase it for a plain data refresh**; the "Data as of" line in the page already shows the data date. Keep the live link (`artifactUrl`) unchanged across versions.

## What the workbook must contain

Three required sheets, matched by name: `Youtube(LMK)`, `Website`, `Socmed`. Columns are matched by header label (for example `Pageviews`, `CTR`, `Total Post`). `Socmed` holds blocks titled `Twitter`, `Instagram`, `Tiktok`, `Facebook` (each with a `Monthly` header row), plus optional Instagram format blocks `Carousel IG`, `Gambar IG`, `Reel IG`. Optional sheets: `FTA&non` / `Youtube FTA & Non (Breakdown)` (enable the FTA vs Non-FTA charts) and `SUMMARY` (enables the target tracker). Months may be `YYYYMM` numbers or real dates.

## What the dashboard does (for reference when changing it)

- Filters: platform, year, month (multi-select), YouTube revenue before/after tax, YoY on/off. Default year is the latest year in the data.
- ONE file with a Home / In-Depth Analysis menu (two views in the same page; hash links `#home` and `#in-depth`; no second file to distribute). **Home** (EXECUTIVE DASHBOARD): Headlines and the KPI cards with highest/lowest month. Each KPI card also shows **Total YTD** (January to the latest selected month of that year, independent of the month filter; additive metrics are summed, ratios are weighted, follower totals show net adds). Clicking a KPI card opens a zoom view: detailed monthly chart (average line grey, prior year dashed, highest/lowest marked, plus a **blue Target line** from the latest actual to the following month with no embedded label), a bulleted Key insight, and a bulleted Recommendation with an **above-average target for the following month** and the routes to reach it (volume, yield, balanced, feasibility against the best month). **Target rule (confirmed by the user): selected-period average +5%**; for follower totals (a running stock) it is the latest value plus 5% above the average monthly net adds. Rules live in `targetOf()`, `zoomInsight()` and `recFor()` in `template/app.js`. The top of the page carries the bold line "Copyright © 2026 Awan Karnadjaya-MKN" on the left and the tvOne and OMD logos on the right (PNGs in `template/assets/`, embedded as data URIs, shown on matching dark badges and sized to equal visual area). A language switch (ENG / IND, in the main menu bar) switches the whole UI between English and Bahasa Indonesia (labels, charts, insights, recommendations, tables, notes, month names and number formats); the choice is remembered in the browser and shared by both views. Indonesian text lives next to the English text as `I('en','id')` pairs and in the `ID_DICT` dictionary in `template/app.js`; when adding or changing any visible text, add both languages. **In-Depth Analysis**: portfolio charts, YouTube, Website, Social, MoM/YoY tables and data notes. The filters are shared by both views and saved in the browser's local storage.
- Per platform: KPI cards, charts with hover tooltips, a live "Key insight" and a YoY line under every chart, MoM and YoY tables, and a data-notes panel. Data checks are flagged automatically (rate metrics far outside the prior 8 months; traffic down more than 60% MoM; last 6 months only).
- Source of the pages: `template/head.html`, `template/body.html`, `template/app.js`, `template/assets/*.png` (logos) (Chart.js from cdnjs, pinned). To change the dashboard, edit the template and run steps 6 to 9; to change data handling, edit `scripts/extract.py`.

## Documentation set (docs/)

Bilingual documentation (ENG and IND, Google Doc output) lives in `docs/`: four documents (1 User Manual, 2 User Guide, 3 Technical Documentation, 4 Calculation Method and How to Read the Charts, written for beginners). Each has a cover with the tvOne + OMD logos (`docs/cover_logos.png`), the "Dibuat dengan AI-Cloud / Created with AI-Cloud" line and the MKN logo below it (`docs/logo_mkn.png`, width 4.2 cm), the copyright line "Copyright © 2026 Awan Karnadjaya-MKN" and a legal notice page (cites UU No. 28 Tahun 2014; generic, to be reviewed by counsel).

- Content: `docs/gen/um.py`, `ug.py`, `td.py`, `mt.py`; shared tables (KPI list, chart catalogue, glossary, **legends of annotated screenshots `ANN`**) in `docs/gen/common.py`; engine `docs/gen/docgen.py` (python-docx). All text is written as `(English, Indonesian)` pairs, so both languages stay in sync. `**bold**` markup is supported.
- **Rule (user-approved): every explanation about a screen, menu, filter, KPI card, zoom view, chart or table must have a screenshot with numbered red markers** (outlined box + numbered circle on each explained part) followed by a numbered legend table. Use `d.ann('<shot>', width_cm, caption)`; the legend rows come from `ANN['<shot>']` in `common.py` (row order = marker numbers).
- Annotated screenshots: `docs/annot/spec.json` lists the shots and the CSS selectors of the parts to mark; `docs/annot/capture.js <standalone.html> <dir> <spec.json>` (Playwright) captures the element screenshots and part boxes in both languages; `docs/annot/draw.py <dir> <dir>/out` draws the markers (needs DejaVu Sans Bold or falls back to the default font). Markers are placed from real element positions, so rebuilding after a design change keeps them correct. Run capture + draw again whenever the template layout changes, and update `ANN` legends if parts change.
- Build: `cd docs && python3 build_all.py [um ug td mt]` writes `docs/out/OMD_Dashboard_{n}_{name}_{ENG|IND}_v{docVersion}.docx`. Check at least one language by converting to PDF (`soffice --headless --convert-to pdf`) and looking at the pages.
- Deliver: upload each `.docx` to Google Drive with the Drive `create_file` tool (`base64Content: "sha256:<hex>:<abs path>"`, the docx content type, no `disableConversionToGoogleType`) into the folder "OMD Dashboard Documentation" (id `1iKMySfVWvN9XfCwWOKTsdYhhNza_dQnI`); Drive converts them to Google Docs. Keep older versions in place; each revision gets a new `_vN` in the file names and the "Version History" table of the User Manual gets a row. Current set: documents v7 (document version 2.0, dashboard v6).
- Numbers in the worked examples of document 4 and the data coverage line in the User Manual are tied to the data as of Oct-26. After a data refresh that moves the data forward, review those passages before re-issuing the documents.
- Process rule from the user: show a mockup first and wait for "Approved" or "Revise" before changing the documentation design.

## Scheduling (automatic refresh)

Ask the user before creating a schedule. Use `create_trigger` (scheduled task) in fresh-session mode, for example daily outside 06:00 to 09:00 Pacific, with `connectors` limited to what the user approved (Google Drive) and a standalone prompt such as: "Run the omd-dashboard skill from this repository: check the Drive file for changes and, only if it changed, rebuild and republish the dashboard to the same artifact link, then summarise what changed." The task needs this repository (with the skill) checked out and the Google Drive and Artifact tools available. A schedule only polls; it cannot react to an edit instantly. To stop it, use `update_trigger` with `enabled: false`.

## Rules

- Never publish if extraction, build or the smoke test failed, or if the data went backwards.
- Do not invent numbers or causes. Everything on the page comes from the workbook.
- Do not post or send anything outside the artifact link without the user asking.
