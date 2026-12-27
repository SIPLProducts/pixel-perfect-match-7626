# Dashboard and CWIP decade additions charts

## Requested change
Update Year wise adding on Dashboard and Year-wise additions on CWIP Dashboard to use the same vertical chart presentation. Combine ten calendar years into each bar, with a yearly breakdown in its tooltip.

## Display and grouping
- Group Capitalized On (AKTIV) years into calendar decades: 2000–2009, 2010–2019, 2020–2029, and so on.
- Show decades chronologically, including only decades containing matching records on the respective screen.
- Each bar's height represents the decade's summed End book val (BTR17); the label above it shows its total record count.
- Keep the violet pastel card, coloured bars, rounded bar tops, grid lines and currency axis consistent with the main Dashboard.
- Place the Year-wise additions card on its own full-width row, like the main Dashboard; retain the ageing card separately without changing its figures.

## Tooltip
- Show the decade range, total asset or CWIP count, and total End book val.
- List all ten years in chronological order, with each year's count and End book val. Years without matching records show zero.
- Keep the tooltip readable and within the visible screen, without clipping at the card edge.
- Preserve negative and zero values accurately. Zero-value decades still show their record counts and tooltip information.

## Data and scope
Use the existing yearly summary groups on each screen: Dashboard uses asset summary years, and CWIP Dashboard uses CWIP summary years. Apply each screen's existing filters and access scope unchanged; do not mix Assets and CWIP records. Both CWIP screens continue sharing the same stored register and Get IN95 series (CWIP) API; no extra API calls or full-register download are needed.

## Technical implementation
- Add a shared pure decade-grouping helper, returning totals and ten yearly entries for each decade.
- Use one shared decade chart and tooltip for both year cards, with the existing chart library and Dashboard Card styling.
- Do not alter Month wise adding, other charts, sync, permissions, table behaviour or existing report/export formats.
- No database migration or middleware change is planned.

## Verification
- Add tests for decade boundaries (2009/2010 and 2019/2020), chronological ordering, summed counts and values, missing years, empty input, zero/negative values and invalid year labels.
- Check both Dashboard and CWIP Dashboard in the browser with multiple decades and hover each bar to verify its ten-year tooltip.
- Verify filters update the chart and totals, tooltips do not clip at a short laptop viewport, and zero-value records remain inspectable.
- Check the latest build result and run the relevant tests.

## Deployment
Separately hosted Quality and Production require the rebuilt complete app output and an app restart to receive this chart change. No new migration or middleware deployment is required for this change.
