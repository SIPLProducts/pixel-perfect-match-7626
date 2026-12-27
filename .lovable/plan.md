# Fix Users & Access actions for every authorised role

## Current finding
- The Roles tab's **Create role** button is hard-coded disabled; it is not controlled by the Admin Edit tick. It will stay unchanged because you chose to keep the existing system roles.
- The user buttons currently use two gates: the server-returned `editable` flag and `canManageTarget`. The source is intended to let Admin—and any role granted **Users & Access → Edit**—manage other users, including Admins and Super Admins.
- Deleting yourself, changing your own role/status, and removing the last active Super Admin are deliberately blocked and must remain blocked.
- If every Admin action is disabled on Quality or Production, the first check is whether that deployment has the current `.output` and migrations 0038–0041; the current source alone does not explain an Admin-wide lockout.

## Changes
1. For **every role**, make the server-derived **Users & Access → Edit** result the single UI permission gate for **Create user**, **Edit**, **Activate/Deactivate**, and **Delete** on other users. A role with that Edit permission must not see those actions disabled merely because it is not Admin. Remove any extra target-role restriction that stops an authorised user from managing an Admin or Super Admin.
2. Align the server-side user-management checks with that same screen permission, so a non-Admin role explicitly granted Users & Access edit receives the same working actions. Preserve workspace isolation, target-user validation, self-protection, and the last-active-Super-Admin safeguard.
3. Keep the ten existing system roles and permission rules unchanged. Do not implement custom roles or enable **Create role**.
4. Make the **Screen permissions** table easier to read: add visible vertical and horizontal borders around every View/Edit cell, a stronger divider between role groups, and matching borders in the two header rows. Keep the existing role order, horizontal scrolling, checkbox behaviour and column widths.
5. Add regression tests for: Admin managing another Admin/Super Admin; a delegated non-Admin with Users & Access edit; a user without edit permission; self-delete/self-status; and last-active-Super-Admin protection.

## Verification
- Run the user-management and screen-permission test suites.
- In the running app, sign in as Admin and confirm Create user is enabled, and Edit/Deactivate/Delete are enabled for another Admin and a Super Admin. Confirm self Delete stays disabled.
- Exercise create, edit, deactivate/reactivate and delete, confirming each result appears after the user list refreshes.
- Repeat with a role granted Users & Access edit and with a role lacking it.
- Open the Permission matrix and confirm every role has a clearly separated View/Edit pair, with borders aligned between the headers and body at desktop and smaller widths.
- For Quality/Production, deploy the complete latest `.output`, restart the app process, hard-refresh, and confirm migrations 0038–0041 are present if the deployed behaviour still differs.

## Technical details
- UI: `src/components/asset360/users.tsx` and `src/components/asset360/permissions-editor.tsx`.
- Shared permission and server rules: `src/lib/user-management.ts`, `src/lib/user-management.functions.ts`, and `src/lib/screen-access.server.ts` only if the shared check needs adjustment.
- Tests: `src/lib/user-management.test.ts` and `src/lib/screen-access-database.test.ts`.
- No database schema change is expected; the existing `has_screen_access` and `role_screen_permissions` rules already support delegated Users & Access editing.
