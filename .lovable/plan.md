# Asset Master: Excel register columns from the latest SAP response

## Goal
The Asset Master table shows exactly the 27 headings of the uploaded "Format for Asset register" Excel, filled from the latest SAP response, in a cleaner, easier-to-read screen. Then you run Sync SAP again.

## Column mapping (Excel heading → SAP key)
| Excel heading | SAP key |
|---|---|
| Plant | WERKS |
| Plant Name | PLT_NAME |
| Location | STORT |
| Profit Center | PRCTR |
| PC Name | PRCTR_NAME |
| Cost Center | KOSTL |
| CC Name | KOSTL_NAME |
| Asset | ANLN1 |
| Sub-number | ANLN2 |
| Serial Number | SERNR |
| Inventory Number | INVNR |
| Supplier | LIFNR |
| Supplier Name | SUP_NAME |
| Depreciation key | AFASL |
| Asset Class | ANLKL (+ ASSTYP_DESC shown as Asset Type) |
| Asset Description | TXT50 |
| Life | DAUER |
| Capitalized On | AKTIV |
| Base Unit of Measure | MEINS |
| Quantity | MENGE |
| Cum.acq.value | BTR1 |
| Scrap value | ZZSCARP |
| Accum.dep. | BTR2 |
| Write-ups | BTR3 |
| Start book.val | BTR6 |
| Trns.AccDep | BTR18 → check (see below) |
| End book val | BTR17 |

Value-bucket keys (BTR…) are read from your sample record (51,500 acquisition, −35,106 accumulated dep., 16,394 start, 13,131 end). Trns.AccDep is unclear; I'll take it from BTR7 unless you confirm otherwise. Each mapping lives in one list, so changing a bucket later is a single edit.

## Steps
1. Save the new SAP keys (PRCTR_NAME, KOSTL_NAME, SUP_NAME, ASSTYP_DESC, INVNR, BTR values) from every synced record. Existing asset IDs, QR codes and manual assets stay untouched.
2. Asset Master table: the 27 Excel columns in the same order, then the QR count, status and actions. The existing Columns chooser still lets each user hide columns.
3. Excel download of the Asset Master uses the same 27 headings in the same order.
4. Look and feel: sticky header and first column, right-aligned amounts in Indian number format (₹), dates as DD-MM-YYYY, alternating row shading, compact status chips, horizontal scroll that keeps the filters in view, and a cleaner filter bar (Plant "code - name", Asset Type, Location, Status).
5. Tests for the mapping (sample record → expected column values).
6. You run Sync SAP; older records get the new columns filled on that sync.

## Technical details
- Mapping table added to `src/lib/sap-report-fields.ts` as one ordered `assetRegisterColumns` list (heading, SAP key, kind: text/number/date) used by the table, the Excel download and the tests.
- Values read from `sap_fields` (already stores the full raw record); no new database columns needed. The `sap-asset-sync.ts` mapper keeps the typed columns (plant, location, serial, cost center) in sync.
- Number formatting via `Intl.NumberFormat('en-IN')`.
