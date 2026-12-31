import { c as stringType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { I as requireAppAuth } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
import { a as validateDocumentFile, n as documentInputSchema, r as documentSignatureMatches } from "./asset-document-schema-DdjVUNIw.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset-documents.functions-CbS0DcFw.js
var uploadAssetDocument_createServerFn_handler = createServerRpc({
	id: "ee2a97d38a81d9e7b786181a68885f7c8e40abfeeb11ebdcc4040bd98f27c851",
	name: "uploadAssetDocument",
	filename: "src/lib/asset-documents.functions.ts"
}, (opts) => uploadAssetDocument.__executeServer(opts));
var uploadAssetDocument = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => {
	if (!(input instanceof FormData)) throw new Error("Invalid attachment");
	return input;
}).handler(uploadAssetDocument_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "assets", "edit");
	const input = documentInputSchema.parse({
		assetId: data.get("assetId"),
		documentType: data.get("documentType")
	});
	const file = data.get("file");
	if (!(file instanceof File)) throw new Error("Choose an attachment");
	const { ext, contentType } = validateDocumentFile(file);
	const { data: asset, error } = await context.supabase.from("assets").select("id,organization_id").eq("id", input.assetId).single();
	if (error || !asset) throw new Error("Asset not available in your workspace");
	const bytes = new Uint8Array(await file.arrayBuffer());
	if (!documentSignatureMatches(ext, bytes)) throw new Error("File contents do not match the selected document format");
	const id = crypto.randomUUID();
	const path = `${asset.organization_id}/${asset.id}/${id}`;
	const { error: uploadError } = await context.supabase.storage.from("asset-documents").upload(path, bytes, {
		contentType,
		upsert: false
	});
	if (uploadError) throw new Error("Attachment could not be uploaded. Please retry");
	const { error: saveError } = await context.supabase.from("asset_attachments").insert({
		id,
		organization_id: asset.organization_id,
		asset_id: asset.id,
		document_type: input.documentType,
		file_name: file.name,
		content_type: contentType,
		file_size: file.size,
		storage_path: path,
		created_by: context.userId
	});
	if (saveError) {
		await context.supabase.storage.from("asset-documents").remove([path]);
		throw new Error("Attachment could not be linked. Please retry");
	}
	return { id };
});
var downloadAssetDocument_createServerFn_handler = createServerRpc({
	id: "c453141c13b5413d2e3c76c08858fee0bdf2f92b51219d2962773da249e3b166",
	name: "downloadAssetDocument",
	filename: "src/lib/asset-documents.functions.ts"
}, (opts) => downloadAssetDocument.__executeServer(opts));
var downloadAssetDocument = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => objectType({ id: stringType().uuid() }).parse(input)).handler(downloadAssetDocument_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "assets", "view");
	const { data: document, error } = await context.supabase.from("asset_attachments").select("storage_path,file_name").eq("id", data.id).single();
	if (error || !document) throw new Error("Attachment not available in your workspace");
	const { data: signed, error: signError } = await context.supabase.storage.from("asset-documents").createSignedUrl(document.storage_path, 300, { download: document.file_name });
	if (signError || !signed) throw new Error("Download is temporarily unavailable. Please retry");
	return { url: signed.signedUrl };
});
//#endregion
export { downloadAssetDocument_createServerFn_handler, uploadAssetDocument_createServerFn_handler };
