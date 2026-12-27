import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { SupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { loadAssetReadPage } from './asset-read.server';
import { emptyAssetFilters } from './asset-read';
function fixture(missing=false) {
 const rows=Array.from({length:120},(_,i)=>({id:`row-${i}`,asset_id:`A-${i}`,category_id:'child',sap_ANLKL:'IN2000'}));
 const offsets:number[]=[];
 const client={rpc:async()=>({data:{ids:rows.map(r=>r.id),total:120,qrCounts:{'row-0':1301}},error:null}),from:(table:string)=>{
  let ids:string[]=[];
  const q={select:()=>q,eq:()=>q,in:(_key:string,value:string[])=>{ids=value;assert.ok(ids.length<=20);return q;},order:()=>q,limit:()=>q,single:async()=>({data:{organization_id:'org'},error:null}),range:async(from:number)=>{offsets.push(from);return {data:missing&&from>0?[]:rows.filter(r=>ids.includes(r.id)).slice(from,from+7),error:null};},then:(resolve:(x:unknown)=>void)=>resolve({data:[{id:'child',name:'Child',parent_id:'parent'},{id:'parent',name:'Parent',parent_id:null}],error:null})};return q;
 }} as unknown as SupabaseClient<Database>;
 return {client,rows,offsets};
}
test('asset detail pages fill short service responses and keep SQL print counts and parent labels',async()=>{
 const f=fixture();const result=await loadAssetReadPage(f.client,'caller',{filters:emptyAssetFilters(),offset:0,limit:120});assert.equal(result.assets.length,120);assert.deepEqual(f.offsets,Array.from({length:6},()=>[0,7,14]).flat());assert.equal(result.assets[0]?.qr_print_count,1301);assert.equal(result.assets[0]?.parent_category_name,'Parent');assert.equal(result.assets[119]?.id,'row-119');
});
test('missing detail rows cannot become a partial successful export',async()=>{const f=fixture(true);await assert.rejects(loadAssetReadPage(f.client,'caller',{filters:emptyAssetFilters(),offset:0,limit:120}),/Asset access changed/);});

function gatewayFixture(count:number,failBatch=false) {
 const ids=Array.from({length:count},(_,i)=>`00000000-0000-4000-8000-${String(i).padStart(12,'0')}`);
 const urls:URL[]=[];
 const client=createClient<Database>('http://127.0.0.1:8002','test-publishable-key',{
  auth:{persistSession:false,autoRefreshToken:false},
  global:{fetch:async(input)=>{
   const url=new URL(String(input));
   let data:unknown;
   if(url.pathname.endsWith('/rpc/asset_read_data'))data={ids,total:count,qrCounts:{}};
   else if(url.pathname.endsWith('/user_roles'))data={organization_id:'4209a1a9-1927-4c59-89d1-28a5142f9b9e'};
   else if(url.pathname.endsWith('/assets')){
    urls.push(url);
    assert.ok(url.pathname.length+url.search.length<4096,'encoded request target must stay below 4 KiB');
    const batch=(url.searchParams.get('id')??'').slice(4,-1).split(',');
    assert.ok(batch.length<=20);
    if(failBatch&&urls.length===2)return Response.json({message:'gateway failed'}, {status:502});
    data=batch.reverse().map(id=>({id,asset_id:id,category_id:null,sap_ANLKL:'IN2000'}));
   }else data=[];
   return Response.json(data);
  }}
 });
 return {client,ids,urls};
}
test('real encoded SDK requests stay below 4 KiB for table pages and full export pages',async()=>{
 for(const count of [50,1000]){
  const f=gatewayFixture(count);
  const result=await loadAssetReadPage(f.client,'caller',{filters:emptyAssetFilters(),offset:0,limit:count});
  assert.deepEqual(result.assets.map(a=>a.id),f.ids);
  assert.equal(result.total,count);
  assert.equal(f.urls.length,Math.ceil(count/20));
  assert.ok(f.urls.every(url=>url.searchParams.get('organization_id')==='eq.4209a1a9-1927-4c59-89d1-28a5142f9b9e'));
 }
});
test('a failed ID batch rejects the whole table or export rather than returning partial rows',async()=>{
 const f=gatewayFixture(50,true);
 await assert.rejects(loadAssetReadPage(f.client,'caller',{filters:emptyAssetFilters(),offset:0,limit:50}),/Assets could not be loaded/);
 assert.equal(f.urls.length,2);
});
