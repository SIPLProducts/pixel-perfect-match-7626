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
});
after(async () => db.close());
test("Admin keeps full management and cannot lose access through overrides", async () => {
  await asUser(admin);
  assert.equal(await scalar(`SELECT public.has_screen_access('${org}','users','edit') AS value`),true);
  await assert.rejects(db.exec(`SELECT public.save_screen_permissions('${org}','[{"role":"admin","module":"users","can_view":false,"can_edit":false}]')`),/Admin access stays full/);
});
test("Admin can save full profile details and promote a user to Admin atomically", async () => {
  await asUser(admin);
  await db.exec(`SELECT public.update_workspace_user('${org}','${viewer}','Updated Viewer','admin',true,'{"profit_centre":"0020","contact":"9876543210","distribution_channel":"02"}'); RESET ROLE;`);
  assert.equal(await scalar(`SELECT preferences->'user_details'->>'profit_centre' AS value FROM public.profiles WHERE id='${viewer}'`),"0020");
  assert.equal(await scalar(`SELECT preferences->'asset_hidden_columns'->>0 AS value FROM public.profiles WHERE id='${viewer}'`),"Plant");
  assert.equal(await scalar(`SELECT role::text AS value FROM public.user_roles WHERE user_id='${viewer}'`),"admin");
  await db.exec(`UPDATE public.user_roles SET role='viewer' WHERE user_id='${viewer}'`);
});
test("Cross-workspace user writes and permission changes are rejected", async () => {
  await asUser(admin);
  await assert.rejects(db.exec(`SELECT public.update_workspace_user('${other}','${viewer}','Bad','admin',true,'{}')`),/administration required/);
  await assert.rejects(db.exec(`SELECT public.save_screen_permissions('${other}','[]')`),/administration required/);
});
test("Self-deactivation and removal of the last Super Admin remain blocked", async () => {
  await asUser(admin);
  await assert.rejects(db.exec(`SELECT public.update_workspace_user('${org}','${admin}','Admin','admin',false,'{}')`),/own role or status/);
  await assert.rejects(db.exec(`SELECT public.update_workspace_user('${org}','${owner}','Owner','employee',true,'{}')`),/at least one active Super admin/);
});
test("Saved category permissions enforce grant and revoke on actual writes", async () => {
  await asUser(viewer);
  await assert.rejects(db.exec(`INSERT INTO public.asset_categories VALUES('${org}')`),/row-level security/);
  await asUser(admin);
  await db.exec(`SELECT public.save_screen_permissions('${org}','[{"role":"viewer","module":"categories","can_view":true,"can_edit":true}]')`);
  await asUser(viewer);
  await db.exec(`INSERT INTO public.asset_categories VALUES('${org}')`);
  await asUser(admin);
  await db.exec(`SELECT public.save_screen_permissions('${org}','[{"role":"viewer","module":"categories","can_view":true,"can_edit":false}]')`);
  await asUser(viewer);
  await assert.rejects(db.exec(`INSERT INTO public.asset_categories VALUES('${org}')`),/row-level security/);
});
test("Delegated Users editors receive full management only within their workspace", async () => {
  await asUser(admin);
  await db.exec(`SELECT public.save_screen_permissions('${org}','[{"role":"viewer","module":"users","can_view":true,"can_edit":true}]')`);
  await asUser(viewer);
  assert.equal(await scalar(`SELECT public.has_screen_access('${org}','users','edit') AS value`),true);
  assert.equal(await scalar(`SELECT public.has_screen_access('${other}','users','edit') AS value`),false);
  await db.exec(`SELECT public.update_workspace_user('${org}','${owner}','Owner updated','super_admin',true,'{"contact":"9876543210"}')`);
});