import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { appRoles, type AppRole } from "./user-management";
export async function resolveRole(client: SupabaseClient<Database>, organizationId: string, selection: string): Promise<{ role: AppRole; custom_role_id: string | null }> {
  if (!selection.startsWith("custom:")) { if (!appRoles.includes(selection as AppRole)) throw new Error("Invalid role"); return { role: selection as AppRole, custom_role_id: null }; }
  const id=selection.slice(7);
  const {data,error}=await client.from("custom_roles").select("id").eq("id",id).eq("organization_id",organizationId).maybeSingle();
  if(error || !data)throw new Error("Role not in workspace");
  return {role:"viewer",custom_role_id:id};
}
