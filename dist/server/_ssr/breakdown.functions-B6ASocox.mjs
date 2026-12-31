import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { n as imageExtension, t as breakdownSchema } from "./breakdown-schema-Cb0Xqi4c.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/breakdown.functions-B6ASocox.js
var submitBreakdown_createServerFn_handler = createServerRpc({
	id: "73c44c1f35269a06154f451198e59b32fff445aa0a2d2dd9d1bd06d71483bbc5",
	name: "submitBreakdown",
	filename: "src/lib/breakdown.functions.ts"
}, (opts) => submitBreakdown.__executeServer(opts));
var submitBreakdown = createServerFn({ method: "POST" }).inputValidator((input) => {
	if (!(input instanceof FormData)) throw new Error("Invalid report");
	return input;
}).handler(submitBreakdown_createServerFn_handler, async ({ data }) => {
	const report = breakdownSchema.parse({
		token: data.get("token"),
		title: data.get("title"),
		details: data.get("details")
	});
	const photo = data.get("photo");
	if (!(photo instanceof File) || photo.size === 0) throw new Error("Add a photo of the breakdown");
	let bytes = null;
	let ext = null;
	if (photo instanceof File && photo.size > 0) {
		if (photo.size > 5242880) throw new Error("Choose a photo smaller than 5 MB");
		bytes = new Uint8Array(await photo.arrayBuffer());
		ext = imageExtension(bytes);
		if (!ext) throw new Error("Choose a JPEG, PNG or WebP photo");
	}
	const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
	const { data: qr, error } = await supabaseAdmin.from("asset_qr_codes").select("asset_id,organization_id").eq("token", report.token).eq("active", true).maybeSingle();
	if (error || !qr) throw new Error("This asset label is unavailable");
	const { count, error: countError } = await supabaseAdmin.from("maintenance_requests").select("id", {
		count: "exact",
		head: true
	}).eq("asset_id", qr.asset_id).eq("source", "qr").gte("created_at", (/* @__PURE__ */ new Date(Date.now() - 36e5)).toISOString());
	if (countError) throw new Error("Reporting is temporarily unavailable");
	if ((count ?? 0) >= 10) throw new Error("Too many reports for this asset. Please try later");
	if (!bytes || !ext) throw new Error("Add a valid breakdown photo");
	const photoPath = `${qr.organization_id}/${qr.asset_id}/${crypto.randomUUID()}.${ext}`;
	if (photoPath && bytes && ext) {
		const { error: uploadError } = await supabaseAdmin.storage.from("breakdown-photos").upload(photoPath, bytes, {
			contentType: ext === "jpg" ? "image/jpeg" : `image/${ext}`,
			upsert: false
		});
		if (uploadError) throw new Error("Photo could not be saved. Please retry");
	}
	const { data: requestId, error: saveError } = await supabaseAdmin.rpc("submit_qr_breakdown", {
		_token: report.token,
		_title: report.title,
		_remarks: report.details,
		_photo_path: photoPath
	});
	if (saveError || !requestId) {
		if (photoPath) await supabaseAdmin.storage.from("breakdown-photos").remove([photoPath]);
		throw new Error("Report was not saved. Please retry shortly");
	}
	return { requestId };
});
//#endregion
export { submitBreakdown_createServerFn_handler };
