//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/screen-access.server-CCG4vaQU.js
async function requireScreenAccess(supabase, userId, module, action) {
	const { data: membership, error } = await supabase.from("user_roles").select("organization_id,role").eq("user_id", userId).eq("active", true).limit(1).maybeSingle();
	if (error || !membership) throw new Error("Workspace access required");
	const result = await supabase.rpc("has_screen_access", {
		_organization_id: membership.organization_id,
		_module: module,
		_action: action
	});
	if (result.error || !result.data) throw new Error(`You do not have ${action} access to this screen`);
	return membership;
}
//#endregion
export { requireScreenAccess };
