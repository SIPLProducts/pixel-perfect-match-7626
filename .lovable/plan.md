# Remove "Live updates" from the top bar

- The green "Live updates" label next to the bell is no longer shown.
- Data still refreshes automatically in the background, exactly as now.
- Messages that matter stay: loading progress on first open ("Loading x of y…"), "Syncing assets…", "Offline", "Reconnecting" and "Updates unavailable".

## Technical details
- In `Topbar` (src/components/asset360/workspace.tsx), hide the status chip when the status text is "Live updates"; `use-workspace-sync.ts` is unchanged.
