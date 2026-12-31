# Compact and readable workspace screens

## Goal and scope
Make the signed-in workspace more compact and easier to read, especially at the current 949 × 495 size. Apply consistent sizing to dashboards, Assets, CWIP, transfers, service requests, master-data lists, reports, audit trail, user management and settings. Keep the HBL login, QR sticker layouts and all business behavior unchanged.

## Filters
- Put filter fields in one row on desktop/laptop screens, with smaller gaps and approximately 32px-high controls.
- Keep search and action buttons in a compact toolbar rather than squeezing them into the filter-field row.
- Use equal-width fields with visible labels and clear selected values. Allow long selections to shorten visually, with the full value available in the dropdown.
- Where a screen has more fields than fit legibly, keep that filter row horizontally scrollable instead of shrinking text further. Phones wrap fields into usable rows.

## Dashboard tiles
- Fit overview tiles into two rows on desktop/laptop screens, sizing the columns from the number of visible tiles. Keep a single selected tile in detail views.
- Replace the tall stacked layout with a compact top row: small icon at the left, label beside it, count aligned at the right. Put End book val below.
- Target 10–12px labels, 16–18px counts and 11–12px amounts, with approximately 8px internal spacing. Allow long names to occupy two lines without hiding counts or values.
- Keep existing tile order, colors, counts, amounts, click actions and disabled states. Mobile uses fewer columns rather than forcing two rows.
- Give other workspace summary cards the same compact icon/label/count arrangement where applicable; do not add amounts where none exist.

## Cards and charts
- Reduce card headings to approximately 13–14px, supporting text to 11–12px and internal spacing to 10–12px.
- Place Asset Dashboard Year wise adding and Month wise adding in one two-column row on desktop/laptop screens, including selected-tile detail views. Stack on phones.
- Reduce chart height while keeping axis labels, counts and tooltips legible; use consistent heights for the paired charts.
- Keep Top 20 data, year grouping, selected-year behavior and tooltip contents unchanged.
- Add Month-wise additions to CWIP Dashboard beside Year-wise additions, including selected-tile detail views. Match Asset Dashboard’s January–December display, year selector, counts and End book val tooltips. Keep CWIP ageing as a separate card.

## Tables and workspace spacing
- Use approximately 11–12px table body text, 10–11px headers and 5–6px vertical / 8px horizontal cell spacing.
- Reduce excessive spacing around screen headings, filter cards, card grids and table toolbars, without trying to force every record into one viewport.
- Keep selection controls and row actions usable. Preserve sticky headers, frozen columns, opaque frozen-cell backgrounds, column settings, sorting, pagination and horizontal table scrolling.
- Preserve all records and columns; do not hide data to make tables look smaller.
- Keep form inputs, dialogs and mobile actions comfortably usable rather than shrinking every control globally.

## Technical details
- Scope compact styling to the signed-in workspace and explicit list/filter/table/card classes, not global HTML selectors that affect login, sticker printing or unrelated dialogs.
- Update the shared filter presentation, summary-card presentation, dashboard card renderer and both dashboard tile renderers; update native tables as well as tables using shared controls.
- Reuse the shared dashboard renderers for the PDF, keeping PDF downloads limited to tiles/cards/charts and excluding filters and tables. Excel still exports all matching table rows.
- Leave existing data loading, calculations, access checks, screen permissions, filtering and the End book val minimum of 1.00 unchanged, except for the new CWIP monthly summary described below.
- First verify the deployed CWIP summary definition. The project’s summary migration groups by year but not month; add an additive forward migration for monthly count and End book val groups based on Capitalized On, preserving the deployed definition’s scope and value predicates. No new table or stored asset column is needed.
- Feed the new CWIP chart from the authenticated summary across every matching record, never from the visible table page. Show all twelve months for the selected year, including zero months; keep unknown dates in existing unknown-date/ageing reporting rather than inventing a month.

## Verification and deployment
- Check Asset Dashboard and CWIP Dashboard overview/detail views at 949 × 495 and 1280 × 1800: two tile rows, readable labels/counts/amounts, filter fields in one row and paired charts where available.
- Check Assets, CWIP and the other workspace lists for compact tables, retained columns, readable controls and no page-level horizontal overflow.
- Check 390 × 844 mobile layout and both appearance modes.
- Exercise filter selection/reset, tile-to-detail/Back navigation, column controls, pagination and existing row actions without changing records.
- Verify representative PDF and Excel downloads retain the existing contents and matching data; keep print-label sizing unchanged.
- Run relevant existing tests and check application errors. Prepare the complete dist folder and deployment notes for Quality/Production.
- Add and run monthly-summary tests for separate years, zero months, counts and End book val totals, records beyond one table page, the 1.00 cutoff and retained tenant/user restrictions.
- Include the new CWIP monthly-summary migration in Quality/Production instructions alongside the complete dist deployment; the remaining compact-layout changes are presentation-only.