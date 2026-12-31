import { a as numberType, c as stringType, n as booleanType, o as objectType, r as enumType, s as recordType, t as arrayType, u as unknownType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { I as requireAppAuth } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
import { t as readAllRows } from "./read-all-rows-DY8vy9Gm.mjs";
import { c as normalizeCwipRows, s as isCwipEndpoint } from "./cwip-Bx9PpRtj.mjs";
import { c as sapDataResponse, l as sapMethods, s as sapAuthTypes, t as changedFields, u as sapModules } from "./sap-api-DLGLNtsx.mjs";
import { c as sapAssetId, l as selectAssetQrEndpoint, o as nextScheduledRun, t as DEFAULT_SAP_SCHEDULE } from "./sap-sync-schedule-BcT0SZJt.mjs";
import { a as sapBasicAuth, i as readSapSecret, n as findSapRows, o as timedSapFetch, r as middlewareBase, t as callSapEndpoint } from "./sap-api.server-BAm_hgJd.mjs";
import { n as finishSapSyncRun$1, t as beginSapSyncRun } from "./sap-sync-runs.server-JInbpPze.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sap-api.functions-BvIydgYy.js
async function callerAdmin(supabase, userId) {
	const { data } = await supabase.from("user_roles").select("organization_id, role").eq("user_id", userId).eq("active", true).limit(1).maybeSingle();
	if (!data) throw new Error("Only Super Admin and Admin can manage SAP API settings");
	return data.organization_id;
}
async function admin() {
	return (await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t)).supabaseAdmin;
}
async function audit(supabase, org, actor, action, entity, entityId, fields) {
	await supabase.from("sap_audit_log").insert({
		organization_id: org,
		actor_id: actor,
		action,
		entity,
		entity_id: entityId,
		changed_fields: fields
	});
}
async function secretFlags(org) {
	const { data } = await (await admin()).from("sap_secrets").select("scope").eq("organization_id", org);
	return new Set((data ?? []).map((row) => row.scope));
}
async function writeSecret(org, scope, secret) {
	const { error } = await (await admin()).from("sap_secrets").upsert({
		organization_id: org,
		scope,
		secret,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	if (error) throw new Error("Secret could not be saved");
}
var endpointSelect = "id,name,description,module,path,method,auth_type,api_type,active,request_fields,response_fields,extra_headers,credential_user,updated_at";
var fieldsSchema = arrayType(recordType(stringType(), unknownType())).max(500);
var endpointBase = objectType({
	name: stringType().trim().min(1).max(120),
	description: stringType().max(500).default(""),
	module: enumType(sapModules),
	path: stringType().trim().min(1).max(1e3),
	method: enumType(sapMethods),
	auth_type: enumType(sapAuthTypes)
});
var endpointUpdate = endpointBase.partial().extend({
	id: stringType().uuid(),
	api_type: enumType(["fetch", "sync"]).optional(),
	active: booleanType().optional(),
	request_fields: fieldsSchema.optional(),
	response_fields: fieldsSchema.optional(),
	extra_headers: recordType(stringType(), stringType()).optional(),
	credential_user: stringType().max(200).nullable().optional(),
	credential_password: stringType().max(500).optional()
});
var getSapSettings_createServerFn_handler = createServerRpc({
	id: "f789ffdd2e7aff19a644fab92c166697e32cbfd1dfc83b1b99aced60bdc10382",
	name: "getSapSettings",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => getSapSettings.__executeServer(opts));
var getSapSettings = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(getSapSettings_createServerFn_handler, async ({ context }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "view");
	const org = await callerAdmin(context.supabase, context.userId);
	const [{ data: endpoints }, { data: conn }, flags] = await Promise.all([
		context.supabase.from("sap_endpoints").select(endpointSelect).eq("organization_id", org).order("name"),
		context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle(),
		secretFlags(org)
	]);
	return {
		endpoints: (endpoints ?? []).map((endpoint) => ({
			...endpoint,
			password_set: flags.has(`endpoint:${endpoint.id}`)
		})),
		connection: {
			environment: conn?.environment ?? "Development",
			base_url: conn?.base_url ?? "",
			technical_user: conn?.technical_user ?? "",
			connection_mode: conn?.connection_mode ?? "direct",
			deployment_mode: conn?.deployment_mode ?? "self_hosted",
			middleware_url: conn?.middleware_url ?? "",
			middleware_port: conn?.middleware_port ?? 3002,
			password_set: flags.has("sap_password"),
			secret_set: flags.has("proxy_secret")
		}
	};
});
var getSapTestLogs_createServerFn_handler = createServerRpc({
	id: "accd540ae3b6db704dab4d91c91fcc72273327d3cf4199d7421f9bb2a17b4197",
	name: "getSapTestLogs",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => getSapTestLogs.__executeServer(opts));
var getSapTestLogs = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ endpointId: stringType().uuid() }).parse(d)).handler(getSapTestLogs_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "view");
	const org = await callerAdmin(context.supabase, context.userId);
	const { data: rows } = await context.supabase.from("sap_test_logs").select("id,status,latency_ms,message,created_at").eq("organization_id", org).eq("endpoint_id", data.endpointId).order("created_at", { ascending: false }).limit(50);
	return rows ?? [];
});
var createSapEndpoint_createServerFn_handler = createServerRpc({
	id: "fe076a9b3f0c521e8cc260aae6d5df97bd7c3e5aaf0f57e0e91aa91b9cfd8877",
	name: "createSapEndpoint",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => createSapEndpoint.__executeServer(opts));
var createSapEndpoint = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => endpointBase.parse(d)).handler(createSapEndpoint_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const { data: row, error } = await context.supabase.from("sap_endpoints").insert({
		...data,
		organization_id: org,
		created_by: context.userId
	}).select("id").single();
	if (error) throw new Error("Endpoint could not be created");
	await audit(context.supabase, org, context.userId, "create", "endpoint", row.id, Object.keys(data));
	return { id: row.id };
});
var updateSapEndpoint_createServerFn_handler = createServerRpc({
	id: "e24f3651845c4d42884ff923a72bb773e2553baca3dc888a95786c010ecb4807",
	name: "updateSapEndpoint",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => updateSapEndpoint.__executeServer(opts));
var updateSapEndpoint = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => endpointUpdate.parse(d)).handler(updateSapEndpoint_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const { id, credential_password, ...patch } = data;
	const { data: before } = await context.supabase.from("sap_endpoints").select(endpointSelect).eq("id", id).eq("organization_id", org).maybeSingle();
	if (!before) throw new Error("Endpoint not found");
	const fields = changedFields(before, patch);
	if (fields.length) {
		const { error } = await context.supabase.from("sap_endpoints").update(patch).eq("id", id).eq("organization_id", org);
		if (error) throw new Error("Endpoint could not be saved");
	}
	if (credential_password) {
		await writeSecret(org, `endpoint:${id}`, credential_password);
		fields.push("credential_password");
	}
	if (fields.length) await audit(context.supabase, org, context.userId, "update", "endpoint", id, fields);
	return { ok: true };
});
var deleteSapEndpoint_createServerFn_handler = createServerRpc({
	id: "944163d5773e6807614822be16870628d6493ebc129c5f0987b7dc53e04e9687",
	name: "deleteSapEndpoint",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => deleteSapEndpoint.__executeServer(opts));
var deleteSapEndpoint = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ id: stringType().uuid() }).parse(d)).handler(deleteSapEndpoint_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const { error } = await context.supabase.from("sap_endpoints").delete().eq("id", data.id).eq("organization_id", org);
	if (error) throw new Error("Endpoint could not be deleted");
	await (await admin()).from("sap_secrets").delete().eq("organization_id", org).eq("scope", `endpoint:${data.id}`);
	await audit(context.supabase, org, context.userId, "delete", "endpoint", data.id, []);
	return { ok: true };
});
var connSchema = objectType({
	environment: stringType().max(60).optional(),
	base_url: stringType().max(500).optional(),
	technical_user: stringType().max(200).optional(),
	connection_mode: enumType(["direct", "proxy"]).optional(),
	deployment_mode: enumType(["cloud", "self_hosted"]).optional(),
	middleware_url: stringType().max(500).optional(),
	middleware_port: numberType().int().min(1).max(65535).optional(),
	password: stringType().max(500).optional(),
	shared_secret: stringType().max(500).optional()
});
var saveSapConnection_createServerFn_handler = createServerRpc({
	id: "2ba89f22c616f93179f78ce6b7731028eed33d30a23fb04c0cd06e565ec3b9b0",
	name: "saveSapConnection",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => saveSapConnection.__executeServer(opts));
var saveSapConnection = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => connSchema.parse(d)).handler(saveSapConnection_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const { password, shared_secret, ...raw } = data;
	const settings = Object.fromEntries(Object.entries(raw).filter(([, value]) => value !== void 0));
	if (settings["base_url"] && !/^https?:\/\//i.test(String(settings["base_url"]))) throw new Error("Base URL must start with http:// or https://");
	const { data: before } = await context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle();
	const fields = changedFields(before ?? {}, settings);
	const { error } = await context.supabase.from("sap_connection_settings").upsert({
		...settings,
		organization_id: org,
		updated_by: context.userId,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	if (error) throw new Error("Settings could not be saved");
	if (password) {
		await writeSecret(org, "sap_password", password);
		fields.push("password");
	}
	if (shared_secret) {
		await writeSecret(org, "proxy_secret", shared_secret);
		fields.push("shared_secret");
	}
	if (fields.length) await audit(context.supabase, org, context.userId, before ? "update" : "create", "connection", org, fields);
	return { ok: true };
});
var testSap_createServerFn_handler = createServerRpc({
	id: "349383f875ad1dcbbb24ff06f98e5a0ce2e2bb91a3e0de260102d4c2af8fe84a",
	name: "testSap",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => testSap.__executeServer(opts));
var testSap = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	target: enumType([
		"connection",
		"middleware",
		"endpoint"
	]),
	endpointId: stringType().uuid().optional()
}).parse(d)).handler(testSap_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const { data: conn } = await context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle();
	let result;
	try {
		if (data.target === "middleware" && !conn?.middleware_url?.trim()) result = {
			status: 200,
			latency: 0,
			body: "",
			ok: true,
			message: "Integrated proxy: SAP calls run inside the application server"
		};
		else if (data.target === "middleware" && conn?.middleware_url) result = await timedSapFetch(`${middlewareBase(conn.middleware_url, conn.middleware_port)}/health`, { headers: {
			"x-shared-secret": await readSapSecret(org, "proxy_secret"),
			"ngrok-skip-browser-warning": "1"
		} });
		else if (data.target === "connection") {
			if (!conn?.base_url) throw new Error("SAP Base URL is not configured");
			result = await timedSapFetch(conn.base_url, {
				method: "GET",
				headers: { Authorization: sapBasicAuth(conn.technical_user, await readSapSecret(org, "sap_password")) }
			});
		} else {
			if (!data.endpointId) throw new Error("Endpoint is required");
			result = await callSapEndpoint(context.supabase, org, conn, data.endpointId, 6e7);
		}
	} catch (error) {
		result = {
			status: 0,
			latency: 0,
			body: "",
			ok: false,
			message: error.message
		};
	}
	await context.supabase.from("sap_test_logs").insert({
		organization_id: org,
		endpoint_id: data.endpointId ?? null,
		target: data.target,
		status: result.status || null,
		latency_ms: result.latency,
		message: result.message,
		actor_id: context.userId
	});
	let counts = null;
	if (data.target === "endpoint" && result.ok) try {
		const rows = findSapRows(JSON.parse(result.body));
		const savedEndpoint = await context.supabase.from("sap_endpoints").select("name,path").eq("id", data.endpointId ?? "").eq("organization_id", org).maybeSingle();
		if (savedEndpoint.data && isCwipEndpoint(savedEndpoint.data)) {
			const incoming = normalizeCwipRows(rows);
			const privileged = await admin();
			const existing = await readAllRows((from, to) => privileged.from("cwip_assets").select("company_code,asset_number,sub_number").eq("organization_id", org).order("id").range(from, to));
			if (existing.error) throw new Error("CWIP counts could not be loaded");
			const known = new Set((existing.data ?? []).map((r) => JSON.stringify([
				r.company_code,
				r.asset_number,
				r.sub_number
			])));
			const toUpdate = incoming.filter((r) => known.has(JSON.stringify([
				r["BUKRS"] ?? "",
				r["ANLN1"],
				r["ANLN2"]
			]))).length;
			counts = {
				received: rows.length,
				toInsert: incoming.length - toUpdate,
				toUpdate
			};
		} else {
			const ids = [...new Set(rows.map((r) => sapAssetId(r)).filter((v) => Boolean(v)))];
			const existing = await readAllRows((from, to) => context.supabase.from("assets").select("asset_id").eq("organization_id", org).order("id").range(from, to));
			const known = new Set((existing.data ?? []).map((a) => a.asset_id));
			const toUpdate = ids.filter((id) => known.has(id)).length;
			counts = {
				received: rows.length,
				toInsert: ids.length - toUpdate,
				toUpdate
			};
		}
	} catch {
		counts = null;
	}
	return {
		...result,
		body: result.body.slice(0, 2e5),
		counts
	};
});
var fetchSapData_createServerFn_handler = createServerRpc({
	id: "bacf58d73863276cd10301f17425cb5a9281debd00d25eab0dff70277465af16",
	name: "fetchSapData",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => fetchSapData.__executeServer(opts));
var fetchSapData = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ endpointId: stringType().uuid() }).parse(d)).handler(fetchSapData_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const { data: conn } = await context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle();
	let result;
	try {
		result = await callSapEndpoint(context.supabase, org, conn, data.endpointId, 6e7);
	} catch (error) {
		result = {
			status: 0,
			latency: 0,
			body: "",
			ok: false,
			message: error.message
		};
	}
	await context.supabase.from("sap_test_logs").insert({
		organization_id: org,
		endpoint_id: data.endpointId,
		target: "endpoint",
		status: result.status || null,
		latency_ms: result.latency,
		message: `Asset Master: ${result.message}`,
		actor_id: context.userId
	});
	let rows = [];
	if (result.ok) try {
		rows = findSapRows(JSON.parse(result.body));
	} catch {
		result.message = "Response is not JSON";
	}
	return sapDataResponse({
		ok: result.ok,
		status: result.status,
		latency: result.latency,
		message: result.message,
		rows
	});
});
var getSapSyncStatus_createServerFn_handler = createServerRpc({
	id: "8acfe3977c2d14193094a359edf55be2b1b1f51638d0cdb7858d58bdece25589",
	name: "getSapSyncStatus",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => getSapSyncStatus.__executeServer(opts));
var getSapSyncStatus = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(getSapSyncStatus_createServerFn_handler, async ({ context }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "view");
	const org = await callerAdmin(context.supabase, context.userId);
	const [{ data: runs }, { data: connection }, { data: endpoints }, { data: lastDone }, { data: schedule }] = await Promise.all([
		context.supabase.from("sap_sync_runs").select("*").eq("organization_id", org).order("started_at", { ascending: false }).limit(1),
		context.supabase.from("sap_connection_settings").select("base_url").eq("organization_id", org).maybeSingle(),
		context.supabase.from("sap_endpoints").select("id,name,path").eq("organization_id", org).eq("active", true),
		context.supabase.from("sap_sync_runs").select("finished_at").eq("organization_id", org).eq("status", "completed").order("finished_at", { ascending: false }).limit(1),
		context.supabase.from("sap_sync_schedules").select("enabled,days,time_of_day").eq("organization_id", org).maybeSingle()
	]);
	return {
		configured: Boolean(connection?.base_url && selectAssetQrEndpoint(endpoints ?? [])),
		latest: runs?.[0] ?? null,
		lastSyncedAt: lastDone?.[0]?.finished_at ?? null,
		nextAutomaticAt: nextScheduledRun(schedule ?? DEFAULT_SAP_SCHEDULE, /* @__PURE__ */ new Date())?.toISOString() ?? null
	};
});
var getSapSchedule_createServerFn_handler = createServerRpc({
	id: "c8e17d07520bf8fc81c4b022cee9576c50b7e83d6c4f73f4bc84608748421d07",
	name: "getSapSchedule",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => getSapSchedule.__executeServer(opts));
var getSapSchedule = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(getSapSchedule_createServerFn_handler, async ({ context }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "view");
	const org = await callerAdmin(context.supabase, context.userId);
	const { data } = await context.supabase.from("sap_sync_schedules").select("enabled,days,time_of_day").eq("organization_id", org).maybeSingle();
	const schedule = data ?? DEFAULT_SAP_SCHEDULE;
	return {
		...schedule,
		nextRunAt: nextScheduledRun(schedule, /* @__PURE__ */ new Date())?.toISOString() ?? null
	};
});
var saveSapSchedule_createServerFn_handler = createServerRpc({
	id: "5b04f3d6a9eb5203758da2b2eb5dbafda321e238445d9372491d4feed2e9ea54",
	name: "saveSapSchedule",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => saveSapSchedule.__executeServer(opts));
var saveSapSchedule = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	enabled: booleanType(),
	days: arrayType(numberType().int().min(0).max(6)).max(7),
	time_of_day: stringType().regex(/^([01]\d|2[0-3]):(00|15|30|45)$/)
}).parse(d)).handler(saveSapSchedule_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const days = [...new Set(data.days)].sort();
	if (data.enabled && !days.length) throw new Error("Choose at least one day");
	const { error } = await context.supabase.from("sap_sync_schedules").upsert({
		organization_id: org,
		enabled: data.enabled,
		days,
		time_of_day: data.time_of_day,
		updated_by: context.userId
	});
	if (error) throw new Error("Schedule could not be saved");
	return {
		ok: true,
		nextRunAt: nextScheduledRun({
			...data,
			days
		}, /* @__PURE__ */ new Date())?.toISOString() ?? null
	};
});
var startSapSyncRun_createServerFn_handler = createServerRpc({
	id: "3a33e0d06fc1ea580f20ede334367b76ec34f2c9290c1b042cf4556564806143",
	name: "startSapSyncRun",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => startSapSyncRun.__executeServer(opts));
var startSapSyncRun = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	totalRecords: numberType().int().min(1).max(1e6),
	resumeId: stringType().uuid().optional()
}).parse(d)).handler(startSapSyncRun_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const run = await beginSapSyncRun(org, "manual", data.totalRecords, context.userId, data.resumeId);
	const { data: committed, error } = await readAllRows((from, to) => context.supabase.from("sap_sync_batches").select("batch_index").eq("run_id", run.id).eq("organization_id", org).order("batch_index").range(from, to));
	if (error) throw new Error("Could not read committed SAP batches");
	const committedIndexes = committed.map((b) => b.batch_index);
	return {
		id: run.id,
		committedIndexes,
		nextBatchIndex: committedIndexes.length,
		processed: run.processed_records,
		inserted: run.inserted_count,
		updated: run.updated_count,
		skipped: run.skipped_count
	};
});
var finishSapSyncRun_createServerFn_handler = createServerRpc({
	id: "79d4b042a5aa50fda5533c9a50fcfc92cf3567daaa945a2b823032fe46c10051",
	name: "finishSapSyncRun",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => finishSapSyncRun.__executeServer(opts));
var finishSapSyncRun = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	runId: stringType().uuid(),
	status: enumType([
		"completed",
		"failed",
		"cancelled"
	]),
	error: stringType().max(500).optional()
}).parse(d)).handler(finishSapSyncRun_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	await finishSapSyncRun$1(data.runId, org, data.status, data.error);
	return { ok: true };
});
var syncSapAssets_createServerFn_handler = createServerRpc({
	id: "0fe38c1be327708744247606dfd848211d4b04caa47f3cca6b3e629abc080381",
	name: "syncSapAssets",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => syncSapAssets.__executeServer(opts));
var syncSapAssets = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	rows: arrayType(recordType(stringType(), unknownType())).min(1).max(250),
	runId: stringType().uuid(),
	batchIndex: numberType().int().min(0)
}).parse(d)).handler(syncSapAssets_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const { data: result, error } = await context.supabase.rpc("sync_sap_asset_batch", {
		_organization_id: org,
		_rows: data.rows,
		_run_id: data.runId,
		_batch_index: data.batchIndex
	});
	if (error) throw new Error(`SAP sync batch was not saved: ${error.message}`);
	return result;
});
var runSapSyncNow_createServerFn_handler = createServerRpc({
	id: "5656163ee4d15277ccc8b67eb50e3cc89c8b2d9bdc170a0de20aeff38c9b7fef",
	name: "runSapSyncNow",
	filename: "src/lib/sap-api.functions.ts"
}, (opts) => runSapSyncNow.__executeServer(opts));
var runSapSyncNow = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	endpointId: stringType().uuid(),
	plants: arrayType(stringType().max(60)).max(500).optional()
}).parse(d)).handler(runSapSyncNow_createServerFn_handler, async ({ context, data }) => {
	await requireScreenAccess(context.supabase, context.userId, "sap-api", "edit");
	const org = await callerAdmin(context.supabase, context.userId);
	const selectedEndpoint = await context.supabase.from("sap_endpoints").select("name,path").eq("id", data.endpointId).eq("organization_id", org).maybeSingle();
	if (selectedEndpoint.error || !selectedEndpoint.data || isCwipEndpoint(selectedEndpoint.data)) throw new Error("Use Sync CWIP for the CWIP API, not Sync SAP");
	const { saveSapRowsForRun } = await import("./sap-sync-core.server-BImz7Dtm.mjs");
	const { data: conn } = await context.supabase.from("sap_connection_settings").select("*").eq("organization_id", org).maybeSingle();
	const run = await beginSapSyncRun(org, "manual", 0, context.userId);
	try {
		const result = await callSapEndpoint(context.supabase, org, conn, data.endpointId, 6e7);
		await context.supabase.from("sap_test_logs").insert({
			organization_id: org,
			endpoint_id: data.endpointId,
			target: "endpoint",
			status: result.status || null,
			latency_ms: result.latency,
			message: `Sync SAP: ${result.message}`,
			actor_id: context.userId
		});
		if (!result.ok) throw new Error(`SAP request failed: ${result.message}`);
		let rows;
		try {
			rows = findSapRows(JSON.parse(result.body));
		} catch {
			throw new Error("SAP response was not valid JSON");
		}
		return {
			ok: true,
			...await saveSapRowsForRun(org, run.id, rows, data.plants ?? []),
			message: ""
		};
	} catch (error) {
		const message = error.message.slice(0, 500);
		await finishSapSyncRun$1(run.id, org, "failed", message).catch(() => void 0);
		return {
			ok: false,
			inserted: 0,
			updated: 0,
			skipped: 0,
			total: 0,
			message
		};
	}
});
//#endregion
export { createSapEndpoint_createServerFn_handler, deleteSapEndpoint_createServerFn_handler, fetchSapData_createServerFn_handler, finishSapSyncRun_createServerFn_handler, getSapSchedule_createServerFn_handler, getSapSettings_createServerFn_handler, getSapSyncStatus_createServerFn_handler, getSapTestLogs_createServerFn_handler, runSapSyncNow_createServerFn_handler, saveSapConnection_createServerFn_handler, saveSapSchedule_createServerFn_handler, startSapSyncRun_createServerFn_handler, syncSapAssets_createServerFn_handler, testSap_createServerFn_handler, updateSapEndpoint_createServerFn_handler };
