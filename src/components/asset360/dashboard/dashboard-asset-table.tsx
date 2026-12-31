import { useQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { assetPageQuery,exportMatchingAssets } from "@/lib/asset-read-query";
import type {AssetReadFilters} from "@/lib/asset-read";
import {toast} from "sonner";
import { useEffect, useMemo, useState } from "react";
import { Download, LoaderCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { exportReportXlsx } from "@/lib/report-export";
import { Button } from "@/components/ui/button";
import { assetRegisterColumns, registerDisplayValue, registerRawValue } from "@/lib/asset-register-columns";
import { assetSapStatus } from "@/lib/report-builders";
import type { WorkspaceData } from "../workspace";
import { assetClassTone } from "./value-insights";

type Asset = WorkspaceData["assets"][number];
const PAGE = 50;
const classNameCol = assetRegisterColumns.find((c) => c.heading === "Asset Class Name")!;
const pretty = (v: string) => v.replace(/_/g, " ").replace(/^\w/, (x) => x.toUpperCase());

/** Same columns and formats as Asset master, in the Dashboard's card design. */
const rowValues = (a: Asset) => [a.asset_id, ...assetRegisterColumns.map((c) => registerDisplayValue(a as never, c)), pretty(assetSapStatus(a as never))];

export function DashboardAssetTable({ assets: all, onAsset, organization = "Organization", filters = [], readFilters, query = "", onQuery, hideDownload=false }: { assets: Asset[]; onAsset: (a: Asset) => void; organization?: string; filters?: string[]; readFilters:AssetReadFilters; query?:string;onQuery?:(q:string)=>void;hideDownload?:boolean }) {
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);
  const {user}=getRouteApi("/_authenticated").useRouteContext();
  const requested={...readFilters,q:query.trim()};
  const result=useQuery(assetPageQuery(user.id,requested,page,PAGE));
  const assets=result.data?.assets??[];
  const total=result.data?.total;
  useEffect(() => setPage(0), [readFilters, query]);
  const download = async () => {
    setBusy(true);
    try {
      const assets=await exportMatchingAssets(requested);
      await exportReportXlsx([{ title: "Asset details", headings: ["Asset ID", ...assetRegisterColumns.map((c) => c.heading), "Status"], rows: assets.map((a) => rowValues(a).map((v) => (v === "—" ? "" : v))) }], { organization, generatedAt: new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date()), filters: [...filters, ...(query.trim() ? [`Search: ${query.trim()}`] : [])] }, "dashboard-asset-details");
    } catch(e) { toast.error(e instanceof Error?e.message:"Could not create the file"); } finally { setBusy(false); }
  };
  const pages = Math.max(1, Math.ceil((total??0) / PAGE));
  const rows = assets;
  return <section className="glass-panel min-w-0 overflow-hidden rounded-2xl" aria-label="Asset details table">
    <div className="h-1 bg-linear-to-r from-primary to-accent" />
    <div className="compact-toolbar flex flex-wrap items-center justify-between gap-2 p-3">
      <div className="min-w-0"><h2 className="font-display text-sm font-bold tracking-tight">Asset details</h2><p className="mt-0.5 text-[11px] text-muted-foreground">{total?.toLocaleString("en-IN") ?? "—"} assets matching the Dashboard filters{query.trim() ? " and search" : ""} · same columns as Asset master</p></div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/80"><div className="relative w-56"><Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Search asset details" placeholder="Search assets…" value={query} onChange={(e) => onQuery?.(e.target.value)} className="h-8 pl-8" /></div>{!hideDownload&&<Button variant="outline" size="sm" disabled={busy || !total} onClick={download}>{busy ? <LoaderCircle className="animate-spin" /> : <Download />}Download Excel</Button>}<Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button><span className="tabular-nums">Page {page + 1} of {pages}</span><Button variant="outline" size="sm" disabled={page + 1 >= pages} onClick={() => setPage(page + 1)}>Next</Button></div>
    </div>
    {result.error&&<p role="alert" className="px-5 text-sm text-destructive">{result.error.message}<Button variant="outline" onClick={()=>void result.refetch()}>Retry</Button></p>}
    <div aria-busy={result.isPending} className="max-h-[620px] overflow-auto border-t border-border">
      <table className="w-max min-w-full text-sm">
        <thead className="sticky top-0 z-20 bg-[#EEF4FF] text-xs font-bold text-[#2563EB] shadow-sm"><tr className="text-left">
          <th className="sticky left-0 z-30 bg-[#EEF4FF] px-3 py-3.5 font-bold">Asset ID</th>
          {assetRegisterColumns.map((c) => <th key={c.heading} className={`whitespace-nowrap px-3 py-3.5 font-bold ${c.kind === "number" ? "text-right" : ""}`}>{c.heading}</th>)}
          <th className="px-3 py-3.5 font-bold">Status</th>
        </tr></thead>
        <tbody>{rows.length ? rows.map((a) => { const tone = assetClassTone(String(registerRawValue(a as never, classNameCol) ?? "")); const bg = `color-mix(in oklab, ${tone} 9%, white)`; return <tr key={a.id} onClick={() => onAsset(a)} className="cursor-pointer border-b border-border/60 transition-[filter] hover:brightness-95" style={{ background: bg }}>
          <td className="sticky left-0 z-10 whitespace-nowrap px-3 py-2.5 font-mono text-xs font-bold text-[#2563EB]" style={{ background: bg }}>{a.asset_id}</td>
          {assetRegisterColumns.map((c) => { const isClass = c.heading === "Asset Class"; return <td key={c.heading} className={`max-w-[280px] truncate whitespace-nowrap px-3 py-2.5 ${c.kind === "number" ? "text-right tabular-nums" : ""} ${isClass ? "border-l-[3px] font-semibold" : ""}`} style={isClass ? { borderLeftColor: tone } : undefined}>{isClass && <span className="mr-2 inline-block size-2.5 rounded-full align-middle" style={{ background: tone }} />}{registerDisplayValue(a as never, c)}</td>; })}
          <td className="whitespace-nowrap px-3 py-2.5">{pretty(assetSapStatus(a as never))}</td>
        </tr>; }) : <tr><td colSpan={assetRegisterColumns.length + 2} className="py-10 text-center text-muted-foreground">{result.isPending ? <div className="mx-5 h-8 animate-pulse rounded bg-muted/40"/> : "No assets match the filters"}</td></tr>}</tbody>
      </table>
    </div>
  </section>;
}
