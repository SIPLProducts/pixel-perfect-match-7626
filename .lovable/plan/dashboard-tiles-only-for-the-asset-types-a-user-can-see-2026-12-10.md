# Dashboard tiles only for the asset types a user can see

- Each user sees only the class tiles for asset types they have access to; the others are hidden.
- "All assets" always stays.
- Since every user already only receives assets in their access (plants, profit centres, asset classes), a tile is shown when that user has at least one asset in it. Example: a user limited to Computers (IN5000) sees "All assets" and "Computers" only.
- Side effect: for Admins with full access, a tile with no assets at all (like an empty "Factory Equimt") is hidden too.
- Tiles keep their order and the 5-per-row layout; downloads list only the shown tiles.

## Technical details
- In `value-insights.tsx`, filter `classTileSummary` results to `count > 0` (keep the All assets tile) before rendering and before adding them to export sections.
- Compute visibility from the unfiltered-by-tile asset list so clicking a tile doesn't hide the others.
