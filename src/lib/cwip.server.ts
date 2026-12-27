import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { requireScreenAccess } from './screen-access.server';
import { CWIP_API_NAME,CWIP_API_URL,isCwipEndpoint,normalizeCwipRows } from './cwip';
import { callSapEndpoint,findSapRows } from './sap-api.server';
type Client=SupabaseClient<Database>;
export async function requireCwipView(client:Client,userId:string){
 const m=await client.from('user_roles').select('organization_id').eq('user_id',userId).eq('active',true).order('organization_id').limit(1).maybeSingle();if(m.error||!m.data)throw new Error('Workspace access required');
 const checks=await Promise.all(['cwip','cwip-dashboard'].map(module=>client.rpc('has_screen_access',{_organization_id:m.data!.organization_id,_module:module,_action:'view'})));if(!checks.some(c=>!c.error&&c.data))throw new Error('CWIP view access required');return m.data.organization_id;
}
export async function configureCwip(client:Client,userId:string){
 const m=await requireScreenAccess(client,userId,'sap-api','edit');const existing=await client.from('sap_endpoints').select('id,name,path').eq('organization_id',m.organization_id);if(existing.error)throw new Error('API settings could not be loaded');const found=existing.data.find(isCwipEndpoint);if(found)return {id:found.id};
 const r=await client.from('sap_endpoints').insert({organization_id:m.organization_id,created_by:userId,name:CWIP_API_NAME,description:'Dedicated IN95 CWIP register; kept separate from Asset QR sync.',module:'COMMON',path:CWIP_API_URL,method:'GET',auth_type:'basic',api_type:'sync',active:true}).select('id').single();if(r.error)throw new Error('CWIP API could not be configured');return r.data;
}
export async function runCwipSync(client:Client,userId:string){
 const m=await requireScreenAccess(client,userId,'cwip','edit');
 // API secrets/settings are restricted; privileged access follows the explicit CWIP Edit check.
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const endpoints=await supabaseAdmin.from('sap_endpoints').select('id,name,path').eq('organization_id',m.organization_id).eq('active',true);if(endpoints.error)throw new Error('CWIP API configuration could not be loaded');const endpoint=endpoints.data.find(isCwipEndpoint);if(!endpoint)throw new Error('Add the Get IN95 series (CWIP) API in SAP API Settings first');
 const conn=await supabaseAdmin.from('sap_connection_settings').select('*').eq('organization_id',m.organization_id).maybeSingle();if(conn.error)throw new Error('SAP connection could not be loaded');
 const response=await callSapEndpoint(supabaseAdmin,m.organization_id,conn.data,endpoint.id,64*1024*1024);if(!response.ok)throw new Error(`${response.message}. Check the CWIP API and middleware connection.`);
 let parsed:unknown;try{parsed=JSON.parse(response.body);}catch{throw new Error('CWIP API did not return valid JSON');}
 const received=findSapRows(parsed);const rows=normalizeCwipRows(received);if(received.length&&!rows.length)throw new Error('The API returned no IN95 series records; nothing was saved');
 const totals={received:received.length,inserted:0,updated:0,skipped:0};
 for(let offset=0;offset<rows.length;offset+=100){const batch=await client.rpc('sync_cwip_batch',{_organization_id:m.organization_id,_rows:rows.slice(offset,offset+100)});if(batch.error)throw new Error('CWIP save failed. Earlier batches remain saved; retry Sync CWIP to finish without duplicates.');const counts=batch.data as {inserted:number;updated:number;skipped:number};totals.inserted+=counts.inserted;totals.updated+=counts.updated;totals.skipped+=counts.skipped;}
 return totals;
}
