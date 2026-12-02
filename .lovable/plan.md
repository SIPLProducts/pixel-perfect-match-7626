# Square checkboxes in filter dropdowns

## What changes
The checkboxes in the Asset master filter dropdowns (Parent Category, Category, Location, Plant, Status) currently look like circles. They will become clear squares with slightly softened corners and a tick mark when selected.

## Technical details
- Cause: the app's base corner radius is 0.75rem, so the checkbox's `rounded-sm` resolves to 8px on a 16px box, making it look round.
- Fix: in `src/components/asset360/shared/plant-multi-select.tsx`, pass `className="rounded-[3px]"` to each `Checkbox` (both the generic multi-select and the plant picker).
- The shared `ui/checkbox.tsx` stays unchanged so other screens are not affected.
