import { resolveRole } from "./custom-roles.server";
import { customRoleKey } from "./custom-roles";
import { requireScreenAccess } from "./screen-access.server";
import { readAllRows } from "./read-all-rows";
import { editUserDetailsSchema, permissionUpdateSchema, appRoles } from "./user-management";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireAppAuth } from "@/lib/app-auth";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { createUserSchema, firstLoginPasswordSchema, fullNameOf, mustChangePassword, changeBlocker, inviteSchema, resendSchema, setActiveSchema, updateUserSchema } from "@/lib/user-management";

const editableRoles = (editable: boolean) => editable ? [...appRoles] : [];

type Client = SupabaseClient<Database>;

export const readUserScopeChoices = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(async ({ context }) => {
  const result = await context.supabase.rpc("user_scope_choices");
  if (result.error) throw new Error("User access choices could not be loaded. Please retry.");
  return result.data as unknown as { plants: import('./user-scope').ScopeOption[]; profitCentres: import('./user-scope').ScopeOption[]; assetClasses: import('./user-scope').ScopeOption[] };
});

async function callerAdmin(supabase: Client, userId: string, action: "view" | "edit" = "edit") {
  const membership = await requireScreenAccess(supabase, userId, "users", action);
  const edit = await supabase.rpc("has_screen_access", { _organization_id: membership.organization_id, _module: "users", _action: "edit" });
  return { ...membership, editable: Boolean(edit.data) };
}

async function workspaceUsers(supabase: Client, _organizationId?: string) {
  const { data, error } = await supabase.rpc("list_workspace_users");
  if (error) throw new Error("Users could not be loaded. Please retry.");
  return data ?? [];
}

function redirectUrl() {
  const origin = getRequestHeader("origin") ?? "https://qrmyassets.siplproducts.com";
  return `${origin}/reset-password`;
}

export const listUsers = createServerFn({ method: "GET" })
  .middleware([requireAppAuth])
  .handler(async ({ context }) => {
    const me = await callerAdmin(context.supabase, context.userId, "view");
    const [{ data: org }, { data: plants }, { data: departments }] = await Promise.all([
      context.supabase.from("organizations").select("name").eq("id", me.organization_id).maybeSingle(),
      context.supabase.from("locations").select("id,code,name").eq("organization_id", me.organization_id).eq("type", "plant").eq("status", "active").order("name"),
      context.supabase.from("departments").select("id,code,name").eq("organization_id", me.organization_id).eq("status", "active").order("name"),
    ]);
    const { data: permissions, error: permissionsError } = await context.supabase.from("role_screen_permissions").select("role,module,can_view,can_edit").eq("organization_id", me.organization_id);
    if (permissionsError) throw new Error("Permissions could not be loaded");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const profiles = await readAllRows((from,to) => supabaseAdmin.from("profiles").select("id,preferences").eq("organization_id",me.organization_id).order("id").range(from,to));
    if (profiles.error) throw new Error("User details could not be loaded");
    const [roles, customPermissions, memberships] = await Promise.all([
      context.supabase.from("custom_roles").select("id,name,description").eq("organization_id", me.organization_id).order("name").order("id"),
      context.supabase.from("custom_role_permissions").select("custom_role_id,module,can_view,can_edit").eq("organization_id", me.organization_id),
      supabaseAdmin.from("user_roles").select("user_id,custom_role_id").eq("organization_id", me.organization_id),
    ]);
    if (roles.error || customPermissions.error || memberships.error) throw new Error("Roles could not be loaded");
    const users = (await workspaceUsers(context.supabase, me.organization_id)).map(user => ({ ...user, role: memberships.data?.find(m => m.user_id === user.user_id)?.custom_role_id ? customRoleKey(memberships.data.find(m => m.user_id === user.user_id)!.custom_role_id!) : user.role, details: profiles.data?.find(p => p.id === user.user_id)?.preferences ?? {} }));
    return { customRoles: roles.data ?? [], customPermissions: (customPermissions.data ?? []).map(p=>({...p,role:customRoleKey(p.custom_role_id)})), permissions: permissions ?? [], editable: me.editable, plants: plants ?? [], departments: departments ?? [], users, callerRole: me.role, callerId: context.userId, assignable: me.editable ? [...appRoles, ...(roles.data ?? []).map(r=>customRoleKey(r.id))] : [], workspaceName: org?.name ?? "Current workspace" };
  });

export const inviteUser = createServerFn({ method: "POST" })
  .middleware([requireAppAuth])
  .inputValidator((input) => inviteSchema.parse(input))
  .handler(async ({ data, context }) => {
    const me = await callerAdmin(context.supabase, context.userId);
    const selectedRole = await resolveRole(context.supabase, me.organization_id, data.role);
    const users = await workspaceUsers(context.supabase, me.organization_id);
    if (users.some((u) => u.email?.toLowerCase() === data.email)) throw new Error("This person is already a member of your workspace");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: invited, error } = await supabaseAdmin.auth.admin.inviteUserByEmail(data.email, { redirectTo: redirectUrl(), data: { full_name: data.fullName } });
    if (error || !invited.user) {
      if (error?.message?.toLowerCase().includes("already")) throw new Error("This email already has an Asset360 account and can't be invited");
      console.error("invite failed", error);
      throw new Error("The invitation could not be sent. Please retry.");
    }
    const newId = invited.user.id;
    const { error: profileError } = await supabaseAdmin.from("profiles").upsert({ id: newId, organization_id: me.organization_id, full_name: data.fullName });
    const { error: roleError } = profileError ? { error: profileError } : await supabaseAdmin.from("user_roles").insert({ user_id: newId, organization_id: me.organization_id, ...selectedRole, active: true });
    if (profileError || roleError) {
      await supabaseAdmin.auth.admin.deleteUser(newId);
      console.error("invite setup failed", profileError ?? roleError);
      throw new Error("The invitation could not be completed. Please retry.");
    }
    return { userId: newId };
  });

export const resendInvite = createServerFn({ method: "POST" })
  .middleware([requireAppAuth])
  .inputValidator((input) => resendSchema.parse(input))
  .handler(async ({ data, context }) => {
    const me = await callerAdmin(context.supabase, context.userId);
    const target = (await workspaceUsers(context.supabase, me.organization_id)).find((u) => u.user_id === data.userId);
    if (!target || !target.email) throw new Error("User not found in this workspace");
    if (!target.invited || !target.active) throw new Error("Only pending invitations can be re-sent");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.inviteUserByEmail(target.email, { redirectTo: redirectUrl() });
    if (error) { console.error("resend failed", error); throw new Error("The invitation could not be re-sent. Please retry later."); }
    return { ok: true };
  });

async function loadChange(supabase: Client, callerId: string, targetId: string) {
  const me = await callerAdmin(supabase, callerId);
  const users = await workspaceUsers(supabase, me.organization_id);
  const target = users.find((u) => u.user_id === targetId);
  if (!target) throw new Error("User not found in this workspace");
  const activeSuperAdmins = users.filter((u) => u.role === "super_admin" && u.active).length;
  return { me, target, activeSuperAdmins };
}

export const updateUser = createServerFn({ method: "POST" })
  .middleware([requireAppAuth])
  .inputValidator((input) => updateUserSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { me, target, activeSuperAdmins } = await loadChange(context.supabase, context.userId, data.userId);
    const selectedRole = await resolveRole(context.supabase, me.organization_id, data.role);
    const blocker = data.userId === context.userId && data.role === target.role
      ? null
      : changeBlocker({ callerId: context.userId, canManage: me.editable, assignable: editableRoles(me.editable), targetId: data.userId, targetRole: target.role, newRole: selectedRole.role, activeSuperAdmins, targetActive: target.active });
    if (blocker) throw new Error(blocker);
    const { error } = await context.supabase.rpc("update_workspace_user_role", { _organization_id: me.organization_id, _user_id: data.userId, _full_name: data.fullName, _role: selectedRole.role, _custom_role_id: selectedRole.custom_role_id!, _active: target.active, _details: {} });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteUser = createServerFn({ method: "POST" })
  .middleware([requireAppAuth])
  .inputValidator((input) => resendSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { me, target, activeSuperAdmins } = await loadChange(context.supabase, context.userId, data.userId);
    if (data.userId === context.userId) throw new Error("You cannot delete your own account");
    const blocker = changeBlocker({ callerId: context.userId, canManage: me.editable, assignable: editableRoles(me.editable), targetId: data.userId, targetRole: target.role, newActive: false, activeSuperAdmins, targetActive: target.active });
    if (blocker) throw new Error(blocker);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await context.supabase.rpc("remove_workspace_user", { _organization_id: me.organization_id, _user_id: data.userId });
    if (error) throw new Error("User could not be deleted");
    const { count } = await supabaseAdmin.from("user_roles").select("id", { count: "exact", head: true }).eq("user_id", data.userId);
    if (!count) {
      const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(data.userId);
      if (authError) console.error(`[users] Account ${data.userId} removed from workspace but sign-in not deleted: ${authError.message}`);
    }
    return { ok: true };
  });

export const setUserActive = createServerFn({ method: "POST" })
  .middleware([requireAppAuth])
  .inputValidator((input) => setActiveSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { me, target, activeSuperAdmins } = await loadChange(context.supabase, context.userId, data.userId);
    const blocker = changeBlocker({ callerId: context.userId, canManage: me.editable, assignable: editableRoles(me.editable), targetId: data.userId, targetRole: target.role, newActive: data.active, activeSuperAdmins, targetActive: target.active });
    if (blocker) throw new Error(blocker);
    const { error } = await context.supabase.rpc("update_workspace_user", { _organization_id: me.organization_id, _user_id: data.userId, _full_name: target.full_name, _role: target.role, _active: data.active, _details: {} });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

const errMessage = (e: unknown) => (e instanceof Error ? e.message : typeof e === "object" && e && "message" in e ? String((e as { message: unknown }).message) : "unknown error");

/** Looks up an active Plant / Department in the caller's own workspace; null when not selected. */
async function workspaceRecord(supabase: Client, table: "locations" | "departments", id: string | null, organizationId: string, label: string) {
  if (!id) return null;
  const { data, error } = table === "locations"
    ? await supabase.from("locations").select("id,code,name").eq("id", id).eq("organization_id", organizationId).eq("status", "active").eq("type", "plant").maybeSingle()
    : await supabase.from("departments").select("id,code,name").eq("id", id).eq("organization_id", organizationId).eq("status", "active").maybeSingle();
  if (error || !data) throw new Error(`The selected ${label} is not an active ${label} in your workspace`);
  return data;
}

/**
 * Creates a brand-new account with an administrator-chosen initial password.
 * Existing accounts are never modified: an email already in use is rejected before anything is written.
 * If any later step fails (including ambiguous/timeout failures), every row keyed by the newly created
 * user ID in this workspace is removed and then that new account is deleted.
 */
export const createUser = createServerFn({ method: "POST" })
  .middleware([requireAppAuth])
  .inputValidator((input) => createUserSchema.parse(input))
  .handler(async ({ data, context }) => {
    const me = await callerAdmin(context.supabase, context.userId);
    const selectedRole = await resolveRole(context.supabase, me.organization_id, data.role);
    const users = await workspaceUsers(context.supabase, me.organization_id);
    if (users.some((u) => u.email?.toLowerCase() === data.email)) throw new Error("This person is already a member of your workspace");
    if (data.username && (await (await import("./sign-in.server")).profilesWithUsername(data.username)).length) throw new Error("This username is already taken");
    const department = await workspaceRecord(context.supabase, "departments", data.departmentId, me.organization_id, "department");
    const fullName = fullNameOf(data);
    const profileDetails = {
      first_name: data.firstName, last_name: data.lastName || null, username: data.username || null, contact: data.contact || null, info_1: data.info1 || null,
      plant_codes: data.plantCodes, profit_centres: data.profitCentres, asset_classes: data.assetClasses,
      department_id: department?.id ?? null, department_code: department?.code ?? null, department_name: department?.name ?? null,
      purchase_group: data.purchaseGroup || null, distribution_channel: data.distributionChannel || null,
      created_by: context.userId,
    };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: created, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: data.email, password: data.password, email_confirm: true,
      user_metadata: { full_name: fullName },
      app_metadata: { must_change_password: data.forcePasswordChange },
    });
    if (authError || !created?.user) {
      const code = (authError as { code?: string } | null)?.code ?? "";
      if (code === "email_exists" || /already (been )?registered|already exists/i.test(authError?.message ?? "")) {
        throw new Error("An account with this email already exists. Existing accounts can't be created again or have their password changed here.");
      }
      if (code === "weak_password") throw new Error("This password appears in known data breaches and can't be used. Choose a different password (8–72 characters).");
      console.error("createUser: account creation failed", code || errMessage(authError));
      throw new Error("The account could not be created. Please retry.");
    }
    const newId = created.user.id; // created by this call only — the sole ID cleanup may touch

    try {
      const { error: profileError } = await supabaseAdmin.from("profiles").insert({ id: newId, organization_id: me.organization_id, full_name: fullName, preferences: { user_details: profileDetails } });
      if (profileError) throw profileError;
      const { error: roleError } = await supabaseAdmin.from("user_roles").insert({ user_id: newId, organization_id: me.organization_id, ...selectedRole, active: data.status === "active" });
      if (roleError) throw roleError;
    } catch (original) {
      const cleanup: string[] = [];
      const run = async (step: string, fn: () => PromiseLike<{ error: unknown }>) => {
        try { const { error } = await fn(); if (error) cleanup.push(`${step}: ${errMessage(error)}`); } catch (e) { cleanup.push(`${step}: ${errMessage(e)}`); }
      };
      // Unconditional, ID-scoped deletes: safe even when an insert's outcome was unknown.
      await run("membership", () => supabaseAdmin.from("user_roles").delete().eq("user_id", newId).eq("organization_id", me.organization_id));
      await run("profile", () => supabaseAdmin.from("profiles").delete().eq("id", newId));
      await run("account", () => supabaseAdmin.auth.admin.deleteUser(newId));
      console.error("createUser: setup failed", { userId: newId, reason: errMessage(original), cleanupFailures: cleanup });
      throw new Error(cleanup.length ? "The user could not be created and cleanup was incomplete. Please contact your administrator before retrying." : "The user could not be created. Nothing was saved — please retry.");
    }
    return { userId: newId };
  });

/** Status for the first-login screen; uses the plain session check so flagged users can reach it. */
export const passwordChangeStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => ({ required: mustChangePassword(context.claims) }));

/** Sets the user's own password and clears the server-only flag. Only flagged accounts may use it. */
export const completeFirstLoginPassword = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => firstLoginPasswordSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: current, error: readError } = await supabaseAdmin.auth.admin.getUserById(context.userId);
    if (readError || !current?.user) throw new Error("Your account could not be verified. Please sign in again.");
    if (current.user.app_metadata?.["must_change_password"] !== true) throw new Error("No password change is pending for this account");
    const { error } = await supabaseAdmin.auth.admin.updateUserById(context.userId, {
      password: data.password,
      app_metadata: { ...current.user.app_metadata, must_change_password: false },
    });
    if (error) {
      if ((error as { code?: string }).code === "same_password") throw new Error("Choose a password different from the one your administrator set");
      console.error("first-login password update failed", (error as { code?: string }).code ?? "unknown");
      throw new Error("Your password could not be saved. Please retry.");
    }
    return { ok: true };
  });

export const saveScreenPermissions = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator(input => permissionUpdateSchema.parse(input)).handler(async ({ data, context }) => {
  const me = await callerAdmin(context.supabase, context.userId);
  const { error } = await context.supabase.rpc("save_screen_permissions", { _organization_id: me.organization_id, _permissions: data.permissions });
  if (error) throw new Error(error.message);
  return { ok: true };
});
export const updateUserDetails = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator(input => editUserDetailsSchema.parse(input)).handler(async ({ data, context }) => {
  const { me, target, activeSuperAdmins } = await loadChange(context.supabase, context.userId, data.userId);
  const selectedRole = await resolveRole(context.supabase, me.organization_id, data.role);
  const blocker = changeBlocker({ callerId: context.userId, canManage: me.editable, assignable: [...appRoles, data.role], targetId: data.userId, targetRole: target.role, newRole: selectedRole.role, newActive: data.status === "active", activeSuperAdmins, targetActive: target.active });
  if (blocker) throw new Error(blocker);
  if (data.username && (await (await import("./sign-in.server")).profilesWithUsername(data.username)).some(id => id !== data.userId)) throw new Error("This username is already taken");
  const department = await workspaceRecord(context.supabase,"departments",data.departmentId,me.organization_id,"department");
  const details = { first_name: data.firstName, last_name: data.lastName || null, username: data.username || null, contact: data.contact || null, info_1: data.info1 || null, plant_codes: data.plantCodes, profit_centres: data.profitCentres, asset_classes: data.assetClasses, department_id: department?.id ?? null, department_code: department?.code ?? null, department_name: department?.name ?? null, purchase_group: data.purchaseGroup || null, distribution_channel: data.distributionChannel || null };
  const { error } = await context.supabase.rpc("update_workspace_user_role", { _organization_id: me.organization_id, _user_id: data.userId, _full_name: fullNameOf(data), _role: selectedRole.role, _custom_role_id: selectedRole.custom_role_id!, _active: data.status === "active", _details: details });
  if (error) throw new Error(error.message);
  if (data.password) {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error: pwError } = await supabaseAdmin.auth.admin.updateUserById(data.userId, { password: data.password, app_metadata: { must_change_password: data.forcePasswordChange } });
    if (pwError) throw new Error((pwError as { code?: string }).code === "weak_password" ? "This password appears in known data breaches and can't be used. Choose a different password." : "Details were saved, but the new password could not be set. Please retry.");
  }
  return { ok: true };
});
