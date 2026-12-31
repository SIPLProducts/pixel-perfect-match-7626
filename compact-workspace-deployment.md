# Compact workspace deployment

The workspace uses single-row laptop/desktop filter fields, compact tables and summary cards, naturally wrapping dashboard tiles and paired Year/Month additions. Tile rows fill the available width before extra tiles wrap; they are no longer split into exactly two rows. All assets and All CWIP remain first in their respective grids. Small phones wrap filters and stack charts rather than shrinking controls beyond usability. Wide registers retain their columns and horizontal scrolling.

Workspace screens now use one page heading with existing screen-level actions on the right. The Operations center introduction and shared description are removed. Dashboard downloads, CWIP Sync/Download, Assets Export/Upload/Sync, Add/Create and Refresh controls retain their original handlers and permissions; section and record controls remain in place.

If migration 0061 was already applied for the monthly CWIP chart, this heading and tile update requires only the complete new dist and an application restart, with no further SQL.

CWIP Month-wise additions comes from complete authenticated monthly summaries based on Capitalized On. The new chart keeps the same screen filters and user/workspace restrictions as existing CWIP figures; records below End book val 1.00 remain hidden. Unknown dates stay in existing ageing reporting. No saved records, QR identities, label layouts or login appearance are changed.

## Quality and Production

1. Apply `drizzle/migrations/0061_cwip_monthly_additions_summary.sql` to each environment after the existing migrations through 0060. Run as the owner of `cwip_read_data` (the previous private-server checks identified `supabase_admin`); the migration safely adds monthly groups to the existing function rather than replacing its access rules.
2. Back up the existing complete `dist` directory with a dated name in the frontend folder.
3. Upload the complete new `dist` (public and server together), restart the existing application process and refresh the browser.
4. Check Year/Month additions on both dashboards, filtered tile details and Back, a table export and the cards-only PDF.

The migration is already applied in Lovable Cloud. The other density changes are presentation-only. Private-server deployment requires the owner's servers.
## Verified here

### Heading and wrapping update

- 59 dashboard, CWIP access/monthly, export, value-grouping and QR-label regressions passed.
- Both dashboards' overview/detail navigation and all eight Excel/PDF downloads passed.
- Every workspace screen was checked for a single page title and its main actions on the right at 949×495, with phone overflow checks at 390×844.
- Relocated Add category, Create user, Upload Excel and Asset Export controls were exercised without creating records. Import hides the register's header actions and restores them on Back.
- Both dashboard grids were checked with presentation-only fixtures of 1, 2, 3, 14 and 15 tiles at desktop, laptop and phone widths; rows filled before wrapping. Expanded and collapsed sidebar checks passed. These fixtures did not modify stored records.
- Complete dist generation passed, including the server, public assets and the current service worker. Quality/Production deployment remains unverified.

### Earlier compact-layout verification

- All 64 dashboard, CWIP monthly/access and QR-label regression tests passed.
- Browser checks covered both dashboards’ chart pairing, tile detail/Back, year selection, mobile stacking and dark cards. A presentation-only 13-tile fixture verified two rows with readable counts and labels; it created no stored records. At narrow laptop widths, the icon and count share the first row while the label uses the full next row to avoid broken words.
- Assets, CWIP, transfers, service requests, categories, locations, employees, reports, audit trail, user management, settings and SAP API Settings were checked. Filter/reset/column controls and retained Asset rows were exercised.
- Eight overview/detail PDF and Excel downloads completed. Every PDF card page was inspected; filters and record tables are excluded. Excel retained 30 Asset columns and 31 CWIP columns, with all 2 accessible Asset rows and all 71 accessible CWIP rows in the checked views.
- Real private-server deployment and physical printer/scanner checks remain the owner’s checks.

### Screen-fit visibility update

- CWIP ageing, Year-wise additions and Month-wise additions now share one laptop/desktop row, including 949px width; phones stack the cards. Overview and selected-tile screens use the same arrangement.
- Assets and CWIP share distinct green/red/orange/blue/violet/cyan and additional chart hues, with radiant gradients and vertical bars capped at 20px. Monthly labels angle to remain legible in narrow cards. Count labels render immediately.
- Workspace headings are 18px, card headings 12px, tables 11px with 4px/6px cell spacing, and filter/button text 11px. Tighter spacing shows more information without scaling the page or hiding records/columns. Long registers remain scrollable; login and QR sticker sizes are untouched.
- 55 regression tests passed. Browser checks covered twelve workspace screens, filters, heading actions, retained rows, mobile widths and sidebar layouts. Both dashboard overview/detail chart rows, year selection, bar widths, distinct month colors and yearly tooltips passed at 949×495, 1280×1800 and 390×844, with light/dark screenshots reviewed.
- All eight overview/detail Excel/PDF downloads completed; complete dist generation passed.
- This update requires only the complete new dist and an application restart, no new SQL. Existing migration 0061 remains necessary wherever CWIP monthly summaries have not yet been installed. Private Quality/Production deployment remains unverified.

### Year-label and Asset master column cleanup

- Removed the repeated year-range/count pills below the shared Year-wise additions chart on both dashboards, tile detail screens and cards-only PDFs. Chart axis ranges, counts, colors and keyboard/mouse yearly breakdowns remain.
- Removed Asset master's trailing Edit/pencil column, making Status the last table column; adjusted the empty row span. Row selection, detail opening, column controls and exports retain their behavior. Permitted users can still choose Edit asset inside Asset details.
- Chart breakdowns close when focus leaves the chart, so a keyboard-opened tooltip cannot obstruct the heading buttons.
- Deploy the complete new dist and restart Quality/Production. This cleanup requires no SQL or saved-data changes.
- Verification passed: both dashboards and tile details without bottom pills, keyboard breakdowns closing on blur, four cards-only PDFs, Asset master Status-last headers, matching cell counts, selection/QR controls, detail editing without saving, empty-table alignment, column chooser and Excel export, desktop/phone layouts, 55 regressions and complete dist generation.

### Fixed CWIP checkbox column

- CWIP register and dashboard detail tables keep selection checkboxes fixed on the left, with Asset ID fixed immediately alongside. Opaque backgrounds prevent scrolling data showing through.
- Verified horizontal scrolling without overlap, individual selection, Select all and QR-label button state at 1280×1800, 949×495 and 390×844, including dark mode. All 10 CWIP/selection regressions passed.
- Complete dist generation passed. Upload the entire new dist and restart Quality/Production; no new SQL is required. Private-server deployment remains unverified.
