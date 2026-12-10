# Limit each user to their plants, profit centres and asset classes, with Active as the default status

## What changes for the user
- A user like sunil kumar, with plants 1300 and 1400, sees only assets from those plants everywhere: the Assets count in the sidebar, the Dashboard tiles, charts and table, Asset master, the downloads and the top search.
- The same goes for profit centres and asset classes. When a user has several of them ticked, an asset has to match every one of them, for example plant 1300 or 1400 and class IN2000.
- A field with nothing ticked doesn't limit anything. Super Admins and users with no scope still see everything.
- Every dropdown (Plant, Profit centre, Asset type or class, Location) shows only the values from the assets this user can see. Plant shows just 1300 and 1400.
- On the Dashboard and in Asset master, the Status filter starts with Active ticked. The user can untick it, and Reset puts Active back.

## Technical details
- Server side: the workspace asset page and SAP-details reads, plus their count, look up the caller's `profiles.preferences.user_details` with `readUserScope`. They filter on the plant, profit-centre and asset-class columns or SAP keys, so data outside the scope never reaches the browser. This is not just hidden on screen.
- The total behind "Loading x of y" and the sidebar badge comes from the same filtered count.
- Dropdown options are already built from the loaded assets, so once the rows are filtered they follow automatically. Check that no option list reads the whole workspace.
- `dashboard.tsx` and `asset-register-table.tsx`: the status state starts as `["active"]`, and reset also returns to `["active"]`.
- Tests: a scope with plants 1300 and 1400 keeps only those rows, an empty scope keeps everything, and the status filter defaults to Active.
- Add an AGENTS.md rule: the asset scope is enforced on the server from user_details.
