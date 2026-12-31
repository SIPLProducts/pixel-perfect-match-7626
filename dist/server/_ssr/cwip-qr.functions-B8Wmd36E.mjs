import { a as numberType, c as stringType, o as objectType, t as arrayType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { I as requireAppAuth } from "./app-auth-_TJFnUwS.mjs";
import { r as qrPrintSchema } from "./qr-print-tracking-XoTEeeHr.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip-qr.functions-B8Wmd36E.js
var ids = arrayType(stringType().uuid()).min(1).max(500).refine((v) => new Set(v).size === v.length, "Duplicate CWIP records");
var getCwipLabels_createServerFn_handler = createServerRpc({
	id: "8cc09ee8445ea3b086ed631f61c78ab00d3cc5d5ebe4dff0fa0f17f611f82734",
	name: "getCwipLabels",
	filename: "src/lib/cwip-qr.functions.ts"
}, (opts) => getCwipLabels.__executeServer(opts));
var getCwipLabels = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ assetIds: ids }).parse(d)).handler(getCwipLabels_createServerFn_handler, async ({ context, data }) => {
	const { loadCwipLabels } = await import("./cwip-qr.server-VRv2Wl2C.mjs");
	return loadCwipLabels(context.supabase, context.userId, data.assetIds);
});
var recordCwipQrPrints_createServerFn_handler = createServerRpc({
	id: "26451dc6bf21d182ec716ae9fb67485eaeea51d6dbb083222be78d2c0a43706a",
	name: "recordCwipQrPrints",
	filename: "src/lib/cwip-qr.functions.ts"
}, (opts) => recordCwipQrPrints.__executeServer(opts));
var recordCwipQrPrints = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => qrPrintSchema.parse(d)).handler(recordCwipQrPrints_createServerFn_handler, async ({ context, data }) => {
	const { requireScreenAccess } = await import("./screen-access.server-CCG4vaQU.mjs");
	await requireScreenAccess(context.supabase, context.userId, "qr", "edit");
	const r = await context.supabase.rpc("record_cwip_qr_prints", {
		_operation_id: data.operationId,
		_asset_ids: data.assetIds,
		_action: data.action
	});
	if (r.error) throw new Error("CWIP label history could not be saved. Check your CWIP and QR access.");
	return r.data;
});
var getCwipQrHistory_createServerFn_handler = createServerRpc({
	id: "3c1a376853c466498ef3b3d5dde2225af519b4513c5389d285d23ee5683d64c0",
	name: "getCwipQrHistory",
	filename: "src/lib/cwip-qr.functions.ts"
}, (opts) => getCwipQrHistory.__executeServer(opts));
var getCwipQrHistory = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	assetId: stringType().uuid(),
	page: numberType().int().min(0).default(0)
}).parse(d)).handler(getCwipQrHistory_createServerFn_handler, async ({ context, data }) => {
	const { loadCwipQrHistory } = await import("./cwip-qr.server-VRv2Wl2C.mjs");
	return loadCwipQrHistory(context.supabase, context.userId, data.assetId, data.page);
});
var getCwipScan_createServerFn_handler = createServerRpc({
	id: "aeced8dae2d8ab0295f7ac7a00d06a4d1744aae696e3fd1d6a8e7f80eed1b661",
	name: "getCwipScan",
	filename: "src/lib/cwip-qr.functions.ts"
}, (opts) => getCwipScan.__executeServer(opts));
var getCwipScan = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ token: stringType().uuid() }).parse(d)).handler(getCwipScan_createServerFn_handler, async ({ context, data }) => {
	const { loadCwipScan } = await import("./cwip-qr.server-VRv2Wl2C.mjs");
	return loadCwipScan(context.supabase, context.userId, data.token);
});
//#endregion
export { getCwipLabels_createServerFn_handler, getCwipQrHistory_createServerFn_handler, getCwipScan_createServerFn_handler, recordCwipQrPrints_createServerFn_handler };
