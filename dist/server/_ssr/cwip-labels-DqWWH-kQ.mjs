import { r as cwipAssetId } from "./cwip-Bx9PpRtj.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip-labels-DqWWH-kQ.js
function cwipLabel(row) {
	const plant = String(row.sap_fields["WERKS"] ?? "").trim();
	const name = String(row.sap_fields["PLT_NAME"] ?? "").trim();
	return Object.assign({
		id: row.id,
		asset_id: cwipAssetId(row),
		name: row.description,
		plant: plant && name ? `${plant} - ${name}` : plant || name || null,
		company_code: row.company_code,
		serial_number: String(row.sap_fields["SERNR"] ?? "") || null,
		capitalization_date: row.capitalized_on,
		asset_qr_codes: row.qr_token ? { token: row.qr_token } : null,
		qr_kind: "cwip"
	}, { sap_fields: row.sap_fields });
}
function selectCwipPage(selected, pageIds, checked) {
	return checked ? [.../* @__PURE__ */ new Set([...selected, ...pageIds])] : selected.filter((id) => !pageIds.includes(id));
}
//#endregion
export { selectCwipPage as n, cwipLabel as t };
