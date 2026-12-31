import { WorkspacePageActions } from "./workspace-heading";
import { CustomRoleDialog } from "./custom-role-dialog";
import { customRoleKey, roleLabel, type CustomRole } from "@/lib/custom-roles";
import { deleteCustomRole } from "@/lib/custom-roles.functions";
import { PermissionsEditor } from "./permissions-editor";
import { getRouteApi } from "@tanstack/react-router";
import { editUserDetailsSchema, type PermissionOverride } from "@/lib/user-management";
import { Fragment, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Building2, Check, Eye, EyeOff, Lock, LoaderCircle, Mail, Pencil, Plus, Power, Search, Trash2, ShieldCheck, UserPlus, Users as UsersIcon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { appRoles, editableModuleCount, createUserSchema, PASSWORD_MAX, permissionModules, roleInfo, roleSummary, userStatus, type AppRole } from "@/lib/user-management";
import { MultiSelectFilter } from "./shared/plant-multi-select";
import { readUserScope, userScopeOptions, type ScopeOption } from "@/lib/user-scope";
import { createUser, deleteUser, listUsers, readUserScopeChoices, resendInvite, setUserActive, updateUserDetails } from "@/lib/user-management.functions";

type Option = { id: string; code: string; name: string };
type User = { user_id: string; email: string; full_name: string; role: string; active: boolean; invited: boolean; last_sign_in_at: string | null; created_at: string; details?: unknown };
const statusLabel = { active: "Active", invited: "Invited", deactivated: "Deactivated" } as const;
const statusVariant = { active: "border-success/30 bg-success/10 text-success", invited: "border-warning/30 bg-warning/10 text-warning", deactivated: "border-destructive/30 bg-destructive/10 text-destructive" } as const;
const fmtDate = (v: string | null) => v ? new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(v)) : "—";
const initials = (u: User) => (u.full_name || u.email).split(/[\s@.]+/).filter(Boolean).slice(0, 2).map(w => w[0]?.toUpperCase()).join("");

type Scope = { plants: ScopeOption[]; profitCentres: ScopeOption[]; assetClasses: ScopeOption[] };
const short = (label: string, v: string[]) => v.length ? `${label}: ${v.slice(0, 2).join(", ")}${v.length > 2 ? ` +${v.length - 2}` : ""}` : "";
function scopeText(u: User) {
  const raw = u.details && typeof u.details === "object" ? u.details as Record<string, unknown> : {};
  const d = raw["user_details"] && typeof raw["user_details"] === "object" ? raw["user_details"] as Record<string, unknown> : {};
  const sc = readUserScope(d);
  return [short("Plant", sc.plantCodes), short("PC", sc.profitCentres), short("Class", sc.assetClasses)].filter(Boolean).join(" · ");
}
export function UsersAccess({ assets = [] }: { assets?: ReadonlyArray<Record<string, unknown>> }) {
  const localScope = useMemo(() => userScopeOptions(assets), [assets]);
  const list = useServerFn(listUsers);
  const { user: sessionUser } = getRouteApi("/_authenticated").useRouteContext();
  const readChoices = useServerFn(readUserScopeChoices);
  const options=useQuery({queryKey:['workspace',sessionUser.id,'user-scope-choices'],queryFn:()=>readChoices(),staleTime:60_000,refetchInterval:60_000});
  const scope=options.data?{plants:options.data.plants,profitCentres:options.data.profitCentres,assetClasses:options.data.assetClasses}:localScope;
  const query = useQuery({ queryKey: ["workspace-users", sessionUser.id], queryFn: () => list(), refetchInterval: 60_000 });
  const [tab, setTab] = useState("users");
  const [focusRole, setFocusRole] = useState<string | null>(null);
  const users = (query.data?.users ?? []) as User[];
  const counts = { total: users.length, active: users.filter(u => userStatus(u) === "active").length, invited: users.filter(u => userStatus(u) === "invited").length, deactivated: users.filter(u => !u.active).length };

  if (query.isLoading) return <div aria-busy="true" className="space-y-4"><div className="h-10 w-64 animate-pulse rounded bg-muted/40"/><div className="h-48 animate-pulse rounded bg-muted/30"/></div>;
  if (query.error) return <div className="glass-panel rounded-2xl p-8 text-center"><p className="text-sm text-destructive">{query.error.message}</p><Button className="mt-4" variant="outline" onClick={() => query.refetch()}>Retry</Button></div>;

  if (!query.data) return null;
  const loaded = query.data;
  return <div className="space-y-6">
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {([["Total users", counts.total], ["Active", counts.active], ["Invited", counts.invited], ["Deactivated", counts.deactivated]] as const).map(([label, value]) =>
        <div key={label} className="workspace-summary-card workspace-summary-text glass-panel rounded-xl"><p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p><p className="mt-1 font-display text-2xl font-bold">{value}</p></div>)}
    </div>
    <Tabs value={tab} onValueChange={setTab}>
      <TabsList><TabsTrigger value="users">Users</TabsTrigger><TabsTrigger value="roles">Roles</TabsTrigger><TabsTrigger value="matrix">Permission matrix</TabsTrigger></TabsList>
      <TabsContent value="users" className="mt-4"><UsersTab editable={loaded.editable} users={users} callerId={loaded.callerId} assignable={loaded.assignable} customRoles={loaded.customRoles} workspace={loaded.workspaceName} scope={scope} departments={loaded.departments}/></TabsContent>
      <TabsContent value="roles" className="mt-4"><RolesTab editable={loaded.editable} customRoles={loaded.customRoles} customPermissions={loaded.customPermissions} permissions={loaded.permissions} users={users} onView={(r) => { setFocusRole(r); setTab("matrix"); }}/></TabsContent>
      <TabsContent value="matrix" className="mt-4"><PermissionsEditor customRoles={loaded.customRoles} customPermissions={loaded.customPermissions} permissions={loaded.permissions} focusRole={focusRole} editable={loaded.editable}/></TabsContent>
    </Tabs>
  </div>;
}

function UsersTab({ editable, users, callerId, assignable, customRoles, workspace, scope, departments }: { editable: boolean; users: User[]; callerId: string; assignable: string[]; customRoles: CustomRole[]; workspace: string; scope: Scope; departments: Option[] }) {
  const [search, setSearch] = useState(""); const [role, setRole] = useState("all"); const [status, setStatus] = useState("all");
  const [editing, setEditing] = useState<User | "new" | null>(null); const [toggling, setToggling] = useState<User | null>(null); const [deleting, setDeleting] = useState<User | null>(null);
  const qc = useQueryClient(); const setActiveFn = useServerFn(setUserActive); const resendFn = useServerFn(resendInvite); const deleteFn = useServerFn(deleteUser);
  const refresh = () => qc.invalidateQueries({ queryKey: ["workspace-users"] });
  const toggle = useMutation({ mutationFn: (u: User) => setActiveFn({ data: { userId: u.user_id, active: !u.active } }), onSuccess: (_, u) => { toast.success(u.active ? "User deactivated" : "User reactivated"); setToggling(null); void refresh(); }, onError: (e) => toast.error(e.message) });
  const remove = useMutation({ mutationFn: (u: User) => deleteFn({ data: { userId: u.user_id } }), onSuccess: () => { toast.success("User deleted"); setDeleting(null); void refresh(); }, onError: (e) => toast.error(e.message) });
  const resend = useMutation({ mutationFn: (u: User) => resendFn({ data: { userId: u.user_id } }), onSuccess: () => toast.success("Invitation re-sent"), onError: (e) => toast.error(e.message) });
  const rows = useMemo(() => users.filter(u => (role === "all" || u.role === role) && (status === "all" || userStatus(u) === status) && `${u.full_name} ${u.email}`.toLowerCase().includes(search.toLowerCase())), [users, role, status, search]);

  return <div className="glass-panel rounded-2xl">
    <div className="flex items-center justify-between gap-3 border-b p-4"><div><h2 className="font-display font-semibold">Users</h2><p className="text-sm text-muted-foreground">{rows.length === users.length ? `${users.length} ${users.length === 1 ? "user" : "users"}` : `${rows.length} of ${users.length} users`}</p></div><WorkspacePageActions><Button disabled={!editable} onClick={() => setEditing("new")}><UserPlus/>Create user</Button></WorkspacePageActions></div>
    <div className="compact-filter-card compact-filter-row border-b p-3">
      <div className="relative flex-1"><Search className="absolute left-3 top-2.5 size-4 text-muted-foreground"/><Input aria-label="Search users" className="pl-9" placeholder="Search name or email" value={search} onChange={e => setSearch(e.target.value)}/></div>
      <Select value={role} onValueChange={setRole}><SelectTrigger className="lg:w-48" aria-label="Filter by role"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">All roles</SelectItem>{[...appRoles,...customRoles.map(r=>customRoleKey(r.id))].map(r => <SelectItem key={r} value={r}>{roleLabel(r,customRoles)}</SelectItem>)}</SelectContent></Select>
      <Select value={status} onValueChange={setStatus}><SelectTrigger className="lg:w-40" aria-label="Filter by status"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">All statuses</SelectItem><SelectItem value="active">Active</SelectItem><SelectItem value="invited">Invited</SelectItem><SelectItem value="deactivated">Deactivated</SelectItem></SelectContent></Select>
    </div>
    <div className="overflow-x-auto"><table className="w-full min-w-[1000px] text-sm [&_td]:whitespace-nowrap">
      <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="px-4 py-3">User</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Access scope</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Joined</th><th className="px-4 py-3 text-right">Actions</th><th className="px-4 py-3 text-right">Delete</th></tr></thead>
      <tbody>{rows.length === 0 ? <tr><td colSpan={7} className="px-4 py-12 text-center text-muted-foreground"><UsersIcon className="mx-auto mb-2 size-6"/>No users match these filters.</td></tr> : rows.map(u => {
        const s = userStatus(u); const self = u.user_id === callerId;
        return <tr key={u.user_id} className="border-t">
          <td className="px-4 py-3"><div className="flex items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{initials(u)}</span><div className="min-w-0"><p className="font-medium">{u.full_name || "—"}{self && <span className="ml-2 text-xs text-muted-foreground">(you)</span>}</p><p className="truncate text-xs text-muted-foreground">{u.email}</p></div></div></td>
          <td className="px-4 py-3"><Badge variant="secondary">{roleLabel(u.role,customRoles)}</Badge></td>
          <td className="max-w-[260px] px-4 py-3"><span className="inline-flex items-center gap-1.5 text-muted-foreground"><Building2 className="size-3.5"/>{workspace}</span>{scopeText(u) && <p className="mt-0.5 truncate text-xs text-foreground/80" title={scopeText(u)}>{scopeText(u)}</p>}</td>
          <td className="px-4 py-3"><Badge variant="outline" className={statusVariant[s]}>{statusLabel[s]}</Badge></td>
          <td className="px-4 py-3 text-muted-foreground" title={u.last_sign_in_at ? `Last sign-in ${fmtDate(u.last_sign_in_at)}` : "Never signed in"}>{fmtDate(u.created_at)}</td>
          <td className="px-4 py-3"><div className="flex justify-end gap-1">
            {s === "invited" && editable && <Button size="sm" variant="ghost" disabled={resend.isPending} onClick={() => resend.mutate(u)}><Mail/>Resend</Button>}
            <Button size="sm" variant="ghost" disabled={!editable} onClick={() => setEditing(u)}><Pencil/>Edit</Button>
            <Button size="sm" variant="ghost" disabled={self || !editable} title={self ? "You cannot change your own status" : undefined} onClick={() => setToggling(u)}><Power/>{u.active ? "Deactivate" : "Activate"}</Button>
          </div></td>
          <td className="px-4 py-3 text-right"><Button size="icon" variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive" disabled={self || !editable} aria-label={`Delete ${u.full_name || u.email}`} title={self ? "You cannot delete yourself" : "Delete user"} onClick={() => setDeleting(u)}><Trash2/></Button></td></tr>; })}</tbody>
    </table></div>
    {editing === "new" && <CreateUserDialog customRoles={customRoles} assignable={assignable} workspace={workspace} scope={scope} departments={departments} onClose={() => setEditing(null)}/>}
    {editing && editing !== "new" && <CreateUserDialog customRoles={customRoles} user={editing} self={editing.user_id === callerId} assignable={assignable} workspace={workspace} scope={scope} departments={departments} onClose={() => setEditing(null)}/>}
    <AlertDialog open={!!deleting} onOpenChange={o => !o && setDeleting(null)}><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete {deleting?.full_name || deleting?.email}?</AlertDialogTitle><AlertDialogDescription>They are removed from this workspace and can no longer sign in. Assets, transfers and requests they created stay. This cannot be undone.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" disabled={remove.isPending} onClick={e => { e.preventDefault(); if (deleting) remove.mutate(deleting); }}>{remove.isPending && <LoaderCircle className="animate-spin"/>}Delete</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
    <AlertDialog open={!!toggling} onOpenChange={o => !o && setToggling(null)}><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>{toggling?.active ? "Deactivate" : "Reactivate"} {toggling?.full_name || toggling?.email}?</AlertDialogTitle><AlertDialogDescription>{toggling?.active ? "They lose access to this workspace. Membership in any other workspace is not affected, and their history stays." : "They can sign in again with their current role."}</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction disabled={toggle.isPending} onClick={e => { e.preventDefault(); if (toggling) toggle.mutate(toggling); }}>{toggle.isPending && <LoaderCircle className="animate-spin"/>}{toggling?.active ? "Deactivate" : "Reactivate"}</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
  </div>;
}

const emptyCreate = { firstName: "", lastName: "", username: "", email: "", contact: "", info1: "", departmentId: "", purchaseGroup: "", distributionChannel: "", status: "active", role: "", password: "", confirmPassword: "" };

function CreateUserDialog({ user, self = false, assignable, customRoles, workspace, scope, departments, onClose }: { user?: User; self?: boolean; assignable: string[]; customRoles: CustomRole[]; workspace: string; scope: Scope; departments: Option[]; onClose: () => void }) {
  const raw = user?.details && typeof user.details === "object" ? user.details as Record<string,unknown> : {};
  const details = raw["user_details"] && typeof raw["user_details"] === "object" ? raw["user_details"] as Record<string,unknown> : {};
  const textDetail = (key: string) => typeof details[key] === "string" ? String(details[key]) : "";
  const [form, setForm] = useState({ ...emptyCreate, firstName: textDetail("first_name") || user?.full_name.split(" ")[0] || "", lastName: textDetail("last_name") || (details["first_name"] ? "" : user?.full_name.split(" ").slice(1).join(" ")) || "", username: textDetail("username"), contact: textDetail("contact"), info1: textDetail("info_1"), departmentId: textDetail("department_id"), purchaseGroup: textDetail("purchase_group"), distributionChannel: textDetail("distribution_channel"), email: user?.email ?? "", status: user && !user.active ? "inactive" : "active", role: user?.role ?? (assignable.includes("client_tester") ? "client_tester" : assignable[0] ?? "") });
  const [lists, setLists] = useState(() => readUserScope(details));
  const [force, setForce] = useState(!user); const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const qc = useQueryClient(); const createFn = useServerFn(createUser); const updateFn = useServerFn(updateUserDetails);
  const set = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));
  const payload = () => ({ ...form, ...lists, departmentId: form.departmentId || null, forcePasswordChange: force });
  const save = useMutation({
    mutationFn: async () => user ? updateFn({ data: editUserDetailsSchema.parse({ ...payload(), userId: user.user_id }) }) : createFn({ data: createUserSchema.parse(payload()) }),
    onSuccess: () => { toast.success(user ? "User updated" : `User ${form.email.trim()} created`); onClose(); void Promise.all([qc.invalidateQueries({ queryKey: ["workspace-users"] }), qc.invalidateQueries({ predicate: q=>q.queryKey[0]==="workspace"&&q.queryKey.length===2 })]); },
    onError: (e) => toast.error(e.message),
  });
  function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = user ? editUserDetailsSchema.safeParse({ ...payload(), userId: user.user_id }) : createUserSchema.safeParse(payload());
    if (!parsed.success) { setErrors(Object.fromEntries(parsed.error.issues.map(i => [String(i.path[0]), i.message]))); return; }
    setErrors({}); save.mutate();
  }
  const err = (k: string) => errors[k] && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>;
  const text = (k: keyof typeof form, label: string, max: number, opts: { required?: boolean; type?: string; auto?: string } = {}) => <div><Label htmlFor={`cu-${k}`}>{label}{opts.required && " *"}</Label><Input id={`cu-${k}`} className="mt-1.5" type={opts.type ?? "text"} readOnly={Boolean(user && k === "email")} value={form[k]} maxLength={max} autoComplete={opts.auto ?? "off"} aria-invalid={!!errors[k]} onChange={e => set(k, e.target.value)}/>{err(k)}</div>;
  const multi = (k: keyof typeof lists, label: string, noun: string, items: ScopeOption[]) => { const known = new Set(items.map(i => i.value)); const opts = [...items, ...lists[k].filter(v => !known.has(v)).map(v => ({ value: v, label: v }))]; return <div><Label>{label}</Label><MultiSelectFilter className="mt-1.5 w-full" options={opts} value={lists[k]} onChange={v => setLists(l => ({ ...l, [k]: v }))} allLabel="All (unrestricted)" allSelectedLabel={`${lists[k].length} selected`} pluralNoun={noun} ariaLabel={label} emptyLabel="No values in Assets or CWIP yet"/>{err(k)}</div>; };
  const pick = (k: "departmentId", label: string, items: Option[]) => <div><Label>{label}</Label><Select value={form[k] || "none"} onValueChange={v => set(k, v === "none" ? "" : v)}><SelectTrigger className="mt-1.5" aria-label={label}><SelectValue/></SelectTrigger><SelectContent><SelectItem value="none">Not assigned</SelectItem>{items.map(i => <SelectItem key={i.id} value={i.id}>{i.code} · {i.name}</SelectItem>)}</SelectContent></Select>{err(k)}</div>;
  const pw = (k: "password" | "confirmPassword", label: string) => <div><Label htmlFor={`cu-${k}`}>{label}{user ? "" : " *"}</Label><div className="relative mt-1.5"><Input id={`cu-${k}`} className="pr-11" type={show ? "text" : "password"} value={form[k]} maxLength={PASSWORD_MAX} autoComplete="new-password" aria-invalid={!!errors[k]} onChange={e => set(k, e.target.value)}/><Button type="button" size="icon" variant="ghost" className="absolute right-0.5 top-0.5 size-8" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff/> : <Eye/>}</Button></div>{err(k)}</div>;
  const section = (title: string, body: ReactNode) => <section className="space-y-4 border-t pt-5 first:border-t-0 first:pt-0"><h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{body}</div></section>;
  return <Dialog open onOpenChange={o => !o && onClose()}><DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-5xl"><form onSubmit={submit} noValidate>
    <DialogHeader><DialogTitle>{user ? "Edit user" : "Create user"}</DialogTitle><DialogDescription>Joins <span className="font-medium text-foreground">{workspace}</span>. Fields marked * are required.</DialogDescription></DialogHeader>
    <fieldset disabled={save.isPending} className="my-5 space-y-5">
      {section("Basic information", <>{text("firstName", "First name", 50, { required: true })}{text("lastName", "Last name", 50)}{text("username", "Username", 30)}{text("email", "Email", 255, { required: true, type: "email" })}{text("contact", "Contact", 20, { type: "tel" })}{text("info1", "Info 1", 255)}</>)}
      {section("Contact & organisation", <>{multi("plantCodes", "Plant", "plants", scope.plants)}{multi("profitCentres", "Profit centre", "profit centres", scope.profitCentres)}{multi("assetClasses", "Asset class", "asset classes", scope.assetClasses)}{pick("departmentId", "Department", departments)}{text("purchaseGroup", "Purchase group", 50)}{text("distributionChannel", "Distribution channel", 50)}</>)}
      {section("Access", <><div><Label>Role *</Label><Select disabled={self} value={form.role} onValueChange={v => set("role", v)}><SelectTrigger className="mt-1.5" aria-label="Role"><SelectValue placeholder="Select role"/></SelectTrigger><SelectContent>{assignable.map(r => <SelectItem key={r} value={r}>{roleLabel(r,customRoles)}</SelectItem>)}</SelectContent></Select>{err("role")}</div><div><Label>Status *</Label><Select disabled={self} value={form.status} onValueChange={v => set("status", v)}><SelectTrigger className="mt-1.5" aria-label="Status"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="active">Active</SelectItem><SelectItem value="inactive">Inactive</SelectItem></SelectContent></Select></div><div className="hidden lg:block"/>{pw("password", user ? "New password" : "Password")}{pw("confirmPassword", user ? "Confirm new password" : "Confirm password")}<label className="flex items-center gap-2 text-sm sm:col-span-2 lg:col-span-3"><Checkbox checked={force} onCheckedChange={v => setForce(v === true)}/>Require a password change at {user ? "next" : "first"} sign-in{user && " (only when a new password is set)"}</label><p className="text-xs text-muted-foreground sm:col-span-2 lg:col-span-3">Saved passwords cannot be displayed. You can set a password while creating a user or change it while editing.</p>{user && <p className="text-xs text-muted-foreground sm:col-span-2 lg:col-span-3">Leave the password fields blank to keep the current password.</p>}</>)}
      {!user && <p className="rounded-md bg-primary/5 p-3 text-xs text-muted-foreground">Share the initial password privately. It is never stored or shown in Asset360. Existing accounts can't be created again.</p>}
    </fieldset>
    <DialogFooter><Button type="button" variant="outline" onClick={onClose}>Cancel</Button><Button type="submit" disabled={save.isPending}>{save.isPending && <LoaderCircle className="animate-spin"/>}{user ? "Save changes" : "Create user"}</Button></DialogFooter>
  </form></DialogContent></Dialog>;
}

function RolesTab({ permissions, users, onView, editable, customRoles, customPermissions }: { permissions: PermissionOverride[]; users: User[]; onView: (r: string) => void; editable: boolean; customRoles: CustomRole[]; customPermissions: PermissionOverride[] }) {
  const [editing,setEditing]=useState<CustomRole|"new"|null>(null);const [deleting,setDeleting]=useState<CustomRole|null>(null);
  const fn=useServerFn(deleteCustomRole);const qc=useQueryClient();const remove=useMutation({mutationFn:()=>fn({data:{id:deleting!.id}}),onSuccess:()=>{setDeleting(null);toast.success("Role deleted");void qc.invalidateQueries({queryKey:["workspace-users"]});},onError:e=>toast.error(e.message)});
  return <TooltipProvider><div className="space-y-4">
    <div className="flex items-center justify-between gap-3"><div><h2 className="font-display font-semibold">Roles</h2><p className="text-sm text-muted-foreground">{appRoles.length} system roles</p></div>
      <WorkspacePageActions><Button disabled={!editable} onClick={()=>setEditing("new")}><Plus/>Create role</Button></WorkspacePageActions></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{appRoles.map(r => {
      const n = users.filter(u => u.role === r).length; const s = roleSummary(r, permissions);
      return <div key={r} className="glass-panel flex flex-col rounded-2xl p-5">
        <div className="flex items-start justify-between gap-2"><div><div className="flex items-center gap-2"><ShieldCheck className="size-5 text-primary"/><h3 className="font-display font-semibold">{roleInfo[r].label}</h3></div><Badge variant="outline" className="mt-2"><Lock className="size-3"/>System</Badge></div>
          <Tooltip><TooltipTrigger asChild><span tabIndex={0}><Button size="icon" variant="ghost" onClick={() => onView(r)} disabled={!editable} aria-label={`Edit ${roleInfo[r].label}`}><Pencil/></Button></span></TooltipTrigger><TooltipContent>Edit screen permissions</TooltipContent></Tooltip></div>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{roleInfo[r].description}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-muted/50 p-2"><p className="font-display text-lg font-bold">{s.viewCount}</p><p className="text-[11px] text-muted-foreground">View of {permissionModules.length}</p></div>
          <div className="rounded-lg bg-muted/50 p-2"><p className="font-display text-lg font-bold">{s.editCount}</p><p className="text-[11px] text-muted-foreground">Edit of {editableModuleCount}</p></div>
          <div className="rounded-lg bg-muted/50 p-2"><p className="font-display text-lg font-bold">{n}</p><p className="text-[11px] text-muted-foreground">{n === 1 ? "User" : "Users"}</p></div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{s.restricted.length ? `Restricted access: ${s.restricted.join(", ")}` : "Operational access only; master data and users locked."}</p>
        <Button variant="outline" size="sm" className="mt-4 self-start" onClick={() => onView(r)}><Eye/>View permissions</Button>
      </div>; })}</div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{customRoles.map(r=>{const members=users.filter(u=>u.role===customRoleKey(r.id));return <div key={r.id} data-testid={`custom-role-${r.id}`} className="glass-panel rounded-2xl p-5"><h3 className="font-semibold">{r.name}</h3><Badge variant="outline">Custom</Badge><p className="my-3 text-sm">{r.description||"Custom screen permissions"}</p><p className="text-sm">{members.length} users</p>{members.length>0&&<p className="text-xs text-muted-foreground">Reassign before deletion: {members.map(u=>u.full_name||u.email).join(", ")}</p>}<div className="mt-4 flex gap-2"><Button size="sm" disabled={!editable} onClick={()=>setEditing(r)}>Edit role</Button><Button size="sm" variant="outline" disabled={!editable||members.length>0} onClick={()=>setDeleting(r)}>Delete role</Button><Button size="sm" variant="ghost" onClick={()=>onView(customRoleKey(r.id))}>View permissions</Button></div></div>;})}</div>
    {editing&&<CustomRoleDialog role={editing==="new"?null:editing} permissions={customPermissions} onClose={()=>setEditing(null)}/>}
    <AlertDialog open={!!deleting} onOpenChange={o=>!o&&setDeleting(null)}><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete role {deleting?.name}?</AlertDialogTitle><AlertDialogDescription>Deletes this custom role and its permissions. System roles are protected.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction disabled={remove.isPending} onClick={e=>{e.preventDefault();remove.mutate();}}>Delete role</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
  </div></TooltipProvider>;
}
