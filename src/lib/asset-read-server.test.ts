import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { loadAssetReadPage } from './asset-read.server';
import { emptyAssetFilters } from './asset-read';
function fixture(missing=false) {
 const rows=Array.from({length:120},(_,i)=>({id:`row-${i}`,asset_id:`A-${i}`,category_id:'child',sap_ANLKL:'IN2000'}));
 const offsets:number[]=[];
 const client={rpc:async()=>({data:{ids:rows.map(r=>r.id),total:120,qrCounts:{'row-0':1301}},error:null}),from:(table:string)=>{
  const q={select:()=>q,eq:()=>q,in:()=>q,order:()=>q,limit:()=>q,single:async()=>({data:{organization_id:'org'},error:null}),range:async(from:number)=>{offsets.push(from);return {data:missing&&from>0?[]:rows.slice(from,from+50),error:null};},then:(resolve:(x:unknown)=>void)=>resolve({data:[{id:'child',name:'Child',parent_id:'parent'},{id:'parent',name:'Parent',parent_id:null}],error:null})};return q;
 }} as unknown as SupabaseClient<Database>;
 return {client,rows,offsets};
}
test('asset detail pages fill short service responses and keep SQL print counts and parent labels',async()=>{
 const f=fixture();const result=await loadAssetReadPage(f.client,'caller',{filters:emptyAssetFilters(),offset:0,limit:120});assert.equal(result.assets.length,120);assert.deepEqual(f.offsets,[0,50,100]);assert.equal(result.assets[0]?.qr_print_count,1301);assert.equal(result.assets[0]?.parent_category_name,'Parent');assert.equal(result.assets[119]?.id,'row-119');
});
test('missing detail rows cannot become a partial successful export',async()=>{const f=fixture(true);await assert.rejects(loadAssetReadPage(f.client,'caller',{filters:emptyAssetFilters(),offset:0,limit:120}),/Asset access changed/);});
