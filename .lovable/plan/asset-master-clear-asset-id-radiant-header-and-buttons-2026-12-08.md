# Asset Master: clear Asset ID, radiant header and buttons

## Asset ID
- Today the Asset ID is small blue mono text on a blue-tinted row background, and on hover it sits on the accent blue, so it blends in.
- New: Asset ID shown as a clear pill — dark-blue bold text on a light blue/violet tinted chip with a thin border, slightly larger, and it keeps full contrast on hover and on striped rows.

## Table header
- The whole header row uses the blue-to-violet radiant gradient, including the checkbox and Asset ID columns (today those two are flat blue, so the header looks split).
- White bold heading text, a slightly taller row and a soft bottom shadow so it stands out while scrolling.

## Buttons (Asset Master filters card and Sync SAP)
- **Sync SAP, Export, QR labels:** full blue-to-violet gradient buttons with white text and a soft glow.
- **Columns, Reset:** outlined gradient look — white fill, gradient border and blue-violet text, turning fully gradient on hover.
- Disabled buttons keep the same shape, just faded.
- Same buttons and actions; only the look changes.

## Technical details
- `asset-register-table.tsx`: sticky header cells use `bg-brand-gradient`/transparent instead of `bg-primary`; Asset ID cell becomes a chip (`bg-primary/10 ring-1 ring-primary/20 text-primary-strong`), hover keeps the chip readable.
- Add a `gradientOutline` button variant in `ui/button.tsx` (gradient border via background-clip) and use `default` (gradient) for Export, QR labels, and Sync SAP in `workspace.tsx`.
- Colours from the existing palette in memory; no logic changes.
