import type { AssetReadFilters } from './asset-read';
import type { CwipFilters } from './cwip';
export type DashboardSearch = { screen?:string; dashTypes?:string[]; dashPlants?:string[]; dashLocations?:string[]; dashStatus?:string[]; dashQ?:string; dashDetailQ?:string; dashTile?:string; dashCodes?:string[] };
export function validateDashboardSearch(s:Record<string,unknown>):DashboardSearch {
 const out:DashboardSearch={};
 for(const key of ['screen','dashQ','dashDetailQ','dashTile'] as const)if(typeof s[key]==='string')out[key]=s[key];
 for(const key of ['dashTypes','dashPlants','dashLocations','dashStatus','dashCodes'] as const)if(Array.isArray(s[key]))out[key]=s[key].filter((v):v is string=>typeof v==='string');
 return out;
}
export function assetDetailFilters(base:AssetReadFilters,tile:string|undefined,codes:string[]=[]):AssetReadFilters{return {...base,types:tile?(tile==='All assets'?[]:codes):base.types};}
export function cwipDetailFilters(base:CwipFilters,tile:string|undefined):CwipFilters{return {...base,classes:tile?(tile==='All CWIP'?[]:[tile]):base.classes};}
export function pdfCardSize(width:number,height:number){const scale=Math.min(269/width,164/height);return {width:width*scale,height:height*scale};}

export function dashboardOverviewSearch(s:DashboardSearch):DashboardSearch {const {dashTile:tile,dashCodes:codes,dashDetailQ:q,...base}=s;return base;}
