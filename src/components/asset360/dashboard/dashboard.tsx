import { useRef,useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getRouteApi,Link } from '@tanstack/react-router';
import { Download,FileSpreadsheet,Filter,RotateCcw,ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { MultiSelectFilter } from '../shared/plant-multi-select';
import { DashboardAssetTable } from './dashboard-asset-table';
import { ValueInsights,summaryValueInsights } from './value-insights';
import { assetOptionsQuery,assetSummaryQuery } from '@/lib/asset-read-query';
import { orderedSummary,type AssetReadFilters } from '@/lib/asset-read';
import { selectedFilterSummary } from '@/lib/asset-filter-values';
import {dashboardTableRows} from '@/lib/dashboard-table-export';
import { assetDetailFilters,dashboardOverviewSearch } from '@/lib/dashboard-detail';
import { downloadDashboardCards } from '@/lib/dashboard-cards-pdf';
import { assetRegisterColumns,registerDisplayValue } from '@/lib/asset-register-columns';
import { assetSapStatus } from '@/lib/report-builders';
import { exportReportXlsx } from '@/lib/report-export';
import type {WorkspaceData} from '../workspace';
const route=getRouteApi('/_authenticated/dashboard');
export function Dashboard({data,onAsset}:{data:WorkspaceData;setActive:(s:string)=>void;onAsset:(a:WorkspaceData['assets'][number])=>void;partial?:boolean}) {
 const {user}=getRouteApi('/_authenticated').useRouteContext();const search=route.useSearch();const navigate=route.useNavigate();
 const base:AssetReadFilters={types:search.dashTypes??[],plants:search.dashPlants??[],locations:search.dashLocations??[],status:search.dashStatus??['active'],q:search.dashQ??''};
 const filters={...assetDetailFilters(base,search.dashTile,search.dashCodes),q:search.dashTile?(search.dashDetailQ??base.q):base.q};const [exporting,setExporting]=useState(false);const cards=useRef<HTMLDivElement>(null);
 const options=useQuery(assetOptionsQuery(user.id)),summary=useQuery(assetSummaryQuery(user.id,filters));
 const set=(key:keyof AssetReadFilters,value:string[])=>{const keys={types:'dashTypes',plants:'dashPlants',locations:'dashLocations',status:'dashStatus',q:'dashQ',register:'register'};void navigate({to:'.',search:prev=>({...prev,[keys[key]]:value}),replace:true});};
 const filterLabels=[selectedFilterSummary('Asset type','All asset types',filters.types),selectedFilterSummary('Plant','All plants',filters.plants),selectedFilterSummary('Location','All locations',filters.locations),selectedFilterSummary('Status','All statuses',filters.status)];
 const title=search.dashTile?`Asset Dashboard - ${search.dashTile}`:'Asset Dashboard';
 async function runExport(format:'pdf'|'xlsx') {setExporting(true);try{
  if(format==='pdf'){if(!cards.current)throw new Error('Dashboard is not ready');await downloadDashboardCards(cards.current,title,data.organization?.name??'Organization');}
  else {const rows=await dashboardTableRows(filters);await exportReportXlsx([{title:'Asset details',headings:['Asset ID',...assetRegisterColumns.map(c=>c.heading),'Status'],rows:rows.map(a=>[a.asset_id,...assetRegisterColumns.map(c=>registerDisplayValue(a as never,c)),assetSapStatus(a)])}],{organization:data.organization?.name??'Organization',generatedAt:new Date().toLocaleString('en-IN'),filters:[...filterLabels,...(filters.q?[`Search: ${filters.q}`]:[])]},'dashboard-asset-details');}
 }catch(e){toast.error(e instanceof Error?e.message:'Could not create the file');}finally{setExporting(false);}}
 return <div className="space-y-5 soft-enter">
 <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex flex-wrap items-center gap-3">{search.dashTile&&<Button variant="outline" asChild><Link to="/dashboard" search={dashboardOverviewSearch(search)}><ArrowLeft/>Back to Dashboard</Link></Button>}<h2 className="font-display font-bold">{title}</h2></div><div className="flex gap-2"><Button variant="outline" disabled={exporting||summary.isFetching||!summary.data?.total||!!summary.error||!!options.error} onClick={()=>void runExport('xlsx')}><FileSpreadsheet/>Download Excel</Button><Button disabled={exporting||summary.isFetching||!summary.data?.total||!!summary.error||!!options.error} onClick={()=>void runExport('pdf')}><Download/>Download PDF</Button></div></div>
 {!search.dashTile&&<section className="glass-panel p-4 sm:p-5" aria-label="Asset Dashboard filters"><div className="flex items-center justify-between gap-3"><div><h2 className="font-display text-sm font-bold"><Filter className="mr-2 inline size-4"/>Asset Dashboard filters</h2><p className="text-xs text-muted-foreground">{summary.data&&options.data?`${summary.data.total.toLocaleString('en-IN')} of ${options.data.total.toLocaleString('en-IN')} assets match`:'Your workspace assets'}</p></div><Button variant="ghost" size="sm" onClick={()=>void navigate({to:'.',search:search.screen?{screen:search.screen}:{},replace:true})}><RotateCcw/>Reset</Button></div><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><MultiSelectFilter value={base.types} onChange={v=>set('types',v)} options={options.data?.types??[]} allLabel="All asset types" ariaLabel="Filter by asset type"/><MultiSelectFilter value={base.plants} onChange={v=>set('plants',v)} options={options.data?.plants??[]} allLabel="All plants" ariaLabel="Filter by plant"/><MultiSelectFilter value={base.locations} onChange={v=>set('locations',v)} options={options.data?.locations??[]} allLabel="All locations" ariaLabel="Filter by location"/><MultiSelectFilter value={base.status} onChange={v=>set('status',v)} options={[{value:'active',label:'Active'},{value:'inactive',label:'Inactive'}]} allLabel="All statuses" ariaLabel="Filter by status"/></div></section>}
 {(summary.error||options.error)&&<div role="alert" className="text-sm text-destructive">{(summary.error??options.error)?.message}<Button variant="outline" onClick={()=>{void summary.refetch();void options.refetch();}}>Retry</Button></div>}
 <div ref={cards} className="space-y-5" aria-label="Dashboard cards" aria-busy={summary.isPending}>{summary.data&&<ValueInsights insights={{...summaryValueInsights(orderedSummary(summary.data)),tiles:orderedSummary(summary.data).tiles.filter(t=>summary.data.visible.includes(t.name))}} total={summary.data.total} selected={filters.types} {...(search.dashTile?{detailTile:search.dashTile}:{})} onSelect={(codes,name)=>{if(!search.dashTile)void navigate({to:'.',search:prev=>({...prev,dashTile:name,dashCodes:codes})});}} onAsset={onAsset}/>}</div>
 <DashboardAssetTable assets={[]} onAsset={onAsset} organization={data.organization?.name??'Organization'} filters={filterLabels} readFilters={filters} query={filters.q} onQuery={q=>void navigate({to:'.',search:prev=>({...prev,...(search.dashTile?{dashDetailQ:q}:{dashQ:q})}),replace:true})} hideDownload/>
 </div>;
}
