# Delete user, SAP sync scheduler, and cleaner sync status

## 1. Users & Access — delete user
- New "Delete" action column (trash icon) in the users table, shown only to people who can edit users.
- Confirmation popup with the user's name before deleting.
- Safeguards kept: you cannot delete yourself, and the last Admin/Super Admin cannot be deleted; an Admin cannot delete a Super Admin.
- Deleting removes the person's access to this workspace and their sign-in account; assets, transfers and service requests they created stay, with their name kept in history.

## 2. SAP API Settings — Asset QR Report API scheduler
- New "Scheduler" tab next to Test Runner on the Asset QR Report API.
- Fields: On/Off switch, Days (checkbox dropdown, Sunday–Saturday, several allowed), Time (hour and minute, India time). Default: Sunday, 10:00 PM.
- Save button; after saving the tab shows "Next run: Sun 14 Dec, 10:00 pm".
- At the saved time the app calls the API for all plants and syncs: new assets are added, existing assets (same SAP asset number) are updated. QR codes, manual assets and IDs are untouched, exactly like today's Sync SAP.
- The manual "Sync SAP" button on the Assets screen stays and does the same sync whenever a user wants.

## 2b. Test Runner counts
- After Run Test on the Asset QR Report API, show three figures: Total received, New (would be inserted), Existing (would be updated), compared against assets already in this workspace. The test itself does not save anything.

## 3. Assets screen sync status
- Remove "Auto-sync every 6 hrs · All plants" and the "Completed … · Next …" line.
- Show instead: "Last synced 08 Dec, 07:31 am" (and "Next: Sun 10:00 pm" when the schedule is on); a running sync still shows its progress.

## 4. Top bar
- Remove the green "Updating…" chip; first-load progress ("Loading x of y…") and error notices stay.

## Technical details
- Delete: server function `deleteWorkspaceUser` with the same tenant/role checks as `update_workspace_user` (organization lock, self/last-admin guard); removes `user_roles` row and calls `auth.admin.deleteUser` only when the user has no other workspace membership.
- Schedule stored per workspace in a new `sap_sync_schedules` table (organization_id, endpoint_id, enabled, days int[], time_of_day, timezone 'Asia/Kolkata', last_run_at) with RLS for org admins; saved via server function.
- Pure helper `nextScheduledRun(days, time, tz, now)` in `sap-sync-schedule.ts` replaces the 6-hour boundary, with tests (Sunday 22:00 IST etc.).
- Hosted: one managed HTTP schedule calling `/api/public/jobs/sap-sync` every 15 minutes; the handler runs only workspaces whose saved slot is due and not yet run (`last_run_at`). Self-hosted Node plugin uses the same helper with a 15-minute check instead of the six-hour timer.
- Sync reuses `runAutomaticSapSync` / existing batch upsert, so insert-or-update behaviour is unchanged.
- `getSapSyncStatus` returns last completed run and next scheduled run; `SapSyncStatus` text updated.
- `testSap` for the Asset QR endpoint counts response rows and matches SAP asset numbers against the tenant's assets to return `received`, `toInsert`, `toUpdate`.
- `workspace.tsx`: drop the `isFetching ? "Updating…"` branch.
- Update AGENTS.md self-hosted scheduling rule.
