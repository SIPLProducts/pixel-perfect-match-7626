# CWIP access fix — Quality and Production

This change preserves explicitly assigned Plant, Profit centre and Asset class restrictions. A user must have CWIP or CWIP Dashboard View access. Plant and Profit centre assignments remain restrictive. Only selected IN95 classes restrict CWIP: non-IN95 classes apply to Assets and no longer exclude CWIP rows. With no IN95 selections, all CWIP classes are allowed within the other assigned restrictions. This applies to any system or custom role with the required screen permissions; it does not grant a screen automatically. Assets access rules are unchanged.

## Changes

- CWIP uses only IN95 selections for its class restriction; a mixed selection restricts CWIP to the selected IN95 codes.
- CWIP normalizes missing, JSON-null and blank-only scope lists like Assets, and honours legacy single Plant/Profit centre assignments.
- Users & Access choices combine tenant codes from Assets and CWIP, through a server-checked user-administration-only function.
- Empty selections say “All (unrestricted)”; explicit selections say how many values are selected, even when every available option is checked.
- The same CWIP access scope governs its dashboard, table, count, exports and authenticated QR reads. No existing assignments, records or QR tokens are modified.

## 1. Get latest code and apply the new SQL

Upload `drizzle/migrations/0058_cwip_in95_class_scope.sql` with WinSCP to `/opt/QR_Projects/Quality/` and `/opt/QR_Projects/Production/`. This requires 0057 to have been applied already; if not, upload 0057 too and run it once first on each environment.

In PuTTY:

```bash
docker exec -i qr_q_db psql -U postgres -d postgres -v ON_ERROR_STOP=1 < /opt/QR_Projects/Quality/0058_cwip_in95_class_scope.sql
docker exec -i qr_p_db psql -U postgres -d postgres -v ON_ERROR_STOP=1 < /opt/QR_Projects/Production/0058_cwip_in95_class_scope.sql
```

Both must finish successfully. These statements replace/create functions and notify the Data API to reload its schema; they do not change user assignments. No old migrations need re-running.

If 0057 and the latest user dropdown update are already deployed, this scope correction requires only the 0058 SQL on each database; there is no application code change to deploy. Use the remaining steps only if the latest application is not yet deployed.

## 2. Build locally and upload

From the latest QR Assets project in VS Code:

```bash
npm run build:static
```

Confirm `dist/server/index.mjs` and `dist/public/` exist. Upload the entire new `dist/` as `frontend/dist-new` on each server. Do not replace the `frontend` folder itself: keep `.env`, `package.json` and `websocket-shim.cjs` there.

## 3. Deploy Quality first

```bash
cd /opt/QR_Projects/Quality/frontend
ls -la dist-new/server/index.mjs dist-new/public .env websocket-shim.cjs
pm2 describe QR_QTY_APP | grep -E 'script path|exec cwd|status'
```

Only continue if the files exist and the script points to `/opt/QR_Projects/Quality/frontend/dist/server/index.mjs`. Stay in `frontend`, not inside `dist`, throughout the swap.

```bash
if [ -f dist-new/server/index.mjs ] && [ -d dist-new/public ] && [ -f .env ] && [ -f websocket-shim.cjs ]; then
  pm2 stop QR_QTY_APP &&
  { [ ! -d dist ] || mv dist "dist_$(date +%Y%m%d_%H%M%S)"; } &&
  mv dist-new dist &&
  pm2 restart QR_QTY_APP --update-env
else
  echo 'Missing deployment files; nothing was stopped or moved.'
fi
pm2 logs QR_QTY_APP --lines 20 --nostream
```

## 4. Verify user assignments

Sign in as an administrator, edit the affected user and inspect the actual checked values. The Asset class dropdown includes IN95 codes from the synced CWIP register. Select specific IN95 classes to limit CWIP, or leave IN95 classes unselected to allow all CWIP classes within the assigned Plants/Profit centres. Keep regular Asset class selections for Assets. Enable CWIP and CWIP Dashboard View for the intended role. Save changes, then sign out/in as the affected user and check CWIP and CWIP Dashboard. Do not clear restrictions unless that user is explicitly intended to see all values.

If it remains empty, compare the saved Plants, Profit centres and IN95 classes with the server's actual CWIP codes:

```bash
docker exec -i qr_q_db psql -U postgres -d postgres -c "SELECT p.full_name,u.role,p.preferences->'user_details' AS scope FROM public.profiles p JOIN public.user_roles u ON u.user_id=p.id WHERE p.full_name ILIKE '%sunil%';" -c "SELECT plant_code,profit_center,asset_class,count(*) FROM public.cwip_assets GROUP BY 1,2,3 ORDER BY 1,2,3;"
```

Use `qr_p_db` for Production. Do not change a user's role to Admin to bypass their scope.

## 5. Deploy Production after Quality checks pass

```bash
cd /opt/QR_Projects/Production/frontend
ls -la dist-new/server/index.mjs dist-new/public .env websocket-shim.cjs
pm2 describe QR_PRD_APP | grep -E 'script path|exec cwd|status'
```

Confirm the entry point is `/opt/QR_Projects/Production/frontend/dist/server/index.mjs`, then:

```bash
if [ -f dist-new/server/index.mjs ] && [ -d dist-new/public ] && [ -f .env ] && [ -f websocket-shim.cjs ]; then
  pm2 stop QR_PRD_APP &&
  { [ ! -d dist ] || mv dist "dist_$(date +%Y%m%d_%H%M%S)"; } &&
  mv dist-new dist &&
  pm2 restart QR_PRD_APP --update-env
else
  echo 'Missing deployment files; nothing was stopped or moved.'
fi
pm2 logs QR_PRD_APP --lines 20 --nostream
```

No nginx reload/restart, middleware change, TLS change, timeout change or PM2 deletion is needed. The owner's private Quality and Production servers cannot be tested from the Lovable sandbox.