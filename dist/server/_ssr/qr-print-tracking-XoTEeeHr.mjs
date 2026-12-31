import { c as stringType, o as objectType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/qr-print-tracking-XoTEeeHr.js
var qrPrintSchema = objectType({
	operationId: stringType().uuid(),
	assetIds: arrayType(stringType().uuid()).min(1).max(500).refine((ids) => new Set(ids).size === ids.length, "Duplicate assets"),
	action: enumType([
		"print",
		"pdf",
		"png"
	])
});
function qrPrintCounts(rows) {
	const counts = /* @__PURE__ */ new Map();
	for (const row of rows) counts.set(row.asset_id, (counts.get(row.asset_id) ?? 0) + 1);
	return counts;
}
async function deliverTrackedLabels(deliver, record) {
	await deliver();
	try {
		await record();
	} catch {
		await record();
	}
}
//#endregion
export { qrPrintCounts as n, qrPrintSchema as r, deliverTrackedLabels as t };
