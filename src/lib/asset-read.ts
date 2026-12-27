import { z } from 'zod';
import { assetClassTiles } from './report-builders';
export const assetReadFiltersSchema = z.object({ types: z.array(z.string().max(160)).max(500).default([]), plants: z.array(z.string().max(200)).max(500).default([]), locations: z.array(z.string().max(200)).max(500).default([]), status: z.array(z.string().max(50)).max(20).default([]), q: z.string().max(200).default(''), register:z.boolean().optional() });
export type AssetReadFilters = z.infer<typeof assetReadFiltersSchema>;
export type AssetReadOption = { value: string; label: string };
export type AssetReadOptions = { total: number; types: AssetReadOption[]; plants: AssetReadOption[]; locations: AssetReadOption[]; profitCentres: AssetReadOption[]; assetClasses: AssetReadOption[] };
export type ValueBar = { name: string; count: number; value: number; details?: Array<[string,string]> };
export type AssetSummary = { total: number; totalValue: number; tiles: Array<{ name: string; count: number; value: number; codes: string[] }>; visible: string[]; profit: ValueBar[]; cost: ValueBar[]; equipmentBars: ValueBar[]; years: ValueBar[]; months: Array<{ key: string; count: number; value: number }> };
export const emptyAssetFilters = (): AssetReadFilters => ({ types: [], plants: [], locations: [], status: [], q: '' });
export function summaryMonths(summary: Pick<AssetSummary,'months'>, year: number): ValueBar[] {
 return Array.from({length:12},(_,i)=>{ const bucket=summary.months.find(m=>m.key===`${year}-${String(i+1).padStart(2,'0')}`);return { name: new Date(year,i,1).toLocaleString('en-IN',{month:'short'}),count:bucket?.count??0,value:bucket?.value??0 }; });
}
export function orderedSummary(summary: AssetSummary): AssetSummary {
 return {...summary, tiles:[...assetClassTiles,'Others'].flatMap(name=>summary.tiles.filter(t=>t.name===name))};
}
/** Follow actual returned rows, never assume the service honours the requested page size. */
export async function collectAssetPages<T>(load:(offset:number,limit:number)=>Promise<{assets:T[];total:number}>, limit=1000):Promise<T[]> {
 const rows:T[]=[];let total:number|undefined;const ids=new Set<string>();
 while(total===undefined || rows.length<total){const next=await load(rows.length,limit);if(total!==undefined&&total!==next.total)throw new Error('Assets changed while preparing the export. Please try again.');total=next.total;if(!next.assets.length){if(rows.length<total)throw new Error('The export is incomplete. Please try again.');break;}for(const item of next.assets){if(item&&typeof item==="object"&&"id" in item&&typeof item.id==="string"){if(ids.has(item.id))throw new Error("Assets changed while preparing the export. Please try again.");ids.add(item.id);}}rows.push(...next.assets);if(rows.length>total)throw new Error("Assets changed while preparing the export. Please try again.");}
 return rows;
}
