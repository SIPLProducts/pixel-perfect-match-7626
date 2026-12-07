# Plant dropdown duplicates + column chooser

## Why duplicates appear
Older assets were synced before the plant short name was stored, so they only have the code (e.g. `1100`). Newer synced assets have `1100 - HBL NCPP-SHPT`. The dropdown lists each distinct text, so the same plant shows twice.

## Fix 1 — one entry per plant code
- Group the Plant dropdown by plant code; show `code - name` using the name found on any asset with that code (code alone only if no asset has a name).
- Filtering matches by plant code, so selecting `1100 - HBL NCPP-SHPT` also includes old rows that only store `1100`.
- Plant Name column in the table fills the name from the same lookup for old rows.
- A full SAP sync later will also store names on old rows permanently (no data change now).

## Fix 2 — "Edit columns" (not available today)
There is currently no way to hide/show table columns. Add a "Columns" button above the Asset Master table:
- Checklist of all columns with Show all / Reset.
- Asset ID and actions always stay visible.
- Choice remembered per user in their saved preferences, so it follows them across devices.

## Technical details
- `src/lib/sap-report-fields.ts`: add helper building a code→name map; dropdown options/filter keyed by code. Tests in `sap-report-fields.test.ts`.
- `src/components/asset360/workspace.tsx`: use code keys in `plantOptions` and filter; add column-visibility menu; persist in `profiles.preferences` (existing jsonb column, no schema change).
