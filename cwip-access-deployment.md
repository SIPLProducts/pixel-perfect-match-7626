# CWIP access fix — Quality and Production

This change preserves explicitly assigned Plant, Profit centre and Asset class restrictions. A user must have CWIP or CWIP Dashboard View access, and a record must match every non-empty assigned scope dimension. Selecting every Asset-master code is still an explicit restriction: it does not grant future codes, blank codes, or CWIP-only codes.

## Changes

- CWIP normalizes missing, JSON-null and blank-only scope lists like Assets, and honours legacy single Plant/Profit centre assignments.
- Users & Access choices combine tenant codes from Assets and CWIP, through a server-checked user-administration-only function.
- Empty selections say “All (unrestricted)”; explicit selections say how many values are selected, even when every available option is checked.
- The same CWIP access scope governs its dashboard, table, count, exports and authenticated QR reads. No existing assignments, records or QR tokens are modified.

## 1. Get latest code and apply the new SQL

Upload only `drizzle/migrations/0057_cwip_scope_parity_and_user_choices.sql` with WinSCP to `/opt/QR_Projects/Quality/` and `/opt/QR_Projects/Production/`.

In PuTTY:

```bash
docker exec -i qr_q_db psql -U postgres -d postgres -v ON_ERROR_STOP=1 < /opt/QR_Projects/Quality/0057_cwip_scope_parity_and_user_choices.sql
docker exec -i qr_p_db psql -U postgres -d postgres -v ON_ERROR_STOP=1 < /opt/QR_Projects/Production/0057_cwip_scope_parity_and_user_choices.sql
```

Both must finish successfully. These statements replace/create functions and notify the Data API to reload its schema; they do not change user assignments. No old migrations need re-running.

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

Sign in as an administrator, edit the affected user and inspect the actual checked values. Add CWIP IN95 asset classes and any needed CWIP Plants/Profit centres if the user is meant to access those records. Save changes, then sign out/in as the affected user and check CWIP and CWIP Dashboard. Do not clear restrictions unless that user is explicitly intended to see all values.

The earlier screenshot alone does not prove why that user's server-side rows were excluded. If it remains empty, compare the saved scope with the server's actual CWIP codes:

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