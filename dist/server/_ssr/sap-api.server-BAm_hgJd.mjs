import { n as supabaseAdmin } from "./client.server-BlnvGJA3.mjs";
import { o as resolveSapUrl } from "./sap-api-DLGLNtsx.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sap-api.server-BAm_hgJd.js
var timeoutMs = () => Number(process.env["SAP_TIMEOUT_MS"] ?? process.env["SAP_TEST_TIMEOUT_MS"]) || 6e5;
async function timedSapFetch(url, init, limit = 2e4) {
	const started = Date.now();
	try {
		const res = await fetch(url, {
			...init,
			signal: AbortSignal.timeout(timeoutMs())
		});
		const text = (await res.text()).slice(0, limit);
		return {
			status: res.status,
			latency: Date.now() - started,
			body: text,
			ok: res.ok,
			message: `${res.status} ${res.statusText}`
		};
	} catch (error) {
		return {
			status: 0,
			latency: Date.now() - started,
			body: "",
			ok: false,
			message: error.name === "TimeoutError" ? "Request timed out" : "Could not reach host"
		};
	}
}
var sapBasicAuth = (user, password) => `Basic ${btoa(`${user}:${password}`)}`;
function middlewareBase(url, port) {
	url = url.trim().replace(/^(https?:\/\/)\s*(?=https?:\/\/)/i, "");
	const parsed = new URL(/^https?:\/\//i.test(url) ? url : `http://${url}`);
	if (!parsed.port && parsed.protocol === "http:") parsed.port = String(port);
	return parsed.toString().replace(/\/+$/, "");
}
async function readSapSecret(org, scope) {
	const { data } = await supabaseAdmin.from("sap_secrets").select("secret").eq("organization_id", org).eq("scope", scope).maybeSingle();
	return data?.secret ?? "";
}
async function callSapEndpoint(supabase, org, conn, endpointId, limit = 2e4) {
	const { data: endpoint } = await supabase.from("sap_endpoints").select("*").eq("id", endpointId).eq("organization_id", org).maybeSingle();
	if (!endpoint) throw new Error("Endpoint not found");
	const url = resolveSapUrl(conn?.base_url ?? "", endpoint.path);
	const headers = {
		Accept: "application/json",
		...endpoint.extra_headers
	};
	if (endpoint.auth_type === "basic") {
		const own = await readSapSecret(org, `endpoint:${endpoint.id}`);
		headers["Authorization"] = own && endpoint.credential_user ? sapBasicAuth(endpoint.credential_user, own) : sapBasicAuth(conn?.technical_user ?? "", await readSapSecret(org, "sap_password"));
	}
	const body = endpoint.method === "GET" || endpoint.method === "DELETE" ? void 0 : JSON.stringify(Object.fromEntries(endpoint.request_fields.map((field) => [field.name, field.default_value ?? ""])));
	if (body) headers["Content-Type"] = "application/json";
	if (conn?.connection_mode === "proxy" && conn.middleware_url?.trim()) return timedSapFetch(`${middlewareBase(conn.middleware_url, conn.middleware_port)}/sap/request`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"ngrok-skip-browser-warning": "1",
			"x-shared-secret": await readSapSecret(org, "proxy_secret")
		},
		body: JSON.stringify({
			url,
			method: endpoint.method,
			headers,
			body,
			timeout_ms: timeoutMs()
		})
	}, limit);
	return timedSapFetch(url, body ? {
		method: endpoint.method,
		headers,
		body
	} : {
		method: endpoint.method,
		headers
	}, limit);
}
function findSapRows(value) {
	if (Array.isArray(value)) return value.filter((item) => item && typeof item === "object");
	if (value && typeof value === "object") for (const nested of Object.values(value)) {
		const rows = findSapRows(nested);
		if (rows.length) return rows;
	}
	return [];
}
//#endregion
export { sapBasicAuth as a, readSapSecret as i, findSapRows as n, timedSapFetch as o, middlewareBase as r, callSapEndpoint as t };
