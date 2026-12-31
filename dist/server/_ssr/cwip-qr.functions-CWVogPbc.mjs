import { a as numberType, c as stringType, o as objectType, t as arrayType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { t as createSsrRpc } from "./createSsrRpc-dIqBzviY.mjs";
import { I as requireAppAuth } from "./app-auth-_TJFnUwS.mjs";
import { r as qrPrintSchema } from "./qr-print-tracking-XoTEeeHr.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip-qr.functions-CWVogPbc.js
var ids = arrayType(stringType().uuid()).min(1).max(500).refine((v) => new Set(v).size === v.length, "Duplicate CWIP records");
var getCwipLabels = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ assetIds: ids }).parse(d)).handler(createSsrRpc("8cc09ee8445ea3b086ed631f61c78ab00d3cc5d5ebe4dff0fa0f17f611f82734"));
var recordCwipQrPrints = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => qrPrintSchema.parse(d)).handler(createSsrRpc("26451dc6bf21d182ec716ae9fb67485eaeea51d6dbb083222be78d2c0a43706a"));
var getCwipQrHistory = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	assetId: stringType().uuid(),
	page: numberType().int().min(0).default(0)
}).parse(d)).handler(createSsrRpc("3c1a376853c466498ef3b3d5dde2225af519b4513c5389d285d23ee5683d64c0"));
var getCwipScan = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ token: stringType().uuid() }).parse(d)).handler(createSsrRpc("aeced8dae2d8ab0295f7ac7a00d06a4d1744aae696e3fd1d6a8e7f80eed1b661"));
//#endregion
export { recordCwipQrPrints as i, getCwipQrHistory as n, getCwipScan as r, getCwipLabels as t };
