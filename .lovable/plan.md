# Asset details panel: table fields first, real values, cleaner look

## Why values are missing today
For SAP assets, fields like Asset type and Profit center are stored only inside the SAP data (for example Profit center `SER1100 · SHPET Plant SER`, Asset type `Freeholdland`), while the panel reads the empty app columns. So it shows "—" even though the value exists.

## New layout (top to bottom)
1. **Header card** (kept): Asset ID, description, status badge, QR print count.
2. **Asset register fields** — exactly the same fields and order as the Asset Master table: Plant, Plant Name, Location, Profit Center, PC Name, Cost Center, CC Name, Asset, Sub-number, Serial Number, Inventory Number, Supplier, Supplier Name, Depreciation key, Asset Class, Asset Description, Life, Capitalized On, Base Unit, Quantity, Cum.acq.value, Scrap value, Accum.dep., Write-ups, Start book.val, Trns.AccDep, End book val. Values use the same formatting as the table (₹ amounts in Indian format, dates DD-MM-YYYY), so panel and table always match.
3. **Other details** — only the useful extras not in the table: Asset type (SAP asset type description), Asset category, Asset status (SAP), Company code, Category, Custodian, Department, Condition, Installation date, Equipment age, Warranty end. Empty ones are hidden, not shown as "—".
4. QR print history, attachments, Edit asset and QR label buttons (unchanged).

## Removed
- The duplicate "ERP identification / Depreciation & life / Financial movements / Additional references" sections (same data as section 2).
- The long raw "All SAP fields" list.
- Empty manual-only fields (Floor, Room, Invoice number, etc.) — shown only when they have a value, so manual assets still show everything they have.

## Look and feel
- Each section is a soft glass card with an icon heading; label in small muted text, value in bold below; two columns on desktop, one on phone.
- Money and dates right-aligned style tags; long names wrap instead of cutting off.

## Technical details
- In `AssetDetail` (`workspace.tsx`), render section 2 from `assetRegisterColumns` + `registerDisplayValue`, using full `sap_fields` from `getWorkspaceAssetSapDetails` (falls back to the list projection, then typed columns via existing `fallback`).
- Section 3 reads SAP keys `ASSTYP_DESC`/`ZASSET_TYPE`, `ZASSET_CAT`, `ZASSET_STAT`, `BUKRS`, with typed-column fallback; filter out empty values.
- No database, sync or save changes; edit form untouched.

## No duplicate fields
- Every field appears only once in the panel. If a value is already in the header or the Asset register section (for example Asset Description, Serial Number, Plant, Supplier Name, values and dates), it is not repeated in Other details.
- Duplicates are removed by field meaning, not just by name, so "Installation date" and "Capitalized On" or "Supplier" and "Supplier Name" don't both appear.
