import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { I as requireAppAuth } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
import { n as serviceRequestValues, t as serviceRequestSchema } from "./service-request-schema-CiT-WDEU.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/service-request.functions-BWzcmK3f.js
var updateServiceRequest_createServerFn_handler = createServerRpc({
	id: "362539be8977adc2fc95fbb5f8cd563a1ce5e703847aeae9d5927c6f69dae4ed",
	name: "updateServiceRequest",
	filename: "src/lib/service-request.functions.ts"
}, (opts) => updateServiceRequest.__executeServer(opts));
var updateServiceRequest = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => serviceRequestSchema.parse(input)).handler(updateServiceRequest_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "service", "edit");
	const { data: membership, error: membershipError } = await context.supabase.from("user_roles").select("organization_id").eq("user_id", context.userId).eq("active", true).limit(1).maybeSingle();
	if (membershipError || !membership) throw new Error("Workspace access required");
	const { data: request, error } = await context.supabase.from("maintenance_requests").update(serviceRequestValues(data)).eq("id", data.requestId).eq("organization_id", membership.organization_id).eq("updated_at", data.expectedUpdatedAt).select("id,status,updated_at").maybeSingle();
	if (error) throw new Error("Could not save this service request. Please try again.");
	if (!request) throw new Error("This request has changed or is no longer available. Close the editor and reopen the refreshed request.");
	return request;
});
//#endregion
export { updateServiceRequest_createServerFn_handler };
