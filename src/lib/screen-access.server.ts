import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export async function requireScreenAccess(supabase: SupabaseClient<Database>, userId: string, module: string, action: "view" | "edit") {
  const { data: membership, error } = await supabase.from("user_roles").select("organization_id,role").eq("user_id", userId).eq("active", true).limit(1).maybeSingle();
  if (error || !membership) throw new Error("Workspace access required");
  const result = await supabase.rpc("has_screen_access", { _organization_id: membership.organization_id, _module: module, _action: action });
  if (result.error || !result.data) throw new Error(`You do not have ${action} access to this screen`);
  return membership;
}