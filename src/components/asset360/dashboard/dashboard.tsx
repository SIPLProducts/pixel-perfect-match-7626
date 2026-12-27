import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { Download,FileSpreadsheet,Filter,RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { MultiSelectFilter } from "../shared/plant-multi-select";
import { DashboardAssetTable } from "./dashboard-asset-table";
import { ValueInsights,summaryValueInsights } from "./value-insights";
import { assetOptionsQuery,assetSummaryQuery,exportMatchingAssets } from "@/lib/asset-read-query";
import { orderedSummary,type AssetReadFilters } from "@/lib/asset-read";
import { selectedFilterSummary } from "@/lib/asset-filter-values";
import { exportDashboardCsv,exportDashboardPdf,exportDashboardXlsx } from "@/lib/dashboard-export";
import { buildDashboardReport } from "./dashboard-report";
import { DropdownMenu,DropdownMenuContent,DropdownMenuItem,DropdownMenuLabel,DropdownMenuSeparator,DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type {WorkspaceData} from "../workspace";
export function Dashboard({data,onAsset}:{data:WorkspaceData;setActive:(s:string)=>void;onAsset:(a:WorkspaceData["assets"][number])=>void;partial?:boolean}) {
 const {user}=getRouteApi("/_authenticated").useRouteContext();
 const [filters,setFilters]=useState<AssetReadFilters>({types:[],plants:[],locations:[],status:["active"],q:""});
 const [exporting,setExporting]=useState(false);
 const options=useQuery(assetOptionsQuery(user.id)),summary=useQuery(assetSummaryQuery(user.id,filters));
 const set=(key:keyof AssetReadFilters,value:string[])=>setFilters(f=>({...f,[key]:value}));
 const filterLabels=[selectedFilterSummary("Asset type","All asset types",filters.types),selectedFilterSummary("Plant","All plants",filters.plants.map(p=>options.data?.plants.find(o=>o.value===p)?.label??p)),selectedFilterSummary("Location","All locations",filters.locations),selectedFilterSummary("Status","All statuses",filters.status)];
 const runExport=async(format:"csv"|"pdf"|"xlsx")=>{
 setExporting(true);try{const rows=await exportMatchingAssets(filters);if(!rows.length){toast.error("No filtered assets to export");return;}const report=buildDashboardReport(data,rows,filters);report.filters=filterLabels;
 if(summary.data)report.sections=[...summaryValueInsights(orderedSummary(summary.data)).sections,...(report.sections??[]).filter(s=>s.title==="Asset details")];
 if(format==="csv")exportDashboardCsv(report);else await (format==="xlsx"?exportDashboardXlsx(report):exportDashboardPdf(report));
 toast.success("Filtered dashboard exported");}catch(e){toast.error(e instanceof Error?e.message:"Could not create the file");}finally{setExporting(false);}};
 return <div className="space-y-5 soft-enter">
 <section className="glass-panel p-4 sm:p-5" aria-label="Asset Dashboard filters">
 <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Filter className="size-4"/></span><div><h2 className="font-display text-sm font-bold">Asset Dashboard filters</h2><p className="text-xs text-muted-foreground">{summary.data&&options.data?`${summary.data.total.toLocaleString("en-IN")} of ${options.data.total.toLocaleString("en-IN")} assets match`:"Your workspace assets"}</p></div></div>
 <div className="flex items-center gap-1"><Button variant="ghost" size="sm" onClick={()=>setFilters({types:[],plants:[],locations:[],status:["active"],q:""})}><RotateCcw className="size-4"/>Reset</Button>
 <DropdownMenu><DropdownMenuTrigger asChild><Button variant="glass" size="sm" disabled={!summary.data?.total||exporting}><Download className="size-4"/>{exporting?"Preparing export…":"Export"}</Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuLabel>Filtered dashboard</DropdownMenuLabel><DropdownMenuSeparator/><DropdownMenuItem onClick={()=>void runExport("xlsx")}><FileSpreadsheet/>Excel (.xlsx)</DropdownMenuItem><DropdownMenuItem onClick={()=>void runExport("csv")}><FileSpreadsheet/>CSV</DropdownMenuItem><DropdownMenuItem onClick={()=>void runExport("pdf")}><Download/>PDF</DropdownMenuItem></DropdownMenuContent></DropdownMenu></div></div>
 <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><MultiSelectFilter value={filters.types} onChange={v=>set("types",v)} options={options.data?.types??[]} allLabel="All asset types" ariaLabel="Filter by asset type" className="bg-glass-strong"/><MultiSelectFilter value={filters.plants} onChange={v=>set("plants",v)} options={options.data?.plants??[]} allLabel="All plants" ariaLabel="Filter by plant" className="bg-glass-strong"/><MultiSelectFilter value={filters.locations} onChange={v=>set("locations",v)} options={options.data?.locations??[]} allLabel="All locations" ariaLabel="Filter by location" className="bg-glass-strong"/><MultiSelectFilter value={filters.status} onChange={v=>set("status",v)} options={[{value:"active",label:"Active"},{value:"inactive",label:"Inactive"}]} allLabel="All statuses" ariaLabel="Filter by status" className="bg-glass-strong"/></div>
 </section>
 {(summary.error||options.error)&&<div role="alert" className="text-sm text-destructive">{(summary.error??options.error)?.message}<Button variant="outline" onClick={()=>{void summary.refetch();void options.refetch();}}>Retry</Button></div>}
 {summary.data?<ValueInsights insights={{...summaryValueInsights(orderedSummary(summary.data)),tiles:orderedSummary(summary.data).tiles.filter(t=>summary.data.visible.includes(t.name))}} total={summary.data.total} selected={filters.types} onSelect={v=>set("types",v)} onAsset={onAsset}/>:<div aria-busy="true" className="grid grid-cols-2 gap-3 lg:grid-cols-5">{Array.from({length:5},(_,i)=><div key={i} className="h-36 animate-pulse rounded-2xl bg-muted/40"/>)}</div>}
 <DashboardAssetTable assets={[]} onAsset={onAsset} organization={data.organization?.name??"Organization"} filters={filterLabels} readFilters={filters}/>
 </div>;
}
