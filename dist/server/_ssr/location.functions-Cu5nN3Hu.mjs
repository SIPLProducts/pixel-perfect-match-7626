import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { E as locationStatusSchema, I as requireAppAuth, J as updateLocationSchema, T as locationSchema, Z as wouldCreateCycle, f as deactivationBlocker, w as locationConflict } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/location.functions-Cu5nN3Hu.js
async function managerOrg(supabase, userId) {
	const { data, error } = await supabase.from("user_roles").select("organization_id, role").eq("user_id", userId).eq("active", true).limit(1).maybeSingle();
	if (error || !data) throw new Error("Workspace not found");
	return data.organization_id;
}
async function orgLocations(supabase, organizationId) {
	const { data, error } = await supabase.from("locations").select("id,code,parent_id,status").eq("organization_id", organizationId);
	if (error) throw new Error("Locations could not be checked. Please retry.");
	return data ?? [];
}
function checkRules(rows, values, locationId) {
	if (locationConflict(rows, values.code, locationId)) throw new Error("This location code is already used in your workspace");
	if (values.parentId) {
		const parent = rows.find((r) => r.id === values.parentId);
		if (!parent) throw new Error("Select a parent location from this workspace");
		const current = locationId ? rows.find((r) => r.id === locationId) : void 0;
		if (parent.status !== "active" && current?.parent_id !== parent.id) throw new Error("An inactive location cannot be chosen as a parent");
		if (wouldCreateCycle(rows, locationId, values.parentId)) throw new Error("A location cannot be placed under itself or one of its own children");
	}
}
function friendly(error) {
	if (error.code === "23505") return /* @__PURE__ */ new Error("This location code is already used in your workspace");
	return /* @__PURE__ */ new Error("Location could not be saved. Please retry.");
}
async function assertCanDeactivate(supabase, organizationId, locationId, rows) {
	const { data, error } = await supabase.from("asset_transfers").select("to_location_id").eq("organization_id", organizationId).eq("to_location_id", locationId).in("status", ["pending", "approved"]).limit(1);
	if (error) throw new Error("Transfers could not be checked. Please retry.");
	const blocker = deactivationBlocker(locationId, rows, (data ?? []).map((t) => t.to_location_id ?? ""));
	if (blocker) throw new Error(blocker);
}
var createLocation_createServerFn_handler = createServerRpc({
	id: "a98d3d69fbafd3db925deb032e85c7142a63c27d5865cbd80cc8f2d5457e484f",
	name: "createLocation",
	filename: "src/lib/location.functions.ts"
}, (opts) => createLocation.__executeServer(opts));
var createLocation = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => locationSchema.parse(input)).handler(createLocation_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "locations", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	checkRules(await orgLocations(context.supabase, organizationId), data);
	const { data: row, error } = await context.supabase.from("locations").insert({
		organization_id: organizationId,
		code: data.code,
		name: data.name,
		type: data.type,
		parent_id: data.parentId,
		status: data.status
	}).select("id,name").single();
	if (error || !row) throw friendly(error ?? { message: "" });
	return row;
});
var updateLocation_createServerFn_handler = createServerRpc({
	id: "dd6b4d7d958d9729c7dc3d78aa5ff45fe5dbf4891ad9a18ead912345c53b3d1b",
	name: "updateLocation",
	filename: "src/lib/location.functions.ts"
}, (opts) => updateLocation.__executeServer(opts));
var updateLocation = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateLocationSchema.parse(input)).handler(updateLocation_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "locations", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	const rows = await orgLocations(context.supabase, organizationId);
	const current = rows.find((r) => r.id === data.locationId);
	if (!current) throw new Error("Location not found in this workspace");
	checkRules(rows, data, data.locationId);
	if (current.status === "active" && data.status === "inactive") await assertCanDeactivate(context.supabase, organizationId, data.locationId, rows);
	const { data: row, error } = await context.supabase.from("locations").update({
		code: data.code,
		name: data.name,
		type: data.type,
		parent_id: data.parentId,
		status: data.status
	}).eq("id", data.locationId).eq("organization_id", organizationId).select("id,name").maybeSingle();
	if (error) throw friendly(error);
	if (!row) throw new Error("Location not found in this workspace");
	return row;
});
var setLocationStatus_createServerFn_handler = createServerRpc({
	id: "8d819ac4f6c786cc4a655483a59208af45cd6fb05f61f4b60fe49af5ad47016f",
	name: "setLocationStatus",
	filename: "src/lib/location.functions.ts"
}, (opts) => setLocationStatus.__executeServer(opts));
var setLocationStatus = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => locationStatusSchema.parse(input)).handler(setLocationStatus_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "locations", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	const rows = await orgLocations(context.supabase, organizationId);
	const current = rows.find((r) => r.id === data.locationId);
	if (!current) throw new Error("Location not found in this workspace");
	if (data.status === "inactive") await assertCanDeactivate(context.supabase, organizationId, data.locationId, rows);
	if (data.status === "active" && current.parent_id && rows.find((r) => r.id === current.parent_id)?.status !== "active") throw new Error("Reactivate its parent location first");
	const { data: row, error } = await context.supabase.from("locations").update({ status: data.status }).eq("id", data.locationId).eq("organization_id", organizationId).select("id,status").maybeSingle();
	if (error || !row) throw new Error("Location status could not be changed. Please retry.");
	return row;
});
//#endregion
export { createLocation_createServerFn_handler, setLocationStatus_createServerFn_handler, updateLocation_createServerFn_handler };
