# Fix: SAP data arrives but is not saved

## Cause (confirmed in the database)
The last sync run (08 Dec, 01:48 UTC) received all 24,137 SAP rows, then failed on the first save with:
`new row for relation "sap_sync_batches" violates check constraint "sap_sync_batches_processed_records_check"`.

The save-receipt table still only allows 1–100 rows per batch, but the recent speed-up raised the batch size to 250. Every batch is rejected, so nothing is stored. The SAP fetch itself is working.

## Fix
1. Migration: change the check on `sap_sync_batches.processed_records` to allow 1–250, matching `sync_sap_asset_batch` and `SAP_SYNC_BATCH`.
2. Mark the current stuck run (status `running`, 0 processed) as failed so the status chip stops spinning.
3. Add a test that the batch size constant stays within the database limit (250), so this mismatch cannot return unnoticed.
4. Check: run a simulated 501-row sync against an isolated test workspace, confirm rows are inserted and a second run skips unchanged rows, then clean up.

No other sync behaviour changes: SAP-number keys, manual assets and QR codes stay untouched.
