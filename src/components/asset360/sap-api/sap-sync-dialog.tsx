import { getRouteApi } from "@tanstack/react-router";
import { saveSapBatches } from "@/lib/sap-sync-pool";
import { clearRegisterCache } from "@/lib/asset-device-cache";
import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlantMultiSelect } from "@/components/asset360/shared/plant-multi-select";
import { Progress } from "@/components/ui/progress";
import { fetchSapData, finishSapSyncRun, getSapSettings, getSapSyncStatus, runSapSyncNow, startSapSyncRun, syncSapAssets } from "@/lib/sap-api.functions";
import { beginBulkSync, endBulkSync } from "@/lib/workspace-sync";
import { mapSapRows, retrySapBatch, SAP_SYNC_BATCH, type SapRow } from "@/lib/sap-asset-sync";
import { selectAssetQrEndpoint } from "@/lib/sap-sync-schedule";
import type { SapDataResult } from "@/lib/sap-api";

type Phase = "idle" | "fetching" | "ready" | "syncing" | "done" | "server";

/** Pulls the ASSET QR API from SAP API Settings and saves rows into the asset register with QR codes. */
export function SapSyncDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { user } = getRouteApi("/_authenticated").useRouteContext();
  const busy = useRef(false);
  const load = useServerFn(getSapSettings); const run = useServerFn(fetchSapData); const sync = useServerFn(syncSapAssets);
  const syncNow = useServerFn(runSapSyncNow); const status = useServerFn(getSapSyncStatus);
  const startRun = useServerFn(startSapSyncRun); const finishRun = useServerFn(finishSapSyncRun);
  const queryClient = useQueryClient();
  const settings = useQuery({ queryKey: ["sap-settings"], queryFn: () => load(), enabled: open });
  const endpoints = (settings.data?.endpoints ?? []).filter(e => e.active);
  const endpoint = selectAssetQrEndpoint(endpoints);
  const [phase, setPhase] = useState<Phase>("idle"); const [rows, setRows] = useState<SapRow[]>([]);
  const [plantSel, setPlantSel] = useState<string[]>([]); const [done, setDone] = useState(0); const [totals, setTotals] = useState({ inserted: 0, updated: 0, skipped: 0 });
  const cancel = useRef(false);
  const [fetchStart, setFetchStart] = useState(0); const [now, setNow] = useState(0);
  const live = useQuery({ queryKey: ["sap-sync-status", "live"], queryFn: () => status(), enabled: phase === "server", refetchInterval: 3000 });
  useEffect(() => { if (phase !== "fetching" && phase !== "server") return; const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, [phase]);
  const elapsed = Math.max(0, Math.floor((now - fetchStart) / 1000));
  const resume = useRef<{ id: string; rows: ReturnType<typeof mapSapRows> } | null>(null);
  const plants = useMemo(() => Array.from(new Set(rows.map(r => String(r["WERKS"] ?? "").trim()).filter(Boolean))).sort(), [rows]);
  const selected = useMemo(() => mapSapRows(plantSel.length === 0 ? rows : rows.filter(r => plantSel.includes(String(r["WERKS"] ?? "").trim()))), [rows, plantSel]);

  async function fetchRows() {
    if (!endpoint || busy.current) return; busy.current = true; setPhase("fetching"); const began = Date.now(); setFetchStart(began); setNow(began);
    try {
      const response = await run({ data: { endpointId: endpoint.id } });
      if (!response.ok) throw new Error("SAP results could not be loaded. Please try again.");
      const r: SapDataResult = await response.json();
      if (!r.ok) { toast.error(r.message); setPhase("idle"); return; }
      setRows(r.rows); setPhase("ready");
    }
    catch (e) { toast.error((e as Error).message); setPhase("idle"); }
    finally { busy.current = false; }
  }
  async function syncServer() {
    if (!endpoint || busy.current) return; busy.current = true; setPhase("server"); const began = Date.now(); setFetchStart(began); setNow(began); beginBulkSync(user.id);
    try {
      await queryClient.cancelQueries({ queryKey: ["workspace", user.id] }); await clearRegisterCache();
      const r = await syncNow({ data: { endpointId: endpoint.id } });
      if (!r.ok) throw new Error(r.message);
      setTotals({ inserted: r.inserted, updated: r.updated, skipped: r.skipped });
      toast.success(`SAP sync finished: ${r.inserted} added, ${r.updated} updated, ${r.skipped} unchanged`);
    } catch (e) { toast.error((e as Error).message); }
    finally {
      endBulkSync(user.id); busy.current = false; setPhase("idle");
      void queryClient.invalidateQueries({ queryKey: ["workspace", user.id] }); void queryClient.invalidateQueries({ queryKey: ["sap-sync-status"] });
    }
  }
  async function start() {
    if (busy.current) return; busy.current = true;
    cancel.current = false; setPhase("syncing"); beginBulkSync(user.id); setDone(0); setTotals({ inserted: 0, updated: 0, skipped: 0 });
    const t = { inserted: 0, updated: 0, skipped: 0 }; let runId: string | undefined;
    try {
      await queryClient.cancelQueries({ queryKey: ["workspace", user.id] });
      await clearRegisterCache();
      const previous = resume.current?.rows === selected ? resume.current : null;
      const started = await startRun({ data: { totalRecords: selected.length, ...(previous ? { resumeId: previous.id } : {}) } });
      runId = started.id;
      resume.current = { id: runId, rows: selected };
      Object.assign(t, { inserted: started.inserted, updated: started.updated, skipped: started.skipped });
      setTotals({ ...t }); setDone(started.processed);
      const batchRunId = runId; let processed = started.processed;
      await saveSapBatches({
        count: Math.ceil(selected.length / SAP_SYNC_BATCH), committed: started.committedIndexes,
        stopped: () => cancel.current,
        save: async index => {
          const slice = selected.slice(index * SAP_SYNC_BATCH, (index + 1) * SAP_SYNC_BATCH);
          const r = await retrySapBatch(() => sync({ data: { rows: slice, runId: batchRunId, batchIndex: index } }));
          t.inserted += r.inserted; t.updated += r.updated; t.skipped += r.skipped; processed += slice.length;
          setTotals({ ...t }); setDone(Math.min(selected.length, processed));
        },
      });
      await finishRun({ data: { runId, status: cancel.current ? "cancelled" : "completed" } });
      if (!cancel.current) resume.current = null;
      toast.success(`SAP sync ${cancel.current ? "stopped" : "finished"}: ${t.inserted} added, ${t.updated} updated`);
    } catch (e) {
      const message = (e as Error).message;
      if (runId) await finishRun({ data: { runId, status: "failed", error: message.slice(0, 500) } }).catch(() => undefined);
      toast.error(message);
    } finally {
      endBulkSync(user.id); busy.current = false; setPhase("done");
      void queryClient.invalidateQueries({ queryKey: ["workspace", user.id] });
      void queryClient.invalidateQueries({ queryKey: ["sap-sync-status"] });
    }
  }

  return <Dialog open={open} onOpenChange={v => { if (phase !== "syncing" && phase !== "fetching" && phase !== "server") onOpenChange(v); }}>
    <DialogContent className="sm:max-w-lg">
      <DialogHeader><DialogTitle>Sync assets from SAP</DialogTitle><DialogDescription>New SAP assets are added with a QR code. Existing SAP assets are updated and keep their QR code. Manually added assets are never changed.</DialogDescription></DialogHeader>
      {settings.isLoading ? <LoaderCircle className="mx-auto size-6 animate-spin text-primary" />
        : !endpoint ? <p className="text-sm text-muted-foreground">No active SAP API. Add one in SAP API Settings.</p>
        : <div className="space-y-4">
          <p className="text-sm">Source: <b>{endpoint.name}</b></p>
          {phase === "server" && <div className="space-y-2"><p className="flex items-center gap-2 text-sm"><LoaderCircle className="size-4 animate-spin text-primary" />{live.data?.latest?.status === "running" && (live.data.latest.total_records ?? 0) > 0 ? `Saving ${live.data.latest.processed_records.toLocaleString()} of ${live.data.latest.total_records.toLocaleString()}…` : "Fetching from SAP…"} {String(Math.floor(elapsed / 60)).padStart(2, "0")}:{String(elapsed % 60).padStart(2, "0")}</p>{live.data?.latest?.status === "running" && (live.data.latest.total_records ?? 0) > 0 && <Progress value={(live.data.latest.processed_records / live.data.latest.total_records) * 100} />}</div>}
          {phase === "idle" && <Button variant="hero" className="w-full" onClick={syncServer}><RefreshCw />Sync all assets now</Button>}
          {(phase === "idle" || phase === "fetching") && <Button variant="outline" className="w-full" onClick={fetchRows} disabled={phase === "fetching"}>{phase === "fetching" ? <><LoaderCircle className="animate-spin" />Fetching from SAP… {String(Math.floor(elapsed / 60)).padStart(2, "0")}:{String(elapsed % 60).padStart(2, "0")} </> : <>Load and choose plants first</>}</Button>}
          {phase !== "idle" && phase !== "fetching" && phase !== "server" && <>
            <p className="text-sm text-muted-foreground">{rows.length.toLocaleString()} records received from SAP.</p>
            <PlantMultiSelect plants={plants} value={plantSel} onChange={setPlantSel} disabled={phase === "syncing"} prefix="Plant " />
            {phase !== "ready" && <div className="space-y-2"><Progress value={selected.length ? (done / selected.length) * 100 : 0} /><p className="text-xs text-muted-foreground">{done.toLocaleString()} of {selected.length.toLocaleString()} · {totals.inserted} added · {totals.updated} updated{totals.skipped ? ` · ${totals.skipped} unchanged or skipped` : ""}</p></div>}
            {phase === "syncing" ? <Button variant="outline" className="w-full" onClick={() => { cancel.current = true; }}>Stop after current batches</Button>
              : <Button variant="hero" className="w-full" onClick={start} disabled={!selected.length}>{phase === "done" ? (resume.current?.rows === selected ? "Resume sync" : "Sync again") : `Sync ${selected.length.toLocaleString()} assets`}</Button>}
          </>}
        </div>}
    </DialogContent>
  </Dialog>;
}
