# Dashboard tile details: Quality and Production

This update changes Asset Dashboard and CWIP Dashboard. Clicking a tile opens its selected summary tile, related cards/charts and matching table, with Back, Download Excel and Download PDF. Excel contains all matching table records; PDF contains tiles/cards/charts only, with no filter panel or record table.

No SQL migration is required. The existing minimum End book val of 1.00 and account restrictions remain unchanged.

Build the complete Node deployment folder with the correct environment configuration:

```sh
npm run build:static
```

Confirm `dist/server/index.mjs` and `dist/public/` exist. Follow `dist-deployment.md`: upload the full folder as `dist-new`, keep `.env` and the existing process settings untouched, back up the old dist with a unique date, swap folders, and restart the verified app process. Do Quality first, then Production. Keep nginx proxying to the app server.

After deployment, hard refresh and check both dashboards:
1. Select a class tile: only its tile, related cards and matching table appear on the second screen.
2. Back restores the previous dashboard filters.
3. Excel downloads the table columns and every matching record, including subsequent pages.
4. PDF downloads the matching tile and cards/charts, without filters or the record table.
5. Repeat with a table search and verify both downloads describe the same matching records.

Private-network server deployment cannot be verified from the hosted preview.
