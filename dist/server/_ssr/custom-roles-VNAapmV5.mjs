import { c as stringType, d as ZodIssueCode, l as unionType, n as booleanType, o as objectType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
import { P as permissionModules, n as appRoles, z as roleInfo } from "./app-auth-_TJFnUwS.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/custom-roles-VNAapmV5.js
var customRoleKey = (id) => `custom:${id}`;
unionType([enumType(appRoles), stringType().regex(/^custom:[0-9a-f-]{36}$/i).refine((v) => stringType().uuid().safeParse(v.slice(7)).success)]);
var roleLabel = (role, custom = []) => role.startsWith("custom:") ? custom.find((r) => customRoleKey(r.id) === role)?.name ?? "Custom role" : roleInfo[role]?.label ?? role;
var customRoleSchema = objectType({
	id: stringType().uuid().nullable().default(null),
	name: stringType().trim().min(2).max(80),
	description: stringType().trim().max(500).default(""),
	permissions: arrayType(objectType({
		module: stringType().refine((v) => permissionModules.some((m) => m.id === v)),
		can_view: booleanType(),
		can_edit: booleanType()
	}).refine((p) => !p.can_edit || p.can_view && Boolean(permissionModules.find((m) => m.id === p.module)?.edit), "Edit requires View on an editable screen")).max(17)
}).superRefine((v, c) => {
	if (new Set(v.permissions.map((p) => p.module)).size !== v.permissions.length) c.addIssue({
		code: ZodIssueCode.custom,
		message: "Duplicate screen"
	});
});
//#endregion
export { customRoleSchema as n, roleLabel as r, customRoleKey as t };
