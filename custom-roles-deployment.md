# Deploy Users & Access custom roles

## Database changes
Apply these SQL files, in this order, to each self-hosted database (local, Quality `qr_q_db`, Production `qr_p_db`):

1. `drizzle/migrations/0043_workspace_custom_roles.sql`
2. `drizzle/migrations/0044_custom_role_atomic_assignment.sql`
3. `drizzle/migrations/0045_custom_role_self_edit_safety.sql`
4. `drizzle/migrations/0046_atomic_workspace_user_removal.sql`

These assume the existing screen-access migrations through 0042 are already applied. Do not rerun migrations already applied. Use the database owner/administrator that can replace the existing permission functions. Existing users, system roles, assets and history are preserved.

For a terminal deployment, from the repository root on the Linux host, pass each file to the correct container. Example for the first Quality migration:

```bash
docker exec -i qr_q_db psql -U postgres -d qr_q_db -v ON_ERROR_STOP=1 < drizzle/migrations/0043_workspace_custom_roles.sql
```

Repeat with each remaining file. For Production substitute `qr_p_db` for both the container and database names. If your container names or database owner differ, use your deployment's actual names.

## Application changes
Build from this updated source. Windows PowerShell:

```powershell
$env:NITRO_PRESET="node-server"
npx vite build
```

Linux:

```bash
npm run build:server
```

Replace the deployed `.output/public/` and `.output/server/` together with the complete new `.output/`. Restart the correct application:

```bash
pm2 restart QR_QTY_APP --update-env
# or, for Production
pm2 restart QR_PRD_APP --update-env
```

No SAP middleware code or process changes are required for custom roles.

## Verify each environment
Open in a fresh private browser window and sign in. In Users & Access → Roles, Create role should be enabled when the signed-in user has Users & Access Edit. Create a temporary custom role with Users & Access View/Edit, assign it to a temporary user, and sign in as that user. Verify Create user, Edit/Save, Activate/Deactivate and Delete. Screens not granted to the custom role must stay unavailable.

System roles cannot be deleted. A custom role with assigned users cannot be deleted until those users are reassigned or removed. Self-deletion, own role/status changes, and removing the last active Super Admin remain blocked. Remove temporary records when done.

The editor's preview verification does not verify your separately hosted local, Quality or Production deployment.
