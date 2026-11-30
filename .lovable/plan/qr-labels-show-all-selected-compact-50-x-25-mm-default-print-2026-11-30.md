# QR labels: show all selected, Compact 50 x 25 mm default, print exactly like the preview

## Problems found
1. The QR labels popup only previews the first selected asset, even when 3 are selected.
2. The size starts on "Standard 70 x 40 mm"; Compact is 50 x 30 mm, not 50 x 25 mm.
3. Printing lays labels out on an A4 page (10 mm margin, 2 columns, grid gaps). On a roll sticker printer each A4 position lands in a different spot, so the QR shifts on every sticker (as in the photo).
4. The popup preview uses a different layout than the printed label, so what you see is not what prints.

## What will change
- Popup shows a scrollable list of every selected label (e.g. all 3), each drawn at the true sticker shape (50:25 ratio) with the same QR size, text sizes and positions used for printing.
- Default size = Compact · 50 x 25 mm. Standard 70 x 40 and Large 100 x 60 stay available.
- Print labels: one sticker per page, page size = sticker size exactly (e.g. 50 x 25 mm), zero margins, label centred and filling the sticker, no A4 grid, no gaps. Download PDF uses the same per-sticker pages.
- One shared label layout drives the popup preview, the print and the PDF, so all three always match.
- Compact text: asset ID bold, name (max 2 lines), plant/company/year on short lines; longer text is cut off with "…" so nothing spills off the sticker.
- QR codes, tokens, print counts and history are unchanged.

## Printer settings you still need (one time, on the TVSE printer)
- Paper/stock size in the printer driver: 50 x 25 mm (match the roll).
- In the Chrome print dialog: Margins = None, Scale = 100% (Default), "Fit to page" off.
- Run the printer's media calibration once so it detects the sticker gap.

## Technical details
- `src/lib/asset-labels.ts`: compact -> 50x25; add a shared `labelLayout(size)` (qr mm, padding, font pt, line limits); print HTML uses `@page { size: Wmm Hmm; margin: 0 }`, one `.label` per page with `break-after: page`; jsPDF uses `format: [W,H]`, orientation by width/height, one page per asset.
- `label-dialog.tsx`: default `"compact"`; render all `ready` assets (QRs generated in batches) in a scroll area, each preview box sized via aspect ratio and the shared layout.
- Update `asset-labels.test.ts`: compact is 50x25 mm; print document has one page per asset with `@page` size 50mm 25mm.
- Physical printer output can't be tested from here; verified via test + Chromium print preview render.
