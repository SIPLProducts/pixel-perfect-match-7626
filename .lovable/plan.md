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
