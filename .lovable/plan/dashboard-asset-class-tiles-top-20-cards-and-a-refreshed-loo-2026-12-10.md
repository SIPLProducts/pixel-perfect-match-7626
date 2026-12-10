# Dashboard: asset class tiles, Top 20 cards and a refreshed look

## What changes
1. **Asset type filter** shows "Asset Class - Asset Class Name" (e.g. "IN2000 - Plant & Machinery"), the same as Asset master; it still filters by the code.
2. **Tile row** after the filters: All assets, Plant & Machinery, Computers, Factory Equimt, Vehicles, D G SET, Fur & Fixtures, Weighing Scales, Dies&Jigs, Ofc Equip, Software, LAND & BUILDINGS, Others. Each tile shows the asset count and the total End book val (Indian format, ₹ with lakh/crore short form, full value on hover).
   - An asset goes into the tile whose name matches its Asset Class Name (SAP `Asstyp_Desc`), so IN2000 lands in Plant & Machinery and IN5000 in Computers without hard-coded codes.
   - Related codes join their main class: IN2010 and IN2020 count with IN2000, IN5010/IN5020 with IN5000 (same first four characters, main code ending in 00 names the group).
   - Anything without a matching name goes to Others. Clicking a tile applies that group as the Asset type filter.
3. **Cards** after the tiles, all ranked by End book val, with count shown too:
   - Top 20 Profit Centres (code - PC Name)
   - Top 20 Equipments: the 20 individual assets with the highest End book val (Asset, Description, Class Name, Plant, value)
   - Top 20 Cost Centres (code - CC Name)
   - Year wise adding (by Capitalized On year: count and value)
   - Month wise adding (last 12 months by Capitalized On: count and value)
4. **Look and feel**: tiles with an icon and gradient accent per class, larger figures, cards in a two-column grid with horizontal bar charts and value labels, consistent spacing; existing status figures and charts stay below.
5. The CSV/PDF/Excel exports gain the tile figures and the five new cards as sections.

## Technical details
- Pure helpers in `src/lib/report-builders.ts`: `classTileSummary`, `topByValue(key, nameKey, 20)`, `addedByYear`, `addedByMonth`, using `registerRawValue` with the columns `Asset Class Name`, `PRCTR/PRCTR_NAME`, `KOSTL/KOSTL_NAME`, `AKTIV`, `BTR17`.
- Tile names matched case- and spacing-insensitively; a tile name list kept in one constant.
- Confirm `Asstyp_Desc`, `PRCTR_NAME`, `KOSTL_NAME`, `BTR17`, `AKTIV` are in the paged list projection; add any missing.
- Unit tests for tile grouping (incl. Others), top-20 ordering and year/month bucketing.
- Note: this preview's data has no `Asstyp_Desc` yet, so tiles fill only after a Sync SAP on Quality/Production.
