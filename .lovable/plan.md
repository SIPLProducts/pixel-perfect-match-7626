# Multi-select filters on the Assets page

## What changes
On the Assets page filter bar, every dropdown becomes a multi-select with checkboxes, like the Plant filter already is:
- Parent category
- Category
- Location
- Status
- Plant (already multi-select; kept as is)

Each dropdown gets **Select all** and **Clear** (unselect all) buttons at the top, and a search box when the list is long (categories, locations).

- The **Source** dropdown is removed completely.

## Behaviour
- Nothing selected = no filter (shows everything), label reads e.g. "All locations".
- One selected = shows its name; several = "3 locations".
- An asset shows when it matches any selected value in a dropdown, and all dropdowns together (e.g. Status = Active or Assigned, AND Location = Plant A).
- Reset clears every dropdown. Paging returns to page 1 when a filter changes.
- QR labels, counts and paging keep working on the filtered list.

## Technical details
- Generalise `shared/plant-multi-select.tsx` into a reusable `MultiSelectFilter` (options with value/label, placeholder, plural noun); PlantMultiSelect wraps it so the SAP sync dialog is unchanged.
- In `Assets` (workspace.tsx), replace the string state `category/parentCategory/location/status`; delete the `source` state and its filter with `string[]`, update `shown` filter, `hasFilters` and `reset`; remove `AssetFilter` if unused.
- Category matching keeps current `categoryMatches` logic, applied per selected value.
- Only the Assets page filter bar is changed; dropdowns in forms (add/edit asset, transfers) stay single choice.
