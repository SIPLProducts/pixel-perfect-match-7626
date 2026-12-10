import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { assetRegisterColumns, registerDisplayValue } from "@/lib/asset-register-columns";
import { assetSapStatus } from "@/lib/report-builders";
import type { WorkspaceData } from "../workspace";

type Asset = WorkspaceData["assets"][number];
const PAGE = 50;
const pretty = (v: string) => v.replace(/_/g, " ").replace(/^\w/, (x) => x.toUpperCase());

/** Same columns and formats as Asset master, in the Dashboard's card design. */
export function DashboardAssetTable({ assets, onAsset }: { assets: Asset[]; onAsset: (a: Asset) => void }) {
  const [page, setPage] = useState(0);
  useEffect(() => setPage(0), [assets]);
  const pages = Math.max(1, Math.ceil(assets.length / PAGE));
  const rows = assets.slice(page * PAGE, page * PAGE + PAGE);
  return <section className="glass-panel min-w-0 overflow-hidden rounded-2xl" aria-label="Asset details table">
    <div className="h-1 bg-linear-to-r from-primary to-accent" />
    <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-3">
      <div className="min-w-0"><h2 className="font-display text-base font-bold tracking-tight">Asset details</h2><p className="mt-0.5 text-xs text-muted-foreground">{assets.length.toLocaleString("en-IN")} assets matching the Dashboard filters · same columns as Asset master</p></div>
      <div className="flex items-center gap-2 text-xs text-foreground/80"><Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button><span className="tabular-nums">Page {page + 1} of {pages}</span><Button variant="outline" size="sm" disabled={page + 1 >= pages} onClick={() => setPage(page + 1)}>Next</Button></div>
    </div>
    <div className="max-h-[620px] overflow-auto border-t border-border">
      <table className="w-max min-w-full text-sm">
        <thead className="sticky top-0 z-20 bg-brand-gradient text-[11px] uppercase tracking-wider text-primary-foreground shadow-md"><tr className="text-left">
          <th className="sticky left-0 z-30 bg-[linear-gradient(90deg,#2563EB,#3B5BEF)] px-3 py-3.5 font-bold">Asset ID</th>
          {assetRegisterColumns.map((c) => <th key={c.heading} className={`whitespace-nowrap px-3 py-3.5 font-bold ${c.kind === "number" ? "text-right" : ""}`}>{c.heading}</th>)}
          <th className="px-3 py-3.5 font-bold">Status</th>
        </tr></thead>
        <tbody>{rows.length ? rows.map((a, i) => <tr key={a.id} onClick={() => onAsset(a)} className={`cursor-pointer border-b border-border/60 hover:bg-primary/5 ${i % 2 ? "bg-muted/40" : ""}`}>
          <td className="sticky left-0 z-10 whitespace-nowrap bg-background px-3 py-2 font-mono text-xs font-bold text-foreground">{a.asset_id}</td>
          {assetRegisterColumns.map((c) => <td key={c.heading} className={`max-w-[280px] truncate whitespace-nowrap px-3 py-2 ${c.kind === "number" ? "text-right tabular-nums" : ""}`}>{registerDisplayValue(a as never, c)}</td>)}
          <td className="whitespace-nowrap px-3 py-2">{pretty(assetSapStatus(a as never))}</td>
        </tr>) : <tr><td colSpan={assetRegisterColumns.length + 2} className="py-10 text-center text-muted-foreground">No assets match the filters</td></tr>}</tbody>
      </table>
    </div>
  </section>;
}
