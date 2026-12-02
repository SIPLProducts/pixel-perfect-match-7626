# Remove "All company codes" and "All ages" filters from the Assets screen

## What changes
On the Assets screen filter row, remove two dropdowns:
- **All company codes**
- **All ages** (installation age)

The remaining filters (source, parent category, category, location, plant, status), search, Reset and QR labels stay as they are. The filter row will re-flow to fill the space.

## Technical details
- File: `src/components/asset360/workspace.tsx` (asset register panel).
- Delete the two `<AssetFilter companyCode…>` and `<Select value={age}…>` elements.
- Remove the `companyCode` / `age` state, their filtering conditions, the `companyCodes` options list, and their references in `hasFilters` / `reset`.
- Adjust the grid from `xl:grid-cols-8` to `xl:grid-cols-6`.
- Search still matches company code text; no data, database or export changes.
