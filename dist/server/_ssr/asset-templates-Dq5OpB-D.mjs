import { c as stringType, o as objectType, r as enumType } from "../_libs/zod.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset-templates-Dq5OpB-D.js
var assetTemplates = [{
	key: "it_computer",
	label: "IT / Computer equipment format",
	filename: "IT-Computer-Equipment-Template.xlsx",
	url: {
		version: 1,
		asset_id: "9998209d-7dbf-4949-a99c-ca0bd22fbd83",
		project_id: "7dc2fda9-8481-4a39-8a5b-00318a1132c0",
		url: "/__l5e/assets-v1/9998209d-7dbf-4949-a99c-ca0bd22fbd83/IT-Computer-Equipment-Template.xlsx",
		r2_key: "a/v1/7dc2fda9-8481-4a39-8a5b-00318a1132c0/9998209d-7dbf-4949-a99c-ca0bd22fbd83/IT-Computer-Equipment-Template.xlsx",
		original_filename: "IT-Computer-Equipment-Template.xlsx",
		size: 5316,
		content_type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
		created_at: "2026-10-16T14:53:14Z"
	}.url
}, {
	key: "plant_machinery",
	label: "Plant & Machinery format",
	filename: "Plant-and-Machinery-Template.xlsx",
	url: {
		version: 1,
		asset_id: "e925e6a0-189d-41c0-8e1b-b394222ed58f",
		project_id: "7dc2fda9-8481-4a39-8a5b-00318a1132c0",
		url: "/__l5e/assets-v1/e925e6a0-189d-41c0-8e1b-b394222ed58f/Plant-and-Machinery-Template.xlsx",
		r2_key: "a/v1/7dc2fda9-8481-4a39-8a5b-00318a1132c0/e925e6a0-189d-41c0-8e1b-b394222ed58f/Plant-and-Machinery-Template.xlsx",
		original_filename: "Plant-and-Machinery-Template.xlsx",
		size: 10358,
		content_type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
		created_at: "2026-10-16T14:53:15Z"
	}.url
}];
var templateKeySchema = enumType(["it_computer", "plant_machinery"]);
var setCategoryTemplateSchema = objectType({
	categoryId: stringType().uuid(),
	templateKey: templateKeySchema.nullable()
});
function templateByKey(key) {
	return assetTemplates.find((t) => t.key === key) ?? null;
}
/** Own link first, then the parent category's link; null when nothing is configured. */
function resolveTemplate(categoryId, categories, links) {
	const own = links.find((l) => l.category_id === categoryId);
	if (own) return templateByKey(own.template_key);
	const parentId = categories.find((c) => c.id === categoryId)?.parent_id;
	const parent = parentId ? links.find((l) => l.category_id === parentId) : void 0;
	return parent ? templateByKey(parent.template_key) : null;
}
async function downloadTemplateFile(template) {
	const res = await fetch(template.url);
	if (!res.ok) throw new Error("Template download failed");
	const blob = await res.blob();
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = template.filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
//#endregion
export { setCategoryTemplateSchema as i, downloadTemplateFile as n, resolveTemplate as r, assetTemplates as t };
