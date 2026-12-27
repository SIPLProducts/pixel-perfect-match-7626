# Quality and Production: visible dist folder

## Build on your machine

Use the correct environment settings for each server before building. Never copy Quality credentials into Production or put private keys in VITE_* variables.

```sh
npm run build:server
```

This command works on Linux and Windows PowerShell. `npm run build:dist` and `npm run build:static` are aliases for the same **Node server build**, not an nginx-only static website. The normal hosted `build` and development commands remain unchanged.

Upload the complete `dist` directory, containing `public/` and `server/index.mjs`.

## One-time PM2 switch

First confirm actual process names, ports, working directories and interpreter flags on your server:

```sh
pm2 list
pm2 describe QR_QTY
pm2 describe QR_PRD
```

These names are from the earlier setup; use the actual current names if different. Do not delete a working process or clear its environment to change the entry point. Back up the existing PM2 ecosystem configuration and change only its `script` to the appropriate path:

- Quality: `/opt/QR_Projects/Quality/frontend/dist/server/index.mjs`
- Production: `/opt/QR_Projects/Production/frontend/dist/server/index.mjs`

Keep the current name, cwd, PORT, environment variables, instance count and interpreter arguments. Restart that process through the existing ecosystem file, then run `pm2 save` after successful verification. If there is no ecosystem file, create one from the verified process settings before switching; do not guess its credentials or flags. Do not add `NODE_TLS_REJECT_UNAUTHORIZED=0`: it disables TLS certificate verification.

The earlier nginx configs proxy Quality to port 3005 and Production to port 3015. Confirm these against the running processes. Keep nginx proxying to those processes; do not change it to `root .../dist` and SPA `try_files`.

## Future deployment with WinSCP

Do Quality first and verify it before Production. Upload the new directory as `dist-new` before stopping the process. Confirm `dist-new/server/index.mjs` and `dist-new/public` exist. In a brief maintenance window, stop the relevant process, rename the current `dist` to a unique dated backup and rename `dist-new` to `dist`. Keep `.env`, `package.json`, `websocket-shim.cjs`, and the old `.output` untouched.

Quality, after the one-time PM2 switch:

```sh
cd /opt/QR_Projects/Quality/frontend
test -f dist-new/server/index.mjs && test -d dist-new/public || exit 1
pm2 stop QR_QTY || exit 1
if [ -d dist ]; then mv dist "dist_$(date +%Y%m%d_%H%M%S)" || exit 1; fi
mv dist-new dist || exit 1
pm2 restart QR_QTY
pm2 logs QR_QTY --lines 30 --nostream
```

Production, after the one-time PM2 switch:

```sh
cd /opt/QR_Projects/Production/frontend
test -f dist-new/server/index.mjs && test -d dist-new/public || exit 1
pm2 stop QR_PRD || exit 1
if [ -d dist ]; then mv dist "dist_$(date +%Y%m%d_%H%M%S)" || exit 1; fi
mv dist-new dist || exit 1
pm2 restart QR_PRD
pm2 logs QR_PRD --lines 30 --nostream
```

Verify sign-in, Assets, CWIP and SAP settings through each environment's browser URL. Database migrations are separate: apply missing migrations in order before deploying a version that requires them. This folder change itself needs no migration or middleware change.

## Rollback

Stop the affected process, rename the failed `dist` aside, restore your selected dated backup to `dist`, and restart the same process. App-folder rollback does not undo database migrations. Keep the legacy `.output` until the first dist deployment has been verified.