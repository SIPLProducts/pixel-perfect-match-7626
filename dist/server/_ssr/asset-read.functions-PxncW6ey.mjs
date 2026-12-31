import { a as numberType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { I as requireAppAuth } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { r as assetReadFiltersSchema } from "./asset-read-DGA1CdJH.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset-read.functions-PxncW6ey.js
var readAssetSummary_createServerFn_handler = createServerRpc({
	id: "74830a6452a326e9b2c000f96307ad2f106bc07f7d0a29de81ff32cacb84c53c",
	name: "readAssetSummary",
	filename: "src/lib/asset-read.functions.ts"
}, (opts) => readAssetSummary.__executeServer(opts));
var readAssetSummary = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((input) => assetReadFiltersSchema.parse(input)).handler(readAssetSummary_createServerFn_handler, async ({ context, data }) => {
	const result = await context.supabase.rpc("asset_read_data", {
		_filters: data,
		_mode: "summary"
	});
	if (result.error) throw new Error("Dashboard figures could not be loaded");
	return result.data;
});
var readAssetOptions_createServerFn_handler = createServerRpc({
	id: "cb88c6b69633deffced2c709b0a0782d80a2d2c4fc24adf0cea589a160f492e6",
	name: "readAssetOptions",
	filename: "src/lib/asset-read.functions.ts"
}, (opts) => readAssetOptions.__executeServer(opts));
var readAssetOptions = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(readAssetOptions_createServerFn_handler, async ({ context }) => {
	const result = await context.supabase.rpc("asset_read_data", { _mode: "options" });
	if (result.error) throw new Error("Asset filter choices could not be loaded");
	return result.data;
});
var readAssetPage_createServerFn_handler = createServerRpc({
	id: "ee344547419d73ad36e385af79d58cc943195911752be257b4c27cac10405f16",
	name: "readAssetPage",
	filename: "src/lib/asset-read.functions.ts"
}, (opts) => readAssetPage.__executeServer(opts));
var readAssetPage = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((input) => objectType({
	filters: assetReadFiltersSchema,
	offset: numberType().int().min(0),
	limit: numberType().int().min(1).max(1e3)
}).parse(input)).handler(readAssetPage_createServerFn_handler, async ({ context, data }) => {
	const { loadAssetReadPage } = await import("./asset-read.server-ChgGsTyy.mjs");
	return loadAssetReadPage(context.supabase, context.userId, data);
});
//#endregion
export { readAssetOptions_createServerFn_handler, readAssetPage_createServerFn_handler, readAssetSummary_createServerFn_handler };
