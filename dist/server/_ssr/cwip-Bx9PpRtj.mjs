import { c as stringType, o as objectType, t as arrayType } from "../_libs/zod.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip-Bx9PpRtj.js
var CWIP_API_NAME = "Get IN95 series (CWIP)";
var CWIP_API_URL = "http://10.10.4.18:8000/asset/qr/report?sap-client=234";
var isCwipEndpoint = (e) => /cwip|in95/i.test(e.name);
var cwipFiltersSchema = objectType({
	plants: arrayType(stringType()).max(500).default([]),
	profits: arrayType(stringType()).max(500).default([]),
	costs: arrayType(stringType()).max(500).default([]),
	classes: arrayType(stringType()).max(500).default([]),
	status: arrayType(stringType()).max(50).default(["active"]),
	q: stringType().max(200).default("")
});
var defaultCwipFilters = () => ({
	plants: [],
	profits: [],
	costs: [],
	classes: [],
	status: ["active"],
	q: ""
});
var column = (heading, sapKey, kind = "text") => ({
	heading,
	sapKey,
	kind
});
var cwipColumns = [
	column("Asset Description", "TXT50"),
	column("Asset Class", "ANLKL"),
	column("Asset Class Name", "ASSTYP_DESC"),
	column("Plant", "WERKS"),
	column("Plant Name", "PLT_NAME"),
	column("Company Code", "BUKRS"),
	column("Profit Center", "PRCTR"),
	column("PC Name", "PRCTR_NAME"),
	column("Cost Center", "KOSTL"),
	column("CC Name", "KOSTL_NAME"),
	column("Asset", "ANLN1"),
	column("Sub-number", "ANLN2"),
	column("Serial Number", "SERNR"),
	column("Inventory Number", "INVNR"),
	column("Supplier", "LIFNR"),
	column("Supplier Name", "SUP_NAME"),
	column("Depreciation key", "AFASL"),
	column("Life", "DAUER"),
	column("Capitalized On", "AKTIV", "date"),
	column("Base Unit of Measure", "MEINS"),
	column("Quantity", "MENGE", "number"),
	column("BTR21", "BTR21", "number"),
	column("ZZDSCARP", "ZZDSCARP", "number"),
	column("Scrap value", "ZZSCARP", "number"),
	column("BTR22", "BTR22", "number"),
	column("Write-ups", "BTR3", "number"),
	column("Start book.val", "BTR6", "number"),
	column("BTR4", "BTR4", "number"),
	column("End book val", "BTR17", "number")
];
var cwipAssetId = (r) => r.sub_number && /[1-9]/.test(r.sub_number) ? `${r.asset_number}-${r.sub_number}` : r.asset_number;
function normalizeCwipRows(rows) {
	const seen = /* @__PURE__ */ new Map();
	for (const row of rows) {
		if (!String(row["ANLKL"] ?? "").trim().toUpperCase().startsWith("IN95")) continue;
		const r = Object.fromEntries(Object.entries(row).filter(([, v]) => v === null || typeof v === "string" || typeof v === "number").map(([k, v]) => [k.toUpperCase(), v]));
		r["ANLKL"] = String(r["ANLKL"]).trim().toUpperCase();
		r["ANLN1"] = String(r["ANLN1"] ?? "").trim();
		if (!r["ANLN1"]) throw new Error("CWIP response contains a missing asset number");
		r["ANLN2"] = String(r["ANLN2"] ?? "0").trim() || "0";
		const raw = String(r["AKTIV"] ?? "").trim();
		if (raw === "0000-00-00" || raw === "00000000" || !raw) r["AKTIV"] = null;
		else {
			const iso = raw.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3");
			if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || new Date(iso).toISOString().slice(0, 10) !== iso) throw new Error("CWIP response contains an invalid capitalization date");
			r["AKTIV"] = iso;
		}
		const value = String(r["BTR17"] ?? 0).replace(/,/g, "").trim();
		const n = Number(value.endsWith("-") ? `-${value.slice(0, -1)}` : value);
		if (!Number.isFinite(n)) throw new Error("CWIP response contains an invalid book value");
		r["BTR17"] = n;
		seen.set(JSON.stringify([
			r["BUKRS"] ?? "",
			r["ANLN1"],
			r["ANLN2"]
		]), r);
	}
	return [...seen.values()];
}
//#endregion
export { cwipFiltersSchema as a, normalizeCwipRows as c, cwipColumns as i, CWIP_API_URL as n, defaultCwipFilters as o, cwipAssetId as r, isCwipEndpoint as s, CWIP_API_NAME as t };
