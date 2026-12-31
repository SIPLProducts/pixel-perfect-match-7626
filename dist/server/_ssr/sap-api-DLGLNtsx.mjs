//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sap-api-DLGLNtsx.js
/** Pure helpers for SAP API Settings (safe in browser and server). */
var sapModules = [
	"MM",
	"SD",
	"COMMON"
];
var sapMethods = [
	"GET",
	"POST",
	"PUT",
	"DELETE"
];
var sapAuthTypes = [
	"basic",
	"proxy",
	"none",
	"oauth"
];
/** Keep large SAP reports out of the server-function object serialization envelope. */
function sapDataResponse(result) {
	return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
var methodTone = {
	GET: "bg-success/15 text-success border-success/30",
	POST: "bg-primary/15 text-primary border-primary/30",
	PUT: "bg-warning/15 text-warning border-warning/30",
	DELETE: "bg-destructive/15 text-destructive border-destructive/30"
};
/** Absolute paths override the base URL; relative ones are joined with duplicate slashes collapsed. */
function resolveSapUrl(baseUrl, path) {
	const p = path.trim();
	if (/^https?:\/\//i.test(p)) return p;
	const base = baseUrl.trim().replace(/\/+$/, "");
	if (!base) throw new Error("SAP Base URL is not configured");
	return `${base}/${p.replace(/^\/+/, "")}`.replace(/([^:]\/)\/+/g, "$1");
}
/** Flatten JSON into dotted keys; arrays use the first element as ITEMS[].FIELD. */
function flattenJson(value, prefix = "") {
	if (Array.isArray(value)) {
		const key = `${prefix}[]`;
		return value.length && typeof value[0] === "object" && value[0] !== null ? flattenJson(value[0], key) : [key];
	}
	if (value && typeof value === "object") {
		const out = [];
		for (const [k, v] of Object.entries(value)) out.push(...flattenJson(v, prefix ? `${prefix}.${k}` : k));
		return out.length ? out : prefix ? [prefix] : [];
	}
	return prefix ? [prefix] : [];
}
function mergeFieldNames(existing, names, make, replace) {
	const base = replace ? [] : [...existing];
	for (const name of names) if (!base.some((f) => f.name === name)) base.push(make(name, base.length + 1));
	return base.map((f, i) => ({
		...f,
		sort: i + 1
	}));
}
function parseHeaders(text) {
	if (!text.trim()) return {
		ok: true,
		value: {}
	};
	try {
		const v = JSON.parse(text);
		if (!v || typeof v !== "object" || Array.isArray(v)) return {
			ok: false,
			error: "Headers must be a JSON object"
		};
		for (const val of Object.values(v)) if (typeof val !== "string") return {
			ok: false,
			error: "Header values must be strings"
		};
		return {
			ok: true,
			value: v
		};
	} catch (e) {
		return {
			ok: false,
			error: e.message
		};
	}
}
function changedFields(before, after) {
	return Object.keys(after).filter((k) => JSON.stringify(before[k]) !== JSON.stringify(after[k]));
}
//#endregion
export { parseHeaders as a, sapDataResponse as c, methodTone as i, sapMethods as l, flattenJson as n, resolveSapUrl as o, mergeFieldNames as r, sapAuthTypes as s, changedFields as t, sapModules as u };
