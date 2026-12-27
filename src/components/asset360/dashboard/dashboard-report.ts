import type {WorkspaceData} from "../workspace";
import type {DashboardReport} from "@/lib/dashboard-export";
import {buildValueInsights} from "./value-insights";
import {assetSapStatus,openServiceRequestCount,warrantyWithin} from "@/lib/report-builders";
import {categoryPath} from "@/lib/category-schema";
import {assetRegisterColumns,registerDisplayValue} from "@/lib/asset-register-columns";
import {selectedFilterSummary} from "@/lib/asset-filter-values";
import type {AssetReadFilters} from "@/lib/asset-read";
type Asset=WorkspaceData["assets"][number];
const money=new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0});
const assetStartDate=(a:Asset)=>a.capitalization_date??a.purchase_date??a.created_at;
const assetAgeMonths=(a:Asset)=>Math.max(0,Math.floor((Date.now()-new Date(assetStartDate(a)).getTime())/2629800000));
const formatAge=(m:number)=>m<12?`${m} mo`:`${Math.floor(m/12)} yr ${m%12} mo`;
const formatDate=(v:string)=>new Intl.DateTimeFormat("en-IN",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(v));
const pretty=(v:string)=>v.replaceAll("_"," ").replace(/\b\w/g,c=>c.toUpperCase());
export function buildDashboardReport(data:WorkspaceData,assets:Asset[],filters:AssetReadFilters):DashboardReport {
 const {types:assetType,plants:plant,locations:location,status}=filters;
 const insights=buildValueInsights(assets),accessible=buildValueInsights(data.assets.length?data.assets:assets),visibleTiles=new Set(accessible.tiles.filter(t=>t.count>0).map(t=>t.name));
 const total=assets.length,purchaseCost=assets.reduce((n,a)=>n+Number(a.purchase_value??0),0),currentValue=assets.reduce((n,a)=>n+Number(a.current_value??0),0);
 const by=(s:string)=>assets.filter(a=>a.status===s).length;
 const kpis={maintenance:by("under_maintenance")+by("under_repair")};
 const codes=new Set(assets.map(a=>a.asset_id)),requests=data.maintenance.filter(r=>codes.has(r.assets?.asset_id??""));
 const openRequests=openServiceRequestCount(requests),warranty90=assets.filter(a=>warrantyWithin(a.warranty_end,90)).length;

    const ages = assets.map(assetAgeMonths);
    const avg = ages.length ? Math.round(ages.reduce((s, x) => s + x, 0) / ages.length) : 0;
    const ageData: Array<[string, number]> = [["< 1 year", ages.filter((x) => x < 12).length], ["1–3 years", ages.filter((x) => x >= 12 && x < 36).length], ["3–5 years", ages.filter((x) => x >= 36 && x < 60).length], ["5+ years", ages.filter((x) => x >= 60).length]];
    const active = assets.filter((a) => assetSapStatus(a) === "active").length;
    return {
      organization: data.organization?.name ?? "Organization",
      generatedAt: new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date()),
      filters: [selectedFilterSummary("Asset type", "All asset types", assetType), selectedFilterSummary("Plant", "All plants", plant), selectedFilterSummary("Location", "All locations", location), selectedFilterSummary("Status", "All statuses", status.map(pretty))],
      metrics: [["Total assets", String(total)], ["Total acquisition cost", money.format(purchaseCost)], ["Current value", money.format(currentValue)], ["Average equipment life", formatAge(avg)], ["Active / inactive", `${active} / ${total - active}`]],
      ageProfile: ageData,
      statusProfile: [["Active", active], ["Inactive", total - active]],
      attention: [["Inactive assets", total - active], ["Maintenance due", kpis.maintenance], ["Warranties expiring", warranty90], ["Open service requests", openRequests]],
      assets: assets.map((a) => [a.asset_id, a.name, categoryPath(a.parent_category_name, a.asset_categories?.name), a.locations?.name ?? "—", a.employees?.full_name ?? "—", formatDate(assetStartDate(a)), formatAge(assetAgeMonths(a)), pretty(a.status), money.format(Number(a.purchase_value ?? 0)), money.format(Number(a.current_value ?? 0))]),
      sections: [
        ...insights.sections.map((sec) => sec.title.startsWith("Asset class tiles") ? { ...sec, rows: sec.rows.filter((r) => r[0] === "All assets" || visibleTiles.has(String(r[0]))) } : sec),
        { title: "Asset details", headings: ["Asset ID", ...assetRegisterColumns.map((c) => c.heading), "Status"], rows: assets.map((a) => [a.asset_id, ...assetRegisterColumns.map((c) => registerDisplayValue(a as never, c)), pretty(assetSapStatus(a))]) },
      ],
    };

}
