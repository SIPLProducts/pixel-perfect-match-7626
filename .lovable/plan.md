# Faster asset loading without loading banners

## Goal
Remove loading cards and loading banners from every screen, and the loading message in the top navigation. Make the Dashboard and Asset master usable quickly without requiring every asset to download first. Preserve accurate figures, existing colours, filters, access restrictions and exports.

## What the checks confirmed
- The workspace contains 24,137 assets.
- The Dashboard currently receives a 100-row preview, then downloads the remaining register in groups of six 1,000-row requests. Its figures and filter options are recalculated from those partial downloads; the Dashboard export waits for completion.
- Recorded database statistics show the current projected asset-page query averaging 3.29 seconds across 4,507 calls, with a recorded maximum of 7.96 seconds. These are historical database timings, not a measured end-to-end loading time.
- A representative later-page query returned 1,000 rows in 613 ms but processed 13,100 rows and QR joins because it uses an offset. The existing tenant/date/ID and QR asset indexes were used: adding the same indexes again is not the solution.
- Asset and QR policies include per-row membership checks alongside screen-access checks. Each asset request also reads membership, permissions and profile scope; these need authenticated measurement before attributing a specific share of the delay to them.
- The app reloads the full register every minute and invalidates workspace data on reconnect, visibility changes and record events.
- Lovable Cloud is healthy, connections are low and no recent resource-exhaustion alert was returned. An instance upgrade is not justified by these checks.
- Published visitor measurements are insufficient to rate page speed: only one TTFB reading was returned for December 20–27. Separate Quality/Production server timings are not available here.

## Implementation order

### 1. Establish the authenticated baseline
Measure first Dashboard figures, first Asset master page, complete export preparation, response sizes and request counts with the 24,137-row workspace. Compare cold visits and repeat navigation. Check scoped users and custom-role users as well as an administrator. Inspect authenticated query plans for the actual reads before changing policies or indexes.

### 2. Remove loading cards across every screen
Remove the shared “Loaded … of … assets — figures update…” card wherever it appears, the Asset master “Loading remaining assets…” strip, and loading text in the top navigation. Replace standalone loading cards in Users & Access, SAP API Settings, Scheduler and workspace startup with unobtrusive placeholders within the normal screen layout. Audit every navigation screen for the same pattern, including Reports, transfers, service requests and master-data screens.

Keep background updates and genuine failure/retry messages. Use small placeholders inside the content waiting for its first response, not another loading banner or misleading zero totals. Preserve necessary feedback for user-triggered saves, uploads, downloads and SAP sync; this request removes automatic data-loading cards, not the progress of actions the user started.

### 3. Stop making Dashboard figures depend on downloading all assets
Add authenticated, scoped summary reads that compute complete counts, End book val totals, class tiles, Top 20 profit/cost centres and equipment, and year/month additions in SQL. Return the required small results and complete filter choices, not 24,137 detailed records. Apply Dashboard selections in these reads and preserve Active as the default, class-name grouping, related-code behaviour and hiding inaccessible class tiles.

Use one consistent set of filter and scope rules for summary queries, tables and downloads. Retain existing pure formatting and classification helpers where appropriate; test SQL grouping against their expected behaviour before switching the display. Keep the current card design and chart tooltips.

### 4. Load tables one screenful at a time
Give the Dashboard asset table and Asset master authenticated server-side pagination, search and filters. Return an exact scoped matching count separately from row contents, and fetch only the visible page. Keep stable date/ID ordering; use cursor-based reads where they avoid repeatedly scanning earlier rows. Handle short responses using the rows actually returned rather than assuming the service always supplies 1,000 rows.

Preserve visible columns, asset details, current selection behaviour, QR identities, label actions and matching-row exports. Fetch full SAP details only when opening an asset. Load other screens' detailed collections only where they are needed rather than tying their availability to a full-register download.

### 5. Avoid unnecessary full reloads
Keep user/tenant-scoped in-memory query results for repeat navigation, with fresh data from record events and a periodic fallback. Refresh only affected summaries, lists or details where possible; coalesce overlapping refreshes and do not restart an in-flight download unnecessarily. Invalidate scope-sensitive results when permissions or profile scope change so a saved copy cannot show newly forbidden assets.

A complete-register read remains available for operations that genuinely need every matching row, but it is requested on demand rather than on every Dashboard visit or every minute.

### 6. Make exports accurate without blocking the screen
Load all matching rows only after a full-data export or bulk action is requested. Use stable, bounded batches, preserve caller scope and current filters, and stop with an error if a page fails. Do not silently export the first page or a partial register. Dashboard summary exports reuse the same complete summary results as the cards; detailed export sections load matching rows on demand.

### 7. Optimise the measured database bottlenecks
After the baseline, reduce repeated row-level membership work and unnecessary embedded joins where query plans prove a benefit. Preserve tenant isolation, screen permissions and plant/profit-centre/asset-class restrictions; never disable row-level security or use elevated access to bypass it. Add only indexes justified by the final filter/sort plans. Recheck query plans after each targeted change.

## Technical scope
- Presentation: workspace/top navigation, Dashboard, value insights, both asset tables and every screen with a standalone loading card.
- Data loading: workspace queries, authenticated asset read functions, query invalidation and on-demand exports.
- Database: forward migrations for scoped summary functions and only verified policy/index improvements. Summary reads must respect caller row-level access and explicitly apply profile scope; public/anonymous callers receive no private data.
- Shared pure contracts: filter, grouping and pagination helpers with small regression tests.
- This changes the current Dashboard architecture from full-register client aggregation to scoped server aggregation because the full-register dependency is the problem being removed. Existing reporting outputs and business definitions remain unchanged.
- No SAP middleware or scheduler changes. Provide migration order and full-app redeployment instructions for separate Quality and Production copies if migrations are needed.

## Verification
- Browser: visit every navigation screen and verify no automatic data-loading card or banner remains, including during a cold load and background refresh. The first complete Dashboard figures and first table page appear without a full-register download.
- Accuracy: filtered summary counts and values match database aggregates over all permitted rows; End book val and class grouping remain correct.
- Access: administrators, scoped users and custom-role users see only permitted data; scope changes do not reuse forbidden cached rows.
- Pagination/search: no missing or duplicate rows, including short service responses and matches beyond the first page.
- Exports: all matching rows included, never a partial successful file; saved record updates still reach screens automatically.
- Performance: repeat the same cold/warm checks and report measured before/after timings and request counts. No promise of literally instantaneous network reads.
- Run relevant tests and verify the final build check.

## Expected outcome
The Dashboard fetches complete small summaries and tables fetch their visible pages, instead of waiting for 24,137 detailed rows. Repeat navigation reuses authorised cached results while updates happen quietly. Actual latency improvements will be reported after measurement; separate self-hosted deployments need their own verification after redeployment.
