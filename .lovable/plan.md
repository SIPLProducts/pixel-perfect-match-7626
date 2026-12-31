# Compact charts and SAP-style workspace density

## Goal
Focus only on screen fit and visibility: show more information in the available screen area while retaining readable labels, counts and amounts. This is a presentation adjustment, not a feature or data change.

## Confirmed current presentation
- CWIP ageing occupies its own row; Year-wise additions and Month-wise additions occupy a separate two-card row.
- The shared year chart uses similar blue/violet gradients with a 64px maximum bar width. The monthly chart uses a mostly cyan/blue/violet palette with a 44px maximum bar width.
- Workspace table data is currently 12px with 6px × 8px cell spacing, page headings are 22px, and chart/card headings are 14px.

## Changes

### 1. One CWIP chart row
- Place CWIP ageing, Year-wise additions and Month-wise additions together in one three-card row on desktop/laptop screens, including the current 949px-wide preview.
- Use compact headings and descriptions, equal-height cards and a roughly 180px chart plot height.
- Retain the monthly year selector, counts, End book val amounts, ageing bands and year breakdown tooltips.
- Stack cards on phones rather than shrinking them until labels become unreadable.
- Apply the same arrangement to CWIP selected-tile detail screens.
- Keep the Asset Dashboard year/month pair side by side.

### 2. Distinct, slimmer bars on both dashboards
- Use clearly different radiant color families: green, red, orange, blue, violet, cyan and additional distinct hues where required.
- Give every displayed year-group bar a distinct color; use separate month colors rather than near-identical blue/violet shades.
- Reuse the same year-group and month color assignments across Assets and CWIP, and keep matching legend markers.
- Reduce vertical bars to a maximum of 20px, retaining proportional heights, count labels, zero-value months and tooltip values.
- Use modest rounded corners appropriate to the slimmer bars.
- Keep text and count labels in high-contrast foreground colors; bar colors represent groups, not success/failure status.

### 3. Tighter workspace typography
Use one consistent compact scale throughout workspace screens:

| Item | Target |
| --- | --- |
| Screen name | 18px |
| Card heading | 12px |
| Table headings and data | 11px |
| Filter labels and values, buttons | 11px |
| Tile labels and amounts | 11px |
| Tile counts and summary figures | 14–16px |
| Chart ticks, count labels and supporting text | 10–11px |

- Reduce table cell spacing to approximately 4px vertically and 6px horizontally, and card spacing to 8–10px.
- Reduce excess spacing in summary cards, toolbars and chart cards; keep screen names on the left and existing main actions on the right.
- Keep filters in one desktop row and tiles naturally wrapping according to available width.
- Keep the complete register columns available through table scrolling and column selection; do not hide records or force long screens into a fixed-height area.
- Prioritize fitting the main heading, filters, tiles and chart row comfortably in the available width with less wasted vertical space. Do not scale down the entire page or force all register rows onto one screen. Long tables remain scrollable.
- Retain usable controls and readable text on phones. Do not shrink checkbox or action targets solely to fit more data.
- Exclude the public login page and fixed-size QR sticker layouts from these workspace-only changes.

## Preserve
- No changes to calculations, filters, selected-tile behavior, access permissions, SAP sync or saved records.
- Keep End book val ≥ 1.00 visibility and complete-row Excel exports.
- PDF continues to contain tiles/cards only, using the updated chart presentation without filters or tables.
- No new database migration is required for these presentation changes.

## Technical details
- Update the CWIP card grouping in `src/components/asset360/cwip/cwip-screen.tsx`.
- Share semantic chart palette tokens defined in `src/styles.css`; replace the year/month chart-local color arrays with consistent palette references.
- Adjust the shared year/month chart widths, plot heights, ticks and matching legend swatches in the dashboard chart renderers.
- Refine the existing workspace-only density rules in `src/styles.css`; review screen-specific sizes that override them.
- Keep chart palette changes separate from the app's existing blue-to-violet navigation and button theme.

## Verification
- Check CWIP overview and tile details at 949×495 and 1280×1800: all three chart cards share one row without page-width overflow.
- Check Assets overview/details for narrower, distinctly colored year/month bars and intact values/tooltips.
- Check workspace screens for the compact text scale, tighter tables, single-row filters, aligned heading actions and unchanged record actions.
- Check light/dark contrast, phone stacking and uncropped count labels.
- Exercise Asset/CWIP Excel and PDF downloads after the layout change; run relevant existing tests and check the latest build result.
- Prepare the complete updated dist for Quality/Production. Deployment on the user's servers remains a separate owner step.
