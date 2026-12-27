import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireAppAuth } from './app-auth';
import { qrPrintSchema } from './qr-print-tracking';
const ids=z.array(z.string().uuid()).min(1).max(500).refine(v=>new Set(v).size===v.length,'Duplicate CWIP records');
export const getCwipLabels=createServerFn({method:'POST'}).middleware([requireAppAuth]).inputValidator(d=>z.object({assetIds:ids}).parse(d)).handler(async({context,data})=>{
 const {loadCwipLabels}=await import('./cwip-qr.server');return loadCwipLabels(context.supabase,context.userId,data.assetIds);
});
export const recordCwipQrPrints=createServerFn({method:'POST'}).middleware([requireAppAuth]).inputValidator(d=>qrPrintSchema.parse(d)).handler(async({context,data})=>{
 const {requireScreenAccess}=await import('./screen-access.server');await requireScreenAccess(context.supabase,context.userId,'qr','edit');
 const r=await context.supabase.rpc('record_cwip_qr_prints',{_operation_id:data.operationId,_asset_ids:data.assetIds,_action:data.action});if(r.error)throw new Error('CWIP label history could not be saved. Check your CWIP and QR access.');return r.data;
});
export const getCwipQrHistory=createServerFn({method:'GET'}).middleware([requireAppAuth]).inputValidator(d=>z.object({assetId:z.string().uuid(),page:z.number().int().min(0).default(0)}).parse(d)).handler(async({context,data})=>{
 const {loadCwipQrHistory}=await import('./cwip-qr.server');return loadCwipQrHistory(context.supabase,context.userId,data.assetId,data.page);
});
export const getCwipScan=createServerFn({method:'GET'}).middleware([requireAppAuth]).inputValidator(d=>z.object({token:z.string().uuid()}).parse(d)).handler(async({context,data})=>{
 const {loadCwipScan}=await import('./cwip-qr.server');return loadCwipScan(context.supabase,context.userId,data.token);
});
