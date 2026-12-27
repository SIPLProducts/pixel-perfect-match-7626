import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import type { AssetReadFilters } from './asset-read';
import { assetSapSelect,restoreListSapFields } from './asset-list-projection';
import type { WorkspaceAssets } from './workspace-query';
export async function loadAssetReadPage(client:SupabaseClient<Database>,userId:string,input:{filters:AssetReadFilters;offset:number;limit:number}):Promise<{assets:WorkspaceAssets;total:number}> {
 const result=await client.rpc('asset_read_data',{_filters:input.filters,_mode:'page',_offset:input.offset,_limit:input.limit});if(result.error)throw new Error('Assets could not be loaded');
 const page=result.data as unknown as {ids:string[];total:number;qrCounts:Record<string,number>};if(!page.ids.length)return {assets:[],total:page.total};
 const membership=await client.from('user_roles').select('organization_id').eq('user_id',userId).eq('active',true).order('organization_id').limit(1).single();if(membership.error)throw new Error('Workspace access required');
 const select=`id,asset_id,source,name,asset_type,category_id,remarks,manufacturer,model,serial_number,plant,company_code,status,condition,location_id,department_id,assigned_employee_id,purchase_date,capitalization_date,purchase_value,current_value,warranty_end,created_at,external_asset_number,asset_subnumber,depreciation_key,depreciation_start_date,cost_center,planned_life,erp_location,special_depreciation,supplier,accumulated_depreciation,quantity,wbs_element,starting_book_value,base_unit,currency,write_ups,transaction_acquisition_value,transferred_accumulated_depreciation,planned_depreciation,erp_reference_1,erp_reference_2,erp_reference_3,erp_reference_4,${assetSapSelect},asset_categories(name,prefix),locations(name),departments(name),employees(full_name),asset_qr_codes(token,active)`;
 const assets:WorkspaceAssets=[];
 // Keep the wide column projection plus UUID filter below gateway request-line limits.
 // Continue within each batch when the Data API caps a response below 20 rows.
 for(let start=0;start<page.ids.length;start+=20){
  const ids=page.ids.slice(start,start+20);
  let received=0;
  while(received<ids.length){
   const rows=await client.from('assets').select(select).eq('organization_id',membership.data.organization_id).in('id',ids).order('created_at',{ascending:false}).order('id').range(received,ids.length-1);
   if(rows.error)throw new Error('Assets could not be loaded');
   if(!rows.data?.length)throw new Error('Asset access changed. Please refresh the list.');
   received+=rows.data.length;
   assets.push(...rows.data.map(restoreListSapFields) as unknown as WorkspaceAssets);
  }
 }
 const categories=await client.from('asset_categories').select('id,name,parent_id').eq('organization_id',membership.data.organization_id);
 if(categories.error)throw new Error('Asset categories could not be loaded');

 const byId=new Map(assets.map(a=>[a.id,a]));const ordered=page.ids.flatMap(id=>{const a=byId.get(id);return a?[a]:[];});
 if(ordered.length!==page.ids.length)throw new Error('Asset access changed. Please refresh the list.');
 return {assets:ordered.map(a=>({...a,parent_category_name:categories.data.find(c=>c.id===categories.data.find(c=>c.id===a.category_id)?.parent_id)?.name??null,qr_print_count:page.qrCounts[a.id]??0})),total:page.total};
}
