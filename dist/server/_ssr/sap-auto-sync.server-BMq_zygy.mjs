import { n as supabaseAdmin } from "./client.server-BlnvGJA3.mjs";
import { l as selectAssetQrEndpoint, r as dueScheduledSlot, t as DEFAULT_SAP_SCHEDULE } from "./sap-sync-schedule-BcT0SZJt.mjs";
import { n as findSapRows, t as callSapEndpoint } from "./sap-api.server-BAm_hgJd.mjs";
import { n as finishSapSyncRun, t as beginSapSyncRun } from "./sap-sync-runs.server-JInbpPze.mjs";
import { saveSapRowsForRun } from "./sap-sync-core.server-BImz7Dtm.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sap-auto-sync.server-BMq_zygy.js
/** Runs every configured workspace sequentially, keeping outbound requests below runtime limits. */
/** Runs only workspaces whose saved weekly slot (default Sunday 22:00 IST) is due and not yet run. */
async function runAutomaticSapSync(now = /* @__PURE__ */ new Date()) {
	const { data: connections, error } = await supabaseAdmin.from("sap_connection_settings").select("*").order("organization_id");
	if (error) throw new Error("Could not load SAP connections for automatic sync");
	const { data: schedules } = await supabaseAdmin.from("sap_sync_schedules").select("organization_id,enabled,days,time_of_day,last_run_at");
	const summaries = [];
	for (const connection of connections ?? []) {
		const org = connection.organization_id;
		const saved = schedules?.find((s) => s.organization_id === org);
		if (!dueScheduledSlot(saved ?? DEFAULT_SAP_SCHEDULE, now, saved?.last_run_at ?? null)) continue;
		await supabaseAdmin.from("sap_sync_schedules").upsert({
			organization_id: org,
			last_run_at: now.toISOString(),
			...saved ? {} : DEFAULT_SAP_SCHEDULE
		});
		let run = null;
		const totals = {
			inserted: 0,
			updated: 0,
			skipped: 0,
			total: 0
		};
		try {
			const { data: endpoints, error: endpointError } = await supabaseAdmin.from("sap_endpoints").select("id,name,path").eq("organization_id", org).eq("active", true).order("name");
			if (endpointError) throw new Error("Could not load the active SAP API");
			const endpoint = selectAssetQrEndpoint(endpoints ?? []);
			if (!endpoint) {
				summaries.push({
					organization_id: org,
					status: "skipped",
					...totals,
					message: "No active Asset QR API is configured"
				});
				continue;
			}
			run = await beginSapSyncRun(org, "automatic", 0, null);
			const result = await callSapEndpoint(supabaseAdmin, org, connection, endpoint.id, 6e7);
			await supabaseAdmin.from("sap_test_logs").insert({
				organization_id: org,
				endpoint_id: endpoint.id,
				target: "endpoint",
				status: result.status || null,
				latency_ms: result.latency,
				message: `Automatic sync: ${result.message}`,
				actor_id: null
			});
			if (!result.ok) throw new Error(`SAP request failed: ${result.message}`);
			let rawRows;
			try {
				rawRows = findSapRows(JSON.parse(result.body));
			} catch {
				throw new Error("SAP response was not valid JSON");
			}
			Object.assign(totals, await saveSapRowsForRun(org, run.id, rawRows));
			summaries.push({
				organization_id: org,
				status: "completed",
				...totals
			});
		} catch (error) {
			const message = error.message.slice(0, 500);
			if (run) try {
				await finishSapSyncRun(run.id, org, "failed", message);
			} catch (finishError) {
				console.error(`[SAP auto-sync] Could not close run ${run.id}: ${finishError.message}`);
			}
			console.error(`[SAP auto-sync] Workspace ${org} failed: ${message}`);
			summaries.push({
				organization_id: org,
				status: "failed",
				...totals,
				message
			});
		}
	}
	return summaries;
}
//#endregion
export { runAutomaticSapSync };
