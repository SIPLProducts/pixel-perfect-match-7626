import { Fragment, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, Lock, Minus, Save, RotateCcw, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { accessFor, appRoles, canManageUsers, permissionModules, roleInfo, type PermissionOverride } from "@/lib/user-management";
import { saveScreenPermissions } from "@/lib/user-management.functions";

export function PermissionsEditor({ permissions, focusRole, editable }: { permissions: PermissionOverride[]; focusRole: string | null; editable: boolean }) {
  const [draft, setDraft] = useState<PermissionOverride[] | null>(null);
  const rows = draft ?? permissions;
  const client = useQueryClient();
  const save = useServerFn(saveScreenPermissions);
  const mutation = useMutation({ mutationFn: () => save({ data: { permissions: rows } }), onSuccess: async () => {
    await Promise.all([client.invalidateQueries({ queryKey: ["workspace-users"] }), client.invalidateQueries({ queryKey: ["workspace"] })]);
    setDraft(null); toast.success("Screen permissions saved");
  }, onError: (e) => toast.error(e.message) });
  const change = (role: string, module: string, action: "view" | "edit", checked: boolean) => {
    const current = accessFor(role, module, rows);
    const next = action === "view" ? { can_view: checked, can_edit: checked && Boolean(current.edit) } : { can_view: checked || current.view, can_edit: checked };
    setDraft([...rows.filter(p => p.role !== role || p.module !== module), { role, module, ...next }]);
  };
  return <section className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border py-4"><h2 className="font-display font-semibold">Screen permissions</h2><div className="flex gap-2"><Button variant="gradientOutline" disabled={!draft || mutation.isPending} onClick={() => setDraft(null)}><RotateCcw/>Discard</Button><Button disabled={!editable || !draft || mutation.isPending} onClick={() => mutation.mutate()}>{mutation.isPending ? <LoaderCircle className="animate-spin"/> : <Save/>}Save permissions</Button></div></div>
    <div className="overflow-auto rounded-lg border border-border"><table className="min-w-[1150px] w-full border-collapse text-sm">
      <thead className="bg-brand-gradient text-primary-foreground"><tr><th className="border border-border px-4 py-3 text-left">Screen</th>{appRoles.map(r => <th key={r} colSpan={2} className="border border-border border-l-4 border-l-primary/40 px-2 py-3 text-center">{roleInfo[r].label}{canManageUsers(r) && <Lock className="mx-auto mt-1 size-3"/>}</th>)}</tr><tr><th className="border border-border"/>{appRoles.map(r => <Fragment key={r}><th className="border border-border border-l-4 border-l-primary/40 pb-3 text-xs">View</th><th className="border border-border pb-3 text-xs">Edit</th></Fragment>)}</tr></thead>
      <tbody>{permissionModules.map(m => <tr key={m.id}><th className="border border-border bg-background px-4 py-3 text-left font-medium">{m.label}</th>{appRoles.map(r => { const a = accessFor(r, m.id, rows); const locked = canManageUsers(r); return <Fragment key={r}>{(["view", "edit"] as const).map(action => <td key={action} className={`border border-border py-3 text-center ${action === "view" ? "border-l-4 border-l-primary/40" : ""} ${focusRole === r ? "bg-primary/5" : "bg-background"}`}>{a[action] === null ? <Minus className="mx-auto size-4 text-muted-foreground"/> : locked ? <Check className="mx-auto size-4 text-success"/> : <Checkbox aria-label={`${roleInfo[r].label} ${m.label} ${action}`} checked={Boolean(a[action])} disabled={!editable || mutation.isPending} onCheckedChange={v => change(r,m.id,action,v === true)}/>}</td>)}</Fragment>; })}</tr>)}</tbody>
    </table></div>
  </section>;
}