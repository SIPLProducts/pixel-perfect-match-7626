import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireAppAuth } from './app-auth';
import { assetReadFiltersSchema, type AssetSummary, type AssetReadOptions } from './asset-read';
export const readAssetSummary = createServerFn({ method:'GET' }).middleware([requireAppAuth]).inputValidator(input=>assetReadFiltersSchema.parse(input)).handler(async({context,data}):Promise<AssetSummary>=>{
 const result=await context.supabase.rpc('asset_read_data',{_filters:data,_mode:'summary'});if(result.error)throw new Error('Dashboard figures could not be loaded');return result.data as unknown as AssetSummary;
});
export const readAssetOptions = createServerFn({ method:'GET' }).middleware([requireAppAuth]).handler(async({context}):Promise<AssetReadOptions>=>{
 const result=await context.supabase.rpc('asset_read_data',{_mode:'options'});if(result.error)throw new Error('Asset filter choices could not be loaded');return result.data as unknown as AssetReadOptions;
});
export const readAssetPage = createServerFn({method:'GET'}).middleware([requireAppAuth]).inputValidator(input=>z.object({filters:assetReadFiltersSchema,offset:z.number().int().min(0),limit:z.number().int().min(1).max(1000)}).parse(input)).handler(async({context,data})=>{
 const { loadAssetReadPage }=await import('./asset-read.server');return loadAssetReadPage(context.supabase,context.userId,data);
});
