# Fix SAP sync "fetch failed" and show assets faster

## 1. Why "Sync all assets now" fails (502 Bad Gateway)
The middleware's own request to SAP breaks with `TypeError fetch failed`. Your `.env` is fine (timeout 600s is applied, as the log shows). The middleware's built-in web client has its own hidden limit: it gives up if SAP sends no reply within 5 minutes, separate from TIMEOUT_MS. SAP takes about 4 minutes, sometimes longer, so it can hit that limit. The same message also appears when SAP refuses or drops the connection. Right now the log doesn't say which one happened.

Fix in the middleware:
- Make the hidden 5-minute reply and download limits follow TIMEOUT_MS, so 600000 really means 10 minutes.
- Log the real reason under "fetch failed", for example "reply timeout", "connection refused" or "connection reset", plus how long it waited.
- Send that reason back to the app, so the message on screen says what went wrong instead of only "502 Bad Gateway".
- You don't need to change `.env`. Restart the middleware after updating.

## 2. Sidebar shows "Assets 0"
- The badge shows the count right away from the first loaded page (the database's total count), so it never shows 0 while loading.
- Transfers and Service requests keep their real counts.

## 3. Sync status stuck on "running" or spinning
- A sync with no progress for 15 minutes is marked "Interrupted" and stops spinning. The next sync can then start normally.

## 4. Why all assets don't appear instantly, and the fix
You have about 17,700 assets with many SAP fields, which is several MB of data. Downloading it all takes time, so the first 100 rows appear first. Reports and exports wait for the complete list so their numbers stay correct.
Improvements:
- Show all assets at once from the device copy saved on the last visit, then quietly refresh it in the background instead of starting over.
- Keep the saved copy for longer (12 hours instead of 5 minutes). Live updates and Sync SAP still refresh it.
- Load the rest of the list in fewer, larger pages.
- Show the correct total ("Loading 2,300 of 17,700…") while it loads.

## Technical details
- `middleware/server.js`: `fetch(target, { dispatcher: new Agent({ headersTimeout: limit, bodyTimeout: limit, connectTimeout: 30000 }) })` from `undici` (built into Node 18+, or added as a dependency). Log `err.cause?.code/message` and the elapsed time. Respond with 502 `{ error, cause }`, and `sap-api.server.ts` puts the cause in the error text.
- Badge: `getWorkspaceAssetPage` returns `count: "exact"` on page 0, and the sidebar uses `full?.length ?? preview.total`.
- Stale runs: the sync-status read (and the start of a sync) marks `status='running' AND updated_at < now()-15min` as `interrupted`. Adds a migration if the status check needs a new value.
- `asset-device-cache.ts`: TTL raised to 12h. The cached complete collection is used as the query's `initialData`/placeholder, followed by a background refetch. Page size goes from 1000 to 2000, still at most 6 parallel requests.
