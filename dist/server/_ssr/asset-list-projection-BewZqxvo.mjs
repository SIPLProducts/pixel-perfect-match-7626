import { t as assetRegisterColumns } from "./asset-register-columns-C_iKGloo.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset-list-projection-BewZqxvo.js
var assetListSapKeys = [.../* @__PURE__ */ new Set([
	...assetRegisterColumns.map((column) => column.sapKey),
	"ZASSET_TYPE",
	"ZASSET_CAT",
	"ZASSET_STAT",
	"ASSTYP_DESC"
])];
var assetSapSelect = assetListSapKeys.map((key) => `sap_${key}:sap_fields->${key}`).join(",");
/** Keep the consumer shape unchanged while projecting only the register keys in the DB read. */
function restoreListSapFields(row) {
	const fields = {};
	const result = { ...row };
	for (const key of assetListSapKeys) {
		const value = result[`sap_${key}`];
		if (value !== void 0 && value !== null) fields[key] = value;
		delete result[`sap_${key}`];
	}
	return {
		...result,
		sap_fields: fields
	};
}
//#endregion
export { restoreListSapFields as n, assetSapSelect as t };
