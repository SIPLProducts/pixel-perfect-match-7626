# Remove repeated year labels and Asset master Edit column

## 1. Remove the labels below Year-wise additions
- Remove the bottom rounded labels such as “2020–2024 · 8 cwip records” and “2025–2029 · 63 cwip records”.
- Apply this to the shared Year-wise additions chart on CWIP and Asset dashboards, including selected-tile screens and their PDF downloads.
- Keep the year ranges on the chart axis, counts above the bars, distinct colors, values and yearly breakdown tooltips.
- Preserve keyboard access to chart breakdowns without adding another visible label row.

## 2. Remove Asset master’s Edit column
The Asset master table currently ends with an unlabeled column containing a pencil/Edit button for each row.

- Remove that column’s header and row buttons, leaving Status as the final column.
- Adjust the empty-table row span and remove table-only Edit wiring that is no longer needed.
- Keep row clicks opening Asset details, where the existing Edit asset button remains available to permitted users.
- Preserve selection, QR labels, filters, column choices, pagination, Excel downloads and all data columns.
- Do not remove editing functionality or change access permissions.

## Technical details
- Update `src/components/asset360/dashboard/decade-additions-chart.tsx` to remove the bottom legend and its legend-only state, while keeping chart tooltips and keyboard accessibility.
- Update `src/components/asset360/asset-register-table.tsx` and only the obsolete prop wiring in its caller; leave the Asset details edit action intact.
- No database migration or data changes are required.

## Verification and deployment
- Check both dashboard overview/detail charts: no bottom labels, correct axis ranges/counts and accessible tooltips.
- Check cards-only PDFs for the removed labels.
- Check Asset master: Status is the last column; row details and the permitted Edit asset action still open correctly without saving a real record.
- Check empty-table alignment, selection, column choices and export.
- Verify laptop/phone layouts, run relevant existing tests and confirm the latest build result.
- Prepare the complete updated dist for Quality/Production; upload and restart there, with no new SQL required.
