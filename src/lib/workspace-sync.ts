export const WORKSPACE_FALLBACK_MS = 60_000;

export function workspaceSubscriptions(organizationId: string, userId: string) {
  const tables = ["custom_role_permissions","custom_roles","role_screen_permissions","cars", "car_messages", "asset_qr_prints", "asset_attachments", "assets", "asset_qr_codes", "asset_categories", "locations", "departments", "employees", "asset_transfers", "maintenance_requests", "asset_verifications", "asset_assignments", "asset_events", "integrations", "notifications", "verification_campaigns"];
  return [
    ...tables.map(table => ({ table, filter: `organization_id=eq.${organizationId}` })),
    { table: "organizations", filter: `id=eq.${organizationId}` },
    { table: "profiles", filter: `id=eq.${userId}` },
    { table: "user_roles", filter: `user_id=eq.${userId}` },
  ];
}
/** Browser-local, user-keyed sync state; auth remains enforced by every server function. */
const activeSyncs = new Set<string>();
const listeners = new Set<() => void>();
export const subscribeBulkSync = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };
export const beginBulkSync = (userId: string) => { activeSyncs.add(userId); listeners.forEach(listener => listener()); };
export const endBulkSync = (userId: string) => { activeSyncs.delete(userId); listeners.forEach(listener => listener()); };
export const isBulkSyncing = (userId: string) => activeSyncs.has(userId);

/** Scope and screen access updates must discard old asset data before a fresh read. */
export const scopeChangingTable=(table:string)=>["profiles","user_roles","role_screen_permissions","custom_role_permissions","custom_roles"].includes(table);
