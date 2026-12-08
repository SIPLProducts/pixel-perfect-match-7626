# Asset Master: fully solid frozen checkbox and Asset ID columns

## Cause (confirmed)
The last fix used the app's "card" colour on normal rows, but that colour is 62% see-through (part of the glass look). So on every other row the scrolled text still shows behind the checkbox and Asset ID.

## Fix
- Frozen checkbox and Asset ID cells use fully solid colours on every row: pure white, solid light grey-blue on striped rows, solid light violet on hover/selected. No see-through colour anywhere in these two columns.
- Checkbox column given a fixed width so the Asset ID column starts exactly where it ends, with no gap that text can slip through.
- Header cells of both columns stay solid gradient on top of everything.

## Technical details
- `asset-register-table.tsx`: replace `bg-card` in `solid` with `bg-white dark:bg-slate-900`; fixed `w-10 min-w-10 max-w-10` on checkbox `th`/`td`; header sticky cells `z-30`, body sticky cells `z-[2]`. No logic changes.
- Verify in the browser: scroll the table sideways and screenshot to confirm nothing shows through.
