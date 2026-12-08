# Full asset details + faster SAP sync and screens

## 1. Asset details panel shows everything
When you click an Asset ID, the side panel will show every saved value for that asset, grouped into clear sections, with empty values shown as "—":
- **Overview**: Asset ID, name, status, category, sub-category, asset type, source (SAP / Manual), QR print count.
- **Location & ownership**: plant, company code, location, department, custodian, cost center, profit center, business unit, floor, room.
- **Equipment**: manufacturer, model, serial number, condition, criticality, description, remarks.
- **Value & lifecycle**: acquisition value, ending book value, installation/capitalization date, purchase date, warranty start/end, equipment age, useful life.
- **ERP sections** (already there): identification, depreciation & life, financial movements, references.
- **All SAP fields**: for SAP assets, every field SAP sent (cost center name, profit center name, etc.) with readable labels, loaded when the panel opens.
- Existing QR print history, service requests history, attachments, Edit and QR label buttons stay as they are.

## 2. Sync SAP runs on the server in one step
Today the browser downloads the full SAP reply (~26 MB) and then sends it back in many small saves. New flow:
- Clicking **Sync** starts one server job that fetches from SAP and writes straight into the database in large batches (500 rows), no round trip through the browser.
- The popup shows live progress (fetching → saving x of y → done) and can be closed; the job continues on the server.
- Rows are only written when something actually changed, so re-syncs of unchanged assets are much faster.
- Same safety rules: SAP asset number is the key, manual assets and existing QR codes untouched, QR created only for new assets, retries never duplicate.

## 3. Faster screens and saves
- Asset list loads only the columns the table needs; full details load on click.
- Dashboard/report totals keep using the shared cache — no extra calls per screen.
- Saves (asset, transfer, service request) update the screen immediately and refresh only the changed record instead of reloading the whole workspace.
- Live-update refreshes are grouped so bursts of changes cause one reload, not many.
- Add database indexes for the most used lookups (asset list ordering, transfers/service requests by asset).
- Measure before/after with the slow-query report and real page timings.

## Technical details
- `AssetDetail` in workspace.tsx: render all asset columns via shared field metadata + full `sap_fields` from `getWorkspaceAssetSapDetails` using `sapReportFields` labels, fallback to raw key.
- New server fn `runSapSync` (+ `.server.ts` helper): calls proxy/direct SAP, parses, chunks 500, calls `sync_sap_asset_batch`; progress in `sap_sync_runs`; dialog polls run row. Migration: raise batch limit to 500 and add `IS DISTINCT FROM` guard on upsert update.
- Mutations use `setQueryData` patching; realtime invalidation debounced (~1s).
- Indexes on `assets(organization_id, asset_id)`, `asset_transfers(asset_id)`, `maintenance_requests(asset_id)` if missing.
- Existing tests kept; add tests for batch chunking and change-only update.
