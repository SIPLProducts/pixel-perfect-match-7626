import { c as stringType, n as booleanType, o as objectType, t as arrayType } from "../_libs/zod.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset-read-DGA1CdJH.js
/** Presentation grouping only; never rewrites stored lifecycle statuses. */
function assetActivityStatus(status) {
	return [
		"active",
		"assigned",
		"in_stock"
	].includes(status) ? "active" : "inactive";
}
function sapFieldText(sapFields, key) {
	if (!sapFields || typeof sapFields !== "object" || Array.isArray(sapFields)) return null;
	const raw = sapFields[key];
	if (raw === null || raw === void 0) return null;
	return String(raw).trim() || null;
}
/** Uses SAP ZASSET_STAT when present, falling back to app Active/Inactive grouping. */
function assetSapStatus(asset) {
	const sapStatus = sapFieldText(asset.sap_fields, "ZASSET_STAT");
	return sapStatus ? sapStatus.toLowerCase() : assetActivityStatus(asset.status);
}
/** Hierarchy-aware: a parent category name matches its own assets and its subcategories' assets. */
function categoryMatches(asset, category) {
	return category === "all" || asset.asset_categories?.name === category || asset.parent_category_name === category;
}
/** Warranty ends today or within the next `days` days (inclusive). */
function warrantyWithin(end, days, now = /* @__PURE__ */ new Date()) {
	if (!end) return false;
	const start = new Date(now);
	start.setHours(0, 0, 0, 0);
	const limit = new Date(start);
	limit.setDate(limit.getDate() + days);
	const date = /* @__PURE__ */ new Date(`${end.slice(0, 10)}T00:00:00`);
	return date >= start && date <= limit;
}
function inDateRange(value, from, to) {
	if (!from && !to) return true;
	if (!value) return false;
	const day = value.slice(0, 10);
	return (!from || day >= from) && (!to || day <= to);
}
new Intl.DateTimeFormat("en-IN", {
	month: "short",
	year: "2-digit"
});
var assetClassTiles = [
	"Plant & Machinery",
	"Computers",
	"Factory Equimt",
	"Vehicles",
	"D G SET",
	"Fur & Fixtures",
	"Weighing Scales",
	"Dies&Jigs",
	"Ofc Equip",
	"Software",
	"LAND & BUILDINGS"
];
var otherTile = "Others";
var norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
var sapClassNameAliases = /* @__PURE__ */ new Map([
	["factoryequip", "Factory Equimt"],
	["factoryequipment", "Factory Equimt"],
	["furniturefixtures", "Fur & Fixtures"],
	["officeequipment", "Ofc Equip"],
	["diesjigsmoulds", "Dies&Jigs"]
]);
function tileForName(name) {
	const n = norm(name);
	if (!n) return otherTile;
	const alias = sapClassNameAliases.get(n);
	if (alias) return alias;
	return assetClassTiles.find((t) => norm(t) === n) ?? assetClassTiles.find((t) => n.includes(norm(t)) || norm(t).includes(n)) ?? "Others";
}
/** Jan–Dec of one year (defaults to the current year). */
function addedByMonth(rows, year = (/* @__PURE__ */ new Date()).getFullYear()) {
	const months = Array.from({ length: 12 }, (_, i) => ({
		key: `${year}-${String(i + 1).padStart(2, "0")}`,
		name: new Date(year, i, 1).toLocaleString("en-IN", { month: "short" }),
		count: 0,
		value: 0
	}));
	for (const r of rows) {
		const k = /^(\d{4}-\d{2})/.exec(r.date ?? "")?.[1];
		const g = months.find((m) => m.key === k);
		if (g) {
			g.count += 1;
			g.value += r.value;
		}
	}
	return months.map(({ name, count, value }) => ({
		name,
		count,
		value
	}));
}
/** ₹ short form: 1.25 Cr, 4.50 L. */
function shortInr(v) {
	const a = Math.abs(v);
	if (a >= 1e7) return `₹${(v / 1e7).toFixed(2)} Cr`;
	if (a >= 1e5) return `₹${(v / 1e5).toFixed(2)} L`;
	return `₹${Math.round(v).toLocaleString("en-IN")}`;
}
var assetReadFiltersSchema = objectType({
	types: arrayType(stringType().max(160)).max(500).default([]),
	plants: arrayType(stringType().max(200)).max(500).default([]),
	locations: arrayType(stringType().max(200)).max(500).default([]),
	status: arrayType(stringType().max(50)).max(20).default([]),
	q: stringType().max(200).default(""),
	register: booleanType().optional()
});
var emptyAssetFilters = () => ({
	types: [],
	plants: [],
	locations: [],
	status: [],
	q: ""
});
function summaryMonths(summary, year) {
	return Array.from({ length: 12 }, (_, i) => {
		const bucket = summary.months.find((m) => m.key === `${year}-${String(i + 1).padStart(2, "0")}`);
		return {
			name: new Date(year, i, 1).toLocaleString("en-IN", { month: "short" }),
			count: bucket?.count ?? 0,
			value: bucket?.value ?? 0
		};
	});
}
function orderedSummary(summary) {
	return {
		...summary,
		tiles: [...assetClassTiles, "Others"].flatMap((name) => summary.tiles.filter((t) => t.name === name))
	};
}
/** Follow actual returned rows, never assume the service honours the requested page size. */
async function collectAssetPages(load, limit = 1e3) {
	const rows = [];
	let total;
	const ids = /* @__PURE__ */ new Set();
	while (total === void 0 || rows.length < total) {
		const next = await load(rows.length, limit);
		if (total !== void 0 && total !== next.total) throw new Error("Assets changed while preparing the export. Please try again.");
		total = next.total;
		if (!next.assets.length) {
			if (rows.length < total) throw new Error("The export is incomplete. Please try again.");
			break;
		}
		for (const item of next.assets) if (item && typeof item === "object" && "id" in item && typeof item.id === "string") {
			if (ids.has(item.id)) throw new Error("Assets changed while preparing the export. Please try again.");
			ids.add(item.id);
		}
		rows.push(...next.assets);
		if (rows.length > total) throw new Error("Assets changed while preparing the export. Please try again.");
	}
	return rows;
}
//#endregion
export { categoryMatches as a, inDateRange as c, summaryMonths as d, tileForName as f, assetSapStatus as i, orderedSummary as l, assetClassTiles as n, collectAssetPages as o, warrantyWithin as p, assetReadFiltersSchema as r, emptyAssetFilters as s, addedByMonth as t, shortInr as u };
