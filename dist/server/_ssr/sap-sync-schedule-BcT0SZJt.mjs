import { s as isCwipEndpoint } from "./cwip-Bx9PpRtj.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sap-sync-schedule-BcT0SZJt.js
var text = (v, max = 100) => {
	const s = v === null || v === void 0 ? "" : String(v).trim();
	return s ? s.slice(0, max) : null;
};
var num = (v) => {
	if (v === null || v === void 0 || String(v).trim() === "") return null;
	const raw = String(v).trim();
	const neg = raw.endsWith("-");
	const n = Number(raw.replace(/,/g, "").replace(/-$/, ""));
	return Number.isFinite(n) ? neg ? -n : n : null;
};
function sapDate(v) {
	const s = text(v, 20);
	if (!s) return null;
	const a = s.match(/^(\d{4})-?(\d{2})-?(\d{2})/);
	const b = a ? null : s.match(/^(\d{2})[./](\d{2})[./](\d{4})$/);
	const [y, mo, d] = a ? [
		a[1] ?? "",
		a[2] ?? "",
		a[3] ?? ""
	] : b ? [
		b[3] ?? "",
		b[2] ?? "",
		b[1] ?? ""
	] : [
		"",
		"",
		""
	];
	if (!y) return null;
	if (Number(y) < 1900 || Number(mo) < 1 || Number(mo) > 12 || Number(d) < 1 || Number(d) > 31) return null;
	return `${y}-${mo}-${d}`;
}
/** SAP asset number plus sub-number (when not zero) is the stable register ID, so re-syncs update instead of duplicating. */
function sapAssetId(row) {
	const main = text(row["ANLN1"], 40);
	if (!main) return null;
	const sub = text(row["ANLN2"], 20);
	return sub && /[1-9]/.test(sub) ? `${main}-${sub}` : main;
}
function mapSapRow(row) {
	const asset_id = sapAssetId(row);
	if (!asset_id) return null;
	const nonNeg = (v) => {
		const n = num(v);
		return n === null ? null : Math.abs(n);
	};
	const zCat = text(row["ZASSET_CAT"]);
	const plantCode = text(row["WERKS"]);
	const plantName = text(row["PLT_NAME"]);
	const plant = plantCode && plantName ? `${plantCode} - ${plantName}` : plantCode ?? plantName;
	return {
		asset_id,
		name: text(row["TXT50"], 120) ?? asset_id,
		plant,
		company_code: text(row["BUKRS"], 50),
		serial_number: text(row["SERNR"], 100),
		purchase_value: nonNeg(row["ZZACCQ"] ?? row["KANSW"]),
		current_value: nonNeg(row["BUCHWERT"]),
		capitalization_date: sapDate(row["AKTIV"]),
		cost_center: text(row["KOSTL"]),
		supplier: text(row["LIFNR"]),
		quantity: num(row["MENGE"]),
		base_unit: text(row["MEINS"]),
		erp_location: text(row["STORT"]),
		wbs_element: text(row["POSNR"]),
		planned_life: text(row["DAUER"]),
		depreciation_key: text(row["AFASL"]),
		depreciation_start_date: sapDate(row["AFABG"]),
		external_asset_number: text(row["ANLN1"]),
		asset_subnumber: text(row["ANLN2"]),
		currency: text(row["WAERS"]),
		accumulated_depreciation: num(row["KNAFA"]),
		special_depreciation: num(row["KSAFA"]),
		planned_depreciation: num(row["NAFAP"]),
		asset_type: text(row["ZASSET_TYPE"]),
		subcategory: (zCat && zCat !== "0" ? zCat : null) ?? text(row["ANLKL"]),
		sap_fields: row
	};
}
function mapSapRows(rows) {
	return rows.map(mapSapRow).filter((r) => r !== null);
}
/** Only retry atomic, receipt-backed batch saves; never repeat the SAP API call. */
async function retrySapBatch(save) {
	for (let attempt = 0;; attempt++) try {
		return await save();
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		if (attempt >= 2 || !/statement timeout|lock timeout|deadlock|could not serialize|fetch failed|failed to fetch|network|connection reset/i.test(message)) throw error;
		await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
	}
}
var SAP_SYNC_STALE_MS = 27e5;
function isSapSyncRunStale(startedAt, now) {
	return now.getTime() - new Date(startedAt).getTime() > SAP_SYNC_STALE_MS;
}
/** Keeps the existing Asset QR API selection order used by the manual sync dialog. */
function selectAssetQrEndpoint(endpoints) {
	const assets = endpoints.filter((e) => !isCwipEndpoint(e));
	return assets.find((e) => e.name.trim().toLowerCase() === "asset qr api") ?? assets.find((e) => String(e.path ?? "").includes("/asset/qr/report")) ?? assets.find((e) => /asset\s*qr/i.test(e.name)) ?? assets[0];
}
var DEFAULT_SAP_SCHEDULE = {
	enabled: true,
	days: [0],
	time_of_day: "22:00"
};
var IST_OFFSET_MS = 198e5;
var DAY_MS = 864e5;
function slotsAround(s, now) {
	const [h, m] = s.time_of_day.split(":").map(Number);
	const istNow = new Date(now.getTime() + IST_OFFSET_MS);
	const istMidnight = Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate());
	const out = [];
	for (let d = -8; d <= 8; d++) {
		const dayStart = istMidnight + d * DAY_MS;
		if (!s.days.includes(new Date(dayStart).getUTCDay())) continue;
		out.push(/* @__PURE__ */ new Date(dayStart + ((h ?? 0) * 60 + (m ?? 0)) * 6e4 - IST_OFFSET_MS));
	}
	return out;
}
/** Next time the weekly schedule fires strictly after `now`, or null when off/no days. */
function nextScheduledRun(s, now) {
	if (!s.enabled || !s.days.length) return null;
	return slotsAround(s, now).find((d) => d.getTime() > now.getTime()) ?? null;
}
/** The slot that should run now: the latest past slot within 6 hours that has not run since. */
function dueScheduledSlot(s, now, lastRunAt) {
	if (!s.enabled || !s.days.length) return null;
	const past = slotsAround(s, now).filter((d) => d.getTime() <= now.getTime()).pop();
	if (!past || now.getTime() - past.getTime() > 216e5) return null;
	if (lastRunAt && new Date(lastRunAt).getTime() >= past.getTime()) return null;
	return past;
}
//#endregion
export { mapSapRows as a, sapAssetId as c, isSapSyncRunStale as i, selectAssetQrEndpoint as l, SAP_SYNC_STALE_MS as n, nextScheduledRun as o, dueScheduledSlot as r, retrySapBatch as s, DEFAULT_SAP_SCHEDULE as t };
