# Dashboard filters: Asset type, Plant, Location, Status only

## What changes
The Dashboard filter bar keeps only four filters, in this order:
1. **Asset type** (new) — e.g. Freeholdland, Testing Equipment; same values as the Asset Master "Asset Type" filter.
2. **Plant** — plant code with name (e.g. 1100 - HBL NCPP-SHPT), one entry per plant.
3. **Location** — the SAP location shown in the Asset Master table, so SAP assets can be filtered too (today this list uses manual locations, which SAP assets don't have).
4. **Status** — Active / Inactive.

## Removed
Category, Installation age, and the two "Added from / to" date boxes.

## Kept as is
Reset button, Export (CSV / Excel / PDF) with the chosen filters listed in the file, all cards and charts — they follow the four filters.

## Technical details
- `dashboard/dashboard.tsx`: drop category/age/from/to state and selects; add asset type state using `assetRegisterType`; plant via `assetRegisterPlant`/`plantNamesByCode`; location via `registerRawValue` on the "Location" register column; grid becomes `sm:grid-cols-2 lg:grid-cols-4`.
- Update `hasFilters` and the export `filters` text to the four filters. No data or backend changes.

# Asset Master: separate filter card and table card

## What changes
- **Filters card** (top): search box, the column filters (Plant, Asset Type, status, etc.), Columns, Export and Sync SAP buttons, in their own rounded glass card.
- **Table card** (below, with a gap): the asset table, "Loading remaining assets…" note and pagination in a second card.
- Same filters, same behaviour; only the layout is split.

## Technical details
- `asset-register-table.tsx`: wrap the toolbar/filter block and the table+pagination block in two sibling `glass-panel` sections with `space-y-4`. No logic changes.
