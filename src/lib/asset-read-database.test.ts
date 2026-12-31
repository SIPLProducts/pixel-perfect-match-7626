import { before,after,test } from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {PGlite} from '@electric-sql/pglite';
const db=new PGlite();const org='90000000-0000-4000-8000-000000000001',other='90000000-0000-4000-8000-000000000002',user='80000000-0000-4000-8000-000000000001';
async function read(filters={},mode='summary',offset=0,limit=100){const q=await db.query<{value:any}>(`SELECT public.asset_read_data($1,$2,$3,$4) AS value`,[filters,mode,offset,limit]);return q.rows[0]?.value;}
before(async()=>{await db.exec(`CREATE ROLE anon;CREATE ROLE authenticated;CREATE SCHEMA auth;GRANT USAGE ON SCHEMA auth TO authenticated;CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$SELECT nullif(current_setting('test.user',true),'')::uuid$$;CREATE TYPE public.asset_status AS ENUM('active','missing','assigned','in_stock');CREATE TABLE user_roles(organization_id uuid,user_id uuid,role text,active boolean);CREATE TABLE profiles(id uuid,organization_id uuid,preferences jsonb);CREATE TABLE locations(id uuid,organization_id uuid,name text);CREATE TABLE assets(id uuid DEFAULT gen_random_uuid(),organization_id uuid,asset_id text,created_at timestamptz DEFAULT now(),source text,status public.asset_status,asset_type text,plant text,location_id uuid,capitalization_date date,current_value numeric,name text,subcategory text,erp_location text,profit_center text,cost_center text,external_asset_number text,asset_subnumber text,serial_number text,supplier text,depreciation_key text,planned_life text,base_unit text,quantity numeric,purchase_value numeric,accumulated_depreciation numeric,write_ups numeric,starting_book_value numeric,transferred_accumulated_depreciation numeric,sap_fields jsonb);CREATE TABLE asset_qr_codes(organization_id uuid);CREATE TABLE asset_qr_prints(asset_id uuid,organization_id uuid);CREATE POLICY "Tenant access assets" ON assets USING(true);CREATE POLICY "Tenant access QR" ON asset_qr_codes USING(true);CREATE FUNCTION has_screen_access(o uuid,m text,a text) RETURNS boolean LANGUAGE sql STABLE AS $$SELECT EXISTS(SELECT 1 FROM user_roles WHERE organization_id=o AND user_id=auth.uid() AND active) AND m!='denied' AND (NOT EXISTS(SELECT 1 FROM user_roles WHERE user_id=auth.uid() AND role='users_only') OR m='users')$$;GRANT SELECT ON ALL TABLES IN SCHEMA public TO authenticated;ALTER TABLE assets ENABLE ROW LEVEL SECURITY;CREATE POLICY tenant ON assets TO authenticated USING(organization_id=ANY((SELECT asset_read_member_orgs())::uuid[]));`.replace('CREATE POLICY tenant ON assets TO authenticated USING(organization_id=ANY((SELECT asset_read_member_orgs())::uuid[]));',''));await db.exec(await readFile(new URL('../../drizzle/migrations/0047_scoped_asset_summaries_and_pages.sql',import.meta.url),'utf8'));await db.exec(await readFile(new URL('../../drizzle/migrations/0048_lean_asset_summary_projection.sql',import.meta.url),'utf8'));await db.exec(await readFile(new URL('../../drizzle/migrations/0049_relational_asset_summary_grouping.sql',import.meta.url),'utf8'));await db.exec(await readFile(new URL('../../drizzle/migrations/0050_synchronized_asset_read_projection.sql',import.meta.url),'utf8'));await db.exec(await readFile(new URL('../../drizzle/migrations/0051_single_decode_asset_projection.sql',import.meta.url),'utf8'));await db.exec(await readFile(new URL('../../drizzle/migrations/0052_asset_read_access_and_filter_parity.sql',import.meta.url),'utf8'));await db.exec((await readFile(new URL('../../drizzle/migrations/0059_positive_end_book_value_visibility.sql',import.meta.url),'utf8')).split('--> statement-breakpoint')[0]!);await db.exec((await readFile(new URL('../../drizzle/migrations/0060_end_book_value_minimum_one.sql',import.meta.url),'utf8')).split('--> statement-breakpoint')[0]!);await db.exec(`INSERT INTO user_roles VALUES('${org}','${user}','admin',true);INSERT INTO profiles VALUES('${user}','${org}','{}');INSERT INTO assets(organization_id,asset_id,source,status,asset_type,plant,current_value,sap_fields) VALUES('${org}','A1','sap','missing','ignored','old',999,'{"ANLKL":"IN2000","Asstyp_Desc":"Factoryequip","WERKS":"1300","PLT_NAME":"Plant One","PRCTR":"P1","PRCTR_NAME":"Profit","STORT":"L1","BTR17":"100","ZASSET_STAT":"Active","AKTIV":"2026-02-01"}'),('${org}','A2','sap','active','ignored','old',999,'{"ANLKL":"IN2010","Asstyp_Desc":"Related","WERKS":"1400","PRCTR":"P1","PRCTR_NAME":"Profit","STORT":"L2","BTR17":"200","ZASSET_STAT":"Active","AKTIV":"2025-02-01"}'),('${org}','A3','manual','active','OTHER','1500',50,'{}'),('${other}','HIDDEN','sap','active','IN2000','1300',9999,'{}');SELECT set_config('test.user','${user}',false);SET ROLE authenticated;`);},{timeout:20000});after(()=>db.close());
test('complete summary uses End book val and related class families, not lifecycle status',async()=>{const s=await read({status:['active']});assert.equal(s.total,3);assert.equal(s.totalValue,350);const tile=s.tiles.find((t:any)=>t.name==='Factory Equimt');assert.equal(tile.count,2);assert.equal(tile.value,300);assert.deepEqual([...tile.codes].sort(),['IN2000','IN2010']);assert.equal(s.profit[0].value,300);assert.equal(s.years.length,2);});
test('filtered page and summary use identical matching rules and exclude other workspace',async()=>{const f={plants:['1400'],status:['active']};assert.equal((await read(f)).totalValue,200);const page=await read(f,'page');assert.equal(page.total,1);assert.equal(page.ids.length,1);const p2=await read({},'page',1,1);assert.equal(p2.total,3);assert.equal(p2.ids.length,1);});
test('filter choices include rows beyond first page and retain code/name labels',async()=>{const options=await read({},'options');assert.equal(options.total,3);assert.equal(options.plants.length,3);assert.equal(options.types.find((o:any)=>o.value==='IN2000').label,'IN2000 - Factoryequip');});
test('derived projection stays synchronized on edits without replacing identity',async()=>{
 await db.exec(`RESET ROLE;UPDATE assets SET sap_fields=jsonb_set(sap_fields,'{BTR17}','"150"') WHERE asset_id='A1';SET ROLE authenticated;`);
 assert.equal((await read()).totalValue,400);
 await db.exec(`RESET ROLE;UPDATE assets SET sap_fields=jsonb_set(sap_fields,'{BTR17}','"100"') WHERE asset_id='A1';SET ROLE authenticated;`);
});
test('QR page counts include more than one response page of print history',async()=>{
 await db.exec(`RESET ROLE;INSERT INTO asset_qr_prints SELECT a.id,a.organization_id FROM assets a CROSS JOIN generate_series(1,1301) WHERE asset_id='A1';SET ROLE authenticated;`);
 const p=await read({q:'A1'},'page');assert.equal(p.total,1);assert.equal(p.qrCounts[p.ids[0]],1301);
});
test('search matches formatted values rather than field headings',async()=>{
 assert.equal((await read({q:'01-02-2026'},'page')).total,1);
 assert.equal((await read({q:'Profit Center'},'page')).total,0);
 assert.equal((await read({q:'200.00'},'page')).total,1);
});
test('Users-only access can load choices but cannot read asset pages or Dashboard',async()=>{
 await db.exec(`RESET ROLE;UPDATE user_roles SET role='users_only';SET ROLE authenticated;`);
 assert.equal((await read({},'options')).total,3);await assert.rejects(read({},'page'),/Asset view access required/);await assert.rejects(read(),/Dashboard access required/);
 await db.exec(`RESET ROLE;UPDATE user_roles SET role='admin';SET ROLE authenticated;`);
});
test('Asset Dashboard and Assets show End book val 1.00 and above before counts, pages and exports',async()=>{
 await db.exec(`RESET ROLE;INSERT INTO assets(organization_id,asset_id,source,status,current_value,sap_fields) VALUES
 ('${org}','VALUE-ZERO','sap','active',999,'{"BTR17":"0"}'),
 ('${org}','VALUE-NEGATIVE','sap','active',999,'{"BTR17":"-10"}'),
 ('${org}','VALUE-MISSING','manual','active',null,'{}'),
 ('${org}','VALUE-FRACTION','sap','active',999,'{"BTR17":"0.99"}'),
 ('${org}','VALUE-EXACT-ONE','sap','active',0,'{"BTR17":"1.00"}'),
 ('${org}','VALUE-DECIMAL','sap','active',0,'{"BTR17":"1.01"}');SET ROLE authenticated;`);
 try {
  assert.equal((await read()).total,5);assert.equal((await read()).totalValue,352.01);
  assert.equal((await read({},'options')).total,5);
  assert.equal((await read({q:'VALUE-'},'page')).total,2);
  const ids:string[]=[];
  for(let offset=0;offset<5;offset++){const page=await read({},'page',offset,1);assert.equal(page.total,5);assert.equal(page.ids.length,1);ids.push(page.ids[0]);}
  assert.equal(new Set(ids).size,5);
  const records=await db.query<{asset_id:string}>('SELECT asset_id FROM assets WHERE id=ANY($1::uuid[])',[ids]);
  assert.ok(records.rows.some(r=>r.asset_id==='VALUE-EXACT-ONE'));
  assert.ok(records.rows.some(r=>r.asset_id==='VALUE-DECIMAL'));
  assert.ok(!records.rows.some(r=>['VALUE-ZERO','VALUE-NEGATIVE','VALUE-MISSING','VALUE-FRACTION'].includes(r.asset_id)));
  await db.exec('RESET ROLE');assert.equal((await db.query<{n:number}>("SELECT count(*)::int n FROM assets WHERE asset_id LIKE 'VALUE-%'")).rows[0]?.n,6);
 } finally {await db.exec("RESET ROLE;DELETE FROM assets WHERE asset_id LIKE 'VALUE-%';SET ROLE authenticated;");}
});
test('scope dimensions are ANDed and legacy plant scope is honoured',async()=>{await db.exec(`RESET ROLE;UPDATE profiles SET preferences='{"user_details":{"plant_code":"1300","profit_centres":["P1"],"asset_classes":["IN2000"]}}';SET ROLE authenticated;`);assert.equal((await read()).total,1);assert.equal((await read()).totalValue,100);assert.equal((await read({},'options')).plants.length,1);});
test('anonymous calls and inactive members cannot read assets',async()=>{await db.exec(`RESET ROLE;SELECT set_config('test.user','',false);SET ROLE authenticated;`);await assert.rejects(read(),/Sign in required/);await db.exec(`RESET ROLE;UPDATE user_roles SET active=false;SELECT set_config('test.user','${user}',false);SET ROLE authenticated;`);await assert.rejects(read(),/Asset view access required/);});
