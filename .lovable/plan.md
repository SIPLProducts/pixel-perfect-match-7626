# QR Assets Server – Phase B: Verified Current State and Problems

Based on your audit output (`qr_audit.txt`). Nothing on the server has changed. The script stopped at the `.env` section because of a quoting bug, so env names, TLS, logs, backups and Git still need a short follow-up (at the end of this plan).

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

## 3. Problems, ranked by risk

1. **No backups at all.** No backup directory, no pg_dump, no cron found. Docker volumes are the only copy of both databases and uploaded files.
2. **PM2 will not survive a reboot.** No `pm2-admin` systemd unit exists. After a server restart, QR and MIS apps stay down until someone starts them by hand.
3. **Production file storage is broken.** `qr_p_storage` is restart-looping, so Production document/photo uploads and downloads fail.
4. **Production SAP middleware is down** (`PROXY_SECRET` missing), so Production SAP "Via Proxy" sync cannot work.
5. **Admin tools are open on the network.** Studio (8083, 9083) and Kong (8002, 9002) listen on all interfaces; Quality Studio is also proxied through 8085. Studio has no login of its own.
6. **TLS checks disabled.** Both frontends run with `NODE_TLS_REJECT_UNAUTHORIZED` set; Quality middleware runs with `SAP_INSECURE_TLS=1`.
7. **Secrets pasted in chat earlier** (Quality backend `.env`) should be treated as exposed and rotated.
8. **Two Nginx conventions** (conf.d vs sites-available), an empty `mis-production.conf`, an unused `default`, and unknown location of the 443/8081 servers.
9. **Confusing PM2 names**: middleware processes named like apps, with spaces.
10. **Clutter in live folders**: 4 old `.output_*` copies + tarball in Quality frontend, 2 + tarball in Production, an extra `/opt/QR_Projects/Quality/.output_old_*`, dated `server.js_03-12-2026` / `ecosystem.config.cjs_03-12-2026`, `.env.tokens.bak` beside live `.env`.
11. **Legacy folders** `/opt/hbl_QRASSETS` and `/opt/hbl_QRASSETS_PRD` with their own ecosystem files – unclear if anything still uses them.
12. **Split backend layout**: compose in `backend/`, migrations in `supabase/`. `qr_p_migrate` exited with error code 3.
13. **Memory**: 8 GB RAM, ~65% used by four backend stacks plus six Node apps; little headroom.

## 4. Follow-up read-only checks (Phase A completion)

Run `bash /tmp/qr_audit2.sh > /tmp/qr_audit2.txt 2>&1` and share the file:

```bash
#!/usr/bin/env bash
s(){ echo; echo "===== $* ====="; }
s ENV_NAMES_ONLY
sudo find /opt/QR_Projects /opt/hbl_QRASSETS /opt/hbl_QRASSETS_PRD -maxdepth 4 -name ".env*" -not -path "*/node_modules/*" | while read -r f; do
  echo "$f  $(sudo stat -c "%U:%G %a" "$f")"
  sudo awk -F= '/^[A-Za-z_][A-Za-z0-9_]*=/{printf "%s ", $1} END{print ""}' "$f"
done
s NGINX_OTHER; sudo grep -rnE "listen|include|proxy_pass" /etc/nginx/nginx.conf; sudo nginx -T 2>/dev/null | grep -nE "^# configuration file|listen|server_name|proxy_pass|ssl_certificate"
s NGINX_PRD; sudo cat /etc/nginx/sites-available/qr_assets_prd.conf
s STORAGE_PRD; docker logs --tail 40 qr_p_storage 2>&1
s MIGRATE_PRD; docker logs --tail 20 qr_p_migrate 2>&1
s STUDIO; docker inspect -f "{{.Name}} {{json .State.Health.Log}}" qr_q_studio qr_p_studio | cut -c1-600
s PM2_STARTUP; ls -la /etc/systemd/system | grep -i pm2
s LEGACY; ls -la /opt/hbl_QRASSETS /opt/hbl_QRASSETS_PRD; sudo lsof +D /opt/hbl_QRASSETS 2>/dev/null | head; sudo lsof +D /opt/hbl_QRASSETS_PRD 2>/dev/null | head
s SIZES; sudo du -sh /opt/QR_Projects/*/frontend/.output* /opt/QR_Projects/*/frontend/*.tar.gz /opt/QR_Projects/Quality/.output_old_* 2>/dev/null
sudo du -sh /var/lib/docker/volumes/qr-* 2>/dev/null
s TLS; sudo ls -la /etc/letsencrypt/live /etc/nginx/ssl /etc/ssl/certs 2>&1 | head -20
s LOGS; ls -la ~/.pm2/logs | grep -iE "qr|mis"; sudo ls -la /var/log/nginx | head -30
s BACKUPS; sudo find / -xdev -maxdepth 3 -type d -iname "*backup*" 2>/dev/null; crontab -l 2>&1; sudo ls -la /etc/cron.d /etc/cron.daily
s GIT; for d in /opt/QR_Projects/*/*; do [ -d "$d/.git" ] && echo "$d is a git repo"; done; echo done
```

## 5. What comes next (after the follow-up)

- Phase C: target layout, Nginx names (`qr_quality.conf`, `qr_production.conf`), PM2 names (`QR_QTY_APP`, `QR_QTY_MIDDLEWARE`, `QR_PRD_APP`, `QR_PRD_MIDDLEWARE`) with one ecosystem file per environment, backup layout under `/opt/backups/QR_Assets/{Quality,Production}/…` plus off-server copy, runbooks, health-check script, handover document.
- Phase D: exact step-by-step commands with expected output and rollback. Suggested order by risk: backups first, then PM2 startup on reboot, then Production storage and middleware, then lock down Studio/Kong, then naming and cleanup.
- Phase E: your approval before any change. Phase F: one change at a time.

Same rules as before: no restart-all, no `down -v`, no deletes, no Nginx overwrite, no MIS changes, no secrets shown, no migrations.
