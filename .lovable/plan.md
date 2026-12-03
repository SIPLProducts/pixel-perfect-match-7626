# Asset Master filters: build choices from the asset list

## Goal
The Asset Type, Category, Location and Plant filters on the Asset Master screen list only the values that appear in the workspace's assets.

## Current state (checked in code)
- Plant: already built from the asset list.
- Category: built from the Categories setup list, so it shows categories that no asset uses.
- Location: built from the Locations setup list, so it shows locations that no asset uses.
- Asset Type: there is no filter for it yet.

## Changes
1. Category: list the distinct categories assigned to assets, sorted A–Z.
2. Location: list the distinct locations assigned to assets, sorted A–Z.
3. Asset Type: add a new multi-select filter (with the same search and Select All / Deselect All controls) that lists the distinct asset type values from the assets.
4. Plant: no change; it keeps showing plant code and name.
5. Status: no change (Active / Inactive).
6. Blank values are left out of every list. Reset also clears Asset Type.
7. Filters still combine as before: choices inside one filter match any, and different filters must all match.

## Technical details
- File: src/components/asset360/workspace.tsx (Assets component). Derive options with useMemo from data.assets: `asset_categories.name` (or the category match key already used by categoryMatches), `locations.name`, `asset_type`.
- New state `assetType: string[]`, filter `assetType.includes(asset.asset_type ?? "")`, added to hasFilters/reset; filter row grid grows to 5 columns on large screens.
- Display only; no data, database or SAP changes.

## Note
Many SAP assets currently have no asset type saved, so the Asset Type list may be short or empty until those values are filled.
