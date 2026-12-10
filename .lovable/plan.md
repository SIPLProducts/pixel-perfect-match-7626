# Asset Class labels and multi-select Dashboard filters

## What changes
1. **Asset master – Asset Class filter**: each option reads "Asset Class - Asset Class Name" (for example "IN2000 - Moulds"), the same way Plant shows "code - name". If an asset has no class name, only the code is shown. Filtering still works on the class code.
2. **Dashboard filters**: Asset type, Plant, Location and Status become multi-select dropdowns with checkboxes, the same control the Asset master already uses. Leaving nothing ticked means "All". Ticking several shows assets that match any ticked value in that filter.
3. **Dashboard downloads** (CSV, PDF, Excel): the filter summary lists every ticked value, for example "Plant: 1100, 1200".

## Technical details
- `asset-register-table.tsx`: add an Asset Class branch to the options builder that pairs the `ANLKL` value with the `Asstyp_Desc` "Asset Class Name" column, the same way the Plant branch does.
- `dashboard/dashboard.tsx`: change the `assetType/plant/location/status` state from a string to `string[]`, render them with `MultiSelectFilter`, filter with `arr.length === 0 || arr.includes(value)`, and join the ticked values into the report `filters` text.
- Check in the running app: the Asset Class labels, ticking two plants on the Dashboard, and that the totals and the export match.

## Asset details: buttons at the top
4. In the Asset details panel, the **Edit asset** and **QR label** buttons move from the bottom to the top, side by side under the asset title, so you don't have to scroll to reach them. Who can use them stays the same.

Technical: in `AssetDetail` (`workspace.tsx`), move the two full-width buttons into a two-column row directly below the header.

## Asset details: easier-to-read text
5. The small blue asset ID above the title (for example 600000431) becomes black, slightly larger and bold. The grey field labels (ASSET DESCRIPTION, PLANT and so on) and other faint grey text in the panel become darker so they're easier to read.

Technical: in `AssetDetail`, change the asset ID from `text-primary` to `text-foreground` and darken the `text-muted-foreground` labels to a stronger shade of the theme foreground, without changing the theme colors elsewhere.
