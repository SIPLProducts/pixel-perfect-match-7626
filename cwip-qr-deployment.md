# CWIP QR label deployment

Apply migration `drizzle/migrations/0056_cwip_qr_labels_and_output_history.sql` after migrations 0053–0055 on each self-hosted Quality/Production database, using the same migration process as earlier deployments. It adds permanent tokens to existing CWIP records and a separate protected output ledger. Do not recreate CWIP or Assets tables.

Rebuild with `npm run build:server`, replace the complete `.output` directory, then restart the existing app process with its environment refreshed. On Windows PowerShell use `$env:NITRO_PRESET="node-server"; npx vite build` instead of the Unix environment-prefix command. No middleware or SAP endpoint change is needed.

Check after deployment:
1. Open CWIP and select a row checkbox. QR labels (count) should open the same label sizes as Assets.
2. Click a CWIP Asset ID, then QR label near the top of CWIP details.
3. Download PDF or single-record QR PNG, or print. The CWIP QR prints count and history should update; previews must not count.
4. Compact hides S.NO. Standard and Large retain it.
5. Scan a CWIP QR while signed in to a user with CWIP View access. An unsigned scan must require sign-in, and another tenant or scoped-out record must not be returned.
6. Sync CWIP again and confirm existing QR identities and printed labels still resolve.

Printed URLs use VITE_PUBLIC_ASSET_ORIGIN when configured, otherwise the self-hosted browser origin; preview/dev defaults to https://qrmyassets.siplproducts.com. The destination app must have this migration and app version installed before newly generated CWIP labels can resolve there.

The sandbox checks verified CWIP selection, both label entry points, real PDF/PNG downloads, browser print invocation and generated print contents, output counts/history, signed-in scan details, and the unsigned sign-in gate. Physical printer completion, private-network SAP connectivity and separate Quality/Production deployments were not checked here.
