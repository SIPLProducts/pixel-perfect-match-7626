import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite();
const org = "90000000-0000-4000-8000-000000000001";
const other = "90000000-0000-4000-8000-000000000002";
const admin = "80000000-0000-4000-8000-000000000001";
const viewer = "80000000-0000-4000-8000-000000000002";
const owner = "80000000-0000-4000-8000-000000000003";
async function scalar(sql: string) {
  const result = await db.query<{ value: unknown }>(sql);
  assert.ok(result.rows[0]); return result.rows[0].value;
}
async function asUser(id: string) { await db.exec(`RESET ROLE; SELECT set_config('test.user_id','${id}',false); SET ROLE authenticated;`); }
before(async () => {
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
    CREATE SCHEMA auth; GRANT USAGE ON SCHEMA auth TO authenticated;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('test.user_id',true),'')::uuid $$;
    CREATE TYPE public.app_role AS ENUM('super_admin','admin','asset_manager','facility_manager','it_manager','finance','auditor','employee','viewer','client_tester');
    CREATE TABLE public.organizations(id uuid PRIMARY KEY);
    CREATE TABLE public.user_roles(id uuid DEFAULT gen_random_uuid(),organization_id uuid,user_id uuid,role public.app_role,active boolean DEFAULT true);
    CREATE TABLE public.profiles(id uuid PRIMARY KEY,organization_id uuid,full_name text,preferences jsonb DEFAULT '{}'::jsonb,updated_at timestamptz);
    CREATE TABLE public.locations(id uuid PRIMARY KEY,organization_id uuid,type text,status text);
    CREATE TABLE public.departments(id uuid PRIMARY KEY,organization_id uuid,status text);
    CREATE FUNCTION public.is_org_member(o uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT EXISTS(SELECT 1 FROM user_roles WHERE user_id=auth.uid() AND organization_id=o AND active) $$;`);
  for (const table of ["assets","asset_categories","employees","category_templates","asset_transfers","maintenance_requests","asset_attachments","asset_qr_codes","asset_qr_prints","asset_events","sap_endpoints","sap_connection_settings","sap_test_logs","sap_audit_log"]) {
    await db.exec(`CREATE TABLE public.${table}(organization_id uuid); ALTER TABLE public.${table} ENABLE ROW LEVEL SECURITY; GRANT ALL ON public.${table} TO authenticated; CREATE POLICY members ON public.${table} TO authenticated USING(public.is_org_member(organization_id)) WITH CHECK(public.is_org_member(organization_id));`);
  }
  await db.exec(`ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY; CREATE POLICY members ON public.locations TO authenticated USING(public.is_org_member(organization_id)); GRANT ALL ON public.locations TO authenticated;`);
  await db.exec(await readFile(new URL("../../drizzle/migrations/0038_configurable_workspace_access.sql",import.meta.url),"utf8"));
  await db.exec(await readFile(new URL("../../drizzle/migrations/0041_efficient_screen_permission_policies.sql",import.meta.url),"utf8"));
  await db.exec(`INSERT INTO public.organizations VALUES('${org}'),('${other}');
    INSERT INTO public.user_roles(organization_id,user_id,role) VALUES('${org}','${admin}','admin'),('${org}','${viewer}','viewer'),('${org}','${owner}','super_admin');
    INSERT INTO public.profiles(id,organization_id,full_name,preferences) VALUES('${viewer}','${org}','Viewer','{"asset_hidden_columns":["Plant"]}'),('${owner}','${org}','Owner','{}');`);
await db.exec("RESET ROLE; GRANT SELECT ON public.user_roles TO authenticated;");await db.exec(await readFile(new URL("../../drizzle/migrations/0043_workspace_custom_roles.sql",import.meta.url),"utf8"));await db.exec(await readFile(new URL("../../drizzle/migrations/0044_custom_role_atomic_assignment.sql",import.meta.url),"utf8"));await db.exec("RESET ROLE;");await db.exec(await readFile(new URL("../../drizzle/migrations/0045_custom_role_self_edit_safety.sql",import.meta.url),"utf8"));await db.exec("RESET ROLE;");await db.exec(await readFile(new URL("../../drizzle/migrations/0046_atomic_workspace_user_removal.sql",import.meta.url),"utf8"));});
after(async () => db.close());

let custom:string;
test("Edit access creates a custom role and duplicate names are rejected",async()=>{
 await asUser(admin);custom=String(await scalar(`SELECT public.save_custom_role('${org}',NULL,'Operations','Team','[{"module":"users","can_view":true,"can_edit":true}]') AS value`));
 await assert.rejects(db.exec(`SELECT public.save_custom_role('${org}',NULL,' operations ','','[]')`),/duplicate/);
});
test("Custom role assignment is atomic and explicit permissions have no fallback",async()=>{
 await asUser(admin);await db.exec(`SELECT public.update_workspace_user_role('${org}','${viewer}','Viewer','viewer','${custom}',true,'{}')`);
 await asUser(viewer);assert.equal(await scalar(`SELECT public.has_screen_access('${org}','users','edit') AS value`),true);
 assert.equal(await scalar(`SELECT public.has_screen_access('${org}','assets','edit') AS value`),false);
 assert.equal(await scalar(`SELECT public.has_screen_access('${other}','users','edit') AS value`),false);
});
test("Custom role manager can save roles and cannot delete an assigned role",async()=>{
 await asUser(viewer);await db.exec(`SELECT public.save_custom_role('${org}',NULL,'Delegated','', '[]')`);
 await assert.rejects(db.exec(`SELECT public.delete_custom_role('${org}','${custom}')`),/Reassign/);
 await assert.rejects(db.exec(`SELECT public.save_custom_role('${other}',NULL,'Bad','', '[]')`),/administration required/);
});
test("Edit requires View, read-only screens reject Edit, and failed saves rollback",async()=>{
 await asUser(admin);await assert.rejects(db.exec(`SELECT public.save_custom_role('${org}','${custom}','Operations','','[{"module":"users","can_view":false,"can_edit":true}]')`),/Invalid screen/);
 await assert.rejects(db.exec(`SELECT public.save_custom_role('${org}','${custom}','Operations','','[{"module":"dashboard","can_view":true,"can_edit":true}]')`),/Invalid screen/);
 await asUser(viewer);assert.equal(await scalar(`SELECT public.has_screen_access('${org}','users','edit') AS value`),true);
});
test("Custom-role editor can save own profile without changing role",async()=>{await asUser(viewer);await db.exec(`SELECT public.update_workspace_user_role('${org}','${viewer}','Own Profile','viewer','${custom}',true,'{}')`);assert.equal(await scalar(`SELECT public.has_screen_access('${org}','users','edit') AS value`),true);});
test("Self role changes and the last Super Admin remain protected",async()=>{
 await asUser(viewer);await assert.rejects(db.exec(`SELECT public.update_workspace_user_role('${org}','${viewer}','Viewer','admin',NULL,true,'{}')`),/own role/);
 await assert.rejects(db.exec(`SELECT public.update_workspace_user_role('${org}','${owner}','Owner','viewer','${custom}',true,'{}')`),/at least one/);
});
test("Reassignment to system role clears custom permissions; no Edit cannot manage roles",async()=>{
 await asUser(admin);await db.exec(`SELECT public.update_workspace_user_role('${org}','${viewer}','Viewer','employee',NULL,true,'{}')`);
 await asUser(viewer);assert.equal(await scalar(`SELECT public.has_screen_access('${org}','users','edit') AS value`),false);
 await assert.rejects(db.exec(`SELECT public.save_custom_role('${org}',NULL,'Denied','','[]')`),/administration required/);
 await asUser(admin);await db.exec(`SELECT public.delete_custom_role('${org}','${custom}')`);
});

test("Workspace user removal enforces edit, tenant, self and last-admin safeguards",async()=>{await asUser(viewer);await assert.rejects(db.exec(`SELECT public.remove_workspace_user('${org}','${owner}')`),/administration required/);await asUser(admin);await assert.rejects(db.exec(`SELECT public.remove_workspace_user('${org}','${admin}')`),/own account/);await assert.rejects(db.exec(`SELECT public.remove_workspace_user('${org}','${owner}')`),/at least one/);await assert.rejects(db.exec(`SELECT public.remove_workspace_user('${other}','${viewer}')`),/administration required/);await db.exec(`SELECT public.remove_workspace_user('${org}','${viewer}')`);await db.exec('RESET ROLE');assert.equal(await scalar(`SELECT count(*) AS value FROM public.user_roles WHERE user_id='${viewer}'`),0);});
