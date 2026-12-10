import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { callSapEndpoint, findSapRows } from "@/lib/sap-api.server";
import { type SapRow } from "@/lib/sap-asset-sync";
import { saveSapRowsForRun } from "@/lib/sap-sync-core.server";
import { DEFAULT_SAP_SCHEDULE, dueScheduledSlot, selectAssetQrEndpoint } from "@/lib/sap-sync-schedule";
import { beginSapSyncRun, finishSapSyncRun, type SapSyncRun } from "@/lib/sap-sync-runs.server";

export type SapAutoSyncSummary = {
  organization_id: string;
  status: "completed" | "failed" | "skipped";
  inserted: number;
  updated: number;
  skipped: number;
  total: number;
  message?: string;
};

/** Runs every configured workspace sequentially, keeping outbound requests below runtime limits. */
/** Runs only workspaces whose saved weekly slot (default Sunday 22:00 IST) is due and not yet run. */
export async function runAutomaticSapSync(now = new Date()): Promise<SapAutoSyncSummary[]> {
  const { data: connections, error } = await supabaseAdmin.from("sap_connection_settings").select("*").order("organization_id");
  if (error) throw new Error("Could not load SAP connections for automatic sync");
  const { data: schedules } = await supabaseAdmin.from("sap_sync_schedules").select("organization_id,enabled,days,time_of_day,last_run_at");
  const summaries: SapAutoSyncSummary[] = [];

  for (const connection of connections ?? []) {
    const org = connection.organization_id;
    const saved = schedules?.find(s => s.organization_id === org);
    if (!dueScheduledSlot(saved ?? DEFAULT_SAP_SCHEDULE, now, saved?.last_run_at ?? null)) continue;
    await supabaseAdmin.from("sap_sync_schedules").upsert({ organization_id: org, last_run_at: now.toISOString(), ...(saved ? {} : DEFAULT_SAP_SCHEDULE) });
    let run: SapSyncRun | null = null;
    const totals = { inserted: 0, updated: 0, skipped: 0, total: 0 };
    try {
      const { data: endpoints, error: endpointError } = await supabaseAdmin.from("sap_endpoints").select("id,name,path").eq("organization_id", org).eq("active", true).order("name");
      if (endpointError) throw new Error("Could not load the active SAP API");
      const endpoint = selectAssetQrEndpoint(endpoints ?? []);
      if (!endpoint) {
        summaries.push({ organization_id: org, status: "skipped", ...totals, message: "No active Asset QR API is configured" });
        continue;
      }

      run = await beginSapSyncRun(org, "automatic", 0, null);
      const result = await callSapEndpoint(supabaseAdmin, org, connection, endpoint.id, 60_000_000);
      await supabaseAdmin.from("sap_test_logs").insert({
        organization_id: org,
        endpoint_id: endpoint.id,
        target: "endpoint",
        status: result.status || null,
        latency_ms: result.latency,
        message: `Automatic sync: ${result.message}`,
        actor_id: null,
      });
      if (!result.ok) throw new Error(`SAP request failed: ${result.message}`);

      let rawRows: SapRow[];
      try { rawRows = findSapRows(JSON.parse(result.body)) as SapRow[]; }
      catch { throw new Error("SAP response was not valid JSON"); }
      Object.assign(totals, await saveSapRowsForRun(org, run.id, rawRows));
      summaries.push({ organization_id: org, status: "completed", ...totals });
    } catch (error) {
      const message = (error as Error).message.slice(0, 500);
      if (run) {
        try { await finishSapSyncRun(run.id, org, "failed", message); }
        catch (finishError) { console.error(`[SAP auto-sync] Could not close run ${run.id}: ${(finishError as Error).message}`); }
      }
      console.error(`[SAP auto-sync] Workspace ${org} failed: ${message}`);
      summaries.push({ organization_id: org, status: "failed", ...totals, message });
    }
  }
  return summaries;
}
