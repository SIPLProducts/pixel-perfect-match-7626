export const WORKSPACE_FALLBACK_MS = 60_000;

export function workspaceSubscriptions(organizationId: string, userId: string) {
  const tables = ["cars", "car_messages", "asset_qr_prints", "asset_attachments", "assets", "asset_qr_codes", "asset_categories", "locations", "departments", "employees", "asset_transfers", "maintenance_requests", "asset_verifications", "asset_assignments", "asset_events", "integrations", "notifications", "verification_campaigns"];
  return [
    ...tables.map(table => ({ table, filter: `organization_id=eq.${organizationId}` })),
    { table: "organizations", filter: `id=eq.${organizationId}` },
    { table: "profiles", filter: `id=eq.${userId}` },
    { table: "user_roles", filter: `user_id=eq.${userId}` },
  ];
}
/** While a SAP sync writes batches, live asset changes skip full-register reloads; the sync refreshes once at the end. */
let bulkSyncDepth = 0;
export const beginBulkSync = () => { bulkSyncDepth += 1; };
export const endBulkSync = () => { bulkSyncDepth = Math.max(0, bulkSyncDepth - 1); };
export const isBulkSyncing = () => bulkSyncDepth > 0;
