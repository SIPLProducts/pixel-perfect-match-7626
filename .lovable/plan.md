# Dashboard tile details and separate downloads

## Scope
Update **Asset Dashboard** and **CWIP Dashboard** only. Keep the standalone Assets and CWIP screens, sign-in, permissions, SAP sync and QR behavior unchanged.

## 1. Open a second detail screen when a tile is clicked
- Clicking any available class tile opens a second detail screen containing all its matching data.
- “All assets” and “All CWIP” open the matching full list under the current dashboard filters.
- Replace the original dashboard overview with the second screen. Show the selected tile, related summary cards/charts and matching record table together; hide unrelated tiles and the original filter panel. Keep the app’s normal navigation visible.
- Show the selected tile’s name, matching record count, **Back to Dashboard**, **Download PDF** and **Download Excel** at the top of the second screen.
- Keep table search, pagination, row details and existing table actions available.
- Preserve the original dashboard filters separately from the tile selection. Back restores the original dashboard rather than leaving the selected class applied.
- Keep tile detail navigation distinct from changing a dropdown filter; filtering alone must not open the detail view.

## 2. Two clear download buttons
Provide **Download Excel** and **Download PDF** on both dashboard overviews and tile detail views, without duplicate dashboard export controls.

### Excel — table data only
- Export the table’s columns and every matching record, not just the displayed page.
- Respect current filters, selected tile and table search.
- Preserve the existing Asset Dashboard table columns and CWIP visible-column choices.
- Do not include summary-card sheets or charts in this Excel download.

### PDF — tiles, cards and charts only
- On the dashboard overview, export its tiles and summary cards/charts for the current dashboard filters.
- In tile details, export the selected tile’s summary tile and cards/charts calculated from the selected tile’s matching records. These are the same tile and related cards/charts displayed on the second screen.
- Respect an active table search in the detail view so PDF and Excel describe the same matching records.
- Exclude the filter card, filter controls, record table, navigation and action buttons. Filters still determine the data; they simply are not drawn in the PDF.
- Include the dashboard name, organization, selected tile name when applicable, and generation date.
- Preserve chart styling and colors, and fit complete cards onto pages without clipping them.
- Asset PDF includes its Top 20 and year/month cards; CWIP PDF includes ageing, year-wise additions, and its Top 20 cards.

## 3. Data and behavior safeguards
- Keep the existing **End book val ≥ 1.00** rule for tables, counts and both downloads.
- Preserve all user scope and screen access restrictions.
- Derive the detail table and its PDF summary from the same effective filters, using existing authenticated reads.
- Keep screen reads paginated and PDF summaries aggregated; do not load the full register just to open a tile or prepare chart figures.
- Show clear errors for failed or incomplete downloads rather than delivering a partial file.

## Technical details
- Update the dashboard view and tile callbacks in `src/components/asset360/dashboard/`, and the dashboard branch of `src/components/asset360/cwip/cwip-screen.tsx`.
- Separate overview filters, tile selection and effective detail filters, with validated URL state for detail navigation and restoration. Preserve existing CWIP search parameters and the Asset workspace’s `screen` parameter.
- Reuse the existing table Excel exporters and complete matching-row collection; coordinate overview and detail buttons with the table’s active search.
- Add a shared cards-only PDF export path for these two dashboards rather than changing unrelated report exports. Export the second screen’s displayed tile and related cards/charts without its table or controls; dynamically load browser-only PDF/capture dependencies. Capture cards individually with a Tailwind-compatible renderer and paginate on card boundaries.
- Reuse existing summary data and card renderers so export values and visuals stay aligned. Carry the selected month-chart year into the PDF.
- No database migration or account-system changes are planned.

## Verification
- Add focused tests for class selection, All selection, combined filters/search, Back restoration, and separate table-versus-card export contents.
- Check both dashboards in the browser: tile opens a second screen with the selected tile, related cards/charts and matching table; unrelated overview content disappears, Back restores filters, and row details/search/pagination still work.
- Download Excel and PDF from the overview and a selected tile on each dashboard. Inspect workbook rows/columns and totals; visually inspect PDF pages for complete charts/cards, with no filter card or record table.
- Run relevant regression tests and resolve the latest app checks before reporting completion.

## Quality and Production
Prepare the updated complete `dist` folder using the existing `npm run build:static` workflow. Deploy it to each environment after taking the usual dated backup and restart the corresponding app process. **No SQL migration is required for this change.** Private-server deployment remains a separate verification step.
