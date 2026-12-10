# Asset master: move Asset Description and Asset Class before Plant, add Asset Class Name

## What changes for users
In the Asset master list and its Download Excel file, the first columns become:

```text
Asset Description | Asset Class | Asset Class Name | Plant | Plant Name | Location | ...
```

- Asset Description and Asset Class move from their current place (after Depreciation key) to the front.
- New column **Asset Class Name**, read from SAP key `Asstyp_Desc`, shown right after Asset Class.
- All other columns keep their current order.
- Existing SAP assets show the name after the next Sync SAP (or immediately if SAP already sends the key and it is stored in the saved SAP data). Manual assets show "—".

## Technical details
- `src/lib/asset-register-columns.ts`: reorder the list and add `{ heading: "Asset Class Name", sapKey: "Asstyp_Desc", kind: "text" }`. Also accept the upper-case variant `ASSTYP_DESC` when reading `sap_fields`, since SAP key casing varies.
- `src/components/asset360/asset-register-table.tsx`: the Plant filter currently finds Plant Name with `assetRegisterColumns[1]`; reordering breaks that, so look it up by heading ("Plant Name") instead.
- `src/lib/asset-list-projection.ts`: confirm the paged list query includes the new key (register keys are projected automatically; verify `Asstyp_Desc` comes through a page load, not only full SAP details).
- Check Dashboard/Reports and export code for any other positional use of the column list.
- Make sure the Asset master Download Excel uses the same column list and order, including Asset Class Name.
- Verify in the running app: column order, a value in Asset Class Name for an SAP asset, Plant filter labels still "code - name", and the Excel download header order.
