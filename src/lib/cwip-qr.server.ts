import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { requireScreenAccess } from './screen-access.server';
import { cwipLabel } from './cwip-labels';
import type { CwipRow } from './cwip';
type Client=SupabaseClient<Database>;
export async function loadCwipLabels(client:Client,userId:string,ids:string[]){
 const m=await requireScreenAccess(client,userId,'cwip','view');await requireScreenAccess(client,userId,'qr','edit');
 const rows:CwipRow[]=[];
 for(let offset=0;offset<ids.length;offset+=50){const r=await client.from('cwip_assets').select('*').eq('organization_id',m.organization_id).in('id',ids.slice(offset,offset+50));if(r.error)throw new Error('CWIP labels could not be prepared');rows.push(...r.data as unknown as CwipRow[]);}
 if(rows.length!==ids.length)throw new Error('Some selected CWIP records are no longer accessible. Select them again.');
 const byId=new Map(rows.map(r=>[r.id,r]));return ids.map(id=>cwipLabel(byId.get(id)!));
}
export async function loadCwipQrHistory(client:Client,userId:string,assetId:string,page:number){
 const m=await requireScreenAccess(client,userId,'cwip','view');
 const asset=await client.from('cwip_assets').select('id').eq('id',assetId).eq('organization_id',m.organization_id).maybeSingle();if(asset.error||!asset.data)throw new Error('CWIP record unavailable');
 const r=await client.from('cwip_qr_prints').select('id,action,created_by,created_at',{count:'exact'}).eq('asset_id',assetId).eq('organization_id',m.organization_id).order('created_at',{ascending:false}).order('id').range(page*25,page*25+24);if(r.error)throw new Error('CWIP QR history could not be loaded');
 const userIds=[...new Set(r.data.map(p=>p.created_by))];const names=new Map<string,string>();if(userIds.length){const profiles=await client.from('profiles').select('id,full_name').eq('organization_id',m.organization_id).in('id',userIds);if(profiles.error)throw new Error('CWIP QR history names could not be loaded');for(const p of profiles.data)names.set(p.id,p.full_name);}
 return {total:r.count??0,entries:r.data.map(p=>({...p,created_by_name:names.get(p.created_by)||p.created_by}))};
}
export async function loadCwipScan(client:Client,userId:string,token:string){
 const m=await requireScreenAccess(client,userId,'cwip','view');const r=await client.from('cwip_assets').select('*').eq('organization_id',m.organization_id).eq('qr_token',token).maybeSingle();if(r.error||!r.data)throw new Error('CWIP label is invalid or outside your access');return r.data as unknown as CwipRow;
}
