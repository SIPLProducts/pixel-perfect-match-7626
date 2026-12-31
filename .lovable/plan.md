# One dashboard heading with buttons on the right, and balanced tile rows

## What changes

### 1. One screen name, buttons on its right

On the Asset Dashboard (and CWIP Dashboard) the name currently appears twice: once in the
shared page header with the "Operations center" label above it and "Your asset operations at a
glance." below it, and again in the dashboard's own row next to the download buttons.

- Remove the "Operations center" label.
- Remove the "Your asset operations at a glance." description line.
- Remove the repeated "Asset Dashboard" name from the shared header on the two dashboard
  screens, so the dashboard's own row carries the single name with **Download Excel** and
  **Download PDF** on the right of the same row.
- Opening a tile keeps that same row: "Asset Dashboard - <tile>" with **Back to Dashboard** on
  the left and the two download buttons on the right.
- Other screens (Assets, Transfers, Categories, ...) keep their single name, now without the
  label above and the description below.

### 2. Tile rows split by total tile count

Tiles are arranged so the first row holds half (rounded up) and the second row holds the rest:

```text
15 tiles ->  8 in row 1, 7 in row 2
14 tiles ->  7 in row 1, 7 in row 2
 3 tiles ->  2 in row 1, 1 in row 2
 2 tiles ->  2 in one row   (never one tile alone in its own row)
 1 tile  ->  single tile
```

This applies to the Asset Dashboard class tiles and the CWIP Dashboard tiles, in the normal
view and in the selected-tile view.

## Technical details

- `src/components/asset360/workspace.tsx`: drop the "Operations center" paragraph and the
  description paragraph from the shared heading; skip the whole shared heading block on the
  `dashboard` and `cwip-dashboard` screens while no asset edit or import is open, since those
  screens render their own name-and-buttons row.
- `src/components/asset360/dashboard/dashboard.tsx` and
  `src/components/asset360/cwip/cwip-screen.tsx`: keep the existing name + Back + download
  button row, and raise its heading to the same size as the shared page heading.
- New `src/lib/dashboard-tiles.ts` with one rule, `tileColumns(count)`:
  `count <= 1 ? 1 : Math.max(2, Math.ceil(count / 2))`. Both dashboards set
  `--tile-columns` from it instead of computing it inline.
- `src/styles.css`: the existing `.dashboard-tiles` grid already repeats
  `var(--tile-columns)` columns from 768px up, so no grid change is needed; the 768-1199px
  rule that puts the label on its own line inside a tile stays.
- No database change, no migration, no permission change. End book val >= 1.00, access
  rules, filters, exports and the stepped login are untouched.

## Verification

- New `src/lib/dashboard-tiles.test.ts` asserting 1 -> 1, 2 -> 2, 3 -> 2, 14 -> 7, 15 -> 8.
- Browser check at the current 949 x 495 preview size and at 1280 x 800: one "Asset Dashboard"
  name, no "Operations center", no description line, download buttons on the right, and a
  15-tile fixture rendering exactly 8 tiles in row 1 and 7 in row 2 with no clipped text.
- Re-run the existing dashboard and CWIP test files, then rebuild the complete `dist`.

## Deployment

Quality and Production need the new complete `dist` uploaded and the app restarted. No SQL is
required for this change.
