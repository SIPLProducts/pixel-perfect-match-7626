# Asset master filters: match the sample dropdown style

The five filters on the Asset master screen (Parent category, Category, Location, Plant, Status) already allow picking more than one value. This change makes them look and work like the sample screenshot.

## What changes
- Each filter gets a small label above it (Parent category, Category, Location, Plant, Status).
- The closed filter shows "All …" when nothing or everything is picked, the name when one is picked, and "N selected" when several are picked. A picked filter is tinted blue.
- The open list:
  1. A "Search values" box at the top, shown on every filter.
  2. A row with "Select All" and "Deselect All", split by a line.
  3. A list of checkboxes that scrolls, with long names kept to one line.
- "Select All" ticks only what the search currently shows. "Deselect All" unticks only those.
- The open list is as wide as the filter (at least 16rem).
- Plant entries show code and name, for example "B011 — HBL TRIMULGHERRY", when the plant name is known from the asset data. Otherwise they show only the code.

Filtering logic, row selection, QR labels and paging stay as they are.

## Technical details
- `src/components/asset360/shared/plant-multi-select.tsx`: update `MultiSelectFilter` (always show search, search-scoped select/deselect, "N selected" text, active styling, add an optional `label` prop). `PlantMultiSelect` accepts optional plant names.
- `src/components/asset360/workspace.tsx`: pass labels, and build plant code→name pairs from the asset rows (plant name field if present).
