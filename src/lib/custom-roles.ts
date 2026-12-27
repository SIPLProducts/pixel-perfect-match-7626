import { z } from "zod";
import { appRoles, permissionModules, roleInfo } from "./user-management";
export type CustomRole = { id: string; name: string; description: string };
export const customRoleKey = (id: string) => `custom:${id}`;
export const roleSelectionSchema = z.union([z.enum(appRoles), z.string().regex(/^custom:[0-9a-f-]{36}$/i).refine(v => z.string().uuid().safeParse(v.slice(7)).success)]);
export const roleLabel = (role: string, custom: CustomRole[] = []) => role.startsWith("custom:") ? custom.find(r => customRoleKey(r.id) === role)?.name ?? "Custom role" : roleInfo[role as keyof typeof roleInfo]?.label ?? role;
export const customRoleSchema = z.object({ id: z.string().uuid().nullable().default(null), name: z.string().trim().min(2).max(80), description: z.string().trim().max(500).default(""), permissions: z.array(z.object({ module: z.string().refine(v => permissionModules.some(m => m.id === v)), can_view: z.boolean(), can_edit: z.boolean() }).refine(p => !p.can_edit || (p.can_view && Boolean(permissionModules.find(m => m.id === p.module)?.edit)), "Edit requires View on an editable screen")).max(15) }).superRefine((v,c) => { if(new Set(v.permissions.map(p=>p.module)).size!==v.permissions.length)c.addIssue({code:z.ZodIssueCode.custom,message:"Duplicate screen"}); });
