# Faster loading deployment

## What changed

Dashboard figures and filter choices use complete scoped summaries. Dashboard and Asset master tables request their visible pages. Full matching records load only for exports; progress cards and automatic loading banners are removed across screens and from the top navigation. SAP display values are maintained in a read-only generated projection that updates with each asset change; original IDs and QR tokens are unchanged.

## Database changes

For a self-hosted copy that already has migrations 0000–0046, apply these new files in order, once, to both Quality and Production:

1. `drizzle/migrations/0047_scoped_asset_summaries_and_pages.sql`
2. `drizzle/migrations/0048_lean_asset_summary_projection.sql`
3. `drizzle/migrations/0049_relational_asset_summary_grouping.sql`
4. `drizzle/migrations/0050_synchronized_asset_read_projection.sql`
5. `drizzle/migrations/0051_single_decode_asset_projection.sql`
6. `drizzle/migrations/0052_asset_read_access_and_filter_parity.sql`

The files are forward refinements of the same read functions; apply all six, not only the last one. The generated projection in 0050 processes existing assets and may take longer than the function-only changes. Back up your self-hosted database before deployment. Do not truncate assets or re-sync SAP for this update.

Example for each new migration (replace the file path with each file above):

```bash
docker exec -i qr_q_db psql -U postgres -d qr_q_db -v ON_ERROR_STOP=1 < drizzle/migrations/0047_scoped_asset_summaries_and_pages.sql
docker exec -i qr_p_db psql -U postgres -d qr_p_db -v ON_ERROR_STOP=1 < drizzle/migrations/0047_scoped_asset_summaries_and_pages.sql
```

Use the actual container/database names if your installation differs. The deployment server's database account must own the relevant asset functions and policies or have the necessary administrative privileges.

## Build and replace the entire app output

Windows PowerShell:

```powershell
$env:NITRO_PRESET="node-server"
npx vite build
```

Linux:

```bash
npm run build:server
```

Replace the full `.output` directory, including both `server` and `public`, then restart the appropriate process:

```bash
pm2 restart QR_QTY_APP --update-env
pm2 restart QR_PRD_APP --update-env
```

Deploy the database changes before the new app. No middleware or scheduler changes are required.

## Check each separate environment

- A cold Dashboard shows complete permitted counts, not a growing partial count. It should not download all detailed asset records on opening.
- Asset master shows its first page; Previous/Next and search reach rows beyond the first page when the permitted total exceeds the page size.
- Filters, class tiles and End book val agree with scoped data. Active remains the default.
- Verify with an unrestricted account and a scoped account. Do not compare their timing or totals as if they were the same workload.
- Dashboard and Asset master Excel downloads include all matching rows, not just the visible page.
- Visit Users & Access, Reports, SAP settings, transfers, service requests and master-data screens: no automatic loading cards or top-navigation loading text.
- Record updates still refresh quietly. A scope change must discard previously cached asset data.

The separate local, Quality and Production installations cannot be verified from this sandbox; run these checks after deployment.

## Measurements in this sandbox

- Before this work, the unrestricted 24,137-asset Dashboard completed in 45.09 seconds after 28 browser requests.
- The intermediate summary-based unrestricted Dashboard completed in 11.82 seconds without a full-register download. These are development-preview measurements, not production guarantees.
- The final check used the requester’s scoped Admin account (54 permitted assets): cold Dashboard ranged from 3.29 to 8.79 seconds across final checks, first Asset master page 2.50–2.58 seconds, repeat Dashboard navigation 0.29–0.32 seconds. Do not directly compare these scoped times with the unrestricted baseline.
- A representative database grouping over all 24,137 assets took 420.66 ms using a single projection decode, versus 3,434.77 ms with repeated JSON-field extraction. This database check is not an end-to-end authenticated page timing.
- All 12 navigation screens, scoped counts, 50+4 row pagination, Asset details, search and both matching-row Excel downloads passed the final browser check. All 113 relevant regression tests passed.

Cold visits still include authentication, workspace data and network latency; this change does not promise literally instantaneous fetching.
