# Use ZASSET_STAT, ZASSET_TYPE and ZASSET_CAT for Asset Master dropdowns

## What the data shows today (checked in the database)
- ZASSET_STAT: 6,075 assets "Active", 1,425 "Inactive", 4,656 older records with no value.
- ZASSET_TYPE: empty on every SAP asset so far.
- ZASSET_CAT: "0" on every SAP asset so far (meaning "not set").

So the Status dropdown can work immediately; Asset Type and Category dropdowns will fill in automatically once SAP starts sending real values.

## Changes
1. **Status dropdown** (Asset Master and Dashboard): options come from ZASSET_STAT values present in the assets (Active / Inactive). Assets with no ZASSET_STAT fall back to the current Active/Inactive grouping of the app status, so the 4,656 older records are not lost from filters.
2. **Asset Type dropdown**: options from ZASSET_TYPE (already stored as the asset type during sync). Blank values hidden.
3. **Category dropdown**: options from ZASSET_CAT values on the assets. "0" and blanks are treated as "not set" and hidden. Show the ZASSET_CAT value in the Category column, falling back to the app category name when SAP has none.
4. Sync keeps storing ZASSET_TYPE → asset type and ZASSET_CAT → SAP category; stop writing "0" as a category (store empty instead). Raw ZASSET_STAT stays in the saved SAP record.

## Not changed
No categories created/edited/deleted, no asset rows rewritten, no SAP connection or batch logic changes, QR identities untouched.

## Technical details
- `loadAssets` select adds `sap_status:sap_fields->>ZASSET_STAT, sap_category:sap_fields->>ZASSET_CAT` (avoids loading full sap_fields).
- New pure helpers in `report-builders.ts`: `assetSapStatus(asset)` (ZASSET_STAT normalized, fallback `assetActivityStatus`) and `assetSapCategory(asset)` (ignores "0"/blank); tests for each.
- `sap-asset-sync.ts` `mapSapRow`: subcategory = ZASSET_CAT unless "0"/blank, then ANLKL; test updated.
- `workspace.tsx` and `dashboard.tsx` filters use the helpers; options derived from distinct values.
