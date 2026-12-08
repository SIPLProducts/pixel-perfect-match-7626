import { before, after, describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

// Disposable PostgreSQL only: never connects to Cloud, Quality, Production, or SAP.
const db = new PGlite();
const org = "10000000-0000-4000-8000-000000000001";
const otherOrg = "10000000-0000-4000-8000-000000000002";
const actor = "20000000-0000-4000-8000-000000000001";
const runId = "30000000-0000-4000-8000-000000000001";
const row = (id: string) => ({ asset_id: id, name: "Updated equipment", purchase_value: 100, subcategory: "OLD", sap_fields: { ANLN1: id, ZASSET_TYPE: "Equipment", ZASSET_CAT: "0010", ZASSET_STAT: " REL " } });
async function run(total = 200, trigger = "manual") {
  await db.exec("RESET ROLE");
  await db.query("INSERT INTO public.sap_sync_runs(id,organization_id,trigger_type,total_records,created_by) VALUES($1,$2,$3,$4,$5)", [runId, org, trigger, total, actor]);
  await db.exec("SET ROLE authenticated; SET statement_timeout='8s'");
}
async function save(rows: unknown[], index = 0, workspace = org) {
  const result = await db.query<{ result: { inserted: number; updated: number; skipped: number } }>("SELECT public.sync_sap_asset_batch($1,$2::jsonb,$3,$4) AS result", [workspace, JSON.stringify(rows), runId, index]);
  const saved = result.rows[0]?.result;
  assert.ok(saved);
  return saved;
}
async function scalar<T>(sql: string): Promise<T> {
  const result = await db.query<{ value: T }>(sql);
  const first = result.rows[0];
  assert.ok(first);
  return first.value;
}

before(async () => {
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
    CREATE SCHEMA auth; GRANT USAGE ON SCHEMA auth TO authenticated,service_role;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('test.user_id',true),'')::uuid $$;
    CREATE FUNCTION public.is_org_admin(uuid) RETURNS boolean LANGUAGE sql STABLE AS $$ SELECT auth.uid() IS NOT NULL $$;`);
  for (const name of ["0000_create_asset360_core", "0003_add_asset_company_code", "0008_asset_erp_register_fields", "0029_sap_asset_sync", "0030_sap_fields", "0031_sap_sync_runs", "0032_assets_org_created_index", "0033_optimize_sap_sync_batches", "0034_sap_sync_serial_number", "0035_parallel_sap_batch_receipts", "0036_faster_sap_sync_batches", "0037_sap_batch_receipt_limit_250"]) {
    await db.exec(await readFile(new URL(`../../drizzle/migrations/${name}.sql`, import.meta.url), "utf8"));
  }
  await db.exec(`ALTER TABLE public.user_roles ADD COLUMN active boolean NOT NULL DEFAULT true;
    CREATE OR REPLACE FUNCTION public.is_org_admin(_organization_id uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
      SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=auth.uid() AND organization_id=_organization_id AND active AND role IN ('super_admin','admin')) $$;
    INSERT INTO public.organizations(id,name,slug) VALUES('${org}','Sync test','sync-test'),('${otherOrg}','Other tenant','other-tenant');
    INSERT INTO public.user_roles(user_id,organization_id,role) VALUES('${actor}','${org}','admin');
    INSERT INTO public.assets(organization_id,asset_id,name,source,status) SELECT '${org}','SAP-'||g,'Original equipment','sap','assigned' FROM generate_series(1,26160) g;
    INSERT INTO public.assets(organization_id,asset_id,name,source) VALUES('${org}','MANUAL-1','Do not modify','manual');
    INSERT INTO public.asset_qr_codes(organization_id,asset_id) SELECT organization_id,id FROM public.assets;
    SELECT set_config('test.user_id','${actor}',false);`);
});
after(async () => { await db.close(); });

describe("SAP database batch safety", () => {
  it("saves 100 updates with unchanged asset identities, QR tokens and application statuses", async () => {
    await db.exec("BEGIN");
    try {
      const beforeIds = await scalar<string>("SELECT md5(string_agg(id::text,',' ORDER BY id)) AS value FROM public.assets");
      const beforeQr = await scalar<string>("SELECT md5(string_agg(id::text||token::text,',' ORDER BY id)) AS value FROM public.asset_qr_codes");
      await run(100);
      const started = performance.now();
      assert.deepEqual(await save(Array.from({ length: 100 }, (_, i) => row(`SAP-${i + 1}`))), { inserted: 0, updated: 100, skipped: 0 });
      console.log(`100-update batch against 26,160 isolated SAP assets: ${(performance.now() - started).toFixed(1)}ms`);
      assert.equal(await scalar<string>("SELECT md5(string_agg(id::text,',' ORDER BY id)) AS value FROM public.assets"), beforeIds);
      assert.equal(await scalar<string>("SELECT md5(string_agg(id::text||token::text,',' ORDER BY id)) AS value FROM public.asset_qr_codes"), beforeQr);
      assert.equal(await scalar<number>("SELECT count(*)::int AS value FROM public.assets WHERE asset_type='Equipment' AND subcategory='0010' AND sap_fields->>'ZASSET_STAT'=' REL ' AND status='assigned'"), 100);
      assert.equal(await scalar<string>("SELECT current_setting('statement_timeout') AS value"), "8s");
    } finally { await db.exec("ROLLBACK; RESET ROLE"); }
  });

  it("saves a full 250-row batch and its receipt", async () => {
    await db.exec("BEGIN");
    try {
      await run(250);
      assert.deepEqual(await save(Array.from({ length: 250 }, (_, i) => row(`FULL-${i}`))), { inserted: 250, updated: 0, skipped: 0 });
      assert.equal(await scalar<number>("SELECT processed_records AS value FROM public.sap_sync_batches WHERE batch_index=0"), 250);
    } finally { await db.exec("ROLLBACK; RESET ROLE"); }
  });

  it("rejects 251 records without saving any assets", async () => {
    await db.exec("BEGIN");
    try {
      await run(251);
      await assert.rejects(save(Array.from({ length: 251 }, (_, i) => row(`NEW-${i}`))), /Invalid SAP batch/);
    } finally { await db.exec("ROLLBACK; RESET ROLE"); }
    assert.equal(await scalar<number>("SELECT count(*)::int AS value FROM public.assets WHERE asset_id LIKE 'NEW-%'"), 0);
  });

  it("skips manual assets and generates one QR only for a new SAP asset, even on replay", async () => {
    await db.exec("BEGIN");
    try {
      const manual = await scalar<string>("SELECT to_jsonb(a)::text AS value FROM public.assets a WHERE asset_id='MANUAL-1'");
      const beforeQr = await scalar<number>("SELECT count(*)::int AS value FROM public.asset_qr_codes");
      await run(3);
      const payload = [row("MANUAL-1"), row("SAP-1"), row("NEW-SAP")];
      const counts = await save(payload);
      assert.deepEqual(counts, { inserted: 1, updated: 1, skipped: 1 });
      assert.deepEqual(await save(payload), counts);
      assert.equal(await scalar<number>("SELECT count(*)::int AS value FROM public.asset_qr_codes"), beforeQr + 1);
      assert.equal(await scalar<string>("SELECT to_jsonb(a)::text AS value FROM public.assets a WHERE asset_id='MANUAL-1'"), manual);
      assert.equal(await scalar<number>(`SELECT processed_records AS value FROM public.sap_sync_runs WHERE id='${runId}'`), 3);
      await assert.rejects(save([row("DIFFERENT")]), /cannot be replaced/);
    } finally { await db.exec("ROLLBACK; RESET ROLE"); }
  });

  it("commits the first batch independently, rolls back a failed second batch and retries it once", async () => {
    await run(251);
    assert.deepEqual(await save([row("COMMITTED-1")]), { inserted: 1, updated: 0, skipped: 0 });
    await db.exec(`RESET ROLE;
      CREATE FUNCTION public.test_fail_receipt() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF NEW.batch_index=1 THEN RAISE EXCEPTION 'Simulated receipt failure'; END IF; RETURN NEW; END $$;
      CREATE TRIGGER test_receipt_failure BEFORE INSERT ON public.sap_sync_batches FOR EACH ROW EXECUTE FUNCTION public.test_fail_receipt();
      SET ROLE authenticated;`);
    await assert.rejects(save([row("RETRY-2")], 1), /Simulated receipt failure/);
    assert.equal(await scalar<number>("SELECT count(*)::int AS value FROM public.assets WHERE asset_id='COMMITTED-1'"), 1);
    assert.equal(await scalar<number>("SELECT count(*)::int AS value FROM public.assets WHERE asset_id='RETRY-2'"), 0);
    assert.equal(await scalar<number>(`SELECT processed_records AS value FROM public.sap_sync_runs WHERE id='${runId}'`), 1);
    await db.exec("RESET ROLE; DROP TRIGGER test_receipt_failure ON public.sap_sync_batches; SET ROLE authenticated");
    assert.deepEqual(await save([row("RETRY-2")], 1), { inserted: 1, updated: 0, skipped: 0 });
    assert.deepEqual(await save([row("RETRY-2")], 1), { inserted: 1, updated: 0, skipped: 0 });
    assert.equal(await scalar<number>(`SELECT processed_records AS value FROM public.sap_sync_runs WHERE id='${runId}'`), 2);
    await db.exec(`RESET ROLE; UPDATE public.sap_sync_runs SET status='completed' WHERE id='${runId}'; SET ROLE authenticated`);
  });

  it("rejects another tenant and inactive administrator", async () => {
    await assert.rejects(save([row("OTHER")], 0, otherOrg), /Administrator access/);
    await db.exec(`RESET ROLE; UPDATE public.user_roles SET active=false WHERE user_id='${actor}'; SET ROLE authenticated`);
    await assert.rejects(save([row("OTHER")]), /Administrator access/);
    await db.exec(`RESET ROLE; UPDATE public.user_roles SET active=true WHERE user_id='${actor}'`);
  });

  it("allows the trusted scheduler but refuses unauthenticated callers", async () => {
    await db.exec("RESET ROLE; SELECT set_config('test.user_id','',false); SET ROLE anon");
    await assert.rejects(save([row("PUBLIC")]), /permission denied/);
    await db.exec("RESET ROLE");
    await db.query("INSERT INTO public.sap_sync_runs(id,organization_id,trigger_type,total_records) VALUES($1,$2,'automatic',1)", ["30000000-0000-4000-8000-000000000003", org]);
    await db.exec("SET ROLE service_role");
    const result = await db.query<{ result: unknown }>("SELECT public.sync_sap_asset_batch($1,$2::jsonb,$3,0) AS result", [org, JSON.stringify([row("AUTO-1")]), "30000000-0000-4000-8000-000000000003"]);
    assert.deepEqual(result.rows[0]?.result, { inserted: 1, updated: 0, skipped: 0 });
  });
});