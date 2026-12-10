# Remove "Live updates" from the top bar

- The green "Live updates" label next to the bell is no longer shown.
- Data still refreshes automatically in the background, exactly as now.
- Messages that matter stay: loading progress on first open ("Loading x of y…"), "Syncing assets…", "Offline", "Reconnecting" and "Updates unavailable".

## Technical details
- In `Topbar` (src/components/asset360/workspace.tsx), hide the status chip when the status text is "Live updates"; `use-workspace-sync.ts` is unchanged.

# Sign in with username or email

- The sign-in box becomes "Email or username"; people can type either, plus their password.
- Username is the one already set in Users & Access (Create/Edit user). Matching ignores upper/lower case.
- Usernames must be unique in the app: saving a user with a username someone else already has shows "This username is already taken".
- A wrong username or password shows the same message as a wrong email, so nobody can find out which usernames exist.
- Forgot password still asks for the email.

## Technical details
- New public server function `signInWithIdentifier({ identifier, password })`: if the value contains "@" it is used as the email; otherwise the email is resolved server-side from `profiles.preferences.user_details.username` (case-insensitive, exactly one match) with the admin client, never returned to the browser. It signs in server-side and returns only the session tokens; `auth.tsx` then calls `supabase.auth.setSession`.
- `createUser` / `updateUserDetails` reject a username already used by another profile.
- Test for the email-vs-username decision and duplicate check.
