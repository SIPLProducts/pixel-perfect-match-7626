import { customRoleKey, roleLabel, type CustomRole } from "@/lib/custom-roles";
import { saveCustomRole } from "@/lib/custom-roles.functions";
import { Fragment, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, Lock, Minus, Save, RotateCcw, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { accessFor, appRoles, canManageUsers, permissionModules, roleInfo, permissionUpdateSchema, type PermissionOverride } from "@/lib/user-management";
import { saveScreenPermissions } from "@/lib/user-management.functions";

export function PermissionsEditor({ permissions, customRoles, customPermissions, focusRole, editable }: { customRoles: CustomRole[]; customPermissions: PermissionOverride[]; permissions: PermissionOverride[]; focusRole: string | null; editable: boolean }) {
  const [draft, setDraft] = useState<PermissionOverride[] | null>(null);
  const rows = draft ?? [...permissions,...customPermissions];
  const roles=[...appRoles,...customRoles.map(r=>customRoleKey(r.id))];
  const saveCustom=useServerFn(saveCustomRole);
  const client = useQueryClient();
  const save = useServerFn(saveScreenPermissions);
  const mutation = useMutation({ mutationFn: async () => { await save({ data: { permissions: permissionUpdateSchema.parse({permissions:rows.filter(p=>!p.role.startsWith("custom:"))}).permissions } }); for(const r of customRoles) await saveCustom({data:{id:r.id,name:r.name,description:r.description,permissions:rows.filter(p=>p.role===customRoleKey(r.id)).map(({module,can_view,can_edit})=>({module,can_view,can_edit}))}}); }, onSuccess: () => {
    setDraft(null); toast.success("Screen permissions saved");
    void Promise.all([client.invalidateQueries({ queryKey: ["workspace-users"] }), client.invalidateQueries({ predicate: q=>q.queryKey[0]==="workspace"&&q.queryKey.length===2 })]);
  }, onError: (e) => toast.error(e.message) });
  const change = (role: string, module: string, action: "view" | "edit", checked: boolean) => {
    const current = accessFor(role, module, rows);
    const next = action === "view" ? { can_view: checked, can_edit: checked && Boolean(current.edit) } : { can_view: checked || current.view, can_edit: checked };
    setDraft([...rows.filter(p => p.role !== role || p.module !== module), { role, module, ...next }]);
  };
  return <section className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border py-4"><h2 className="font-display font-semibold">Screen permissions</h2><div className="flex gap-2"><Button variant="gradientOutline" disabled={!draft || mutation.isPending} onClick={() => setDraft(null)}><RotateCcw/>Discard</Button><Button disabled={!editable || !draft || mutation.isPending} onClick={() => mutation.mutate()}>{mutation.isPending ? <LoaderCircle className="animate-spin"/> : <Save/>}Save permissions</Button></div></div>
    <div className="overflow-auto rounded-lg border border-border"><table className="min-w-[1150px] w-full border-collapse text-sm">
      <thead className="bg-brand-gradient text-primary-foreground"><tr><th className="border border-border px-4 py-3 text-left">Screen</th>{roles.map(r => <th key={r} colSpan={2} className="border border-border border-l-4 border-l-primary/40 px-2 py-3 text-center">{roleLabel(r,customRoles)}{canManageUsers(r) && <Lock className="mx-auto mt-1 size-3"/>}</th>)}</tr><tr><th className="border border-border"/>{roles.map(r => <Fragment key={r}><th className="border border-border border-l-4 border-l-primary/40 pb-3 text-xs">View</th><th className="border border-border pb-3 text-xs">Edit</th></Fragment>)}</tr></thead>
      <tbody>{permissionModules.map(m => <tr key={m.id}><th className="border border-border bg-background px-4 py-3 text-left font-medium">{m.label}</th>{roles.map(r => { const a = accessFor(r, m.id, rows); const locked = canManageUsers(r); return <Fragment key={r}>{(["view", "edit"] as const).map(action => <td key={action} className={`border border-border py-3 text-center ${action === "view" ? "border-l-4 border-l-primary/40" : ""} ${focusRole === r ? "bg-primary/5" : "bg-background"}`}>{a[action] === null ? <Minus className="mx-auto size-4 text-muted-foreground"/> : locked ? <Check className="mx-auto size-4 text-success"/> : <Checkbox aria-label={`${roleLabel(r,customRoles)} ${m.label} ${action}`} checked={Boolean(a[action])} disabled={!editable || mutation.isPending} onCheckedChange={v => change(r,m.id,action,v === true)}/>}</td>)}</Fragment>; })}</tr>)}</tbody>
    </table></div>
  </section>;
}