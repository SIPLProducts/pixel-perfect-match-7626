import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { mapSapRows, retrySapBatch, SAP_SYNC_BATCH, type SapRow } from "@/lib/sap-asset-sync";
import { finishSapSyncRun, setSapSyncRunTotal } from "@/lib/sap-sync-runs.server";
import { saveSapBatches } from "@/lib/sap-sync-pool";

export type SapSyncTotals = { inserted: number; updated: number; skipped: number; total: number };

/** Maps raw SAP rows and writes them straight into the register in parallel batches on the server. */
export async function saveSapRowsForRun(org: string, runId: string, rawRows: SapRow[], plants: string[] = []): Promise<SapSyncTotals> {
  const filtered = plants.length ? rawRows.filter(r => plants.includes(String(r["WERKS"] ?? "").trim())) : rawRows;
  const mapped = mapSapRows(filtered);
  const totals: SapSyncTotals = { inserted: 0, updated: 0, skipped: 0, total: mapped.length };
  await setSapSyncRunTotal(runId, org, mapped.length);
  await saveSapBatches({
    count: Math.ceil(mapped.length / SAP_SYNC_BATCH), committed: [], stopped: () => false,
    save: async index => {
      const batch = mapped.slice(index * SAP_SYNC_BATCH, (index + 1) * SAP_SYNC_BATCH);
      const saved = await retrySapBatch(async () => {
        const { data, error } = await supabaseAdmin.rpc("sync_sap_asset_batch", { _organization_id: org, _rows: batch as never, _run_id: runId, _batch_index: index });
        if (error) throw new Error(`SAP sync batch was not saved: ${error.message}`);
        return data as { inserted: number; updated: number; skipped: number };
      });
      totals.inserted += saved.inserted; totals.updated += saved.updated; totals.skipped += saved.skipped;
    },
  });
  await finishSapSyncRun(runId, org, "completed");
  return totals;
}
