import { a as numberType, o as objectType, r as enumType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { I as requireAppAuth } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { a as cwipFiltersSchema } from "./cwip-Bx9PpRtj.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip.functions-Duh150Is.js
var readCwip_createServerFn_handler = createServerRpc({
	id: "7a55b97fe42b54a8ce41aceac8c9662c68adc5e595a5b48920d3b7ea9c36d202",
	name: "readCwip",
	filename: "src/lib/cwip.functions.ts"
}, (opts) => readCwip.__executeServer(opts));
var readCwip = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	filters: cwipFiltersSchema,
	mode: enumType([
		"summary",
		"page",
		"options"
	]),
	offset: numberType().int().min(0).default(0),
	limit: numberType().int().min(1).max(1e3).default(100)
}).parse(d)).handler(readCwip_createServerFn_handler, async ({ context, data }) => {
	const { requireCwipView } = await import("./cwip.server-CaP4gyVS.mjs");
	await requireCwipView(context.supabase, context.userId);
	const r = data.mode === "page" ? await context.supabase.rpc("cwip_qr_page_data", {
		_filters: data.filters,
		_offset: data.offset,
		_limit: data.limit
	}) : await context.supabase.rpc("cwip_read_data", {
		_filters: data.filters,
		_mode: data.mode,
		_offset: data.offset,
		_limit: data.limit
	});
	if (r.error) throw new Error("CWIP records could not be loaded");
	return r.data;
});
var configureCwipApi_createServerFn_handler = createServerRpc({
	id: "d78fbeeb1101e0250fefd4210fe516e32e3df38358b2271d45e2f4a206ed6780",
	name: "configureCwipApi",
	filename: "src/lib/cwip.functions.ts"
}, (opts) => configureCwipApi.__executeServer(opts));
var configureCwipApi = createServerFn({ method: "POST" }).middleware([requireAppAuth]).handler(configureCwipApi_createServerFn_handler, async ({ context }) => {
	const { configureCwip } = await import("./cwip.server-CaP4gyVS.mjs");
	return configureCwip(context.supabase, context.userId);
});
var syncCwip_createServerFn_handler = createServerRpc({
	id: "d4158c64f32e6db688374b0711e27617211ae7bfc6322cb0beca537d46ff47bd",
	name: "syncCwip",
	filename: "src/lib/cwip.functions.ts"
}, (opts) => syncCwip.__executeServer(opts));
var syncCwip = createServerFn({ method: "POST" }).middleware([requireAppAuth]).handler(syncCwip_createServerFn_handler, async ({ context }) => {
	const { runCwipSync } = await import("./cwip.server-CaP4gyVS.mjs");
	return runCwipSync(context.supabase, context.userId);
});
//#endregion
export { configureCwipApi_createServerFn_handler, readCwip_createServerFn_handler, syncCwip_createServerFn_handler };
