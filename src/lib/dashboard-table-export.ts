import { collectAssetPages,type AssetReadFilters } from './asset-read';
import { readAssetPage } from './asset-read.functions';
/** Dashboard exports use small requests to avoid long wide-row server calls. */
export function dashboardTableRows(filters:AssetReadFilters){return collectAssetPages((offset,limit)=>readAssetPage({data:{filters,offset,limit}}),100);}
