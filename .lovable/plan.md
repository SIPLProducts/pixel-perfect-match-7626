# Keep CWIP selection fixed while scrolling

## Change
Keep the CWIP register’s checkbox column fixed at the left when scrolling horizontally. Keep Asset ID fixed immediately beside it, so both remain visible without overlapping.

Apply the same presentation to the CWIP table opened from dashboard tiles, which uses the shared table.

## Preserve
Keep selection, Select all, record details, QR labels, filters, downloads, column choices and access rules unchanged. Do not change other screens or record data.

## Technical details
The CWIP checkbox cells currently scroll normally, while Asset ID is fixed at `left: 0`. Give the checkbox header and body cells a consistent fixed width and sticky left position. Offset Asset ID by that width. Use opaque backgrounds and appropriate stacking so scrolling cells cannot show through or cover either fixed column.

No migration is required.

## Verification
- Scroll the CWIP register horizontally and verify that both checkboxes and Asset ID stay visible and do not overlap.
- Check individual selection and Select all after scrolling.
- Repeat in the CWIP dashboard tile-detail table.
- Check the current 949 × 495 view, desktop and phone layouts, including dark mode.
