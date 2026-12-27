import { queryOptions } from '@tanstack/react-query';
import { readAssetOptions,readAssetPage,readAssetSummary } from './asset-read.functions';
import { collectAssetPages,type AssetReadFilters } from './asset-read';
export const assetOptionsQuery=(userId:string)=>queryOptions({queryKey:['workspace',userId,'asset-options'],queryFn:()=>readAssetOptions(),staleTime:60_000,refetchInterval:60_000,refetchOnWindowFocus:false});
export const assetSummaryQuery=(userId:string,filters:AssetReadFilters)=>queryOptions({queryKey:['workspace',userId,'asset-summary',filters],queryFn:()=>readAssetSummary({data:filters}),staleTime:60_000,refetchInterval:60_000,refetchOnWindowFocus:false});
export const assetPageQuery=(userId:string,filters:AssetReadFilters,page:number,limit:number)=>queryOptions({queryKey:['workspace',userId,'asset-page',filters,page,limit],queryFn:()=>readAssetPage({data:{filters,offset:page*limit,limit}}),staleTime:60_000,refetchInterval:60_000,refetchOnWindowFocus:false});
export const exportMatchingAssets=(filters:AssetReadFilters)=>collectAssetPages((offset,limit)=>readAssetPage({data:{filters,offset,limit}}));
