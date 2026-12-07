# Asset Master export and blue-to-violet colors

## What changes
1. Remove the "Download Excel template" button from the Asset Master header. Export stays.
2. Export downloads what the table shows right now:
   - only the rows that match the current search and filters, not every asset
   - only the columns that are visible, in the table's order (columns hidden with the Columns button are left out)
3. A better-looking Excel file:
   - a title row ("Asset Register"), the workspace name, the export date and the row count
   - a header in a blue-to-violet gradient with bold white text, frozen with the Asset ID column
   - alternating light row shading and thin borders
   - Indian number format with negative amounts in red, dates as DD-MM-YYYY
   - status cells coloured to match the screen tags
   - column filters on the header, sensible widths, and wrapped long descriptions
4. Blue-to-violet colors across the app: main buttons, active sidebar item, page headings, tabs, badges and the table header use a gradient from vivid blue (#2563EB) to violet (#7C3AED), with cyan (#06B6D4) highlights on a soft blue-white background. Layouts and behaviour stay the same.

## Technical details
- `workspace.tsx`: drop `<TemplateDownload>` from the assets header (the component file stays; Bulk Upload is unaffected). Export receives the table's filtered rows and visible columns from `AssetRegister` via callback/lifted state.
- `asset-register-columns.ts`: `exportAssetRegisterXlsx(assets, { columns, title, workspace })`; exceljs gradient fill on header, banding, borders, autoFilter, status fills, frozen pane at row/col. Extend its test to cover column subset/order.
- `src/styles.css`: update `--primary`, `--primary-strong`, `--accent`, `--ring`, sidebar tokens to the palette; add `--gradient-brand` and apply to primary/glass button variants and table header. Save palette to memory as a design rule.

## 5. Clear Asset Master data before a fresh SAP sync
Current data: 13,911 assets (9,579 from SAP, 4,332 added manually or by Excel), 277 QR print records.
- Take a copy of the asset rows first so they can be restored.
- Delete all 13,911 assets (SAP, manual and Excel); their QR codes, print history, events, assignments and attachments go with them. Their transfers, breakdown requests and verifications are removed first, since they would otherwise block the delete.
- Warning: QR labels already printed for deleted assets will stop working. The resync creates new QR codes, so those labels must be reprinted.
- Categories, locations, employees, users and SAP settings stay. You run Sync SAP afterwards.
