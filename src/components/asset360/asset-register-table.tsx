import { WorkspacePageActions } from "./workspace-heading";
import { useQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { assetOptionsQuery,assetPageQuery,exportMatchingAssets } from "@/lib/asset-read-query";
import {toast} from "sonner";
import { useScreenAccess } from "@/lib/screen-access";
import { useMemo, useState } from "react";
import { Download, Pencil, Search, Settings, X, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MultiSelectFilter } from "@/components/asset360/shared/plant-multi-select";
import { assetRegisterColumns, exportAssetRegisterXlsx, registerDisplayValue, registerFilterOptions } from "@/lib/asset-register-columns";
import { assetClassFilterOptions } from "@/lib/asset-filter-values";
import { assetSapStatus } from "@/lib/report-builders";

type RegisterRow = { id: string; asset_id: string; qr_print_count?: number | null; sap_fields?: unknown } & Record<string, unknown>;
const headings = assetRegisterColumns.map((c) => c.heading);
const PRIMARY = ["Plant", "Asset Class", "Location"];

export function AssetRegister<T extends RegisterRow>({ assets, allAssets, search, setSearch, hidden, onHiddenChange, selected, setSelected, onAsset, onEdit, onLabels, workspace, loading = false }: {
  assets: T[]; allAssets: T[]; search: string; setSearch: (s: string) => void; hidden: string[]; onHiddenChange: (n: string[]) => void;
  selected: string[]; setSelected: (ids: string[]) => void; onAsset: (a: T) => void; onEdit: (a: T) => void; onLabels: (rows: T[]) => void; workspace?: string; loading?: boolean;
}) {
  const canEdit = useScreenAccess("assets").edit;
  const canLabel = useScreenAccess("qr").edit;
  const canExport = useScreenAccess("excel").view;
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [status, setStatus] = useState<string[]>(["active"]);
  const [page, setPage] = useState(0);
  const localOptions = useMemo(() => Object.fromEntries(assetRegisterColumns.filter((c) => PRIMARY.includes(c.heading)).map((c) => {
    if (c.heading === "Asset Class") return [c.heading, assetClassFilterOptions(allAssets)];
    const values = registerFilterOptions(allAssets, c);
    if (c.heading === "Plant") { const names = new Map<string, string>(); for (const a of allAssets) { const code = registerDisplayValue(a, c); const nameCol = assetRegisterColumns.find((x) => x.heading === "Plant Name"); const name = nameCol ? registerDisplayValue(a, nameCol) : "—"; if (code !== "—" && name !== "—" && !names.has(code)) names.set(code, name); } return [c.heading, values.map((v) => ({ value: v, label: names.has(v) ? `${v} - ${names.get(v)}` : v }))]; }
    return [c.heading, values.map((v) => ({ value: v, label: v }))];
  })) as Record<string, { value: string; label: string }[]>, [allAssets]);
  const {user}=getRouteApi("/_authenticated").useRouteContext();
  const requested={types:filters["Asset Class"]??[],plants:filters["Plant"]??[],locations:filters["Location"]??[],status,q:search.trim(),register:true};
  const choices=useQuery(assetOptionsQuery(user.id));
  const result=useQuery(assetPageQuery(user.id,requested,page,100));
  const options=choices.data?{"Plant":choices.data.plants,"Asset Class":choices.data.assetClasses,"Location":choices.data.locations}:localOptions;
  const statusOptions=[{value:"active",label:"Active"},{value:"inactive",label:"Inactive"}];
  const active=Object.entries(filters).filter(([,v])=>v.length);
  const shown=(result.data?.assets??[]) as unknown as T[];
  const pageCount=Math.max(1,Math.ceil((result.data?.total??0)/100)),current=page;
  const rows=shown;
  const [exporting,setExporting]=useState(false);
  const [pickedRows,setPickedRows]=useState<T[]>([]);
  const exportRows=async()=>{setExporting(true);try{const rows=await exportMatchingAssets(requested);await exportAssetRegisterXlsx(rows as never,{columns:visible,workspace:workspace??"HBL Asset360",status:a=>assetSapStatus(a as never)});}catch(e){toast.error(e instanceof Error?e.message:"Could not export assets");}finally{setExporting(false);}};
  const visible = assetRegisterColumns.filter((c) => !hidden.includes(c.heading));
  const setFilter = (h: string, v: string[]) => { setFilters((f) => ({ ...f, [h]: v })); setPage(0); };
  const hasFilters = Boolean(search) || status.length > 0 || active.length > 0;
  const reset = () => { setSearch(""); setFilters({}); setStatus(["active"]); setPage(0); };
  const picked = [...new Map([...pickedRows,...shown].filter(a=>selected.includes(a.id)).map(a=>[a.id,a])).values()];
  const selectRows=(ids:string[])=>{setPickedRows([...new Map([...pickedRows,...shown].filter(a=>ids.includes(a.id)).map(a=>[a.id,a])).values()]);setSelected(ids);};
  const filterFor = (h: string) => <MultiSelectFilter key={h} label={h} ariaLabel={`Filter by ${h}`} options={options[h] ?? []} value={filters[h] ?? []} onChange={(v) => setFilter(h, v)} allLabel={`All`} className="bg-card/60" />;

  return <div className="space-y-4 soft-enter">
    <section aria-label="Asset filters" className="compact-filter-card rounded-xl border border-glass-border bg-glass p-4 shadow-sm">
      <div className="compact-toolbar flex flex-wrap items-center gap-2">
        <div className="relative min-w-64 flex-1"><Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" /><Input className="h-10 bg-card/60 pl-9" placeholder="Search asset, plant, location, cost center…" value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} /></div>
        <Button variant="gradientOutline" onClick={reset} disabled={!hasFilters}><X />Reset</Button>
        <WorkspacePageActions><Button disabled={exporting || !canExport || !result.data?.total} onClick={()=>void exportRows()}><Download />{exporting?"Preparing export…":"Export"}</Button></WorkspacePageActions>
        <DropdownMenu><DropdownMenuTrigger asChild><Button variant="gradientOutline"><Settings />Columns{hidden.length ? ` (${headings.length - hidden.length}/${headings.length})` : ""}</Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="max-h-96 w-64 overflow-y-auto"><div className="px-2 py-1"><Button size="sm" variant="ghost" onClick={() => onHiddenChange([])}>Show all</Button></div><DropdownMenuSeparator />
            {headings.map((h) => <label key={h} className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-accent/60"><input type="checkbox" className="size-4 accent-primary" checked={!hidden.includes(h)} onChange={(e) => onHiddenChange(e.target.checked ? hidden.filter((x) => x !== h) : [...hidden, h])} />{h}</label>)}
          </DropdownMenuContent></DropdownMenu>
        <Button onClick={() => onLabels(picked)} disabled={!picked.length || !canLabel}><QrCode />QR labels ({picked.length})</Button>
      </div>
      <div className="compact-filter-row mt-2">{PRIMARY.map(filterFor)}<MultiSelectFilter label="Status" options={statusOptions} value={status} onChange={(v) => { setStatus(v); setPage(0); }} allLabel="All" className="bg-card/60" /></div>
    </section>
    <section aria-label="Asset table" className="overflow-hidden rounded-xl border border-glass-border bg-glass shadow-sm">
    {(result.error||choices.error)&&<p role="alert" className="p-4 text-sm text-destructive">{(result.error??choices.error)?.message}<Button variant="outline" onClick={()=>{void result.refetch();void choices.refetch();}}>Retry</Button></p>}
    <div aria-busy={result.isPending} className="max-h-[70vh] overflow-auto">
      <table className="w-max min-w-full border-separate border-spacing-0 text-left text-xs">
        <thead className="sticky top-0 z-10 bg-brand-gradient text-[11px] uppercase tracking-wider text-primary-foreground shadow-md"><tr>
          <th className="sticky left-0 z-30 w-10 min-w-10 max-w-10 bg-[#2563EB] px-3 py-3.5"><input type="checkbox" aria-label="Select all filtered assets" className="size-4 accent-primary" checked={rows.length > 0 && rows.every((a) => selected.includes(a.id))} onChange={(e) => selectRows(e.target.checked ? Array.from(new Set([...selected, ...rows.map((a) => a.id)])) : selected.filter((id) => !rows.some((a) => a.id === id)))} /></th>
          <th className="sticky left-10 z-30 border-r border-primary-foreground/20 bg-[linear-gradient(90deg,#2563EB,#3B5BEF)] px-3 py-3.5 font-bold">Asset ID</th>
          {visible.map((c) => <th key={c.heading} className={`whitespace-nowrap px-3 py-3 font-semibold ${c.kind === "number" ? "text-right" : ""}`}>{c.heading}</th>)}
          <th className="px-3 py-3 text-right font-semibold">QR prints</th><th className="px-3 py-3 font-semibold">Status</th><th className="px-3 py-3" />
        </tr></thead>
        <tbody>{rows.map((a, i) => { const st = assetSapStatus(a as never); const zebra = i % 2 ? "bg-card/40" : "bg-card"; const solid = selected.includes(a.id) ? "bg-[#EDE9FE]" : i % 2 ? "bg-[#F1F5FB]" : "bg-white dark:bg-slate-900"; return <tr key={a.id} onClick={() => onAsset(a)} className={`group cursor-pointer ${zebra} hover:bg-accent/50`}>
          <td className={`sticky left-0 z-[2] w-10 min-w-10 max-w-10 border-t border-border px-3 py-2.5 ${solid} group-hover:bg-[#E0E7FF]`} onClick={(e) => e.stopPropagation()}><input type="checkbox" aria-label={`Select ${a.asset_id}`} className="size-4 accent-primary" checked={selected.includes(a.id)} onChange={(e) => selectRows(e.target.checked ? [...selected, a.id] : selected.filter((id) => id !== a.id))} /></td>
          <td className={`sticky left-10 z-[2] whitespace-nowrap border-r border-t border-border px-3 py-2.5 text-sm shadow-[4px_0_6px_-4px_rgba(0,0,0,0.15)] ${solid} group-hover:bg-[#E0E7FF]`}><span className="inline-flex rounded-md bg-primary/10 px-2 py-0.5 font-mono font-bold text-[#1E3A8A] ring-1 ring-primary/25 dark:text-primary-foreground">{a.asset_id}</span></td>
          {visible.map((c) => { const v = registerDisplayValue(a, c); return <td key={c.heading} className={`border-t border-border px-3 py-2.5 ${c.kind === "number" ? "whitespace-nowrap text-right tabular-nums" : c.heading === "Asset Description" ? "min-w-72 font-medium" : "whitespace-nowrap"} ${v === "—" ? "text-muted-foreground/60" : ""} ${c.kind === "number" && v.startsWith("-") ? "text-destructive" : ""}`}>{v}</td>; })}
          <td className="border-t border-border px-3 py-2.5 text-right tabular-nums">{a.qr_print_count ?? 0}</td>
          <td className="border-t border-border px-3 py-2.5"><span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${st === "active" ? "bg-success/15 text-success" : st === "inactive" ? "bg-destructive/15 text-destructive" : "bg-muted text-muted-foreground"}`}>{st.replace(/_/g, " ")}</span></td>
          <td className="border-t border-border px-3 py-2.5" onClick={(e) => e.stopPropagation()}><Button disabled={!canEdit} size="sm" variant="ghost" aria-label={`Edit ${a.asset_id}`} onClick={() => onEdit(a)}><Pencil /></Button></td>
        </tr>; })}
        {rows.length === 0 && <tr><td colSpan={visible.length + 5} className="p-10 text-center text-sm text-muted-foreground">{result.isPending?<div className="h-8 animate-pulse rounded bg-muted/40"/>:"No assets match these filters."}</td></tr>}</tbody>
      </table>
    </div>
    <div className="flex items-center justify-between border-t border-border p-4 text-xs text-muted-foreground"><span>{result.data?.total?.toLocaleString("en-IN")??"—"} of {choices.data?.total.toLocaleString("en-IN")??"—"} assets · page {current + 1} of {pageCount}</span><div className="flex items-center gap-2"><Button size="sm" variant="outline" disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</Button><Button size="sm" variant="outline" disabled={current + 1 >= pageCount} onClick={() => setPage(current + 1)}>Next</Button></div></div>
  </section></div>;
}
