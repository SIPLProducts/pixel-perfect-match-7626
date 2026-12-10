# Dashboard cleanup: bar charts, radiant colours, month-wise year picker

## What changes
1. **Top 20 Equipments** turns into a horizontal bar chart (top 20 assets by End book val). Each bar is labelled with the Asset Description only, with no asset code. The tooltip shows Description, Asset Class Name, Plant, Location, Profit Centre, Cost Centre, Capitalized On and the End book val.
2. **Radiant colours** on every value chart, using the app's blue-to-violet palette:
   - Profit Centres: blue to violet gradient bars
   - Equipments: cyan to blue
   - Cost Centres: violet to pink-violet
   - Year wise: each bar gets its own colour along the blue → cyan → violet spectrum
   - Month wise: same idea, using a different colour range so it doesn't look like Year wise
   - Tooltips on all of them show the count and the value in full rupees.
3. **Month wise adding** gets a Year selector that opens on the current year. It shows Jan–Dec of that year with the current month highlighted. Months still to come show as empty.
4. **Removed from the Dashboard**: the old status tiles below the class tiles (Total assets, Active, Assigned, Under maintenance, Missing, Disposed, Retired, Open service requests, Warranty expiring) and Assets Added to Asset360, Asset lifecycle, Top 10 categories, Top 10 locations, Service requests, Warranty expiry, QR insights, Upcoming warranty expiries, Recent assets and Open service requests.
5. **Plant summary table** (the one table left) gets the same look as the Asset master table: blue-to-violet gradient header with white text, a sticky header, zebra rows and the same font sizes.
6. The CSV/PDF/Excel exports drop the sections for the removed panels and keep the tiles, the five cards and the plant summary.

## Technical details
- `value-insights.tsx`: `ValueBars` takes a `gradient` id or a per-bar colour list (`Cell`). SVG `linearGradient` defs use the existing `--primary`/accent tokens, plus `--chart-*` tokens where needed. Equipment data is `{ name: description, value, ...tooltip fields }` with a custom tooltip.
- `addedByMonth(rows, year)` returns Jan–Dec for the chosen year. Year options come from `addedByYear`, plus the current year. Update the unit test.
- `dashboard.tsx`: delete the removed panels and their now-unused calculations and imports, and trim `report().sections`/`attention` to match.
- Reuse the Asset master header classes for the plant summary table, without changing the Asset master code.
