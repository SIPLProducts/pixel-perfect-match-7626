import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { I as requireAppAuth, Q as wouldCreateManagerLoop, _ as employeeCodeConflict, b as employeeStatusSchema, q as updateEmployeeSchema, v as employeeDeactivationBlocker, y as employeeSchema } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/employee.functions-CVTLa42T.js
async function managerOrg(supabase, userId) {
	const { data, error } = await supabase.from("user_roles").select("organization_id, role").eq("user_id", userId).eq("active", true).limit(1).maybeSingle();
	if (error || !data) throw new Error("Workspace not found");
	return data.organization_id;
}
async function orgEmployees(supabase, organizationId) {
	const { data, error } = await supabase.from("employees").select("id,employee_code,manager_id,status").eq("organization_id", organizationId);
	if (error) throw new Error("Employees could not be checked. Please retry.");
	return data ?? [];
}
async function checkRules(supabase, organizationId, rows, v, employeeId) {
	if (employeeCodeConflict(rows, v.code, employeeId)) throw new Error("This employee code is already used in your workspace");
	const current = employeeId ? rows.find((r) => r.id === employeeId) : void 0;
	if (v.managerId) {
		const manager = rows.find((r) => r.id === v.managerId);
		if (!manager) throw new Error("Select a manager from this workspace");
		if (manager.status !== "active" && current?.manager_id !== manager.id) throw new Error("An inactive employee cannot be chosen as manager");
		if (wouldCreateManagerLoop(rows, employeeId, v.managerId)) throw new Error("An employee cannot report to themselves or someone who reports to them");
	}
	for (const [table, id, label] of [[
		"departments",
		v.departmentId,
		"department"
	], [
		"locations",
		v.locationId,
		"location"
	]]) {
		if (!id) continue;
		const { data, error } = await supabase.from(table).select("id").eq("id", id).eq("organization_id", organizationId).maybeSingle();
		if (error || !data) throw new Error(`Select a ${label} from this workspace`);
	}
}
async function assertCanDeactivate(supabase, organizationId, employeeId) {
	const { data, error } = await supabase.from("asset_transfers").select("to_employee_id").eq("organization_id", organizationId).eq("to_employee_id", employeeId).in("status", ["pending", "approved"]).limit(1);
	if (error) throw new Error("Transfers could not be checked. Please retry.");
	const blocker = employeeDeactivationBlocker(employeeId, (data ?? []).map((t) => t.to_employee_id ?? ""));
	if (blocker) throw new Error(blocker);
}
function friendly(error) {
	if (error.code === "23505") return /* @__PURE__ */ new Error("This employee code is already used in your workspace");
	return /* @__PURE__ */ new Error("Employee could not be saved. Please retry.");
}
var columns = (v) => ({
	employee_code: v.code,
	full_name: v.fullName,
	email: v.email,
	mobile: v.mobile,
	designation: v.designation,
	department_id: v.departmentId,
	location_id: v.locationId,
	manager_id: v.managerId,
	status: v.status
});
var createEmployee_createServerFn_handler = createServerRpc({
	id: "69f48ee0c6ebf8297a900e5c3aa9a93fee7eceb39906c682bcc6f7373158dd9d",
	name: "createEmployee",
	filename: "src/lib/employee.functions.ts"
}, (opts) => createEmployee.__executeServer(opts));
var createEmployee = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => employeeSchema.parse(input)).handler(createEmployee_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "employees", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	await checkRules(context.supabase, organizationId, await orgEmployees(context.supabase, organizationId), data);
	const { data: row, error } = await context.supabase.from("employees").insert({
		organization_id: organizationId,
		...columns(data)
	}).select("id,full_name").single();
	if (error || !row) throw friendly(error ?? {});
	return row;
});
var updateEmployee_createServerFn_handler = createServerRpc({
	id: "02adbf0158361849e14045485995f2d637f48dfe2398c2e978a2ea26f6c5062e",
	name: "updateEmployee",
	filename: "src/lib/employee.functions.ts"
}, (opts) => updateEmployee.__executeServer(opts));
var updateEmployee = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateEmployeeSchema.parse(input)).handler(updateEmployee_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "employees", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	const rows = await orgEmployees(context.supabase, organizationId);
	const current = rows.find((r) => r.id === data.employeeId);
	if (!current) throw new Error("Employee not found in this workspace");
	await checkRules(context.supabase, organizationId, rows, data, data.employeeId);
	if (current.status === "active" && data.status === "inactive") await assertCanDeactivate(context.supabase, organizationId, data.employeeId);
	const { data: row, error } = await context.supabase.from("employees").update(columns(data)).eq("id", data.employeeId).eq("organization_id", organizationId).select("id,full_name").maybeSingle();
	if (error) throw friendly(error);
	if (!row) throw new Error("Employee not found in this workspace");
	return row;
});
var setEmployeeStatus_createServerFn_handler = createServerRpc({
	id: "2e66e683b02bd96b2bef2d9c054ce09a11722d16b14bdd7018efc0c47b88bbd9",
	name: "setEmployeeStatus",
	filename: "src/lib/employee.functions.ts"
}, (opts) => setEmployeeStatus.__executeServer(opts));
var setEmployeeStatus = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => employeeStatusSchema.parse(input)).handler(setEmployeeStatus_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "employees", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	if (data.status === "inactive") await assertCanDeactivate(context.supabase, organizationId, data.employeeId);
	const { data: row, error } = await context.supabase.from("employees").update({ status: data.status }).eq("id", data.employeeId).eq("organization_id", organizationId).select("id,status").maybeSingle();
	if (error || !row) throw new Error("Employee status could not be changed. Please retry.");
	return row;
});
//#endregion
export { createEmployee_createServerFn_handler, setEmployeeStatus_createServerFn_handler, updateEmployee_createServerFn_handler };
