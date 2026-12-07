# Faster SAP sync and faster Asset Master opening

## What causes the slowness (confirmed in code)
1. **"Loading from SAP" step** – the app waits for SAP to send the whole response (~26 MB, 3–4 min, same as Postman). This wait is on the SAP side.
2. **While syncing** – every 100-row batch saved fires a live-update signal. Each signal makes the screen reload the *entire* asset register (17,700+ rows). With ~240 batches, the register is reloaded again and again during sync, competing with the sync itself.
3. **Opening the screen** – the Asset Master downloads every asset, including the full SAP data of each row, before showing anything.

## Changes
1. **Pause live reloads during sync**: while Sync SAP runs, asset changes do not trigger register reloads; one single refresh happens when the sync finishes (or is stopped).
2. **Bigger, parallel saves**: send batches 2–3 at a time instead of one by one (same safe retry/no-duplicate rules), cutting save time roughly in half.
3. **Clearer progress popup**: show steps "Fetching from SAP (elapsed mm:ss)" → "Saving x of y" → "Done", so the wait is visible instead of a stuck spinner.
4. **Fast screen opening**:
   - Load only the fields the 27 table columns need, not the full SAP record per row.
   - Show the first page immediately and load the rest in the background.
   - Keep the register cached on the device between visits so reopening the screen is instant, then quietly refresh.
5. **Database speed-up**: add an index on assets by workspace + order used for loading.

## Technical details
- `use-workspace-sync.ts`: a module-level "sync in progress" flag; skip invalidating `["workspace", userId, "assets"]` while set; invalidate once at end in `sap-sync-dialog.tsx`.
- `sap-sync-dialog.tsx`: concurrency pool of 3 over batch indexes (receipts are per run/index, so order-independent); elapsed timer during fetch.
- `asset360.functions.ts`: assets select returns only `sap_fields` keys used by `assetRegisterColumns` (built server-side as a slim object); detail view fetches full `sap_fields` on demand.
- `workspace-query.ts`: `staleTime` longer for assets, `placeholderData` from persisted cache (per user key).
- Migration: `create index on assets(organization_id, created_at, id)` (verify with EXPLAIN).
- Not changed: SAP response time itself, IDs, QR tokens, tenant isolation.
