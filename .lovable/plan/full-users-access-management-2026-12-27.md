# Full Users & Access management

## Confirmed issue
The screenshot shows Create role in the Roles tab. That button is unconditionally disabled and displays “Custom roles are a future enhancement”. The earlier user-action fix did not implement custom roles. Role assignment and the permission matrix currently use a fixed list of ten system roles; the database stores those roles as an enum.

## Intended behaviour
Anyone granted Users & Access → Edit can create, save, update, activate/deactivate and delete other users, create and edit custom roles, assign them to users, and save their screen permissions. View-only users can inspect the screen but cannot make changes. Admin and Super Admin retain full access.

Existing system roles stay available and cannot be deleted. Preserve workspace isolation, self-deletion/self-deactivation protection, own-role change protection, and the last active Super Admin safeguard. Custom roles start with no screen access until explicitly granted; Edit requires View.

## Implementation order
1. Add workspace-owned custom roles with name, description and per-screen View/Edit permissions. Add an optional custom-role reference to workspace memberships without replacing existing system-role values or changing account identities.
2. Make server permission checks resolve the assigned custom role consistently. A custom role must not inherit the fallback permissions of its underlying system-role value. Preserve existing system-role defaults and Admin privileges.
3. Implement authenticated, workspace-scoped custom-role creation, editing and deletion. Reject duplicate names within a workspace. Block deletion of an assigned role and show which users need reassignment first. Save role details and permissions atomically.
4. Replace the disabled Create role control with a working form for users with Edit access. Show custom and system roles together; add Edit/Delete actions for custom roles and retain system-role permission editing.
5. Include custom roles in user creation, editing, role filters, role counts, labels and the permission matrix. Keep user and permission saves controlled by the same server-verified screen Edit permission, not a hard-coded role-name gate.
6. Carry the effective custom-role permissions into sign-in/session loading, navigation and screen action checks. Review remaining system-role-only guards so explicit screen Edit access is honoured, while preserving separate safety rules and read-only screens.
7. Verify a real delegated system-role user and a custom-role user: create user, edit/save, deactivate/reactivate and delete; create/edit a custom role, save its permissions, assign it, sign in with it and verify allowed and denied actions. Also test direct server requests without Edit access and cross-workspace references.
8. Provide the exact new migration and deployment instructions for local, Quality and Production. Deploy the complete app output and restart the app process; this change does not require SAP middleware changes. Confirm the deployed local version separately, since the screenshot alone does not identify its code version.

## Technical details
- Use additive tables for custom roles and their permissions, plus a nullable membership custom_role_id. Use workspace-scoped foreign keys, indexes and authenticated access policies; do not expand the system-role enum for user-created names.
- Update has_screen_access and relevant user-management transactions to validate the effective role and tenant server-side. Keep existing function signatures compatible where possible and add new functions where required.
- Extend role metadata, validation and ScreenAccessContext with a distinct custom-role identity and explicit permissions. Keep existing system-role storage for compatibility; never treat the compatibility value as the custom role's authority.
- Use the migration tool for all schema changes. Include a deployable forward migration for self-hosted environments.
- Add focused tests for delegated management, default-deny custom permissions, Edit requiring View, assigned-role deletion, duplicate names, tenant isolation and existing self/last-admin protections.
- Check the latest build result and exercise the complete flows in the running app. Mark any local or authenticated path that cannot be exercised as unverified rather than claiming it is fixed.

## Acceptance criteria
Create role is enabled for authorised users and creates a persistent assignable role. User and role actions save successfully with Edit access and are rejected without it. Permission changes take effect after refresh/sign-in without another workspace's data appearing. Existing users, system roles, assets and history remain intact.
