# QR Assets Server – Phase B: Verified Current State and Problems

Based on `qr_audit.txt` and `qr_audit2.txt`. Nothing on the server has changed.

## 1. Verified inventory

| Item | Quality | Production |
|---|---|---|
| Frontend dir | /opt/QR_Projects/Quality/frontend | /opt/QR_Projects/Production/frontend |
| Frontend PM2 | QR_QTY_APP (id 4), port 3005, online | QR_PRD_APP (id 5), port 3015, online |
| Middleware PM2 | "QR Assets_Quality" (id 2), port 3012, online | "QR Assets_Production" (id 3), errored, 15 restarts |
| Middleware entry | middleware/server.js | middleware/server.js |
| Nginx file | /etc/nginx/conf.d/qr-quality.conf, listen 8085 | sites-available/qr_assets_prd.conf (symlinked), listen 9001 |
| Compose file | Quality/backend/docker-compose.yml | Production/backend/docker-compose.yml |
| Migrations dir | Quality/supabase/migrations | Production/supabase/migrations |
| API gateway (Kong) | 0.0.0.0:8002 | 0.0.0.0:9002 |
| Studio | 0.0.0.0:8083 + [::]:8083, unhealthy | 0.0.0.0:9083, unhealthy |
| Database | 127.0.0.1:5434 (qr_q_db, healthy) | 127.0.0.1:5435 (qr_p_db, healthy) |
| Storage container | qr_q_storage up | **qr_p_storage restarting in a loop** |
| Volumes | qr-quality_qr_q_db_data, qr-quality_qr_q_storage_data | qr-prd_qr_p_db_data, qr-prd_qr_p_storage_data |
| Network | qr_quality_net | qr_prd_net |

MIS (untouched): MIS_QUALITY port 3002, MIS_PRODUCTION port 3010, mis_q_* (Kong 8000, DB 5432), mis_p_* (Kong 9010, DB 5433).

## 2. Current-state diagram

```text
Browser
  :8085 nginx (conf.d/qr-quality.conf)
        /          -> 127.0.0.1:3005 QR_QTY_APP  -> Kong :8002 -> qr_q_* -> DB :5434
        /sap...    -> 127.0.0.1:3012 "QR Assets_Quality" -> SAP
        /api...    -> 127.0.0.1:8002 Kong
        /studio... -> 127.0.0.1:8083 Studio
  :9001 nginx (sites-enabled/qr_assets_prd.conf)
        /          -> 127.0.0.1:3015 QR_PRD_APP  -> Kong :9002 -> qr_p_* -> DB :5435
        (Production middleware DOWN; storage DOWN)
  :443, :8081 nginx – defined somewhere not yet located (not in conf.d or sites-enabled)
```

## 3. Problems, ranked by risk (verified by both audits)

1. **Production database schema may be incomplete.** The Production migration run stopped at `0027_category_templates_active_members.sql` with `column r.active does not exist`, then re-ran `0000` and failed (`type app_role already exists`). Migrations 0028–0033 (including the SAP batch sync from 0033) may never have been applied to Production. To confirm read-only before anything else.
2. **No scheduled backups.** No crontab, no backup jobs. Only old manual files exist (`/opt/hbl_QRASSETS/asset360_complete_dump.sql`, `qr_q_db_pre_migration.dump` from Oct 29, folders `/opt/QR_Projects/backups`, `/opt/hbl_QRASSETS*/backups` – contents unchecked). Nothing off-server.
3. **PM2 will not start after a reboot.** No pm2 systemd unit exists (affects QR and MIS).
4. **Production file storage is down.** `qr_p_storage` fails its own startup step: `cannot drop function foldername(text) because other objects depend on it` – one of our storage policies uses `storage.foldername`, which blocks the storage service's internal upgrade. Uploads/downloads in Production fail.
5. **Production SAP middleware is down** because `/opt/QR_Projects/Production/middleware/.env` is empty (no `PROXY_SECRET`, `PORT`, `ALLOWED_SAP_HOSTS`).
6. **Admin tools exposed.** Studio 8083/9083 and Kong 8002/9002 listen on all interfaces; Quality Studio is also proxied via 8085. Studio shows "unhealthy" only because its built-in health check fails (fetch error), not because Studio is down.
7. **Secrets hygiene.** Service-role key lives in both frontend `.env` files (server-side only, acceptable, but Production frontend `.env` and both middleware `.env` are mode 664 – readable by group). `.env.tokens.bak` copies of DB passwords/JWT secrets sit beside live files. Quality backend secrets were pasted in chat earlier and should be rotated.
8. **TLS checks disabled** for both frontends (`NODE_TLS_REJECT_UNAUTHORIZED`) and Quality middleware (`SAP_INSECURE_TLS`).
9. **Nginx is split three ways**: QR Quality in `conf.d/`, QR Production in `sites-enabled/`, MIS in `/opt/MIS_Projects/nginx/*.conf` (included from nginx.conf). Port 443 (`teja.hbl.in`, wildcard `*.hbl.in` cert in `/etc/nginx/ssl/`) and 8081 belong to MIS. `sites-available/mis-production.conf` is an empty leftover; `default` is unused. The wildcard key is owned by `admin`, not root.
10. **Production Nginx has no `/sap`, `/studio` routes** while Quality has them – environments are not symmetric.
11. **Confusing PM2 names and stale logs**: middleware named "QR Assets_Quality/Production"; old log files from removed processes (`QR-QTY-*`, `QR-PRD-*`, `qrmyassets*`, `qr-sap-proxy*`, `QR-QTY-MIDDLEWARE*`) show the names have changed several times. No log rotation for PM2 logs (MIS logs already 9–15 MB).
12. **Legacy folders** `/opt/hbl_QRASSETS` (full old source, node_modules, dumps, secrets) and `/opt/hbl_QRASSETS_PRD` – nothing running from them, but they hold secrets and old dumps.
13. **Clutter**: ~120 MB of old `.output_*` copies and tarballs inside live frontend folders; dated `server.js_03-12-2026` copies.
14. **Split backend layout**: compose in `backend/`, migrations in `supabase/`. Not a Git checkout on the server, so the deployed version is unknown.
15. **Memory**: 8 GB RAM, ~65% used by four backend stacks and six Node apps.

## 4. Remaining read-only checks before Phase C

```bash
# Production: which migrations exist in the DB vs. on disk
docker exec qr_p_db psql -U postgres -d postgres -Atc "select column_name from information_schema.columns where table_schema='public' and table_name='user_roles';"
docker exec qr_p_db psql -U postgres -d postgres -Atc "select proname from pg_proc where pronamespace='public'::regnamespace order by 1;"
docker exec qr_q_db psql -U postgres -d postgres -Atc "select proname from pg_proc where pronamespace='public'::regnamespace order by 1;"
# Which policies use storage.foldername (cause of storage failure)
docker exec qr_p_db psql -U postgres -d postgres -Atc "select schemaname,tablename,policyname from pg_policies where qual ilike '%foldername%' or with_check ilike '%foldername%';"
# Existing backup folders
ls -la /opt/QR_Projects/backups /opt/hbl_QRASSETS/backups /opt/hbl_QRASSETS_PRD/backups
```

## 5. What comes next (after the follow-up)

- Phase C: target layout, Nginx names (`qr_quality.conf`, `qr_production.conf`), PM2 names (`QR_QTY_APP`, `QR_QTY_MIDDLEWARE`, `QR_PRD_APP`, `QR_PRD_MIDDLEWARE`) with one ecosystem file per environment, backup layout under `/opt/backups/QR_Assets/{Quality,Production}/…` plus off-server copy, runbooks, health-check script, handover document.
- Phase D: exact step-by-step commands with expected output and rollback. Suggested order: (1) first verified backup of both databases and storage volumes, (2) confirm and repair Production schema, (3) PM2 startup on reboot, (4) Production storage fix, (5) Production middleware `.env`, (6) restrict Studio/Kong, (7) file permissions and secret rotation, (8) naming, log rotation and cleanup (archive, never delete first).
- Phase E: your approval before any change. Phase F: one change at a time.

Same rules as before: no restart-all, no `down -v`, no deletes, no Nginx overwrite, no MIS changes, no secrets shown, no migrations.
