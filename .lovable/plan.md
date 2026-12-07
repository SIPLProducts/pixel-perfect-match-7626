# QR Assets Server Standardization – Phase A (Read-Only Audit)

I cannot connect to 10.10.4.165 from here, so Phase A is run by you with one read-only audit script. You paste the output back; I then produce the inventory, current-state diagram and problem list (Phase B). Nothing on the server is changed, restarted or deleted.

## What is already known (from earlier sessions, to be re-verified)

```text
Nginx :8085 (/etc/nginx/conf.d/qr-quality.conf)            -> 127.0.0.1:3005 QR_QTY_APP (PM2 id 4)
                                                             -> 127.0.0.1:3012 "QR Assets_Quality" (PM2 id 2, SAP middleware)
Nginx :9001 (/etc/nginx/sites-available/qr_assets_prd.conf) -> 127.0.0.1:3015 QR_PRD_APP (PM2 id 5)
"QR Assets_Production" (PM2 id 3, SAP middleware) – errored: PROXY_SECRET not set
Quality backend:    Kong 8002, Studio 8083, DB 127.0.0.1:5434, containers qr_q_*
Production backend: Kong 9002, Studio 9083, DB 127.0.0.1:5435, containers qr_p_*
```

Inconsistencies already visible:
- Quality Nginx lives in conf.d/, Production in sites-available/ + sites-enabled/ (two conventions).
- Middleware PM2 names ("QR Assets_Quality") look like app names and contain spaces.
- Backend folder is named `backend` on earlier records but `supabase` in your document – to verify.
- Quality middleware runs with SAP_INSECURE_TLS=1 (TLS checks off).
- Production middleware is down; Production SAP Proxy mode will fail until fixed.
- Pasted .env secrets earlier in chat should be treated as exposed and rotated.
- No backup location or tested restore exists.

## Phase A audit script (read-only)

Save as `/tmp/qr_audit.sh`, run `bash /tmp/qr_audit.sh > /tmp/qr_audit.txt 2>&1`, then share the file. It only lists, reads and prints; `.env` files show variable NAMES only, never values. It does not touch MIS beyond listing it in PM2/port output.

```bash
#!/usr/bin/env bash
set -u
s(){ echo; echo "===== $* ====="; }
s HOST; hostnamectl 2>/dev/null | head -5; uptime; df -h /opt /var 2>/dev/null; free -h
s DIRS; for e in Quality Production; do sudo find /opt/QR_Projects/$e -maxdepth 2 -not -path '*/node_modules*' | sort; done
ls -la /opt | grep -i -E 'qr|hbl|backup'
s ENTRYPOINTS; for e in Quality Production; do ls -la /opt/QR_Projects/$e/frontend/.output/server/index.mjs /opt/QR_Projects/$e/middleware/server.js 2>&1; done
s PM2; pm2 ls
for id in $(pm2 jlist | python3 -c 'import sys,json;[print(p["pm_id"]) for p in json.load(sys.stdin)]'); do
  pm2 describe $id | grep -E 'name|status|script path|exec cwd|node args|interpreter|out log|error log|restarts' ; echo ---; done
pm2 jlist | python3 -c 'import sys,json
for p in json.load(sys.stdin):
  env=p["pm2_env"]; keys=sorted(k for k in env.get("env",{}) if k.isupper())
  print(p["name"],"PORT=",env.get("env",{}).get("PORT"),"ENV KEYS:",",".join(keys))'
systemctl list-units 'pm2*' --no-pager; ls -la ~/.pm2/dump.pm2; find / -maxdepth 4 -name 'ecosystem*.config.*' -not -path '*/node_modules/*' 2>/dev/null
s PORTS; sudo ss -lntp | sort -k4
s NGINX; sudo nginx -t 2>&1; ls -la /etc/nginx/sites-available /etc/nginx/sites-enabled /etc/nginx/conf.d
sudo grep -rnE 'listen|server_name|proxy_pass|upgrade|client_max_body_size|proxy_.*timeout|ssl_' /etc/nginx/sites-enabled /etc/nginx/conf.d
s DOCKER; docker ps -a --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
docker volume ls; docker network ls
for d in Quality Production; do sudo find /opt/QR_Projects/$d -maxdepth 3 -name 'docker-compose*.yml' -not -path '*/node_modules/*'; done
for c in $(docker ps -a --format '{{.Names}}' | grep -E '^qr_'); do echo "$c: $(docker inspect -f '{{range .Mounts}}{{.Source}}->{{.Destination}} {{end}}' $c)"; done
s ENV_FILES_NAMES_ONLY
sudo find /opt/QR_Projects -maxdepth 4 -name '.env*' -not -path '*/node_modules/*' | while read f; do
  echo "$f ($(stat -c '%U:%G %a' "$f"))"; sudo grep -oE '^[A-Za-z_][A-Za-z0-9_]*=' "$f" | tr -d '=' | tr '\n' ' '; echo; done
s TLS; sudo ls -la /etc/letsencrypt/live /etc/ssl/private 2>&1 | head -20
s LOGS; ls -la ~/.pm2/logs | grep -i qr; sudo ls -la /var/log/nginx | head -30
s BACKUPS; sudo find / -maxdepth 3 -type d -iname '*backup*' 2>/dev/null; crontab -l 2>&1; sudo ls /etc/cron.d
s GIT; for d in /opt/QR_Projects/*/*; do [ -d $d/.git ] && (cd $d && echo "$d: $(git rev-parse --short HEAD 2>/dev/null) $(git status --porcelain | wc -l) changes"); done
```

## After you share the output

- Phase B: verified inventory table (dirs, PM2, ports, Nginx, containers, volumes, env names), current-state diagram, problem list ranked by risk.
- Phase C: proposed structure, Nginx names (`qr_quality.conf` / `qr_production.conf` in sites-available, symlinked), PM2 names (`QR_QTY_APP`, `QR_QTY_MIDDLEWARE`, `QR_PRD_APP`, `QR_PRD_MIDDLEWARE`) with one ecosystem file per environment, backup layout under `/opt/backups/QR_Assets/{Quality,Production}/{database,storage,application,configuration}` plus an off-server copy, encrypted env backups, daily pg_dump with retention, deployment and migration runbooks, read-only health-check script, developer handover document.
- Phase D: step-by-step migration commands with expected output, risk and rollback for each step.
- Phase E: wait for your approval. Phase F: one change at a time, verified.

## Rules held throughout

No PM2 restart-all, no Docker restart-all or `down -v`, no deleting directories or backups, no Nginx overwrite without approval, no MIS changes, no mixing Quality/Production, no secrets printed, no database migrations during cleanup.
