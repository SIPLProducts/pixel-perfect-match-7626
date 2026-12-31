import { c as stringType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { I as requireAppAuth } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
import { n as customRoleSchema } from "./custom-roles-VNAapmV5.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/custom-roles.functions-NN5DMllN.js
var saveCustomRole_createServerFn_handler = createServerRpc({
	id: "2b1ed3cc25aa66a170b2176d1b32dc2a1b480b5d78d04f0eecb974f39821d3b2",
	name: "saveCustomRole",
	filename: "src/lib/custom-roles.functions.ts"
}, (opts) => saveCustomRole.__executeServer(opts));
var saveCustomRole = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((v) => customRoleSchema.parse(v)).handler(saveCustomRole_createServerFn_handler, async ({ data, context }) => {
	const me = await requireScreenAccess(context.supabase, context.userId, "users", "edit");
	const result = await context.supabase.rpc("save_custom_role", {
		_organization_id: me.organization_id,
		_id: data.id,
		_name: data.name,
		_description: data.description,
		_permissions: data.permissions
	});
	if (result.error) throw new Error(result.error.code === "23505" ? "This role name or screen is already used" : result.error.message);
	return { id: result.data };
});
var deleteCustomRole_createServerFn_handler = createServerRpc({
	id: "a5df7a0f8bc9b978a7ffb0e95651873082ce4dd98f3c53df0d191ba5add5d148",
	name: "deleteCustomRole",
	filename: "src/lib/custom-roles.functions.ts"
}, (opts) => deleteCustomRole.__executeServer(opts));
var deleteCustomRole = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(deleteCustomRole_createServerFn_handler, async ({ data, context }) => {
	const me = await requireScreenAccess(context.supabase, context.userId, "users", "edit");
	const result = await context.supabase.rpc("delete_custom_role", {
		_organization_id: me.organization_id,
		_id: data.id
	});
	if (result.error) throw new Error(result.error.message);
	return { ok: true };
});
//#endregion
export { deleteCustomRole_createServerFn_handler, saveCustomRole_createServerFn_handler };
