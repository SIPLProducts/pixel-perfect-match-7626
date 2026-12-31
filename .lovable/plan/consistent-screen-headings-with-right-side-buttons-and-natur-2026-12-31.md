# Consistent screen headings with right-side buttons and naturally wrapping tiles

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

### 2. Fill each tile row, then wrap

- Put as many readable tiles as fit across the available first row. Extra tiles continue
  onto the second row, then further rows if necessary.
- Do not split the total in half or force exactly two rows. The number per row depends
  on available screen width, including whether the sidebar is expanded.
- Keep All assets first in the same grid, not in a separate row. Apply the same wrapping
  behavior to CWIP Dashboard with All CWIP first.
- Two or three tiles stay together when they fit; a single selected tile stays compact.
- Preserve clear labels, counts and amounts instead of shrinking tiles until text clips.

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
- Remove the total-count-based `--tile-columns` calculations from both dashboards.
- Use a shared CSS grid with auto-fill and a readable minimum tile width, starting at
  150px and checking longer labels and large counts. Let available container width determine
  the number of columns. Keep compact single-tile treatment and prevent mobile overflow.
- Preserve tile ordering, selection handlers, counts and amounts. No new data logic or
  tile-count helper is needed for this presentation-only change.
- No database change, no migration, no permission change. End book val >= 1.00, access
  rules, filters, exports and the stepped login are untouched.

## Verification

- Browser check at the current 949 x 495 preview size and at 1280 x 800: one "Asset Dashboard"
  name, no "Operations center", no description line, download buttons on the right, and a
  15-tile fixture filling each available row before wrapping with no clipped text.
- Check 1, 2, 3, 14 and 15 tiles at desktop and mobile sizes, with the sidebar expanded
  and collapsed. Confirm that tiles share a row whenever they fit rather than splitting
  by total count.
- Re-run the existing dashboard and CWIP test files, then rebuild the complete `dist`.
- Check every workspace screen for a single page title, right-aligned main actions,
  unchanged action permissions and behavior, and no clipped controls on mobile.

## Deployment

Quality and Production need the new complete `dist` uploaded and the app restarted. No SQL is
required for this change.
