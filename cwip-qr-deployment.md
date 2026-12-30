# CWIP QR label deployment

Apply migration `drizzle/migrations/0056_cwip_qr_labels_and_output_history.sql` after migrations 0053–0055 on each self-hosted Quality/Production database, using the same migration process as earlier deployments. It adds permanent tokens to existing CWIP records and a separate protected output ledger. Do not recreate CWIP or Assets tables.

For the current dashboard and direct-text QR update, rebuild with `npm run build:static`, replace the complete `dist` directory using the normal dated-backup process, then restart the existing app process with its environment refreshed. No database migration, middleware or SAP endpoint change is needed.

Check after deployment:
1. Open CWIP and select a row checkbox. QR labels (count) should open the same label sizes as Assets.
2. Click a CWIP Asset ID, then QR label near the top of CWIP details.
3. Download PDF or single-record QR PNG, or print. The CWIP QR prints count and history should update; previews must not count.
4. Compact hides S.NO. Standard and Large retain it.
5. Scan a newly generated Asset or CWIP QR. It should show Asset Description, Asset Class Name, Plant Name, Profit Center, Cost Center, Supplier Name and Capitalized On as text, without opening a server URL or requiring VPN.
6. Existing URL-based labels still use their original scan pages; an unsigned or out-of-scope CWIP URL scan must not return protected details.
7. Sync CWIP again and confirm existing QR identities and printed labels still resolve.

New QR payloads are plain text and do not use VITE_PUBLIC_ASSET_ORIGIN. Existing printed URL labels retain their previous origin behavior and continue to use their original scan pages. Regenerate labels to receive the direct-text format.

The sandbox checks verified the renamed Asset Dashboard card, both grouped year-wise charts, Asset and CWIP QR previews, and 47 passing regression tests. Physical printer completion, physical phone scanning, private-network SAP connectivity and separate Quality/Production deployments were not checked here.
