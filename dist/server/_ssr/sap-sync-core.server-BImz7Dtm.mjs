import { n as supabaseAdmin } from "./client.server-BlnvGJA3.mjs";
import { a as mapSapRows, s as retrySapBatch } from "./sap-sync-schedule-BcT0SZJt.mjs";
import { t as saveSapBatches } from "./sap-sync-pool-zzwxs8LX.mjs";
import { n as finishSapSyncRun, r as setSapSyncRunTotal } from "./sap-sync-runs.server-JInbpPze.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sap-sync-core.server-BImz7Dtm.js
/** Maps raw SAP rows and writes them straight into the register in parallel batches on the server. */
async function saveSapRowsForRun(org, runId, rawRows, plants = []) {
	const filtered = plants.length ? rawRows.filter((r) => plants.includes(String(r["WERKS"] ?? "").trim())) : rawRows;
	const mapped = mapSapRows(filtered);
	const totals = {
		inserted: 0,
		updated: 0,
		skipped: 0,
		total: mapped.length
	};
	await setSapSyncRunTotal(runId, org, mapped.length);
	await saveSapBatches({
		count: Math.ceil(mapped.length / 250),
		committed: [],
		stopped: () => false,
		save: async (index) => {
			const batch = mapped.slice(index * 250, (index + 1) * 250);
			const saved = await retrySapBatch(async () => {
				const { data, error } = await supabaseAdmin.rpc("sync_sap_asset_batch", {
					_organization_id: org,
					_rows: batch,
					_run_id: runId,
					_batch_index: index
				});
				if (error) throw new Error(`SAP sync batch was not saved: ${error.message}`);
				return data;
			});
			totals.inserted += saved.inserted;
			totals.updated += saved.updated;
			totals.skipped += saved.skipped;
		}
	});
	await finishSapSyncRun(runId, org, "completed");
	return totals;
}
//#endregion
export { saveSapRowsForRun };
