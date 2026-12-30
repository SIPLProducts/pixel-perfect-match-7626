# Dashboard and QR scan updates

## 1. Rename Top 20 Equipments
- Rename the Asset Dashboard card to **Top 20 Assets**.
- Rename the matching report/download section to **Top 20 assets** so exports use the same wording.
- Keep the current ranking by highest End book val and the existing 20-row limit unchanged.

## 2. Year-wise card grouping
- Update the shared year-grouping logic used by **Asset Dashboard** and **CWIP Dashboard**.
- Use these non-overlapping bars:
  - **Up to 1999** — all earlier years in one bar.
  - **2000–2009** and **2010–2019** — one decade bar each.
  - **2020–2024**, **2025–2029**, **2030–2034**, and so on — five-year bars from 2020 onward.
- Each bar shows the total record count and total End book val for its years.
- Keep the tooltip’s year-by-year breakdown, with zero values for missing years, and update its labels to match the new groups.
- Make the **Year wise adding** report/download rows use the same groups so the download matches the card.
- Preserve the positive-End-book-val visibility rule, user scope, permissions, and all other dashboard cards.

## 3. QR scan shows details directly
For **both regular Asset and CWIP labels**, change newly generated QR codes from a server URL to plain text in this format:

```text
Asset Description: HYDRAULIC PRESS_ 20 Tons
Asset Class Name: CWIP- Plant & Machinery
Plant Name: ...
Profit Center: ...
Cost Center: ...
Supplier Name: ...
Capitalized On: ...
```

- Build the seven values from the existing Asset register fields and CWIP SAP fields; use **—** when a value is missing.
- Keep the field names and line order above exactly consistent for Assets and CWIP.
- Use one shared QR-text formatter for the label preview, browser print, Download PDF, and QR PNG outputs.
- Do not put the server address or sign-in requirement into the new QR payload, so a scanner can read the details without VPN or server access.
- Keep existing label sizes, QR tokens, output history, and permissions for generating labels unchanged.
- Keep the existing `/a/...` and `/cwip-qr/...` pages for previously printed URL-based labels. New text-only QR codes will show details but will not open the digital-profile or breakdown page; labels must be regenerated to receive the new format.
- No database migration or new public data endpoint is needed.

## Technical implementation and verification
- Update `src/components/asset360/dashboard/value-insights.tsx` for the renamed card and report section.
- Update `src/lib/decade-additions.ts` and its tests for the new boundaries, totals, ordering, and year tooltips; both dashboards already share this helper.
- Extend the shared label data in `src/lib/asset-labels.ts` and `src/lib/cwip-labels.ts` with the seven scan values and a common text formatter; keep `labelQr` as the single QR generator used by every output.
- Add tests proving both Asset and CWIP payloads contain all seven labelled lines, missing values are handled, and no `http://` or `https://` server link is encoded.
- Add boundary tests for 1999/2000, 2009/2010, 2019/2020, 2024/2025, and later five-year groups.
- Run the relevant label, chart, Asset, and CWIP tests; check the latest build result; then verify both dashboard cards and Asset/CWIP QR previews in the running app.
- For self-hosted Quality and Production, deploy the new `dist` build and restart the app as usual. No SQL deployment is required for these changes.
