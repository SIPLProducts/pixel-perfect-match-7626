import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { n as getRequestHeader } from "./request-response-DPpvVyLa.mjs";
import { C as inviteSchema, F as permissionUpdateSchema, I as requireAppAuth, L as requireSupabaseAuth, O as mustChangePassword, R as resendSchema, S as fullNameOf, U as setActiveSchema, Y as updateUserSchema, d as createUserSchema, h as editUserDetailsSchema, n as appRoles, u as changeBlocker, x as firstLoginPasswordSchema } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
import { t as readAllRows } from "./read-all-rows-DY8vy9Gm.mjs";
import { t as customRoleKey } from "./custom-roles-VNAapmV5.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/user-management.functions-8y0a1a4K.js
async function resolveRole(client, organizationId, selection) {
	if (!selection.startsWith("custom:")) {
		if (!appRoles.includes(selection)) throw new Error("Invalid role");
		return {
			role: selection,
			custom_role_id: null
		};
	}
	const id = selection.slice(7);
	const { data, error } = await client.from("custom_roles").select("id").eq("id", id).eq("organization_id", organizationId).maybeSingle();
	if (error || !data) throw new Error("Role not in workspace");
	return {
		role: "viewer",
		custom_role_id: id
	};
}
var editableRoles = (editable) => editable ? [...appRoles] : [];
var readUserScopeChoices_createServerFn_handler = createServerRpc({
	id: "420041890b8574014a1f8c15cc8d257517b0466b62e4b3a1e43e095636cfb91d",
	name: "readUserScopeChoices",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => readUserScopeChoices.__executeServer(opts));
var readUserScopeChoices = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(readUserScopeChoices_createServerFn_handler, async ({ context }) => {
	const result = await context.supabase.rpc("user_scope_choices");
	if (result.error) throw new Error("User access choices could not be loaded. Please retry.");
	return result.data;
});
async function callerAdmin(supabase, userId, action = "edit") {
	const membership = await requireScreenAccess(supabase, userId, "users", action);
	const edit = await supabase.rpc("has_screen_access", {
		_organization_id: membership.organization_id,
		_module: "users",
		_action: "edit"
	});
	return {
		...membership,
		editable: Boolean(edit.data)
	};
}
async function workspaceUsers(supabase, _organizationId) {
	const { data, error } = await supabase.rpc("list_workspace_users");
	if (error) throw new Error("Users could not be loaded. Please retry.");
	return data ?? [];
}
function redirectUrl() {
	return `${getRequestHeader("origin") ?? "https://qrmyassets.siplproducts.com"}/reset-password`;
}
var listUsers_createServerFn_handler = createServerRpc({
	id: "86f2c5cf2a14c535cdc76172fd165dd4948b5f1a833a18de20224284cbf5c9ff",
	name: "listUsers",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => listUsers.__executeServer(opts));
var listUsers = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(listUsers_createServerFn_handler, async ({ context }) => {
	const me = await callerAdmin(context.supabase, context.userId, "view");
	const [{ data: org }, { data: plants }, { data: departments }] = await Promise.all([
		context.supabase.from("organizations").select("name").eq("id", me.organization_id).maybeSingle(),
		context.supabase.from("locations").select("id,code,name").eq("organization_id", me.organization_id).eq("type", "plant").eq("status", "active").order("name"),
		context.supabase.from("departments").select("id,code,name").eq("organization_id", me.organization_id).eq("status", "active").order("name")
	]);
	const { data: permissions, error: permissionsError } = await context.supabase.from("role_screen_permissions").select("role,module,can_view,can_edit").eq("organization_id", me.organization_id);
	if (permissionsError) throw new Error("Permissions could not be loaded");
	const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
	const profiles = await readAllRows((from, to) => supabaseAdmin.from("profiles").select("id,preferences").eq("organization_id", me.organization_id).order("id").range(from, to));
	if (profiles.error) throw new Error("User details could not be loaded");
	const [roles, customPermissions, memberships] = await Promise.all([
		context.supabase.from("custom_roles").select("id,name,description").eq("organization_id", me.organization_id).order("name").order("id"),
		context.supabase.from("custom_role_permissions").select("custom_role_id,module,can_view,can_edit").eq("organization_id", me.organization_id),
		supabaseAdmin.from("user_roles").select("user_id,custom_role_id").eq("organization_id", me.organization_id)
	]);
	if (roles.error || customPermissions.error || memberships.error) throw new Error("Roles could not be loaded");
	const users = (await workspaceUsers(context.supabase, me.organization_id)).map((user) => ({
		...user,
		role: memberships.data?.find((m) => m.user_id === user.user_id)?.custom_role_id ? customRoleKey(memberships.data.find((m) => m.user_id === user.user_id).custom_role_id) : user.role,
		details: profiles.data?.find((p) => p.id === user.user_id)?.preferences ?? {}
	}));
	return {
		customRoles: roles.data ?? [],
		customPermissions: (customPermissions.data ?? []).map((p) => ({
			...p,
			role: customRoleKey(p.custom_role_id)
		})),
		permissions: permissions ?? [],
		editable: me.editable,
		plants: plants ?? [],
		departments: departments ?? [],
		users,
		callerRole: me.role,
		callerId: context.userId,
		assignable: me.editable ? [...appRoles, ...(roles.data ?? []).map((r) => customRoleKey(r.id))] : [],
		workspaceName: org?.name ?? "Current workspace"
	};
});
var inviteUser_createServerFn_handler = createServerRpc({
	id: "a2b1ffbca87ca3eab65e4c789c238c4f014039dc86079812586b3a05824b4cfd",
	name: "inviteUser",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => inviteUser.__executeServer(opts));
var inviteUser = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => inviteSchema.parse(input)).handler(inviteUser_createServerFn_handler, async ({ data, context }) => {
	const me = await callerAdmin(context.supabase, context.userId);
	const selectedRole = await resolveRole(context.supabase, me.organization_id, data.role);
	if ((await workspaceUsers(context.supabase, me.organization_id)).some((u) => u.email?.toLowerCase() === data.email)) throw new Error("This person is already a member of your workspace");
	const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
	const { data: invited, error } = await supabaseAdmin.auth.admin.inviteUserByEmail(data.email, {
		redirectTo: redirectUrl(),
		data: { full_name: data.fullName }
	});
	if (error || !invited.user) {
		if (error?.message?.toLowerCase().includes("already")) throw new Error("This email already has an Asset360 account and can't be invited");
		console.error("invite failed", error);
		throw new Error("The invitation could not be sent. Please retry.");
	}
	const newId = invited.user.id;
	const { error: profileError } = await supabaseAdmin.from("profiles").upsert({
		id: newId,
		organization_id: me.organization_id,
		full_name: data.fullName
	});
	const { error: roleError } = profileError ? { error: profileError } : await supabaseAdmin.from("user_roles").insert({
		user_id: newId,
		organization_id: me.organization_id,
		...selectedRole,
		active: true
	});
	if (profileError || roleError) {
		await supabaseAdmin.auth.admin.deleteUser(newId);
		console.error("invite setup failed", profileError ?? roleError);
		throw new Error("The invitation could not be completed. Please retry.");
	}
	return { userId: newId };
});
var resendInvite_createServerFn_handler = createServerRpc({
	id: "348b38a48d6f6349f6f4da69a26d7ea7225fc2fca46437a24eda1cc514ad9374",
	name: "resendInvite",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => resendInvite.__executeServer(opts));
var resendInvite = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => resendSchema.parse(input)).handler(resendInvite_createServerFn_handler, async ({ data, context }) => {
	const me = await callerAdmin(context.supabase, context.userId);
	const target = (await workspaceUsers(context.supabase, me.organization_id)).find((u) => u.user_id === data.userId);
	if (!target || !target.email) throw new Error("User not found in this workspace");
	if (!target.invited || !target.active) throw new Error("Only pending invitations can be re-sent");
	const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
	const { error } = await supabaseAdmin.auth.admin.inviteUserByEmail(target.email, { redirectTo: redirectUrl() });
	if (error) {
		console.error("resend failed", error);
		throw new Error("The invitation could not be re-sent. Please retry later.");
	}
	return { ok: true };
});
async function loadChange(supabase, callerId, targetId) {
	const me = await callerAdmin(supabase, callerId);
	const users = await workspaceUsers(supabase, me.organization_id);
	const target = users.find((u) => u.user_id === targetId);
	if (!target) throw new Error("User not found in this workspace");
	return {
		me,
		target,
		activeSuperAdmins: users.filter((u) => u.role === "super_admin" && u.active).length
	};
}
var updateUser_createServerFn_handler = createServerRpc({
	id: "9edcda20a56dde7a6f83c7625fe33acd9adb7ff896ad4da1c720f378bfaad683",
	name: "updateUser",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => updateUser.__executeServer(opts));
var updateUser = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateUserSchema.parse(input)).handler(updateUser_createServerFn_handler, async ({ data, context }) => {
	const { me, target, activeSuperAdmins } = await loadChange(context.supabase, context.userId, data.userId);
	const selectedRole = await resolveRole(context.supabase, me.organization_id, data.role);
	const blocker = data.userId === context.userId && data.role === target.role ? null : changeBlocker({
		callerId: context.userId,
		canManage: me.editable,
		assignable: editableRoles(me.editable),
		targetId: data.userId,
		targetRole: target.role,
		newRole: selectedRole.role,
		activeSuperAdmins,
		targetActive: target.active
	});
	if (blocker) throw new Error(blocker);
	const { error } = await context.supabase.rpc("update_workspace_user_role", {
		_organization_id: me.organization_id,
		_user_id: data.userId,
		_full_name: data.fullName,
		_role: selectedRole.role,
		_custom_role_id: selectedRole.custom_role_id,
		_active: target.active,
		_details: {}
	});
	if (error) throw new Error(error.message);
	return { ok: true };
});
var deleteUser_createServerFn_handler = createServerRpc({
	id: "a876e7b879d17b41d710fe7f739e4ef86943e71f4e9082c474de94dfccc4068f",
	name: "deleteUser",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => deleteUser.__executeServer(opts));
var deleteUser = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => resendSchema.parse(input)).handler(deleteUser_createServerFn_handler, async ({ data, context }) => {
	const { me, target, activeSuperAdmins } = await loadChange(context.supabase, context.userId, data.userId);
	if (data.userId === context.userId) throw new Error("You cannot delete your own account");
	const blocker = changeBlocker({
		callerId: context.userId,
		canManage: me.editable,
		assignable: editableRoles(me.editable),
		targetId: data.userId,
		targetRole: target.role,
		newActive: false,
		activeSuperAdmins,
		targetActive: target.active
	});
	if (blocker) throw new Error(blocker);
	const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
	const { error } = await context.supabase.rpc("remove_workspace_user", {
		_organization_id: me.organization_id,
		_user_id: data.userId
	});
	if (error) throw new Error("User could not be deleted");
	const { count } = await supabaseAdmin.from("user_roles").select("id", {
		count: "exact",
		head: true
	}).eq("user_id", data.userId);
	if (!count) {
		const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(data.userId);
		if (authError) console.error(`[users] Account ${data.userId} removed from workspace but sign-in not deleted: ${authError.message}`);
	}
	return { ok: true };
});
var setUserActive_createServerFn_handler = createServerRpc({
	id: "1a492e183e440964dde0e2b0139181409a79cf8db856c611d3acaedee4513f04",
	name: "setUserActive",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => setUserActive.__executeServer(opts));
var setUserActive = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => setActiveSchema.parse(input)).handler(setUserActive_createServerFn_handler, async ({ data, context }) => {
	const { me, target, activeSuperAdmins } = await loadChange(context.supabase, context.userId, data.userId);
	const blocker = changeBlocker({
		callerId: context.userId,
		canManage: me.editable,
		assignable: editableRoles(me.editable),
		targetId: data.userId,
		targetRole: target.role,
		newActive: data.active,
		activeSuperAdmins,
		targetActive: target.active
	});
	if (blocker) throw new Error(blocker);
	const { error } = await context.supabase.rpc("update_workspace_user", {
		_organization_id: me.organization_id,
		_user_id: data.userId,
		_full_name: target.full_name,
		_role: target.role,
		_active: data.active,
		_details: {}
	});
	if (error) throw new Error(error.message);
	return { ok: true };
});
var errMessage = (e) => e instanceof Error ? e.message : typeof e === "object" && e && "message" in e ? String(e.message) : "unknown error";
/** Looks up an active Plant / Department in the caller's own workspace; null when not selected. */
async function workspaceRecord(supabase, table, id, organizationId, label) {
	if (!id) return null;
	const { data, error } = table === "locations" ? await supabase.from("locations").select("id,code,name").eq("id", id).eq("organization_id", organizationId).eq("status", "active").eq("type", "plant").maybeSingle() : await supabase.from("departments").select("id,code,name").eq("id", id).eq("organization_id", organizationId).eq("status", "active").maybeSingle();
	if (error || !data) throw new Error(`The selected ${label} is not an active ${label} in your workspace`);
	return data;
}
/**
* Creates a brand-new account with an administrator-chosen initial password.
* Existing accounts are never modified: an email already in use is rejected before anything is written.
* If any later step fails (including ambiguous/timeout failures), every row keyed by the newly created
* user ID in this workspace is removed and then that new account is deleted.
*/
var createUser_createServerFn_handler = createServerRpc({
	id: "77bcf32cd21880ecbd307cd9201bfc3a3703d712cb4c898da03bf7b818e0dc1f",
	name: "createUser",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => createUser.__executeServer(opts));
var createUser = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => createUserSchema.parse(input)).handler(createUser_createServerFn_handler, async ({ data, context }) => {
	const me = await callerAdmin(context.supabase, context.userId);
	const selectedRole = await resolveRole(context.supabase, me.organization_id, data.role);
	if ((await workspaceUsers(context.supabase, me.organization_id)).some((u) => u.email?.toLowerCase() === data.email)) throw new Error("This person is already a member of your workspace");
	if (data.username && (await (await import("./sign-in.server-C79EFNXl.mjs")).profilesWithUsername(data.username)).length) throw new Error("This username is already taken");
	const department = await workspaceRecord(context.supabase, "departments", data.departmentId, me.organization_id, "department");
	const fullName = fullNameOf(data);
	const profileDetails = {
		first_name: data.firstName,
		last_name: data.lastName || null,
		username: data.username || null,
		contact: data.contact || null,
		info_1: data.info1 || null,
		plant_codes: data.plantCodes,
		profit_centres: data.profitCentres,
		asset_classes: data.assetClasses,
		department_id: department?.id ?? null,
		department_code: department?.code ?? null,
		department_name: department?.name ?? null,
		purchase_group: data.purchaseGroup || null,
		distribution_channel: data.distributionChannel || null,
		created_by: context.userId
	};
	const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
	const { data: created, error: authError } = await supabaseAdmin.auth.admin.createUser({
		email: data.email,
		password: data.password,
		email_confirm: true,
		user_metadata: { full_name: fullName },
		app_metadata: { must_change_password: data.forcePasswordChange }
	});
	if (authError || !created?.user) {
		const code = authError?.code ?? "";
		if (code === "email_exists" || /already (been )?registered|already exists/i.test(authError?.message ?? "")) throw new Error("An account with this email already exists. Existing accounts can't be created again or have their password changed here.");
		if (code === "weak_password") throw new Error("This password appears in known data breaches and can't be used. Choose a different password (8–72 characters).");
		console.error("createUser: account creation failed", code || errMessage(authError));
		throw new Error("The account could not be created. Please retry.");
	}
	const newId = created.user.id;
	try {
		const { error: profileError } = await supabaseAdmin.from("profiles").insert({
			id: newId,
			organization_id: me.organization_id,
			full_name: fullName,
			preferences: { user_details: profileDetails }
		});
		if (profileError) throw profileError;
		const { error: roleError } = await supabaseAdmin.from("user_roles").insert({
			user_id: newId,
			organization_id: me.organization_id,
			...selectedRole,
			active: data.status === "active"
		});
		if (roleError) throw roleError;
	} catch (original) {
		const cleanup = [];
		const run = async (step, fn) => {
			try {
				const { error } = await fn();
				if (error) cleanup.push(`${step}: ${errMessage(error)}`);
			} catch (e) {
				cleanup.push(`${step}: ${errMessage(e)}`);
			}
		};
		await run("membership", () => supabaseAdmin.from("user_roles").delete().eq("user_id", newId).eq("organization_id", me.organization_id));
		await run("profile", () => supabaseAdmin.from("profiles").delete().eq("id", newId));
		await run("account", () => supabaseAdmin.auth.admin.deleteUser(newId));
		console.error("createUser: setup failed", {
			userId: newId,
			reason: errMessage(original),
			cleanupFailures: cleanup
		});
		throw new Error(cleanup.length ? "The user could not be created and cleanup was incomplete. Please contact your administrator before retrying." : "The user could not be created. Nothing was saved — please retry.");
	}
	return { userId: newId };
});
var passwordChangeStatus_createServerFn_handler = createServerRpc({
	id: "d2294aef44b9302829fe9d4a363848fcca71cfd8bb3033596ad0a494aa4877ad",
	name: "passwordChangeStatus",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => passwordChangeStatus.__executeServer(opts));
var passwordChangeStatus = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(passwordChangeStatus_createServerFn_handler, async ({ context }) => ({ required: mustChangePassword(context.claims) }));
var completeFirstLoginPassword_createServerFn_handler = createServerRpc({
	id: "f3ce2e56157f27047b15ec933db564311dcfafaa7ee8f31f2d9157eecf265af4",
	name: "completeFirstLoginPassword",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => completeFirstLoginPassword.__executeServer(opts));
var completeFirstLoginPassword = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => firstLoginPasswordSchema.parse(input)).handler(completeFirstLoginPassword_createServerFn_handler, async ({ data, context }) => {
	const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
	const { data: current, error: readError } = await supabaseAdmin.auth.admin.getUserById(context.userId);
	if (readError || !current?.user) throw new Error("Your account could not be verified. Please sign in again.");
	if (current.user.app_metadata?.["must_change_password"] !== true) throw new Error("No password change is pending for this account");
	const { error } = await supabaseAdmin.auth.admin.updateUserById(context.userId, {
		password: data.password,
		app_metadata: {
			...current.user.app_metadata,
			must_change_password: false
		}
	});
	if (error) {
		if (error.code === "same_password") throw new Error("Choose a password different from the one your administrator set");
		console.error("first-login password update failed", error.code ?? "unknown");
		throw new Error("Your password could not be saved. Please retry.");
	}
	return { ok: true };
});
var saveScreenPermissions_createServerFn_handler = createServerRpc({
	id: "71f6a9c06c86167c2a572fb70d9a35e34ca1b5600d64b050f4ea28308578202d",
	name: "saveScreenPermissions",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => saveScreenPermissions.__executeServer(opts));
var saveScreenPermissions = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => permissionUpdateSchema.parse(input)).handler(saveScreenPermissions_createServerFn_handler, async ({ data, context }) => {
	const me = await callerAdmin(context.supabase, context.userId);
	const { error } = await context.supabase.rpc("save_screen_permissions", {
		_organization_id: me.organization_id,
		_permissions: data.permissions
	});
	if (error) throw new Error(error.message);
	return { ok: true };
});
var updateUserDetails_createServerFn_handler = createServerRpc({
	id: "d06ffa6c9d374d5910e4aa448152926fe0db0ef26260f9d093ef037148fd5b11",
	name: "updateUserDetails",
	filename: "src/lib/user-management.functions.ts"
}, (opts) => updateUserDetails.__executeServer(opts));
var updateUserDetails = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => editUserDetailsSchema.parse(input)).handler(updateUserDetails_createServerFn_handler, async ({ data, context }) => {
	const { me, target, activeSuperAdmins } = await loadChange(context.supabase, context.userId, data.userId);
	const selectedRole = await resolveRole(context.supabase, me.organization_id, data.role);
	const blocker = changeBlocker({
		callerId: context.userId,
		canManage: me.editable,
		assignable: [...appRoles, data.role],
		targetId: data.userId,
		targetRole: target.role,
		newRole: selectedRole.role,
		newActive: data.status === "active",
		activeSuperAdmins,
		targetActive: target.active
	});
	if (blocker) throw new Error(blocker);
	if (data.username && (await (await import("./sign-in.server-C79EFNXl.mjs")).profilesWithUsername(data.username)).some((id) => id !== data.userId)) throw new Error("This username is already taken");
	const department = await workspaceRecord(context.supabase, "departments", data.departmentId, me.organization_id, "department");
	const details = {
		first_name: data.firstName,
		last_name: data.lastName || null,
		username: data.username || null,
		contact: data.contact || null,
		info_1: data.info1 || null,
		plant_codes: data.plantCodes,
		profit_centres: data.profitCentres,
		asset_classes: data.assetClasses,
		department_id: department?.id ?? null,
		department_code: department?.code ?? null,
		department_name: department?.name ?? null,
		purchase_group: data.purchaseGroup || null,
		distribution_channel: data.distributionChannel || null
	};
	const { error } = await context.supabase.rpc("update_workspace_user_role", {
		_organization_id: me.organization_id,
		_user_id: data.userId,
		_full_name: fullNameOf(data),
		_role: selectedRole.role,
		_custom_role_id: selectedRole.custom_role_id,
		_active: data.status === "active",
		_details: details
	});
	if (error) throw new Error(error.message);
	if (data.password) {
		const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
		const { error: pwError } = await supabaseAdmin.auth.admin.updateUserById(data.userId, {
			password: data.password,
			app_metadata: { must_change_password: data.forcePasswordChange }
		});
		if (pwError) throw new Error(pwError.code === "weak_password" ? "This password appears in known data breaches and can't be used. Choose a different password." : "Details were saved, but the new password could not be set. Please retry.");
	}
	return { ok: true };
});
//#endregion
export { completeFirstLoginPassword_createServerFn_handler, createUser_createServerFn_handler, deleteUser_createServerFn_handler, inviteUser_createServerFn_handler, listUsers_createServerFn_handler, passwordChangeStatus_createServerFn_handler, readUserScopeChoices_createServerFn_handler, resendInvite_createServerFn_handler, saveScreenPermissions_createServerFn_handler, setUserActive_createServerFn_handler, updateUserDetails_createServerFn_handler, updateUser_createServerFn_handler };
