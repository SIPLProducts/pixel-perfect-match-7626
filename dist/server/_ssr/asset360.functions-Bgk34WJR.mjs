import { a as numberType, c as stringType, o as objectType, r as enumType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { t as createSsrRpc } from "./createSsrRpc-CxvqnHaw.mjs";
import { G as transferSchema, I as requireAppAuth, m as editTransferSchema } from "./app-auth-_TJFnUwS.mjs";
import { c as updateAssetSchema, n as assetSchema, o as importAssetsSchema } from "./asset-import-D7gWNmRA.mjs";
import { r as qrPrintSchema } from "./qr-print-tracking-XoTEeeHr.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset360.functions-Bgk34WJR.js
var bootstrapWorkspace = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => objectType({ fullName: stringType().trim().min(2).max(100) }).parse(input)).handler(createSsrRpc("dedc8087c9bea6d5812719bf10f1eeafb60e494040222bfdfedfc480e9ac1a7b"));
var getWorkspaceAssetPage = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((input) => objectType({
	offset: numberType().int().min(0),
	limit: numberType().int().min(1).max(1e3)
}).parse(input)).handler(createSsrRpc("4f2883b1b5875a9eb7488845228030e646d409eb6b5d369f3835b0d9cd872d61"));
var getWorkspaceAssetSapDetails = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((input) => objectType({ assetId: stringType().uuid() }).parse(input)).handler(createSsrRpc("adffe9c16c6d1a79653663c9da05709c1432b21b652e715f2df6b4e235729e61"));
var getWorkspaceData = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(createSsrRpc("6357d213c74b2ba1c822200b79ed0c23f2bcf284973bd282571b4f2b66315684"));
createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(createSsrRpc("25daa77851609f08990fc7db9b832e44a588c61358ca78aa70e081d80394491e"));
var recordQrPrints = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => qrPrintSchema.parse(input)).handler(createSsrRpc("8528308b08500c8d9d58390564f0df41d88fc0bc170df3ad23ae98fe2979f2b2"));
var createAsset = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => assetSchema.parse(input)).handler(createSsrRpc("0811083433814af4ec17d93dd32ca5b9eda6eea899d1dace0248fc3e530aa9ef"));
var importAssets = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => importAssetsSchema.parse(input)).handler(createSsrRpc("137e22f2d28ea5b86c23e34ec9edf80b48ad573af25381bf3dfa6610db171bd1"));
var updateAsset = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateAssetSchema.parse(input)).handler(createSsrRpc("1d8cf63b8bddce7cc6a6eb00ef7463fb57acb55f190239dbad46464e78045be2"));
var createTransfer = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => transferSchema.parse(input)).handler(createSsrRpc("2e6ec56850c55736b09d5aa7f897f4c14cca0d8aa0d008e97ac6de8d4702f5c0"));
var updateTransfer = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => editTransferSchema.parse(input)).handler(createSsrRpc("91b21a995df6b94685a5b44de9a96b5f5fd21457e81607dd287633d3714c40d4"));
var processTransfer = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => objectType({
	transferId: stringType().uuid(),
	action: enumType([
		"approve",
		"reject",
		"complete"
	])
}).parse(input)).handler(createSsrRpc("fd44e79aefc4432826f21789972d66c1d4f60708020a0391b016c133588d00dd"));
var getPublicAsset = createServerFn({ method: "GET" }).inputValidator((input) => objectType({ token: stringType().uuid() }).parse(input)).handler(createSsrRpc("e043c9ece28795aad917437103ebbd524c2a8e631084aa3861f70b44c8dc6c72"));
//#endregion
export { getWorkspaceAssetPage as a, importAssets as c, updateAsset as d, updateTransfer as f, getPublicAsset as i, processTransfer as l, createAsset as n, getWorkspaceAssetSapDetails as o, createTransfer as r, getWorkspaceData as s, bootstrapWorkspace as t, recordQrPrints as u };
