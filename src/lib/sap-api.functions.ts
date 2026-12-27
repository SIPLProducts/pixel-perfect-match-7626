import { isCwipEndpoint, normalizeCwipRows } from "./cwip";
import { requireScreenAccess } from "./screen-access.server";
import { readAllRows } from "./read-all-rows";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { SAP_SYNC_BATCH } from "@/lib/sap-asset-sync";
import { requireAppAuth } from "@/lib/app-auth";
import type { Database } from "@/integrations/supabase/types";
import { changedFields, sapAuthTypes, sapMethods, sapModules, sapDataResponse } from "@/lib/sap-api";
import { callSapEndpoint, findSapRows, middlewareBase, readSapSecret, sapBasicAuth, timedSapFetch, type SapCallResult } from "@/lib/sap-api.server";
import { beginSapSyncRun, finishSapSyncRun as finishTrackedSapSyncRun } from "@/lib/sap-sync-runs.server";
import { DEFAULT_SAP_SCHEDULE, nextScheduledRun, selectAssetQrEndpoint } from "@/lib/sap-sync-schedule";
import { sapAssetId, type SapRow } from "@/lib/sap-asset-sync";

type Client = SupabaseClient<Database>;

async function callerAdmin(supabase: Client, userId: string) {
  const { data } = await supabase.from("user_roles").select("organization_id, role").eq("user_id", userId).eq("active", true).limit(1).maybeSingle();
  if (!data) throw new Error("Only Super Admin and Admin can manage SAP API settings");
  return data.organization_id;
}
async function admin() { return (await import("@/integrations/supabase/client.server")).supabaseAdmin; }
async function audit(supabase: Client, org: string, actor: string, action: string, entity: string, entityId: string | null, fields: string[]) {
  await supabase.from("sap_audit_log").insert({ organization_id: org, actor_id: actor, action, entity, entity_id: entityId, changed_fields: fields });
}
async function secretFlags(org: string) {
  const { data } = await (await admin()).from("sap_secrets").select("scope").eq("organization_id", org);
  return new Set((data ?? []).map(row => row.scope));
}
async function writeSecret(org: string, scope: string, secret: string) {
  const { error } = await (await admin()).from("sap_secrets").upsert({ organization_id: org, scope, secret, updated_at: new Date().toISOString() });
  if (error) throw new Error("Secret could not be saved");
}

const endpointSelect = "id,name,description,module,path,method,auth_type,api_type,active,request_fields,response_fields,extra_headers,credential_user,updated_at";
const fieldsSchema = z.array(z.record(z.string(), z.unknown())).max(500);
const endpointBase = z.object({
  name: z.string().trim().min(1).max(120), description: z.string().max(500).default(""),
  module: z.enum(sapModules), path: z.string().trim().min(1).max(1000), method: z.enum(sapMethods), auth_type: z.enum(sapAuthTypes),
});
const endpointUpdate = endpointBase.partial().extend({
  id: z.string().uuid(), api_type: z.enum(["fetch", "sync"]).optional(), active: z.boolean().optional(),
  request_fields: fieldsSchema.optional(), response_fields: fieldsSchema.optional(), extra_headers: z.record(z.string(), z.string()).optional(),
  credential_user: z.string().max(200).nullable().optional(), credential_password: z.string().max(500).optional(),
});

export const getSapSettings = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(async ({ context }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "view");
  const org = await callerAdmin(context.supabase, context.userId);
  const [{ data: endpoints }, { data: conn }, flags] = await Promise.all([
    context.supabase.from("sap_endpoints").select(endpointSelect).eq("organization_id", org).order("name"),
    context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle(),
    secretFlags(org),
  ]);
  return {
    endpoints: (endpoints ?? []).map(endpoint => ({ ...endpoint, password_set: flags.has(`endpoint:${endpoint.id}`) })),
    connection: { environment: conn?.environment ?? "Development", base_url: conn?.base_url ?? "", technical_user: conn?.technical_user ?? "", connection_mode: conn?.connection_mode ?? "direct", deployment_mode: conn?.deployment_mode ?? "self_hosted", middleware_url: conn?.middleware_url ?? "", middleware_port: conn?.middleware_port ?? 3002, password_set: flags.has("sap_password"), secret_set: flags.has("proxy_secret") },
  };
});

export const getSapTestLogs = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((d: { endpointId: string }) => z.object({ endpointId: z.string().uuid() }).parse(d)).handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "view");
  const org = await callerAdmin(context.supabase, context.userId);
  const { data: rows } = await context.supabase.from("sap_test_logs").select("id,status,latency_ms,message,created_at").eq("organization_id", org).eq("endpoint_id", data.endpointId).order("created_at", { ascending: false }).limit(50);
  return rows ?? [];
});

export const createSapEndpoint = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => endpointBase.parse(d)).handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
  const org = await callerAdmin(context.supabase, context.userId);
  const { data: row, error } = await context.supabase.from("sap_endpoints").insert({ ...data, organization_id: org, created_by: context.userId }).select("id").single();
  if (error) throw new Error("Endpoint could not be created");
  await audit(context.supabase, org, context.userId, "create", "endpoint", row.id, Object.keys(data));
  return { id: row.id };
});

export const updateSapEndpoint = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => endpointUpdate.parse(d)).handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
  const org = await callerAdmin(context.supabase, context.userId);
  const { id, credential_password, ...patch } = data;
  const { data: before } = await context.supabase.from("sap_endpoints").select(endpointSelect).eq("id", id).eq("organization_id", org).maybeSingle();
  if (!before) throw new Error("Endpoint not found");
  const fields = changedFields(before as Record<string, unknown>, patch);
  if (fields.length) {
    const { error } = await context.supabase.from("sap_endpoints").update(patch as never).eq("id", id).eq("organization_id", org);
    if (error) throw new Error("Endpoint could not be saved");
  }
  if (credential_password) { await writeSecret(org, `endpoint:${id}`, credential_password); fields.push("credential_password"); }
  if (fields.length) await audit(context.supabase, org, context.userId, "update", "endpoint", id, fields);
  return { ok: true };
});

export const deleteSapEndpoint = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d: { id: string }) => z.object({ id: z.string().uuid() }).parse(d)).handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
  const org = await callerAdmin(context.supabase, context.userId);
  const { error } = await context.supabase.from("sap_endpoints").delete().eq("id", data.id).eq("organization_id", org);
  if (error) throw new Error("Endpoint could not be deleted");
  await (await admin()).from("sap_secrets").delete().eq("organization_id", org).eq("scope", `endpoint:${data.id}`);
  await audit(context.supabase, org, context.userId, "delete", "endpoint", data.id, []);
  return { ok: true };
});

const connSchema = z.object({
  environment: z.string().max(60).optional(), base_url: z.string().max(500).optional(), technical_user: z.string().max(200).optional(),
  connection_mode: z.enum(["direct", "proxy"]).optional(), deployment_mode: z.enum(["cloud", "self_hosted"]).optional(),
  middleware_url: z.string().max(500).optional(), middleware_port: z.number().int().min(1).max(65535).optional(),
  password: z.string().max(500).optional(), shared_secret: z.string().max(500).optional(),
});
export const saveSapConnection = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => connSchema.parse(d)).handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
  const org = await callerAdmin(context.supabase, context.userId);
  const { password, shared_secret, ...raw } = data;
  const settings = Object.fromEntries(Object.entries(raw).filter(([, value]) => value !== undefined)) as Record<string, string | number>;
  if (settings["base_url"] && !/^https?:\/\//i.test(String(settings["base_url"]))) throw new Error("Base URL must start with http:// or https://");
  const { data: before } = await context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle();
  const fields = changedFields((before ?? {}) as Record<string, unknown>, settings);
  const { error } = await context.supabase.from("sap_connection_settings").upsert({ ...settings, organization_id: org, updated_by: context.userId, updated_at: new Date().toISOString() });
  if (error) throw new Error("Settings could not be saved");
  if (password) { await writeSecret(org, "sap_password", password); fields.push("password"); }
  if (shared_secret) { await writeSecret(org, "proxy_secret", shared_secret); fields.push("shared_secret"); }
  if (fields.length) await audit(context.supabase, org, context.userId, before ? "update" : "create", "connection", org, fields);
  return { ok: true };
});

export const testSap = createServerFn({ method: "POST" }).middleware([requireAppAuth])
  .inputValidator((d: { target: "connection" | "middleware" | "endpoint"; endpointId?: string }) => z.object({ target: z.enum(["connection", "middleware", "endpoint"]), endpointId: z.string().uuid().optional() }).parse(d))
  .handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
    const org = await callerAdmin(context.supabase, context.userId);
    const { data: conn } = await context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle();
    let result: SapCallResult;
    try {
      if (data.target === "middleware" && !conn?.middleware_url?.trim()) {
        result = { status: 200, latency: 0, body: "", ok: true, message: "Integrated proxy: SAP calls run inside the application server" };
      } else if (data.target === "middleware" && conn?.middleware_url) {
        result = await timedSapFetch(`${middlewareBase(conn.middleware_url, conn.middleware_port)}/health`, { headers: { "x-shared-secret": await readSapSecret(org, "proxy_secret"), "ngrok-skip-browser-warning": "1" } });
      } else if (data.target === "connection") {
        if (!conn?.base_url) throw new Error("SAP Base URL is not configured");
        result = await timedSapFetch(conn.base_url, { method: "GET", headers: { Authorization: sapBasicAuth(conn.technical_user, await readSapSecret(org, "sap_password")) } });
      } else {
        if (!data.endpointId) throw new Error("Endpoint is required");
        result = await callSapEndpoint(context.supabase, org, conn, data.endpointId, 60_000_000);
      }
    } catch (error) {
      result = { status: 0, latency: 0, body: "", ok: false, message: (error as Error).message };
    }
    await context.supabase.from("sap_test_logs").insert({ organization_id: org, endpoint_id: data.endpointId ?? null, target: data.target, status: result.status || null, latency_ms: result.latency, message: result.message, actor_id: context.userId });
    // Test only: count what a sync would add or update, without saving.
    let counts: { received: number; toInsert: number; toUpdate: number } | null = null;
    if (data.target === "endpoint" && result.ok) {
      try {
        const rows = findSapRows(JSON.parse(result.body)) as SapRow[];
        const savedEndpoint = await context.supabase.from("sap_endpoints").select("name,path").eq("id",data.endpointId ?? "").eq("organization_id",org).maybeSingle();
        if(savedEndpoint.data && isCwipEndpoint(savedEndpoint.data)) {
          const incoming=normalizeCwipRows(rows);
          const privileged=await admin();
          const existing=await readAllRows((from,to)=>privileged.from("cwip_assets").select("company_code,asset_number,sub_number").eq("organization_id",org).order("id").range(from,to));
          if(existing.error)throw new Error("CWIP counts could not be loaded");
          const known=new Set((existing.data??[]).map(r=>JSON.stringify([r.company_code,r.asset_number,r.sub_number])));
          const toUpdate=incoming.filter(r=>known.has(JSON.stringify([r["BUKRS"]??"",r["ANLN1"],r["ANLN2"]]))).length;
          counts={received:rows.length,toInsert:incoming.length-toUpdate,toUpdate};
        } else {
          const ids = [...new Set(rows.map(r => sapAssetId(r)).filter((v): v is string => Boolean(v)))];
          const existing = await readAllRows((from, to) => context.supabase.from("assets").select("asset_id").eq("organization_id", org).order("id").range(from, to));
          const known = new Set((existing.data ?? []).map(a => a.asset_id));
          const toUpdate = ids.filter(id => known.has(id)).length;
          counts = { received: rows.length, toInsert: ids.length - toUpdate, toUpdate };
        }
      } catch { counts = null; }
    }
    return { ...result, body: result.body.slice(0, 200_000), counts };
  });

// Runs a saved endpoint and returns its rows without storing them.
export const fetchSapData = createServerFn({ method: "POST" }).middleware([requireAppAuth])
  .inputValidator((d: { endpointId: string }) => z.object({ endpointId: z.string().uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
    const org = await callerAdmin(context.supabase, context.userId);
    const { data: conn } = await context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle();
    let result: SapCallResult;
    try { result = await callSapEndpoint(context.supabase, org, conn, data.endpointId, 60_000_000); }
    catch (error) { result = { status: 0, latency: 0, body: "", ok: false, message: (error as Error).message }; }
    await context.supabase.from("sap_test_logs").insert({ organization_id: org, endpoint_id: data.endpointId, target: "endpoint", status: result.status || null, latency_ms: result.latency, message: `Asset Master: ${result.message}`, actor_id: context.userId });
    let rows: Record<string, unknown>[] = [];
    if (result.ok) { try { rows = findSapRows(JSON.parse(result.body)); } catch { result.message = "Response is not JSON"; } }
    return sapDataResponse({ ok: result.ok, status: result.status, latency: result.latency, message: result.message, rows: rows as Record<string, string | number | boolean | null>[] });
  });

export const getSapSyncStatus = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(async ({ context }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "view");
  const org = await callerAdmin(context.supabase, context.userId);
  const [{ data: runs }, { data: connection }, { data: endpoints }, { data: lastDone }, { data: schedule }] = await Promise.all([
    context.supabase.from("sap_sync_runs").select("*").eq("organization_id", org).order("started_at", { ascending: false }).limit(1),
    context.supabase.from("sap_connection_settings").select("base_url").eq("organization_id", org).maybeSingle(),
    context.supabase.from("sap_endpoints").select("id,name,path").eq("organization_id", org).eq("active", true),
    context.supabase.from("sap_sync_runs").select("finished_at").eq("organization_id", org).eq("status", "completed").order("finished_at", { ascending: false }).limit(1),
    context.supabase.from("sap_sync_schedules").select("enabled,days,time_of_day").eq("organization_id", org).maybeSingle(),
  ]);
  return {
    configured: Boolean(connection?.base_url && selectAssetQrEndpoint(endpoints ?? [])),
    latest: runs?.[0] ?? null,
    lastSyncedAt: lastDone?.[0]?.finished_at ?? null,
    nextAutomaticAt: nextScheduledRun(schedule ?? DEFAULT_SAP_SCHEDULE, new Date())?.toISOString() ?? null,
  };
});

export const getSapSchedule = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(async ({ context }) => {
  await requireScreenAccess(context.supabase, context.userId, "sap-api", "view");
  const org = await callerAdmin(context.supabase, context.userId);
  const { data } = await context.supabase.from("sap_sync_schedules").select("enabled,days,time_of_day").eq("organization_id", org).maybeSingle();
  const schedule = data ?? DEFAULT_SAP_SCHEDULE;
  return { ...schedule, nextRunAt: nextScheduledRun(schedule, new Date())?.toISOString() ?? null };
});

export const saveSapSchedule = createServerFn({ method: "POST" }).middleware([requireAppAuth])
  .inputValidator((d: { enabled: boolean; days: number[]; time_of_day: string }) => z.object({ enabled: z.boolean(), days: z.array(z.number().int().min(0).max(6)).max(7), time_of_day: z.string().regex(/^([01]\d|2[0-3]):(00|15|30|45)$/) }).parse(d))
  .handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
    const org = await callerAdmin(context.supabase, context.userId);
    const days = [...new Set(data.days)].sort();
    if (data.enabled && !days.length) throw new Error("Choose at least one day");
    const { error } = await context.supabase.from("sap_sync_schedules").upsert({ organization_id: org, enabled: data.enabled, days, time_of_day: data.time_of_day, updated_by: context.userId });
    if (error) throw new Error("Schedule could not be saved");
    return { ok: true, nextRunAt: nextScheduledRun({ ...data, days }, new Date())?.toISOString() ?? null };
  });

export const startSapSyncRun = createServerFn({ method: "POST" }).middleware([requireAppAuth])
  .inputValidator((d: { totalRecords: number; resumeId?: string }) => z.object({ totalRecords: z.number().int().min(1).max(1_000_000), resumeId: z.string().uuid().optional() }).parse(d))
  .handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
    const org = await callerAdmin(context.supabase, context.userId);
    const run = await beginSapSyncRun(org, "manual", data.totalRecords, context.userId, data.resumeId);
    const { data: committed, error } = await readAllRows((from, to) => context.supabase.from("sap_sync_batches").select("batch_index").eq("run_id", run.id).eq("organization_id", org).order("batch_index").range(from, to));
    if (error) throw new Error("Could not read committed SAP batches");
    // Batches save in parallel, so committed indexes may have gaps; the client skips exactly these.
    const committedIndexes = committed.map(b => b.batch_index);
    return { id: run.id, committedIndexes, nextBatchIndex: committedIndexes.length, processed: run.processed_records, inserted: run.inserted_count, updated: run.updated_count, skipped: run.skipped_count };
  });

export const finishSapSyncRun = createServerFn({ method: "POST" }).middleware([requireAppAuth])
  .inputValidator((d: { runId: string; status: "completed" | "failed" | "cancelled"; error?: string }) => z.object({ runId: z.string().uuid(), status: z.enum(["completed", "failed", "cancelled"]), error: z.string().max(500).optional() }).parse(d))
  .handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
    const org = await callerAdmin(context.supabase, context.userId);
    await finishTrackedSapSyncRun(data.runId, org, data.status, data.error);
    return { ok: true };
  });

export const syncSapAssets = createServerFn({ method: "POST" }).middleware([requireAppAuth])
  .inputValidator((d: { rows: unknown[]; runId: string; batchIndex: number }) => z.object({ rows: z.array(z.record(z.string(), z.unknown())).min(1).max(SAP_SYNC_BATCH), runId: z.string().uuid(), batchIndex: z.number().int().min(0) }).parse(d))
  .handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
    const org = await callerAdmin(context.supabase, context.userId);
    const { data: result, error } = await context.supabase.rpc("sync_sap_asset_batch", { _organization_id: org, _rows: data.rows as never, _run_id: data.runId, _batch_index: data.batchIndex });
    if (error) throw new Error(`SAP sync batch was not saved: ${error.message}`);
    const counts = result as { inserted: number; updated: number; skipped: number };
    return counts;
  });

// One-step sync: the server fetches SAP and writes rows directly, so the large SAP reply never travels through the browser.
export const runSapSyncNow = createServerFn({ method: "POST" }).middleware([requireAppAuth])
  .inputValidator((d: { endpointId: string; plants?: string[] }) => z.object({ endpointId: z.string().uuid(), plants: z.array(z.string().max(60)).max(500).optional() }).parse(d))
  .handler(async ({ context, data }) => {
    await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
    const org = await callerAdmin(context.supabase, context.userId);
    const selectedEndpoint=await context.supabase.from("sap_endpoints").select("name,path").eq("id",data.endpointId).eq("organization_id",org).maybeSingle();
    if(selectedEndpoint.error || !selectedEndpoint.data || isCwipEndpoint(selectedEndpoint.data))throw new Error("Use Sync CWIP for the CWIP API, not Sync SAP");
    const { saveSapRowsForRun } = await import("./sap-sync-core.server");
    const { data: conn } = await context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle();
    const run = await beginSapSyncRun(org, "manual", 0, context.userId);
    try {
      const result = await callSapEndpoint(context.supabase, org, conn, data.endpointId, 60_000_000);
      await context.supabase.from("sap_test_logs").insert({ organization_id: org, endpoint_id: data.endpointId, target: "endpoint", status: result.status || null, latency_ms: result.latency, message: `Sync SAP: ${result.message}`, actor_id: context.userId });
      if (!result.ok) throw new Error(`SAP request failed: ${result.message}`);
      let rows: Record<string, unknown>[];
      try { rows = findSapRows(JSON.parse(result.body)); } catch { throw new Error("SAP response was not valid JSON"); }
      const totals = await saveSapRowsForRun(org, run.id, rows as never, data.plants ?? []);
      return { ok: true as const, ...totals, message: "" };
    } catch (error) {
      const message = (error as Error).message.slice(0, 500);
      await finishTrackedSapSyncRun(run.id, org, "failed", message).catch(() => undefined);
      return { ok: false as const, inserted: 0, updated: 0, skipped: 0, total: 0, message };
    }
  });
