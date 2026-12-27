import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireAppAuth } from "./app-auth";
import { requireScreenAccess } from "./screen-access.server";
import { customRoleSchema } from "./custom-roles";
export const saveCustomRole=createServerFn({method:"POST"}).middleware([requireAppAuth]).inputValidator(v=>customRoleSchema.parse(v)).handler(async({data,context})=>{
 const me=await requireScreenAccess(context.supabase,context.userId,"users","edit");
 const result=await context.supabase.rpc("save_custom_role",{_organization_id:me.organization_id,_id:data.id!,_name:data.name,_description:data.description,_permissions:data.permissions});
 if(result.error)throw new Error(result.error.code==="23505"?"This role name or screen is already used":result.error.message);
 return {id:result.data};
});
export const deleteCustomRole=createServerFn({method:"POST"}).middleware([requireAppAuth]).inputValidator(v=>z.object({id:z.string().uuid()}).parse(v)).handler(async({data,context})=>{
 const me=await requireScreenAccess(context.supabase,context.userId,"users","edit");
 const result=await context.supabase.rpc("delete_custom_role",{_organization_id:me.organization_id,_id:data.id});if(result.error)throw new Error(result.error.message);return {ok:true};
});
