import {before,after,test} from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {PGlite} from '@electric-sql/pglite';
import {cwipSidebarRequest} from './cwip-sidebar';
import {summaryMonths} from './asset-read';
const db=new PGlite();const org='90000000-0000-4000-8000-000000000001',other='90000000-0000-4000-8000-000000000002',user='80000000-0000-4000-8000-000000000001';
async function read(filters={},mode='summary',offset=0,limit=100){return (await db.query<{value:any}>(`SELECT cwip_read_data($1,$2,$3,$4) value`,[filters,mode,offset,limit])).rows[0]?.value;}
async function sync(rows:unknown[],o=org){return (await db.query<{value:any}>('SELECT sync_cwip_batch($1,$2) value',[o,rows])).rows[0]?.value;}
const row={BUKRS:'1000',ANLN1:'95000008',ANLN2:'0',ANLKL:'IN9500',ASSTYP_DESC:'CWIP- Plant & Machin',WERKS:'1600',PLT_NAME:'HBL VIZIANAGARAM',PRCTR:'P1',KOSTL:'C1',AKTIV:'2015-04-28',BTR17:100,ZASSET_STAT:'Active'};
before(async()=>{
 await db.exec(`CREATE ROLE anon;CREATE ROLE authenticated;CREATE ROLE service_role;CREATE SCHEMA auth;GRANT USAGE ON SCHEMA auth TO authenticated;CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$SELECT nullif(current_setting('test.user',true),'')::uuid$$;
 CREATE TYPE app_role AS ENUM('super_admin','admin','viewer');CREATE TABLE organizations(id uuid PRIMARY KEY);CREATE TABLE user_roles(organization_id uuid,user_id uuid,role app_role,active boolean,custom_role_id uuid);CREATE TABLE profiles(id uuid,preferences jsonb);CREATE TABLE role_screen_permissions(organization_id uuid,role app_role,module text,can_view boolean,can_edit boolean,updated_by uuid,updated_at timestamptz DEFAULT now(),CONSTRAINT role_screen_permissions_module_check CHECK(module IN ('users')),UNIQUE(organization_id,role,module));CREATE TABLE custom_roles(id uuid DEFAULT gen_random_uuid(),organization_id uuid,name text,description text,updated_at timestamptz);CREATE TABLE custom_role_permissions(organization_id uuid,custom_role_id uuid,module text,can_view boolean,can_edit boolean);CREATE FUNCTION has_screen_access(_organization_id uuid,_module text,_action text DEFAULT 'view') RETURNS boolean LANGUAGE sql AS $$SELECT false$$;CREATE FUNCTION screen_access_orgs(m text,a text) RETURNS uuid[] LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$SELECT coalesce(array_agg(organization_id),'{}') FROM user_roles WHERE user_id=auth.uid() AND active AND has_screen_access(organization_id,m,a)$$;GRANT SELECT ON ALL TABLES IN SCHEMA public TO authenticated;`);
 await db.exec(await readFile(new URL('../../drizzle/migrations/0053_cwip_register_and_screen_permissions.sql',import.meta.url),'utf8'));
 await db.exec(await readFile(new URL('../../drizzle/migrations/0054_cwip_permission_save_safeguards.sql',import.meta.url),'utf8'));
 await db.exec(await readFile(new URL('../../drizzle/migrations/0055_cwip_code_grouping_and_sync_timestamp.sql',import.meta.url),'utf8'));
 await db.exec(await readFile(new URL('../../drizzle/migrations/0056_cwip_qr_labels_and_output_history.sql',import.meta.url),'utf8'));
 await db.exec('CREATE TABLE assets(organization_id uuid,asset_register_snapshot jsonb);');
 await db.exec(await readFile(new URL('../../drizzle/migrations/0057_cwip_scope_parity_and_user_choices.sql',import.meta.url),'utf8'));
 await db.exec(await readFile(new URL('../../drizzle/migrations/0058_cwip_in95_class_scope.sql',import.meta.url),'utf8'));
 await db.exec((await readFile(new URL('../../drizzle/migrations/0059_positive_end_book_value_visibility.sql',import.meta.url),'utf8')).split('--> statement-breakpoint')[1]!);
 await db.exec((await readFile(new URL('../../drizzle/migrations/0060_end_book_value_minimum_one.sql',import.meta.url),'utf8')).split('--> statement-breakpoint')[1]!);
 await db.exec(await readFile(new URL('../../drizzle/migrations/0061_cwip_monthly_additions_summary.sql',import.meta.url),'utf8'));
 await db.exec(await readFile(new URL('../../drizzle/migrations/0061_cwip_monthly_additions_summary.sql',import.meta.url),'utf8')); // Retry is idempotent.
 await db.exec(`INSERT INTO organizations VALUES('${org}'),('${other}');INSERT INTO user_roles VALUES('${org}','${user}','admin',true,null);INSERT INTO profiles VALUES('${user}','{}');SELECT set_config('test.user','${user}',false);SET ROLE authenticated;`);
},{timeout:20000});after(()=>db.close());
test('CWIP inserts and then updates the same identity without duplicate assets',async()=>{assert.equal((await sync([row])).inserted,1);assert.equal((await sync([row])).skipped,1);assert.equal((await sync([{...row,BTR17:200}])).updated,1);assert.equal((await read()).total,1);assert.equal((await read()).value,200);});
test('CWIP summary, filter and paged table use all matching rows',async()=>{await sync([{...row,ANLN1:'95000010',WERKS:'1400',BTR17:300},{...row,ANLN1:'95000011',ZASSET_STAT:'Inactive',BTR17:400}]);const s=await read({status:['active']});assert.equal(s.total,2);assert.equal(s.value,500);assert.equal(s.groups.find((g:any)=>g.kind==='ageing'&&g.code==='5+ yrs').count,2);const p=await read({status:['active']},'page',1,1);assert.equal(p.total,2);assert.equal(p.rows.length,1);assert.equal((await read({plants:['1400']})).value,300);});
test('CWIP sidebar counts all accessible statuses while reading only one row',async()=>{const request=cwipSidebarRequest();const result=await read(request.filters,request.mode,request.offset,request.limit);assert.equal(result.total,3);assert.equal(result.rows.length,1);assert.equal((await read({status:['active']})).total,2);});
test('CWIP code groups do not split when SAP names vary and unchanged sync refreshes its timestamp',async()=>{await sync([{...row,ANLN1:'95000010',WERKS:'1400',ASSTYP_DESC:'CWIP alternate spelling',BTR17:300}]);const s=await read({status:['active']});assert.equal(s.groups.filter((g:any)=>g.kind==='classes').length,1);await db.exec(`RESET ROLE;UPDATE cwip_assets SET synced_at='2000-01-01' WHERE organization_id='${org}';SET ROLE authenticated;`);assert.equal((await sync([{...row,BTR17:200}])).skipped,1);assert.ok((await read()).lastSyncedAt>'2000-01-01');});
test('CWIP Dashboard and CWIP show End book val 1.00 and above while sync retains hidden rows and QR tokens',async()=>{
 const numbers=['VALUE-ZERO','VALUE-NEGATIVE','VALUE-FRACTION','VALUE-EXACT-ONE','VALUE-DECIMAL','VALUE-SCREENSHOT'];
 await sync(numbers.map((ANLN1,i)=>({...row,ANLN1,BTR17:[0,-10,0.99,1,1.01,0.02][i],WERKS:'VALUE-PLANT'})));
 try {
  const summary=await read({plants:['VALUE-PLANT']});assert.equal(summary.total,2);assert.equal(summary.value,2.01);
  assert.equal(summary.groups.find((g:any)=>g.kind==='ageing').count,2);
  const page=await read({plants:['VALUE-PLANT']},'page',0,100);assert.equal(page.total,2);assert.equal(page.rows.length,2);
  assert.deepEqual(page.rows.map((r:any)=>r.asset_number).sort(),['VALUE-DECIMAL','VALUE-EXACT-ONE']);
  assert.equal((await read({plants:['VALUE-PLANT']},'page',1,1)).rows.length,1);
  assert.equal((await read({plants:['VALUE-PLANT']},'page',2,1)).rows.length,0);
  const qrPage=(await db.query<{value:any}>("SELECT cwip_qr_page_data($1,0,100) value",[{plants:['VALUE-PLANT']}])).rows[0]!.value;
  assert.equal(qrPage.rows.length,2);assert.deepEqual(qrPage.rows.map((r:any)=>Number(r.end_book_value)).sort((a:number,b:number)=>a-b),[1,1.01]);
  assert.equal((await read({plants:['VALUE-PLANT']},'options')).groups.find((g:any)=>g.kind==='plants').count,2);
  const nav=cwipSidebarRequest();assert.equal((await read(nav.filters,nav.mode,nav.offset,nav.limit)).total,5);
  await db.exec('RESET ROLE');const saved=await db.query<{end_book_value:number;qr_token:string}>('SELECT end_book_value,qr_token FROM cwip_assets WHERE asset_number=ANY($1)',[numbers]);
  assert.equal(saved.rows.length,6);assert.ok(saved.rows.every(r=>r.qr_token));assert.ok(saved.rows.some(r=>Number(r.end_book_value)===0));assert.ok(saved.rows.some(r=>Number(r.end_book_value)===-10));assert.ok(saved.rows.some(r=>Number(r.end_book_value)===0.99));assert.ok(saved.rows.some(r=>Number(r.end_book_value)===0.02));
 } finally {await db.exec('RESET ROLE');await db.query('DELETE FROM cwip_assets WHERE asset_number=ANY($1)',[numbers]);await db.exec('SET ROLE authenticated');}
});
test('CWIP never accepts non-IN95 records or writes another workspace',async()=>{await assert.rejects(sync([{...row,ANLKL:'IN2000'}]),/Invalid IN95/);await assert.rejects(sync([row],other),/CWIP edit access required/);});
test('CWIP reads enforce plant/profit/class scope at database boundary',async()=>{await db.exec(`RESET ROLE;UPDATE profiles SET preferences='{"user_details":{"plant_codes":["1600"],"profit_centres":["P1"],"asset_classes":["IN9500"]}}';SET ROLE authenticated;`);assert.equal((await read({status:['active']})).total,1);assert.equal((await read({status:['active']})).value,200);const nav=cwipSidebarRequest();assert.equal((await read(nav.filters,nav.mode,nav.offset,nav.limit)).total,2);assert.equal((await read({},'options')).groups.filter((g:any)=>g.kind==='plants').length,1);await db.exec(`RESET ROLE;UPDATE profiles SET preferences='{}';SET ROLE authenticated;`);});
test('viewer CWIP scope treats null, missing and blank arrays like Assets and honours legacy restrictions',async()=>{
 await db.exec("RESET ROLE;UPDATE user_roles SET role='viewer';SET ROLE authenticated;");
 for(const details of [{},{plant_codes:null,profit_centres:null,asset_classes:null},{plant_codes:[''],profit_centres:[' '],asset_classes:[]}]){
  await db.exec('RESET ROLE');await db.query('UPDATE profiles SET preferences=$1',[{user_details:details}]);await db.exec('SET ROLE authenticated');
  assert.equal((await read()).total,3);assert.equal((await read({},'page')).rows.length,3);
 }
 await db.exec('RESET ROLE');await db.query('UPDATE profiles SET preferences=$1',[{user_details:{plant_codes:[],plant_code:'1600',profit_centres:null,profit_centre:'P1',asset_classes:['IN9500']}}]);await db.exec('SET ROLE authenticated');
 assert.equal((await read()).total,2);assert.equal((await read({status:['active']})).total,1);
 const allowed=await db.query<{n:number}>('SELECT count(*)::int n FROM cwip_assets a WHERE cwip_qr_can_read(a)');assert.equal(allowed.rows[0]?.n,2);
 await db.exec('RESET ROLE');await db.query('UPDATE profiles SET preferences=$1',[{user_details:{plant_codes:['1600'],profit_centres:['P1'],asset_classes:['IN2000']}}]);await db.exec('SET ROLE authenticated');assert.equal((await read()).total,2);
 await db.exec("RESET ROLE;UPDATE profiles SET preferences='{}';UPDATE user_roles SET role='admin';SET ROLE authenticated;");
});
test('non-IN95 classes do not block CWIP while selected IN95 classes restrict every read path',async()=>{
 for(const role of ['viewer','admin']){
  await db.exec(`RESET ROLE;UPDATE user_roles SET role='${role}';SET ROLE authenticated;`);
  for(const [classes,total] of [[['IN5010','IN5100'],2],[['IN5010',' in9500 '],2],[['IN5010','IN9510'],0]] as const){
   await db.exec('RESET ROLE');await db.query('UPDATE profiles SET preferences=$1',[{user_details:{plant_codes:['1600'],profit_centres:['P1'],asset_classes:classes}}]);await db.exec('SET ROLE authenticated');
   assert.equal((await read()).total,total);assert.equal((await read({},'page')).rows.length,total);
   const nav=cwipSidebarRequest();assert.equal((await read(nav.filters,nav.mode,nav.offset,nav.limit)).total,total);
   assert.equal((await db.query<{n:number}>('SELECT count(*)::int n FROM cwip_assets a WHERE cwip_qr_can_read(a)')).rows[0]?.n,total);
   assert.equal((await db.query<{value:any}>("SELECT cwip_qr_page_data('{}',0,100) value")).rows[0]?.value.rows.length,total);
  }
 }
 await db.exec("RESET ROLE;UPDATE profiles SET preferences='{}';UPDATE user_roles SET role='admin';SET ROLE authenticated;");
});
test('non-IN95 selections never bypass Plant or Profit centre restrictions',async()=>{
 for(const details of [{plant_codes:['NO-PLANT'],asset_classes:['IN5010']},{profit_centres:['NO-PROFIT'],asset_classes:['IN5010']}]){
  await db.exec('RESET ROLE');await db.query('UPDATE profiles SET preferences=$1',[{user_details:details}]);await db.exec('SET ROLE authenticated');assert.equal((await read()).total,0);
 }
 await db.exec("RESET ROLE;UPDATE profiles SET preferences='{}';SET ROLE authenticated;");
});
test('user administration choices combine both registers without leaking another tenant',async()=>{
 await db.exec(`RESET ROLE;INSERT INTO assets VALUES('${org}','{"Plant":"1300","Plant Name":"Asset plant","Profit Center":"P2","Asset Class":"IN2000"}'),('${other}','{"Plant":"SECRET"}');INSERT INTO cwip_assets(organization_id,asset_number,asset_class,plant_code) VALUES('${other}','SECRET','SECRET','SECRET');SET ROLE authenticated;`);
 const choices=()=>db.query<{value:any}>('SELECT user_scope_choices() value');const c=(await choices()).rows[0]!.value;
 assert.deepEqual(c.plants.map((p:any)=>p.value),['1300','1400','1600']);assert.deepEqual(c.assetClasses.map((p:any)=>p.value),['IN2000','IN9500']);assert.deepEqual(c.profitCentres.map((p:any)=>p.value),['P1','P2']);
 await db.exec("RESET ROLE;UPDATE user_roles SET role='viewer';SET ROLE authenticated;");await assert.rejects(choices(),/User administration view access required/);
 await db.exec(`RESET ROLE;INSERT INTO role_screen_permissions(organization_id,role,module,can_view,can_edit) VALUES('${org}','viewer','users',true,false);SET ROLE authenticated;`);
 assert.deepEqual((await choices()).rows[0]!.value.assetClasses.map((p:any)=>p.value),['IN2000','IN9500']);
 await db.exec(`RESET ROLE;DELETE FROM role_screen_permissions WHERE module='users';SET ROLE authenticated;`);
 await db.exec("RESET ROLE;UPDATE user_roles SET role='admin';SET ROLE authenticated;");
});
test('CWIP Dashboard rejects saved Edit permission while CWIP accepts View and Edit',async()=>{await assert.rejects(db.query('SELECT save_screen_permissions($1,$2)',[org,[{role:'viewer',module:'cwip-dashboard',can_view:true,can_edit:true}]]),/read only/);await db.query('SELECT save_screen_permissions($1,$2)',[org,[{role:'viewer',module:'cwip',can_view:true,can_edit:true}]]);await db.exec(`RESET ROLE;DELETE FROM role_screen_permissions WHERE organization_id='${org}' AND role='viewer';SET ROLE authenticated;`);});
test('CWIP QR identity survives unchanged and changed SAP sync and cannot be replaced',async()=>{
 const a=(await read({},'page')).rows.find((r:any)=>r.asset_number===row.ANLN1);assert.ok(a.qr_token);
 await sync([{...row,BTR17:201}]);await sync([{...row,BTR17:201}]);const b=(await read({},'page')).rows.find((r:any)=>r.id===a.id);assert.equal(b.qr_token,a.qr_token);
 await db.exec('RESET ROLE');await assert.rejects(db.query("UPDATE cwip_assets SET qr_token=gen_random_uuid() WHERE id=$1",[a.id]),/identity cannot change/);await db.exec('SET ROLE authenticated');
});
test('CWIP QR outputs count once per operation, exclude previews, and retain actor',async()=>{
 const a=(await read({},'page')).rows[0];const op='60000000-0000-4000-8000-000000000001';
 const record=()=>db.query<{n:number}>('SELECT record_cwip_qr_prints($1,$2,$3) n',[op,[a.id],'pdf']);assert.equal((await record()).rows[0]?.n,1);assert.equal((await record()).rows[0]?.n,0);
 const p=await db.query<{value:any}>("SELECT cwip_qr_page_data('{}',0,100) value");assert.equal(p.rows[0]?.value.rows.find((r:any)=>r.id===a.id).qr_print_count,1);
 const h=await db.query<{created_by:string}>('SELECT created_by FROM cwip_qr_prints WHERE asset_id=$1',[a.id]);assert.equal(h.rows[0]?.created_by,user);
 await assert.rejects(db.query('SELECT record_cwip_qr_prints($1,$2,$3)',[op,[a.id],'png']),/operation identity/);
 await assert.rejects(db.query('SELECT record_cwip_qr_prints($1,$2,$3)',[op,[a.id,a.id],'pdf']),/Duplicate/);
});
test('CWIP QR output rejects scoped-out, cross-tenant and missing QR Edit access',async()=>{
 const a=(await read({},'page')).rows.find((r:any)=>r.sap_fields.WERKS==='1400');
 await db.exec(`RESET ROLE;UPDATE profiles SET preferences='{"user_details":{"plant_codes":["1600"]}}';SET ROLE authenticated;`);
 await assert.rejects(db.query('SELECT record_cwip_qr_prints($1,$2,$3)',['60000000-0000-4000-8000-000000000002',[a.id],'print']),/permission unavailable/);
 await db.exec(`RESET ROLE;UPDATE profiles SET preferences='{}';UPDATE user_roles SET role='viewer';INSERT INTO role_screen_permissions(organization_id,role,module,can_view,can_edit) VALUES('${org}','viewer','qr',true,false);SET ROLE authenticated;`);
 await assert.rejects(db.query('SELECT record_cwip_qr_prints($1,$2,$3)',['60000000-0000-4000-8000-000000000003',[a.id],'print']),/permission unavailable/);
 await db.exec(`RESET ROLE;UPDATE user_roles SET role='admin';`);
 const hidden=(await db.query<{id:string}>("INSERT INTO cwip_assets(organization_id,asset_number,asset_class) VALUES($1,'OTHER','IN95') RETURNING id",[other])).rows[0]!.id;await db.exec('SET ROLE authenticated');
 await assert.rejects(db.query('SELECT record_cwip_qr_prints($1,$2,$3)',['60000000-0000-4000-8000-000000000004',[hidden],'print']),/permission unavailable/);
});
test('CWIP view-only role can read but cannot sync; custom roles need explicit access',async()=>{await db.exec(`RESET ROLE;UPDATE user_roles SET role='viewer';UPDATE profiles SET preferences='{"user_details":{"asset_classes":["IN5010"]}}';INSERT INTO role_screen_permissions(organization_id,role,module,can_view,can_edit) VALUES('${org}','viewer','cwip',true,false);SET ROLE authenticated;`);assert.equal((await read()).total,3);await assert.rejects(sync([row]),/CWIP edit access required/);await db.exec(`RESET ROLE;UPDATE user_roles SET custom_role_id='70000000-0000-4000-8000-000000000001';SET ROLE authenticated;`);assert.equal((await read()).total,0);await assert.rejects(sync([row]),/CWIP edit access required/);
 await db.exec(`RESET ROLE;INSERT INTO custom_role_permissions VALUES('${org}','70000000-0000-4000-8000-000000000001','cwip',true,false),('${org}','70000000-0000-4000-8000-000000000001','users',true,false);SET ROLE authenticated;`);
 assert.equal((await read()).total,3);assert.ok((await db.query<{value:any}>('SELECT user_scope_choices() value')).rows[0]?.value.assetClasses.some((p:any)=>p.value==='IN9500'));await assert.rejects(sync([row]),/CWIP edit access required/);
});

test('CWIP monthly additions use every matching record, keep years separate and hide values below 1',async()=>{
 await db.exec("RESET ROLE;UPDATE user_roles SET role='admin',custom_role_id=null;UPDATE profiles SET preferences='{}';SET ROLE authenticated;");
 const jan=Array.from({length:101},(_,i)=>({...row,ANLN1:`MONTHLY-${i}`,WERKS:'MONTHLY',AKTIV:'2025-01-10',BTR17:2}));
 const extra=[{...row,ANLN1:'MONTHLY-FEB',WERKS:'MONTHLY',AKTIV:'2025-02-10',BTR17:1.01},{...row,ANLN1:'MONTHLY-ONE',WERKS:'MONTHLY',AKTIV:'2025-02-11',BTR17:1},{...row,ANLN1:'MONTHLY-NEXT-YEAR',WERKS:'MONTHLY',AKTIV:'2026-01-10',BTR17:3},{...row,ANLN1:'MONTHLY-HIDDEN',WERKS:'MONTHLY',AKTIV:'2025-01-10',BTR17:0.99},{...row,ANLN1:'MONTHLY-UNKNOWN',WERKS:'MONTHLY',AKTIV:'',BTR17:4}];
 await sync(jan.slice(0,100));await sync([...jan.slice(100),...extra]);
 try{
  const s=await read({plants:['MONTHLY']});const groups=s.groups.filter((g:any)=>g.kind==='months');
  assert.equal(s.total,105);assert.equal((await read({plants:['MONTHLY']},'page',0,100)).rows.length,100);
  assert.deepEqual(groups.map((g:any)=>[g.code,g.count,g.value]).sort(),[['2025-01',101,202],['2025-02',2,2.01],['2026-01',1,3]]);
  const months=summaryMonths({months:groups.map((g:any)=>({key:g.code,count:g.count,value:g.value}))},2025);
  assert.equal(months.length,12);assert.deepEqual(months[0],{name:'Jan',count:101,value:202});assert.deepEqual(months[2],{name:'Mar',count:0,value:0});
  assert.equal(s.groups.find((g:any)=>g.kind==='ageing'&&g.code==='Unknown date').count,1);
 }finally{await db.exec('RESET ROLE');await db.query('DELETE FROM cwip_assets WHERE asset_number=ANY($1)',[[...jan,...extra].map(r=>r.ANLN1)]);await db.exec('SET ROLE authenticated');}
});
test('CWIP monthly summary retains tenant and profile scope restrictions',async()=>{
 await db.exec(`RESET ROLE;INSERT INTO cwip_assets(organization_id,asset_number,asset_class,plant_code,capitalized_on,end_book_value) VALUES('${other}','MONTHLY-OTHER','IN9500','1600','2025-01-10',999);UPDATE profiles SET preferences='{"user_details":{"plant_codes":["1600"],"asset_classes":["IN5010"]}}';SET ROLE authenticated;`);
 try{
  const s=await read();const months=s.groups.filter((g:any)=>g.kind==='months');assert.equal(months.reduce((n:number,g:any)=>n+g.count,0),2);assert.equal(months.reduce((n:number,g:any)=>n+g.value,0),601);
  assert.equal((await read({plants:['1400']})).groups.filter((g:any)=>g.kind==='months').length,0);
 }finally{await db.exec('RESET ROLE');await db.query('DELETE FROM cwip_assets WHERE organization_id=$1 AND asset_number=$2',[other,'MONTHLY-OTHER']);await db.exec("UPDATE profiles SET preferences='{}';SET ROLE authenticated;");}
});
