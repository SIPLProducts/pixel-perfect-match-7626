# Consistent screen headings with right-side buttons and balanced tile rows

## What changes

### 1. One screen name, buttons on its right

The Asset Dashboard name currently appears twice: in the shared page header with
"Operations center" above and "Your asset operations at a glance." below, and again
next to the download buttons. CWIP Dashboard also has a shared heading and its own
name-and-download row.

- Remove the "Operations center" label.
- Remove the "Your asset operations at a glance." description line.
- Remove the repeated "Asset Dashboard" name from the shared header on the two dashboard
  screens, so the dashboard's own row carries the single name with **Download Excel** and
  **Download PDF** on the right of the same row.
- Opening a tile keeps that same row: "Asset Dashboard - <tile>" with **Back to Dashboard** on
  the left and the two download buttons on the right.
- Apply the same presentation across all workspace screens: one screen name on the left
  and that screen's existing main action buttons on the right of the same heading row.
- Cover Assets, CWIP, Transfers, Service requests, Categories, Locations, Employees,
  Reports, Audit trail, Users & Access, Settings and SAP API Settings as well as both dashboards.
- Move existing screen-level Add/Create, Sync, Upload and Download actions into that row
  where available; preserve their current behavior and permissions. Do not invent buttons
  for screens without actions or move per-record actions, pagination, filter Reset controls,
  report-card downloads or dialog actions into the page heading.
- Remove duplicate page titles and introductory shared-header text. Keep useful section
  headings, record counts and form guidance.
- Keep the heading and buttons aligned on desktop/laptop screens; allow buttons to wrap
  neatly on phones rather than clipping them.

### 2. Tile rows split by total tile count

Tiles are arranged so the first row holds half (rounded up) and the second row holds the rest:

```text
15 tiles ->  8 in row 1, 7 in row 2
14 tiles ->  7 in row 1, 7 in row 2
 3 tiles ->  2 in row 1, 1 in row 2
 2 tiles ->  1 in row 1, 1 in row 2
 1 tile  ->  single tile
```

Count the All assets tile as part of the total and keep it first, not in a separate row.
Use ceil(total / 2) tiles in row 1 and the remaining tiles in row 2. Apply this desktop/laptop
rule to both dashboards. A selected-tile view remains a single tile; phones can use more
rows to keep text readable.

## Technical details

- `src/components/asset360/workspace.tsx`: drop the "Operations center" paragraph and the
  description paragraph from the shared heading; skip the whole shared heading block on the
  `dashboard` and `cwip-dashboard` screens while no asset edit or import is open, since those
  screens render their own name-and-buttons row.
- `src/components/asset360/dashboard/dashboard.tsx` and
  `src/components/asset360/cwip/cwip-screen.tsx`: keep the existing name + Back + download
  button row, and raise its heading to the same size as the shared page heading.
- Introduce a shared workspace page-heading presentation with a screen-owned action area,
  so each screen supplies its existing actions without duplicating its title. Preserve the
  existing state and handlers in the screen that owns each action.
- Update other workspace screens to use this presentation, keeping section-level toolbars
  and contextual actions where they belong.
- New `src/lib/dashboard-tiles.ts` with one rule, `tileColumns(count)`:
  `Math.max(1, Math.ceil(count / 2))`. Both dashboards set
  `--tile-columns` from it instead of computing it inline.
- `src/styles.css`: the existing `.dashboard-tiles` grid already repeats
  `var(--tile-columns)` columns from 768px up, so no grid change is needed; the 768-1199px
  rule that puts the label on its own line inside a tile stays.
- No database change, no migration, no permission change. End book val >= 1.00, access
  rules, filters, exports and the stepped login are untouched.

## Verification

- New `src/lib/dashboard-tiles.test.ts` asserting 1 -> 1, 2 -> 1, 3 -> 2, 14 -> 7, 15 -> 8.
- Browser check at the current 949 x 495 preview size and at 1280 x 800: one "Asset Dashboard"
  name, no "Operations center", no description line, download buttons on the right, and a
  15-tile fixture rendering exactly 8 tiles in row 1 and 7 in row 2 with no clipped text.
- Re-run the existing dashboard and CWIP test files, then rebuild the complete `dist`.
- Check every workspace screen for a single page title, right-aligned main actions,
  unchanged action permissions and behavior, and no clipped controls on mobile.

## Deployment

Quality and Production need the new complete `dist` uploaded and the app restarted. No SQL is
required for this change.
