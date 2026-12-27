import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireAppAuth } from './app-auth';
import { cwipFiltersSchema,type CwipRead } from './cwip';
export const readCwip = createServerFn({method:'GET'}).middleware([requireAppAuth]).inputValidator(d=>z.object({filters:cwipFiltersSchema,mode:z.enum(['summary','page','options']),offset:z.number().int().min(0).default(0),limit:z.number().int().min(1).max(1000).default(100)}).parse(d)).handler(async({context,data}):Promise<CwipRead>=>{
 const {requireCwipView}=await import('./cwip.server');await requireCwipView(context.supabase,context.userId);
 const r=data.mode==='page'?await context.supabase.rpc('cwip_qr_page_data',{_filters:data.filters,_offset:data.offset,_limit:data.limit}):await context.supabase.rpc('cwip_read_data',{_filters:data.filters,_mode:data.mode,_offset:data.offset,_limit:data.limit});if(r.error)throw new Error('CWIP records could not be loaded');return r.data as unknown as CwipRead;
});
export const configureCwipApi=createServerFn({method:'POST'}).middleware([requireAppAuth]).handler(async({context})=>{const {configureCwip}=await import('./cwip.server');return configureCwip(context.supabase,context.userId);});
export const syncCwip=createServerFn({method:'POST'}).middleware([requireAppAuth]).handler(async({context})=>{const {runCwipSync}=await import('./cwip.server');return runCwipSync(context.supabase,context.userId);});
