
- Asset Master plant filter groups by plant code with a shared code→name lookup (plantNamesByCode/resolvedPlant), so code-only legacy rows never duplicate an entry.
- Asset Master table, filters and Excel download all come from assetRegisterColumns (src/lib/asset-register-columns.ts), matching the client's register Excel; the full SAP response stays in sap_fields. Export downloads only the rows matching the current search/filters and the columns visible in the table (Asset ID first, Status last), with the branded header from registerExportHeadings. Hidden columns persist per user in profiles.preferences.asset_hidden_columns by heading.
- The asset details panel shows assetRegisterColumns first (same values as the table), then non-empty extras with duplicate values removed; never re-add raw SAP or ERP section lists that repeat them.
- Frozen (sticky) table cells must use fully opaque backgrounds; the theme's card colour is translucent and lets scrolled columns show through.
- Dashboard class tiles group assets by Asset Class Name family (first four code characters) via report-builders helpers, so new SAP sub-codes need no code changes.
