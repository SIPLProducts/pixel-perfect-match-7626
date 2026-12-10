# Dashboard layout: 5 tiles per row, card rows, Asset master table

## What changes
1. **Tiles**: 5 per row on wide screens (All assets … Others, 13 tiles = 3 rows). Smaller screens drop to 3 or 2 per row.
2. **Cards after the tiles**:
   - Row 1: Top 20 Profit Centres | Top 20 Equipments | Top 20 Cost Centres, side by side, same height.
   - Row 2: Year wise adding across the full width.
   - Row 3: Month wise adding across the full width, with the year picker.
3. **Plant summary is replaced by an asset table** with the same data as Asset master: Asset ID, then the same columns in the same order (Asset Description, Asset Class, Asset Class Name, Plant, Plant Name, Location, … End book val), then Status, with the same number and date formats.
   - It shows only the assets matching the Dashboard filters and the tile you clicked.
   - It uses the Dashboard design: a glass card with the blue-to-violet header, a sticky header, alternating rows, a Asset ID column that stays fixed while scrolling sideways, and pages of 50 rows with Previous/Next.
   - Clicking a row opens Asset details.
   - The Dashboard export's plant summary section becomes the same asset rows.

## Technical details
- `value-insights.tsx`: tile grid `grid-cols-2 sm:grid-cols-3 xl:grid-cols-5`. Card rows are `xl:grid-cols-3`, then two full-width sections. The horizontal bar label width shrinks to about 130px so it fits a third of the width.
- New `dashboard/dashboard-asset-table.tsx` built on `assetRegisterColumns` + `registerDisplayValue` (shared with Asset master, so the columns never drift), with a sticky Asset ID cell using an opaque background.
- Remove the plant summary panel and `plantSummary` usage from `dashboard.tsx`.
