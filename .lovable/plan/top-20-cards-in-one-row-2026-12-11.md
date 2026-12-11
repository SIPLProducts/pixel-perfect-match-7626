# Top 20 cards in one row

Show Top 20 Profit Centres, Top 20 Equipments and Top 20 Cost Centres side by side in one row of three equal columns (4 + 4 + 4) on laptop and desktop screens, including your current screen width. On phones and narrow windows they still stack one under another so the names stay readable.

## Technical details
- `value-insights.tsx`: change the card row from `xl:grid-cols-3` to `md:grid-cols-3` (12-col equivalent of 4/4/4), with `min-w-0` kept so long names truncate instead of widening a column.
