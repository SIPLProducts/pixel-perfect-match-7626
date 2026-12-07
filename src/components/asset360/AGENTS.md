
- Asset Master plant filter groups by plant code with a shared code→name lookup (plantNamesByCode/resolvedPlant), so code-only legacy rows never duplicate an entry.
- Asset Master table, filters and Excel download all come from assetRegisterColumns (src/lib/asset-register-columns.ts), matching the client's register Excel; the full SAP response stays in sap_fields. Hidden columns persist per user in profiles.preferences.asset_hidden_columns by heading.
