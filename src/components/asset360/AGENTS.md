
- Asset Master plant filter groups by plant code with a shared code→name lookup (plantNamesByCode/resolvedPlant), so code-only legacy rows never duplicate an entry.
- Asset Master hidden columns persist per user in profiles.preferences.asset_hidden_columns (merged, never overwriting other preference keys) and are hidden via nth-child CSS from the shared assetColumns list.
