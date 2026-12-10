# Fix tooltips being cut off on Dashboard charts

The card clips anything that goes past its edge, so the hover box on Top 20 Equipments (and the other charts near a card edge) gets cut on the right and the values disappear.

## Changes
- Let hover boxes show over the card edge on all five charts: Top 20 Profit Centres, Top 20 Equipments, Top 20 Cost Centres, Year wise adding, Month wise adding.
- Keep the hover box inside the screen: it flips to the left of the cursor when there's no room on the right.
- Long text inside the hover box wraps onto the next line instead of running off (asset name, cost centre name, plant name), with a fixed comfortable width.
- Show the hover box above the neighbouring card so the next card does not cover it.

## Check
- Hover the right-most bars in each of the five cards at the user's laptop size (1048 px wide) and confirm every line, including End book val, is fully visible.

## Technical details
- `value-insights.tsx`: remove `overflow-hidden` from `Card` (round the top accent bar with `rounded-t-2xl` instead) and give the hovered card `relative hover:z-20`.
- Recharts `ChartTooltip`: `allowEscapeViewBox={{ x: true, y: true }}`, `wrapperStyle={{ zIndex: 50 }}`, keep default viewport-aware positioning.
- `BarTip`: `w-[300px] max-w-[80vw]`, values `break-words` with `min-w-0`, labels `shrink-0`.

# Asset details table: search and Excel download

- Add a search box above the Dashboard's Asset details table. It looks through every column shown (Asset ID, description, class, plant, location, cost centre, status and the rest) and narrows the rows as you type. The page goes back to page 1 and the row count updates.
- Add a "Download Excel" button next to it. The file has the same columns in the same order as Asset master, with every row that matches the Dashboard filters plus the search (not just the 50 on screen), and a short line showing which filters and search were used.

## Check (table)
- Type a value from one column, confirm only matching rows remain, then download and confirm the file has the same rows and headings.

## Technical details (table)
- `dashboard-asset-table.tsx`: `query` state, a filter over `registerDisplayValue` for all `assetRegisterColumns` plus Asset ID and status, `page` reset on change.
- Export through `src/lib/report-export.ts` (exceljs loaded on demand), reusing the register headings and `selectedFilterSummary`.
