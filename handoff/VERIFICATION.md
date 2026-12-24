# Verification record — release 0.2.0 (2026-12-25)

## Automated

- `npm test`: 176 pass, 0 fail (run 2026-12-25 on the generated repository).
- `check-new-demo.mjs` of the demo hub (starter naming citymeter-shell 0.7.8): every check passes (files, shell, discovery, languages, versions, identity, trend, trend-files, hygiene, campus, budget).
- Data: the page's default view holds every listing of the export (4,301); 2,353 of them pass the sheet's count rule. The sheet was read on 2026-12-25; the export's SHA-256 is `b5cf78d237993a6a43c9cb70613de0d43051ef712f187305ae9379e4e4e5b61c`.
- Brand marks: 97 of 109 brands; every file used has the SHA-256 the research register records for that brand id, and the bytes in the sprite have the SHA-256 the manifest records.
- Contact data: no published file carries a telephone number, an e-mail address or a LINE account, read percent-decoded too; 1 source links are withheld for that reason.

## Rendered locally

- 2026-12-25, headless Chromium with software WebGL, the files of this release served from a local web server beside what the sibling demos publish. The basemap's tile host is not reachable there, so the basemap itself (roads, water, context buildings) was empty.
- Five views: Thai, light, 1440 × 900 · English, dark, 1440 × 900 · Thai, light, 393 × 740 · English, dark, 393 × 740 · Bangkok in Thai, light, 1440 × 900.
- In all five: no error in the console, no failed request of the page's own, no sideways scroll, no clipped text, no text under 12 px, no English string missing (`window.__citymeterI18n.missing` empty), no map label that reads 0.
- What the first view said: “4,301 รายการในทะเบียนวิจัย · 2,353 ผ่านเกณฑ์นับของชีต · 1,948 รอตรวจหรือไม่นับ · รายการซ้ำและส่วนย่อย 23 รายการแสดงไว้ แต่ไม่รวมในยอดพื้นที่” · “17% ของแบรนด์อยู่ใน 3 ย่านนี้ รังสิต–ฟิวเจอร์พาร์ค · วงแหวนรามอินทรา · ย่านเซ็นทรัลพระราม 2 19 จาก 109 แบรนด์ · 46 จาก 4,278 รายการ”; in English: “4,301 listings in the research register · 2,353 pass the sheet’s count rule · 1,948 wait for a check or are not counted · 23 duplicate listings and parts of a listed place are shown and left out of the area totals”. The legend read “ย่าน · จำนวนแบรนด์”; Bangkok: “653 รายการในทะเบียนวิจัย · 325 ผ่านเกณฑ์นับของชีต · 328 รอตรวจหรือไม่นับ · รายการซ้ำและส่วนย่อย 3 รายการแสดงไว้ แต่ไม่รวมในยอดพื้นที่”.
- A listing in a mall (Verasu, Mega Bangna), dark desktop, with stand-in building tiles: every building of the mall's checked site is drawn (75 on the map), the venue's and the brand's marks stand in the panel.

## Live

- Release 0.1.0 was published on 24 December 2026; the files GitHub Pages served were compared byte for byte with the repository: 107 of 107 the same.
- The live check of release 0.2.0 is written here after it is published.

## Not checked

- Whether each listing is an open shop today (no field visit).
- Whether each brand's mark is its current one (the research register's file is taken as it is).
- Browsers other than Chromium.
- A mall's campus with the real building tiles: the tile host is not reachable where this release was built, so it was drawn with stand-in buildings in three demos of the kind; the first look at the real ones is on the published page.
- The English names of brands and shops (they stay as their sources write them).
