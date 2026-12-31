import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
import { t as cwipLabel } from "./cwip-labels-DqWWH-kQ.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip-qr.server-VRv2Wl2C.js
async function loadCwipLabels(client, userId, ids) {
	const m = await requireScreenAccess(client, userId, "cwip", "view");
	await requireScreenAccess(client, userId, "qr", "edit");
	const rows = [];
	for (let offset = 0; offset < ids.length; offset += 50) {
		const r = await client.from("cwip_assets").select("*").eq("organization_id", m.organization_id).in("id", ids.slice(offset, offset + 50));
		if (r.error) throw new Error("CWIP labels could not be prepared");
		rows.push(...r.data);
	}
	if (rows.length !== ids.length) throw new Error("Some selected CWIP records are no longer accessible. Select them again.");
	const byId = new Map(rows.map((r) => [r.id, r]));
	return ids.map((id) => cwipLabel(byId.get(id)));
}
async function loadCwipQrHistory(client, userId, assetId, page) {
	const m = await requireScreenAccess(client, userId, "cwip", "view");
	const asset = await client.from("cwip_assets").select("id").eq("id", assetId).eq("organization_id", m.organization_id).maybeSingle();
	if (asset.error || !asset.data) throw new Error("CWIP record unavailable");
	const r = await client.from("cwip_qr_prints").select("id,action,created_by,created_at", { count: "exact" }).eq("asset_id", assetId).eq("organization_id", m.organization_id).order("created_at", { ascending: false }).order("id").range(page * 25, page * 25 + 24);
	if (r.error) throw new Error("CWIP QR history could not be loaded");
	const userIds = [...new Set(r.data.map((p) => p.created_by))];
	const names = /* @__PURE__ */ new Map();
	if (userIds.length) {
		const profiles = await client.from("profiles").select("id,full_name").eq("organization_id", m.organization_id).in("id", userIds);
		if (profiles.error) throw new Error("CWIP QR history names could not be loaded");
		for (const p of profiles.data) names.set(p.id, p.full_name);
	}
	return {
		total: r.count ?? 0,
		entries: r.data.map((p) => ({
			...p,
			created_by_name: names.get(p.created_by) || p.created_by
		}))
	};
}
async function loadCwipScan(client, userId, token) {
	const m = await requireScreenAccess(client, userId, "cwip", "view");
	const r = await client.from("cwip_assets").select("*").eq("organization_id", m.organization_id).eq("qr_token", token).maybeSingle();
	if (r.error || !r.data) throw new Error("CWIP label is invalid or outside your access");
	return r.data;
}
//#endregion
export { loadCwipLabels, loadCwipQrHistory, loadCwipScan };
