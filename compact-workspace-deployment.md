# Compact workspace deployment

The workspace uses single-row laptop/desktop filter fields, compact tables and summary cards, two-row dashboard tiles and paired Year/Month additions. Small phones wrap filters and stack charts rather than shrinking controls beyond usability. Wide registers retain their columns and horizontal scrolling.

CWIP Month-wise additions comes from complete authenticated monthly summaries based on Capitalized On. The new chart keeps the same screen filters and user/workspace restrictions as existing CWIP figures; records below End book val 1.00 remain hidden. Unknown dates stay in existing ageing reporting. No saved records, QR identities, label layouts or login appearance are changed.

## Quality and Production

1. Apply `drizzle/migrations/0061_cwip_monthly_additions_summary.sql` to each environment after the existing migrations through 0060. Run as the owner of `cwip_read_data` (the previous private-server checks identified `supabase_admin`); the migration safely adds monthly groups to the existing function rather than replacing its access rules.
2. Back up the existing complete `dist` directory with a dated name in the frontend folder.
3. Upload the complete new `dist` (public and server together), restart the existing application process and refresh the browser.
4. Check Year/Month additions on both dashboards, filtered tile details and Back, a table export and the cards-only PDF.

The migration is already applied in Lovable Cloud. The other density changes are presentation-only. Private-server deployment requires the owner's servers.
## Verified here

- All 64 dashboard, CWIP monthly/access and QR-label regression tests passed.
- Browser checks covered both dashboards’ chart pairing, tile detail/Back, year selection, mobile stacking and dark cards. A presentation-only 13-tile fixture verified two rows with readable counts and labels; it created no stored records. At narrow laptop widths, the icon and count share the first row while the label uses the full next row to avoid broken words.
- Assets, CWIP, transfers, service requests, categories, locations, employees, reports, audit trail, user management, settings and SAP API Settings were checked. Filter/reset/column controls and retained Asset rows were exercised.
- Eight overview/detail PDF and Excel downloads completed. Every PDF card page was inspected; filters and record tables are excluded. Excel retained 30 Asset columns and 31 CWIP columns, with all 2 accessible Asset rows and all 71 accessible CWIP rows in the checked views.
- Real private-server deployment and physical printer/scanner checks remain the owner’s checks.
