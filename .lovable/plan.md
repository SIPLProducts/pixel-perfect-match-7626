# Asset Master: stop columns showing through the frozen Asset ID column

## Cause
When you scroll the table sideways, the checkbox and Asset ID columns stay frozen on the left. Every other row uses a see-through background, so the columns scrolling behind them (Asset number, CC Name…) show through and overlap the Asset ID.

## Fix
- The frozen checkbox and Asset ID cells get solid backgrounds on every row: white on normal rows, a solid light blue-grey on striped rows, and a solid light violet on hover and on selected rows. The stripes look the same as now.
- A soft shadow on the right edge of the Asset ID column, so it's clear the columns slide underneath it.
- The frozen header cells stay solid gradient, so nothing shows through at the top either.

## Technical details
- `asset-register-table.tsx`: sticky `td`s use opaque classes (`bg-card` / `bg-muted` / `group-hover:bg-accent` with no opacity) instead of `${zebra}` with `bg-card/40`; add `z-[2]` and `shadow-[4px_0_6px_-4px_rgba(0,0,0,0.15)]` on the Asset ID cell. No logic changes.
