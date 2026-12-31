import { r as registerDisplayValue, t as assetRegisterColumns } from "./asset-register-columns-C_iKGloo.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/user-scope-piAXY9L2.js
var col = (h) => assetRegisterColumns.find((c) => c.heading === h);
var clean = (v) => {
	const s = String(v ?? "").trim();
	return s === "—" ? "" : s;
};
/** Plant, profit centre and asset class choices taken from the workspace's loaded assets. */
function userScopeOptions(assets) {
	const maps = {
		plants: /* @__PURE__ */ new Map(),
		profitCentres: /* @__PURE__ */ new Map(),
		assetClasses: /* @__PURE__ */ new Map()
	};
	const add = (m, code, name) => {
		if (code && (!m.get(code) || m.get(code) === code)) m.set(code, name ? `${code} - ${name}` : code);
	};
	for (const a of assets) {
		add(maps.plants, clean(registerDisplayValue(a, col("Plant"))), clean(registerDisplayValue(a, col("Plant Name"))));
		add(maps.profitCentres, clean(registerDisplayValue(a, col("Profit Center"))), clean(registerDisplayValue(a, col("PC Name"))));
		add(maps.assetClasses, clean(registerDisplayValue(a, col("Asset Class"))), clean(registerDisplayValue(a, col("Asset Class Name"))));
	}
	const list = (m) => [...m].map(([value, label]) => ({
		value,
		label
	})).sort((x, y) => x.value.localeCompare(y.value));
	return {
		plants: list(maps.plants),
		profitCentres: list(maps.profitCentres),
		assetClasses: list(maps.assetClasses)
	};
}
var arr = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.trim() !== "") : [];
/** Reads saved scope, turning older single plant / profit centre values into one ticked item. */
function readUserScope(details) {
	const one = (k) => typeof details[k] === "string" && String(details[k]).trim() ? [String(details[k]).trim()] : [];
	const plantCodes = arr(details["plant_codes"]);
	const profitCentres = arr(details["profit_centres"]);
	return {
		plantCodes: plantCodes.length ? plantCodes : one("plant_code"),
		profitCentres: profitCentres.length ? profitCentres : one("profit_centre"),
		assetClasses: arr(details["asset_classes"])
	};
}
var pgList = (v) => `(${v.map((x) => `"${x.replace(/["\\]/g, "")}"`).join(",")})`;
/** PostgREST `in` filters on the SAP keys that limit which assets a user may read; empty when unrestricted. */
function assetScopeFilters(scope, role) {
	if (role === "super_admin") return [];
	const out = [];
	if (scope.plantCodes.length) out.push({
		column: "sap_fields->>WERKS",
		list: pgList(scope.plantCodes)
	});
	if (scope.profitCentres.length) out.push({
		column: "sap_fields->>PRCTR",
		list: pgList(scope.profitCentres)
	});
	if (scope.assetClasses.length) out.push({
		column: "sap_fields->>ANLKL",
		list: pgList(scope.assetClasses)
	});
	return out;
}
//#endregion
export { readUserScope as n, userScopeOptions as r, assetScopeFilters as t };
