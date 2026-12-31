import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { c as stringType, d as ZodIssueCode, i as literalType, l as unionType, n as booleanType, o as objectType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
import { t as createMiddleware } from "./createMiddleware-CPcHzidz.mjs";
import { t as getRequest } from "./request-response-DPpvVyLa.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/app-auth-_TJFnUwS.js
function isNewSupabaseApiKey(value) {
	return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function createSupabaseFetch(supabaseKey) {
	return (input, init) => {
		const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0);
		if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
		if (isNewSupabaseApiKey(supabaseKey) && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
		headers.set("apikey", supabaseKey);
		return fetch(input, {
			...init,
			headers
		});
	};
}
var requireSupabaseAuth = createMiddleware({ type: "function" }).server(async ({ next }) => {
	const SUPABASE_URL = process.env["SUPABASE_URL"];
	const SUPABASE_PUBLISHABLE_KEY = process.env["SUPABASE_PUBLISHABLE_KEY"];
	if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
		const message = `Missing Supabase environment variable(s): ${[...!SUPABASE_URL ? ["SUPABASE_URL"] : [], ...!SUPABASE_PUBLISHABLE_KEY ? ["SUPABASE_PUBLISHABLE_KEY"] : []].join(", ")}. Connect Supabase in Lovable Cloud.`;
		console.error(`[Supabase] ${message}`);
		throw new Error(message);
	}
	const request = getRequest();
	if (!request?.headers) throw new Error("Unauthorized: No request headers available");
	const authHeader = request.headers.get("authorization");
	if (!authHeader) throw new Error("Unauthorized: No authorization header provided");
	if (!authHeader.startsWith("Bearer ")) throw new Error("Unauthorized: Only Bearer tokens are supported");
	const token = authHeader.replace("Bearer ", "");
	if (!token) throw new Error("Unauthorized: No token provided");
	if (token.split(".").length !== 3) throw new Error("Unauthorized: Invalid token");
	const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
		global: {
			fetch: createSupabaseFetch(SUPABASE_PUBLISHABLE_KEY),
			headers: { Authorization: `Bearer ${token}` }
		},
		auth: {
			storage: void 0,
			persistSession: false,
			autoRefreshToken: false
		}
	});
	const { data, error } = await supabase.auth.getClaims(token);
	if (error || !data?.claims) throw new Error("Unauthorized: Invalid token");
	if (!data.claims.sub) throw new Error("Unauthorized: No user ID found in token");
	return next({ context: {
		supabase,
		userId: data.claims.sub,
		claims: data.claims
	} });
});
var categoryRoles = /* @__PURE__ */ new Set([
	"super_admin",
	"admin",
	"asset_manager"
]);
var normalizePrefix = (value) => value.trim().toUpperCase();
var categorySchema = objectType({
	name: stringType().trim().min(2, "Name must be at least 2 characters").max(60, "Name must be 60 characters or fewer"),
	prefix: stringType().transform(normalizePrefix).pipe(stringType().regex(/^[A-Z0-9]{2,6}$/, "Prefix must be 2–6 letters or digits")),
	description: stringType().trim().max(500, "Description must be 500 characters or fewer").optional().default(""),
	parentId: stringType().uuid().nullable().optional().transform((v) => v ?? null)
});
var updateCategorySchema = categorySchema.extend({ categoryId: stringType().uuid() });
var deleteCategorySchema = objectType({ categoryId: stringType().uuid() });
/** Returns which unique field (if any) collides with another category in the workspace. */
function categoryConflict(rows, name, prefix, ignoreId) {
	const others = rows.filter((row) => row.id !== ignoreId);
	if (others.some((row) => row.name.trim().toLowerCase() === name.trim().toLowerCase())) return "name";
	if (others.some((row) => row.prefix.toUpperCase() === normalizePrefix(prefix))) return "prefix";
	return null;
}
/** Categories assets may use: subcategories and top-level categories without subcategories. */
function assignableCategories(rows) {
	const parents = new Set(rows.map((r) => r.parent_id).filter(Boolean));
	return rows.filter((r) => !parents.has(r.id));
}
function parentCategoryName(rows, categoryId) {
	const row = rows.find((r) => r.id === categoryId);
	return rows.find((r) => r.id === row?.parent_id)?.name ?? null;
}
var categoryPath = (parent, name) => name ? parent ? `${parent} › ${name}` : name : "—";
/** Why `parentId` can't be the parent of `categoryId`, or null when allowed (two levels, no loops, no assets on parents). */
function parentBlocker(rows, categoryId, parentId, usedIds) {
	if (!parentId) return null;
	if (parentId === categoryId) return "A category cannot be its own parent";
	const parent = rows.find((r) => r.id === parentId);
	if (!parent) return "Parent category not found in this workspace";
	if (parent.parent_id) return "Choose a top-level parent category";
	if (categoryId && rows.some((r) => r.parent_id === categoryId)) return "A category with subcategories cannot become a subcategory";
	if (usedIds.has(parentId)) return "That category is used by assets, so it cannot become a parent";
	return null;
}
/** Parents first (alphabetical), each followed by its subcategories. */
function categoryTree(rows) {
	const byName = (a, b) => a.name.localeCompare(b.name);
	const ids = new Set(rows.map((r) => r.id));
	return rows.filter((r) => !r.parent_id || !ids.has(r.parent_id)).sort(byName).flatMap((top) => [{
		row: top,
		depth: 0
	}, ...rows.filter((r) => r.parent_id === top.id).sort(byName).map((row) => ({
		row,
		depth: 1
	}))]);
}
var locationRoles = /* @__PURE__ */ new Set([
	"super_admin",
	"admin",
	"asset_manager",
	"facility_manager"
]);
var locationTypes = [
	"company",
	"business_unit",
	"plant",
	"building",
	"floor",
	"room",
	"area"
];
var locationStatuses = ["active", "inactive"];
var normalizeCode = (value) => value.trim().toUpperCase();
var locationSchema = objectType({
	code: stringType().transform(normalizeCode).pipe(stringType().regex(/^[A-Z0-9-]{2,20}$/, "Code must be 2–20 letters, digits or dashes")),
	name: stringType().trim().min(2, "Name must be at least 2 characters").max(100, "Name must be 100 characters or fewer"),
	type: enumType(locationTypes, { message: "Select a location type" }),
	parentId: stringType().uuid().nullable().optional().transform((v) => v ?? null),
	status: enumType(locationStatuses).default("active")
});
var updateLocationSchema = locationSchema.extend({ locationId: stringType().uuid() });
var locationStatusSchema = objectType({
	locationId: stringType().uuid(),
	status: enumType(locationStatuses)
});
function locationConflict(rows, code, ignoreId) {
	return rows.some((r) => r.id !== ignoreId && r.code.toUpperCase() === normalizeCode(code));
}
/** True when setting `parentId` as the parent of `locationId` would create a loop. */
function wouldCreateCycle(rows, locationId, parentId) {
	if (!parentId || !locationId) return false;
	const byId = new Map(rows.map((r) => [r.id, r]));
	const seen = /* @__PURE__ */ new Set();
	let current = parentId;
	while (current) {
		if (current === locationId) return true;
		if (seen.has(current)) return true;
		seen.add(current);
		current = byId.get(current)?.parent_id ?? null;
	}
	return false;
}
/** Reasons a location cannot be deactivated right now, or null when allowed. */
function deactivationBlocker(locationId, locations, openTransferDestinations) {
	const activeChildren = locations.filter((l) => l.parent_id === locationId && (l.status ?? "active") === "active").length;
	if (activeChildren) return `Deactivate or move its ${activeChildren} active child location${activeChildren > 1 ? "s" : ""} first`;
	if (openTransferDestinations.includes(locationId)) return "Complete or reject open transfers to this location first";
	return null;
}
/** Active locations for new choices, keeping an already-selected inactive one visible. */
function selectableLocations(locations, keepId) {
	return locations.filter((l) => (l.status ?? "active") === "active" || l.id === keepId);
}
var employeeRoles = /* @__PURE__ */ new Set([
	"super_admin",
	"admin",
	"asset_manager",
	"facility_manager"
]);
var employeeStatuses = ["active", "inactive"];
var normalizeEmployeeCode = (value) => value.trim().toUpperCase();
var optionalText$1 = (max, label) => stringType().trim().max(max, `${label} must be ${max} characters or fewer`).nullish().transform((v) => v || null);
var optionalId = stringType().uuid().nullable().optional().transform((v) => v ?? null);
var employeeSchema = objectType({
	code: stringType().transform(normalizeEmployeeCode).pipe(stringType().regex(/^[A-Z0-9-]{2,20}$/, "Code must be 2–20 letters, digits or dashes")),
	fullName: stringType().trim().min(2, "Name must be at least 2 characters").max(100, "Name must be 100 characters or fewer"),
	email: stringType().trim().max(255).nullish().transform((v) => v || null).pipe(stringType().email("Enter a valid email").nullable()),
	mobile: stringType().trim().nullish().transform((v) => v || null).pipe(stringType().regex(/^\+?[0-9 -]{7,20}$/, "Enter a valid mobile number").nullable()),
	designation: optionalText$1(100, "Designation"),
	departmentId: optionalId,
	locationId: optionalId,
	managerId: optionalId,
	status: enumType(employeeStatuses).default("active")
});
var updateEmployeeSchema = employeeSchema.extend({ employeeId: stringType().uuid() });
var employeeStatusSchema = objectType({
	employeeId: stringType().uuid(),
	status: enumType(employeeStatuses)
});
function employeeCodeConflict(rows, code, ignoreId) {
	return rows.some((r) => r.id !== ignoreId && r.employee_code.toUpperCase() === normalizeEmployeeCode(code));
}
/** True when making `managerId` the manager of `employeeId` would create a reporting loop. */
function wouldCreateManagerLoop(rows, employeeId, managerId) {
	if (!managerId || !employeeId) return false;
	const byId = new Map(rows.map((r) => [r.id, r]));
	const seen = /* @__PURE__ */ new Set();
	let current = managerId;
	while (current) {
		if (current === employeeId || seen.has(current)) return true;
		seen.add(current);
		current = byId.get(current)?.manager_id ?? null;
	}
	return false;
}
/** Reason an employee cannot be deactivated, or null when allowed. */
function employeeDeactivationBlocker(employeeId, openTransferCustodians) {
	return openTransferCustodians.includes(employeeId) ? "Complete or reject open transfers to this employee first" : null;
}
/** Active employees for new choices, keeping an already-selected inactive one visible. */
function selectableEmployees(rows, keepId) {
	return rows.filter((r) => (r.status ?? "active") === "active" || r.id === keepId);
}
var transferRoles = [
	"super_admin",
	"admin",
	"asset_manager",
	"facility_manager",
	"it_manager"
];
var transferSchema = objectType({
	assetId: stringType().uuid(),
	toLocationId: stringType().uuid("Select a destination location"),
	toEmployeeId: stringType().uuid().optional(),
	transferDate: stringType().date(),
	reason: stringType().trim().min(3, "Enter a reason with at least 3 characters").max(200),
	remarks: stringType().trim().max(1e3).optional()
});
var editTransferSchema = transferSchema.omit({ assetId: true }).extend({
	transferId: stringType().uuid(),
	expectedUpdatedAt: stringType().datetime({ offset: true })
});
function canEditTransfer(status) {
	return status === "pending" || status === "approved";
}
function transferActions(status) {
	return status === "pending" ? [
		"approve",
		"complete",
		"reject"
	] : status === "approved" ? ["complete", "reject"] : [];
}
var appRoles = [
	"super_admin",
	"admin",
	"asset_manager",
	"facility_manager",
	"it_manager",
	"finance",
	"auditor",
	"employee",
	"viewer",
	"client_tester"
];
var selectionSchema = unionType([enumType(appRoles), stringType().regex(/^custom:[0-9a-f-]{36}$/i).refine((v) => stringType().uuid().safeParse(v.slice(7)).success)]);
var roleInfo = {
	super_admin: {
		label: "Super admin",
		description: "Full control of the workspace, including every user and role."
	},
	admin: {
		label: "Admin",
		description: "Full workspace control, including users, roles and screen permissions."
	},
	asset_manager: {
		label: "Asset manager",
		description: "Owns the asset register, categories, master data and transfers."
	},
	facility_manager: {
		label: "Facility manager",
		description: "Manages locations, employees and transfers for facilities."
	},
	it_manager: {
		label: "IT manager",
		description: "Handles IT assets and approves transfers."
	},
	finance: {
		label: "Finance",
		description: "Works with asset values and registers; no master-data changes."
	},
	auditor: {
		label: "Auditor",
		description: "Reviews assets, history and reports; no master-data changes."
	},
	employee: {
		label: "Employee",
		description: "Day-to-day asset and service request work."
	},
	viewer: {
		label: "Viewer",
		description: "Workspace member with standard asset access; no master-data changes."
	},
	client_tester: {
		label: "Client tester",
		description: "Client testing access, same as asset staff; no master data, transfers or users."
	}
};
/** Roles allowed by the Users & Access server functions and the workspace-users listing function. */
var userAdminRoles = /* @__PURE__ */ new Set(["super_admin", "admin"]);
/** Roles allowed by the category_templates security rule (and the category server checks). */
var templateRoles = /* @__PURE__ */ new Set([
	"super_admin",
	"admin",
	"asset_manager"
]);
var canManageUsers = (role) => !!role && userAdminRoles.has(role);
/** Returns an error message when the change is not allowed, otherwise null. */
function changeBlocker(c) {
	if (!c.canManage) return "You do not have permission to manage users";
	const roleChanges = c.newRole !== void 0 && c.newRole !== c.targetRole;
	const statusChanges = c.newActive !== void 0 && c.newActive !== c.targetActive;
	if (c.callerId === c.targetId && (roleChanges || statusChanges)) return "You cannot change your own role or status";
	if (!appRoles.includes(c.targetRole) && !selectionSchema.safeParse(c.targetRole).success) return "You cannot manage this user's role";
	if (roleChanges && !c.assignable.includes(c.newRole)) return "You cannot assign this role";
	if (c.targetRole === "super_admin" && c.targetActive && (roleChanges || c.newActive === false) && c.activeSuperAdmins <= 1) return "The workspace must keep at least one active Super admin";
	return null;
}
var inviteSchema = objectType({
	fullName: stringType().trim().min(2, "Enter the full name").max(100),
	email: stringType().trim().toLowerCase().email("Enter a valid email").max(255),
	role: selectionSchema
});
var updateUserSchema = objectType({
	userId: stringType().uuid(),
	fullName: stringType().trim().min(2, "Enter the full name").max(100),
	role: selectionSchema
});
var setActiveSchema = objectType({
	userId: stringType().uuid(),
	active: booleanType()
});
var resendSchema = objectType({ userId: stringType().uuid() });
var all = () => true;
var permissionModules = [
	{
		id: "dashboard",
		label: "Asset Dashboard",
		view: all,
		edit: null
	},
	{
		id: "assets",
		label: "Assets",
		view: all,
		edit: all
	},
	{
		id: "cwip-dashboard",
		label: "CWIP Dashboard",
		view: all,
		edit: null
	},
	{
		id: "cwip",
		label: "CWIP",
		view: all,
		edit: all
	},
	{
		id: "qr",
		label: "QR labels",
		view: all,
		edit: all
	},
	{
		id: "excel",
		label: "Excel import / export",
		view: all,
		edit: all
	},
	{
		id: "categories",
		label: "Categories",
		view: all,
		edit: (r) => categoryRoles.has(r)
	},
	{
		id: "locations",
		label: "Locations",
		view: all,
		edit: (r) => locationRoles.has(r)
	},
	{
		id: "employees",
		label: "Employees",
		view: all,
		edit: (r) => employeeRoles.has(r)
	},
	{
		id: "templates",
		label: "Excel template links",
		view: all,
		edit: (r) => templateRoles.has(r)
	},
	{
		id: "transfers",
		label: "Transfers (create, edit, approve)",
		view: all,
		edit: (r) => transferRoles.includes(r)
	},
	{
		id: "service",
		label: "Service requests",
		view: all,
		edit: all
	},
	{
		id: "reports",
		label: "Reports",
		view: all,
		edit: null
	},
	{
		id: "audit",
		label: "Audit trail",
		view: all,
		edit: null
	},
	{
		id: "settings",
		label: "Settings",
		view: all,
		edit: null
	},
	{
		id: "sap-api",
		label: "SAP API Settings",
		view: (r) => userAdminRoles.has(r),
		edit: (r) => userAdminRoles.has(r)
	},
	{
		id: "users",
		label: "Users & Access",
		view: (r) => userAdminRoles.has(r),
		edit: (r) => userAdminRoles.has(r)
	}
];
var accessFor = (role, moduleId, overrides = []) => {
	const m = permissionModules.find((x) => x.id === moduleId);
	if (!m) return {
		view: false,
		edit: false
	};
	if (canManageUsers(role)) return {
		view: true,
		edit: m.edit ? true : null
	};
	if (role.startsWith("custom:")) {
		const p = overrides.find((x) => x.role === role && x.module === moduleId);
		return {
			view: p?.can_view ?? false,
			edit: m.edit ? Boolean(p?.can_view && p.can_edit) : null
		};
	}
	const saved = overrides.find((p) => p.role === role && p.module === moduleId);
	return saved ? {
		view: saved.can_view,
		edit: m.edit ? saved.can_view && saved.can_edit : null
	} : {
		view: m.view(role),
		edit: m.edit ? m.edit(role) : null
	};
};
/** Modules every active workspace member can edit (no role check in the server functions). */
var operationalModuleIds = /* @__PURE__ */ new Set([
	"assets",
	"qr",
	"excel",
	"service",
	"cwip"
]);
var editableModuleCount = permissionModules.filter((m) => m.edit).length;
/** Counts derived from the same matrix rows the Permission matrix renders. */
function roleSummary(role, overrides = []) {
	const views = permissionModules.filter((m) => accessFor(role, m.id, overrides).view);
	const edits = permissionModules.filter((m) => accessFor(role, m.id, overrides).edit);
	const restricted = edits.filter((m) => !operationalModuleIds.has(m.id)).map((m) => m.label);
	return {
		viewCount: views.length,
		editCount: edits.length,
		edits: edits.map((m) => m.label),
		restricted
	};
}
var userStatus = (u) => !u.active ? "deactivated" : u.invited ? "invited" : "active";
/** Server-only flag (Auth app_metadata) set when an administrator chose the initial password. */
var PASSWORD_CHANGE_REQUIRED = "PASSWORD_CHANGE_REQUIRED";
function mustChangePassword(claims) {
	return (claims?.app_metadata)?.["must_change_password"] === true;
}
var passwordSchema = stringType().min(8, `Password must be at least 8 characters`).max(72, `Password cannot exceed 72 characters`).refine((v) => new TextEncoder().encode(v).length <= 72, `Password cannot exceed 72 bytes`);
var usernameSchema = stringType().trim().max(30).refine((v) => v === "" || /^[A-Za-z0-9_.]{3,30}$/.test(v), "Username must be 3–30 letters, numbers, underscores (_) or periods (.)");
var optionalText = (max) => stringType().trim().max(max, `Use at most ${max} characters`).default("");
var scopeList = arrayType(stringType().trim().min(1).max(50)).max(500).default([]).transform((v) => [...new Set(v)]);
var createUserSchema = objectType({
	firstName: stringType().trim().min(1, "Enter the first name").max(50, "Use at most 50 characters"),
	lastName: optionalText(50),
	username: usernameSchema.default(""),
	email: stringType().trim().toLowerCase().email("Enter a valid email").max(255),
	contact: stringType().trim().max(20).refine((v) => v === "" || /^\+?[0-9 ()-]{7,20}$/.test(v), "Enter a valid contact number").default(""),
	info1: optionalText(255),
	plantCodes: scopeList,
	departmentId: stringType().uuid().nullable().default(null),
	profitCentres: scopeList,
	assetClasses: scopeList,
	purchaseGroup: optionalText(50),
	distributionChannel: optionalText(50),
	status: enumType(["active", "inactive"]),
	role: selectionSchema,
	password: passwordSchema,
	confirmPassword: stringType(),
	forcePasswordChange: booleanType().default(true)
}).refine((v) => v.password === v.confirmPassword, {
	path: ["confirmPassword"],
	message: "Passwords do not match"
});
var firstLoginPasswordSchema = objectType({ password: passwordSchema });
var fullNameOf = (v) => [v.firstName, v.lastName].filter(Boolean).join(" ");
var editUserDetailsSchema = createUserSchema.innerType().omit({
	password: true,
	confirmPassword: true,
	email: true
}).extend({
	userId: stringType().uuid(),
	password: unionType([literalType(""), passwordSchema]).default(""),
	confirmPassword: stringType().default("")
}).refine((v) => v.password === v.confirmPassword, {
	path: ["confirmPassword"],
	message: "Passwords do not match"
});
var permissionUpdateSchema = objectType({ permissions: arrayType(objectType({
	role: enumType(appRoles),
	module: stringType().refine((v) => permissionModules.some((m) => m.id === v)),
	can_view: booleanType(),
	can_edit: booleanType()
}).refine((v) => !v.can_edit || v.can_view, "Edit requires View")).max(200) }).superRefine((v, ctx) => {
	const keys = /* @__PURE__ */ new Set();
	for (const p of v.permissions) {
		const key = `${p.role}:${p.module}`;
		if (keys.has(key)) ctx.addIssue({
			code: ZodIssueCode.custom,
			message: "Duplicate permission"
		});
		keys.add(key);
		if (canManageUsers(p.role)) ctx.addIssue({
			code: ZodIssueCode.custom,
			message: "Admin access stays full"
		});
		if (!permissionModules.find((m) => m.id === p.module)?.edit && p.can_edit) ctx.addIssue({
			code: ZodIssueCode.custom,
			message: "This screen has no edit action"
		});
	}
});
/**
* Authenticated middleware for every protected server function. It adds one check on top of the
* generated session check: accounts flagged by an administrator (server-only app_metadata, which
* users cannot edit) are refused until they finish the first-login password change.
*/
var requireAppAuth = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ next, context }) => {
	if (mustChangePassword(context.claims)) throw new Error(PASSWORD_CHANGE_REQUIRED);
	return next();
});
//#endregion
export { normalizeEmployeeCode as A, roleSummary as B, inviteSchema as C, locationTypes as D, locationStatusSchema as E, permissionUpdateSchema as F, transferSchema as G, selectableLocations as H, requireAppAuth as I, updateLocationSchema as J, updateCategorySchema as K, requireSupabaseAuth as L, parentBlocker as M, parentCategoryName as N, mustChangePassword as O, permissionModules as P, wouldCreateManagerLoop as Q, resendSchema as R, fullNameOf as S, locationSchema as T, setActiveSchema as U, selectableEmployees as V, transferActions as W, userStatus as X, updateUserSchema as Y, wouldCreateCycle as Z, employeeCodeConflict as _, canManageUsers as a, employeeStatusSchema as b, categorySchema as c, createUserSchema as d, deactivationBlocker as f, editableModuleCount as g, editUserDetailsSchema as h, canEditTransfer as i, normalizePrefix as j, normalizeCode as k, categoryTree as l, editTransferSchema as m, appRoles as n, categoryConflict as o, deleteCategorySchema as p, updateEmployeeSchema as q, assignableCategories as r, categoryPath as s, accessFor as t, changeBlocker as u, employeeDeactivationBlocker as v, locationConflict as w, firstLoginPasswordSchema as x, employeeSchema as y, roleInfo as z };
