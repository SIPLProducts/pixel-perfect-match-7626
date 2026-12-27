# CWIP deployment — Quality and Production

## What changes

Two new screens after Assets: **CWIP Dashboard** and **CWIP**. The dedicated database table is `public.cwip_assets`, shown as **Get IN95 series (CWIP)** in the register. CWIP records remain separate from Assets; the dashboard reads complete database summaries, and the register fetches only the visible page. Ageing uses `AKTIV`; values use `BTR17` (End book val).

## Database changes

Back up each environment first. Apply all three new files in order after the existing migrations through 0052:

1. `drizzle/migrations/0053_cwip_register_and_screen_permissions.sql`
2. `drizzle/migrations/0054_cwip_permission_save_safeguards.sql`
3. `drizzle/migrations/0055_cwip_code_grouping_and_sync_timestamp.sql`

Quality:

```bash
docker exec -i qr_q_db psql -U postgres -d qr_q_db -v ON_ERROR_STOP=1 < drizzle/migrations/0053_cwip_register_and_screen_permissions.sql
docker exec -i qr_q_db psql -U postgres -d qr_q_db -v ON_ERROR_STOP=1 < drizzle/migrations/0054_cwip_permission_save_safeguards.sql
docker exec -i qr_q_db psql -U postgres -d qr_q_db -v ON_ERROR_STOP=1 < drizzle/migrations/0055_cwip_code_grouping_and_sync_timestamp.sql
```

Production:

```bash
docker exec -i qr_p_db psql -U postgres -d qr_p_db -v ON_ERROR_STOP=1 < drizzle/migrations/0053_cwip_register_and_screen_permissions.sql
docker exec -i qr_p_db psql -U postgres -d qr_p_db -v ON_ERROR_STOP=1 < drizzle/migrations/0054_cwip_permission_save_safeguards.sql
docker exec -i qr_p_db psql -U postgres -d qr_p_db -v ON_ERROR_STOP=1 < drizzle/migrations/0055_cwip_code_grouping_and_sync_timestamp.sql
```

## Application

Windows PowerShell:

```powershell
$env:NITRO_PRESET="node-server"
npx vite build
```

Linux:

```bash
npm run build:server
```

Replace the **complete `.output` folder**, including `public` and `server`, then restart the appropriate application:

```bash
pm2 restart QR_QTY_APP --update-env
pm2 restart QR_PRD_APP --update-env
```

There are no middleware code changes. The existing middleware must be running and able to reach `10.10.4.18:8000`. Keep your saved SAP authentication and proxy settings.

## Configure and verify in each environment

1. Open SAP API Settings and select **Add CWIP API** once. This creates **Get IN95 series (CWIP)** using GET `http://10.10.4.18:8000/asset/qr/report?sap-client=234` and the existing Basic authentication settings. Edit its credentials/authentication if this endpoint uses different requirements.
2. Use its **Test Runner** to check the real response. Tests save no records; new/existing counts compare against CWIP, not Assets.
3. Open CWIP and select **Sync CWIP**. It saves only `IN95` class records; company code + asset number + sub-number form the update identity. Repeating a sync cannot create duplicates. If a batch fails, earlier batches stay saved and retrying completes remaining work.
4. Verify the count/value, ageing, filters, search, visible columns, details and Download Excel on both screens.
5. Configure **CWIP Dashboard → View** and **CWIP → View/Edit** in Users & Access. Sync needs CWIP Edit; API configuration/testing uses SAP API Settings access. Custom roles start with no access. Existing profile plant/profit-centre/asset-class restrictions apply, with the existing Super Admin exemption.

CWIP is manual-sync only. The existing Asset QR scheduler does not select the CWIP API, even though their paths match. A separate CWIP schedule was not requested.

## Response headings

`BTR21`, `BTR22`, `BTR4`, and `ZZDSCARP` are displayed with their exact SAP keys until their business meanings are supplied. The sample response was used as a field reference, not imported into the live register. Unknown and future capitalization dates get their own ageing groups; negative values are retained.

The internal SAP host and separately hosted Quality/Production deployments cannot be verified from the hosted preview.
