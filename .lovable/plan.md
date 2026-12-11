# Dashboard bars and asset table colours

## Bars (all Dashboard cards)
Bars styled like the reference card: rounded pill-shaped bars with a soft gradient, a pale track behind each bar, bold names, and values aligned on the right. Top 20 Profit Centres, Equipments and Cost Centres use horizontal pill rows in each card's own colour. Year wise and Month wise keep vertical bars, but with rounded tops and the same soft gradients. Tooltips stay the same.

## Asset table, coloured by asset class
Like the reference table, every row gets a light background in the colour of its asset class: the same colour as that class's tile (Plant & Machinery, Computers, Vehicles and so on; Others is grey).
- Asset Class column: a coloured dot next to the code, with a coloured line on the left side of the cell.
- Asset ID shown in blue and bold. Headers use light blue text on a light background (no dark gradient), like the reference.
- Hovering a row makes its colour a little stronger. Clicking still opens Asset details. Search, Download Excel and paging are unchanged.

## Technical details
- `value-insights.tsx`: replace the horizontal recharts bars with an HTML `PillBar` list (track `color-mix` of the tone, gradient fill width = value/max, `rounded-full`); vertical charts get `radius={[8,8,0,0]}` with gradient defs.
- Export the tile tone map and `tileForName` lookup so `dashboard-asset-table.tsx` can colour rows by class name via `color-mix(in oklab, tone 8%, var(--card))`.
- No data or export changes.
