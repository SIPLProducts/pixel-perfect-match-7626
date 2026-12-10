# User form: Asset class access, multi-select dropdowns, 3-column layout

## What changes in the Create user / Edit user popup
- **Layout:** each section shows 3 fields per row on laptop screens (2 on tablets, 1 on phones), and the popup gets wider to fit.
- **Status** moves out of Contact & organisation into the **Access** section, beside **Role**.
- **Contact & organisation** gets a new **Asset class** field.
- **Plant, Profit centre and Asset class** become checkbox dropdowns, like the Asset master filters: tick or untick several, with a search box and the number ticked shown on the button.
  - The options come from the assets already in Asset master (SAP data): Plant shows "code - Plant Name", Profit centre shows the codes, Asset class shows "Asset Class - Asset Class Name".
- **Edit user** shows every field from Create, including Password and Confirm password. They're optional on edit: leave them blank to keep the current password, or fill both to set a new one (they must match and follow the same password rules). "Require a password change at first sign-in" also appears on edit and applies only when a new password is set.
- Users who already have one plant or profit centre saved keep it, now shown as a ticked item.
- The Users list's "Access scope" column shows the ticked plants, profit centres and classes (first few, then "+N").

## Check
- Create a user with 2 plants, 2 profit centres and 2 asset classes, reopen Edit and confirm all are ticked. Untick one, save, reopen. Set a new password on edit, then edit again with the password blank and confirm the password stays the same. Check the 3-column layout at 1048 px wide.

## Technical details
- `src/lib/user-management.ts`: schema gets `plantCodes`, `profitCentres` and `assetClasses` (string arrays, each item ≤ 50 characters, up to 500 items). On edit, `password` and `confirmPassword` are optional and must match when set. Legacy `plant_id` and `profit_centre` are read into the arrays.
- The values are saved in `profiles.preferences.user_details` (`plant_codes`, `profit_centres`, `asset_classes`), so no table change is needed. They go through `update_workspace_user` / create as they do now.
- `user-management.functions.ts`: the loader returns the distinct plant, profit centre and asset class options for the tenant, read from the assets in stable pages, with names from SAP (`Plant Name`, `Asstyp_Desc`). An optional new password on edit is set with the admin client after the same `canManageTarget` and self/last-admin checks.
- `users.tsx`: reuse the existing `MultiSelectFilter`, section grid `sm:grid-cols-2 lg:grid-cols-3`, popup `sm:max-w-5xl`, Status moved next to Role.
- Tests for the schema: arrays round-trip, a blank edit password is allowed, mismatched passwords are rejected, and legacy single values are read.
