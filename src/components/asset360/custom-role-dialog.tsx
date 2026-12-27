import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { customRoleSchema, customRoleKey, type CustomRole } from "@/lib/custom-roles";
import { permissionModules, type PermissionOverride } from "@/lib/user-management";
import { saveCustomRole } from "@/lib/custom-roles.functions";
import { Dialog, DialogContent, DialogTitle, DialogHeader, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
export function CustomRoleDialog({role,permissions,onClose}:{role:CustomRole|null;permissions:PermissionOverride[];onClose:()=>void}){
 const [name,setName]=useState(role?.name??"");const [description,setDescription]=useState(role?.description??"");
 const [rows,setRows]=useState(()=>permissionModules.map(m=>{const p=permissions.find(p=>p.role===customRoleKey(role?.id??"")&&p.module===m.id);return {module:m.id,can_view:p?.can_view??false,can_edit:p?.can_edit??false};}));
 const save=useServerFn(saveCustomRole);const qc=useQueryClient();
 const mutation=useMutation({mutationFn:()=>save({data:customRoleSchema.parse({id:role?.id??null,name,description,permissions:rows})}),onSuccess:()=>{toast.success("Role saved");onClose();void Promise.all([qc.invalidateQueries({queryKey:["workspace-users"]}),qc.invalidateQueries({predicate:q=>q.queryKey[0]==="workspace"&&q.queryKey.length===2})]);},onError:e=>toast.error(e.message)});
 return <Dialog open onOpenChange={o=>!o&&onClose()}><DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl"><form onSubmit={e=>{e.preventDefault();mutation.mutate();}}><DialogHeader><DialogTitle>{role?"Edit role":"Create role"}</DialogTitle><DialogDescription>Custom roles have no access until you select screens. Edit also enables View.</DialogDescription></DialogHeader><div className="my-4 space-y-4"><div><Label htmlFor="role-name">Role name</Label><Input id="role-name" value={name} onChange={e=>setName(e.target.value)} maxLength={80} required/></div><div><Label htmlFor="role-description">Role description</Label><Input id="role-description" value={description} onChange={e=>setDescription(e.target.value)} maxLength={500}/></div><table className="w-full border-collapse text-sm"><thead><tr><th className="border p-2 text-left">Screen</th><th className="border p-2">View</th><th className="border p-2">Edit</th></tr></thead><tbody>{permissionModules.map(m=>{const p=rows.find(p=>p.module===m.id)!;return <tr key={m.id}><td className="border p-2">{m.label}</td>{(["view","edit"] as const).map(a=><td className="border p-2 text-center" key={a}>{a==="edit"&&!m.edit?"—":<Checkbox aria-label={`Role ${m.label} ${a}`} checked={a==="view"?p.can_view:p.can_edit} disabled={mutation.isPending} onCheckedChange={v=>setRows(rows=>rows.map(p=>p.module!==m.id?p:a==="view"?{...p,can_view:v===true,can_edit:v===true&&p.can_edit}:{...p,can_edit:v===true,can_view:v===true||p.can_view}))}/>}</td>)}</tr>;})}</tbody></table></div><DialogFooter><Button type="button" variant="outline" onClick={onClose}>Cancel</Button><Button disabled={mutation.isPending} type="submit">Save role</Button></DialogFooter></form></DialogContent></Dialog>;
}
