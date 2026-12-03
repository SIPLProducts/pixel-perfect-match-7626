import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database } from "@/integrations/supabase/types";
import { SAP_SYNC_STALE_MS } from "@/lib/sap-sync-schedule";

export type SapSyncRun = Database["public"]["Tables"]["sap_sync_runs"]["Row"];
export type SapSyncTrigger = "automatic" | "manual";
export type SapSyncFinish = "completed" | "failed" | "cancelled";
export type SapSyncBatchResult = { inserted: number; updated: number; skipped: number };

/** Starts one run per workspace; stale interrupted runs are closed before retrying. */
export async function beginSapSyncRun(org: string, trigger: SapSyncTrigger, totalRecords: number, createdBy: string | null, resumeId?: string): Promise<SapSyncRun> {
  if (resumeId) {
    const { data: previous, error: previousError } = await supabaseAdmin.from("sap_sync_runs").select("*").eq("id", resumeId).eq("organization_id", org).maybeSingle();
    if (previousError || !previous || trigger !== "manual" || previous.trigger_type !== trigger || previous.created_by !== createdBy || previous.total_records !== totalRecords) throw new Error("SAP sync cannot resume with different records or initiator");
    if (previous.status === "running" || previous.status === "completed") return previous;
    const { data: resumed, error: resumeError } = await supabaseAdmin.from("sap_sync_runs").update({ status: "running", finished_at: null, error_message: null, started_at: new Date().toISOString() }).eq("id", resumeId).eq("organization_id", org).eq("status", previous.status).select("*").single();
    if (resumeError || !resumed) throw new Error("Could not resume SAP sync; another sync may be running");
    return resumed;
  }
  const now = new Date();
  const staleBefore = new Date(now.getTime() - SAP_SYNC_STALE_MS).toISOString();
  const { error: staleError } = await supabaseAdmin.from("sap_sync_runs").update({
    status: "failed",
    finished_at: now.toISOString(),
    error_message: "The previous sync was interrupted before it finished",
  }).eq("organization_id", org).eq("status", "running").lt("started_at", staleBefore);
  if (staleError) throw new Error("Could not check the previous SAP sync");

  const { data, error } = await supabaseAdmin.from("sap_sync_runs").insert({
    organization_id: org,
    trigger_type: trigger,
    status: "running",
    total_records: totalRecords,
    created_by: createdBy,
  }).select("*").single();
  if (error?.code === "23505") throw new Error("Another SAP sync is already running for this workspace");
  if (error || !data) throw new Error("Could not start SAP sync tracking");
  return data;
}

export async function setSapSyncRunTotal(runId: string, org: string, totalRecords: number) {
  const { error } = await supabaseAdmin.from("sap_sync_runs").update({ total_records: totalRecords }).eq("id", runId).eq("organization_id", org).eq("status", "running");
  if (error) throw new Error("Could not update SAP sync progress");
}

export async function finishSapSyncRun(runId: string, org: string, status: SapSyncFinish, errorMessage?: string) {
  const { error } = await supabaseAdmin.from("sap_sync_runs").update({
    status,
    finished_at: new Date().toISOString(),
    error_message: errorMessage?.slice(0, 500) ?? null,
  }).eq("id", runId).eq("organization_id", org).eq("status", "running");
  if (error) throw new Error("Could not finish SAP sync tracking");
}
