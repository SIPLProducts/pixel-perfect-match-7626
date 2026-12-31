import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
import { c as normalizeCwipRows, n as CWIP_API_URL, s as isCwipEndpoint, t as CWIP_API_NAME } from "./cwip-Bx9PpRtj.mjs";
import { n as findSapRows, t as callSapEndpoint } from "./sap-api.server-BAm_hgJd.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip.server-CaP4gyVS.js
async function requireCwipView(client, userId) {
	const m = await client.from("user_roles").select("organization_id").eq("user_id", userId).eq("active", true).order("organization_id").limit(1).maybeSingle();
	if (m.error || !m.data) throw new Error("Workspace access required");
	if (!(await Promise.all(["cwip", "cwip-dashboard"].map((module) => client.rpc("has_screen_access", {
		_organization_id: m.data.organization_id,
		_module: module,
		_action: "view"
	})))).some((c) => !c.error && c.data)) throw new Error("CWIP view access required");
	return m.data.organization_id;
}
async function configureCwip(client, userId) {
	const m = await requireScreenAccess(client, userId, "sap-api", "edit");
	const existing = await client.from("sap_endpoints").select("id,name,path").eq("organization_id", m.organization_id);
	if (existing.error) throw new Error("API settings could not be loaded");
	const found = existing.data.find(isCwipEndpoint);
	if (found) return { id: found.id };
	const r = await client.from("sap_endpoints").insert({
		organization_id: m.organization_id,
		created_by: userId,
		name: CWIP_API_NAME,
		description: "Dedicated IN95 CWIP register; kept separate from Asset QR sync.",
		module: "COMMON",
		path: CWIP_API_URL,
		method: "GET",
		auth_type: "basic",
		api_type: "sync",
		active: true
	}).select("id").single();
	if (r.error) throw new Error("CWIP API could not be configured");
	return r.data;
}
async function runCwipSync(client, userId) {
	const m = await requireScreenAccess(client, userId, "cwip", "edit");
	const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
	const endpoints = await supabaseAdmin.from("sap_endpoints").select("id,name,path").eq("organization_id", m.organization_id).eq("active", true);
	if (endpoints.error) throw new Error("CWIP API configuration could not be loaded");
	const endpoint = endpoints.data.find(isCwipEndpoint);
	if (!endpoint) throw new Error("Add the Get IN95 series (CWIP) API in SAP API Settings first");
	const conn = await supabaseAdmin.from("sap_connection_settings").select("*").eq("organization_id", m.organization_id).maybeSingle();
	if (conn.error) throw new Error("SAP connection could not be loaded");
	const response = await callSapEndpoint(supabaseAdmin, m.organization_id, conn.data, endpoint.id, 67108864);
	if (!response.ok) throw new Error(`${response.message}. Check the CWIP API and middleware connection.`);
	let parsed;
	try {
		parsed = JSON.parse(response.body);
	} catch {
		throw new Error("CWIP API did not return valid JSON");
	}
	const received = findSapRows(parsed);
	const rows = normalizeCwipRows(received);
	if (received.length && !rows.length) throw new Error("The API returned no IN95 series records; nothing was saved");
	const totals = {
		received: received.length,
		inserted: 0,
		updated: 0,
		skipped: 0
	};
	for (let offset = 0; offset < rows.length; offset += 100) {
		const batch = await client.rpc("sync_cwip_batch", {
			_organization_id: m.organization_id,
			_rows: rows.slice(offset, offset + 100)
		});
		if (batch.error) throw new Error("CWIP save failed. Earlier batches remain saved; retry Sync CWIP to finish without duplicates.");
		const counts = batch.data;
		totals.inserted += counts.inserted;
		totals.updated += counts.updated;
		totals.skipped += counts.skipped;
	}
	return totals;
}
//#endregion
export { configureCwip, requireCwipView, runCwipSync };
