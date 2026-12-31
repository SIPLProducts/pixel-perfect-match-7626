import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { I as requireAppAuth, K as updateCategorySchema, M as parentBlocker, c as categorySchema, o as categoryConflict, p as deleteCategorySchema } from "./app-auth-_TJFnUwS.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
import { i as setCategoryTemplateSchema } from "./asset-templates-Dq5OpB-D.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/category.functions-q4-45UNx.js
async function managerOrg(supabase, userId) {
	const { data, error } = await supabase.from("user_roles").select("organization_id, role").eq("user_id", userId).eq("active", true).limit(1).maybeSingle();
	if (error || !data) throw new Error("Workspace not found");
	return data.organization_id;
}
async function assertValid(supabase, organizationId, name, prefix, parentId, ignoreId) {
	const { data, error } = await supabase.from("asset_categories").select("id,name,prefix,parent_id").eq("organization_id", organizationId);
	if (error) throw new Error("Categories could not be checked. Please retry.");
	const conflict = categoryConflict(data ?? [], name, prefix, ignoreId);
	if (conflict === "name") throw new Error("A category with this name already exists");
	if (conflict === "prefix") throw new Error("This prefix is already used by another category");
	if (parentId) {
		const { count } = await supabase.from("assets").select("id", {
			count: "exact",
			head: true
		}).eq("organization_id", organizationId).eq("category_id", parentId);
		const blocker = parentBlocker(data ?? [], ignoreId, parentId, new Set(count ? [parentId] : []));
		if (blocker) throw new Error(blocker);
	}
}
function friendly(error) {
	if (error.code === "23505") return /* @__PURE__ */ new Error(error.message.includes("prefix") ? "This prefix is already used by another category" : "A category with this name already exists");
	if (error.code === "23503") return /* @__PURE__ */ new Error(error.message.includes("subcategories") ? "Move or delete its subcategories first" : "This category is used by assets and cannot be deleted");
	if (error.code === "23514") return new Error(error.message);
	return /* @__PURE__ */ new Error("Category could not be saved. Please retry.");
}
var createCategory_createServerFn_handler = createServerRpc({
	id: "1fd7a1cbb41e3c90e0ce7ecf4933cf3c8f78e3c65bcc7912be5b34a083868ca6",
	name: "createCategory",
	filename: "src/lib/category.functions.ts"
}, (opts) => createCategory.__executeServer(opts));
var createCategory = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => categorySchema.parse(input)).handler(createCategory_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "categories", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	await assertValid(context.supabase, organizationId, data.name, data.prefix, data.parentId);
	const { data: row, error } = await context.supabase.from("asset_categories").insert({
		organization_id: organizationId,
		name: data.name,
		prefix: data.prefix,
		description: data.description || null,
		parent_id: data.parentId
	}).select("id,name").single();
	if (error || !row) throw friendly(error ?? { message: "" });
	return row;
});
var updateCategory_createServerFn_handler = createServerRpc({
	id: "c1513fd340e368df1cd6fa34140686b2261483797a4a1d351f274c844ffc6df1",
	name: "updateCategory",
	filename: "src/lib/category.functions.ts"
}, (opts) => updateCategory.__executeServer(opts));
var updateCategory = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateCategorySchema.parse(input)).handler(updateCategory_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "categories", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	await assertValid(context.supabase, organizationId, data.name, data.prefix, data.parentId, data.categoryId);
	const { data: row, error } = await context.supabase.from("asset_categories").update({
		name: data.name,
		prefix: data.prefix,
		description: data.description || null,
		parent_id: data.parentId
	}).eq("id", data.categoryId).eq("organization_id", organizationId).select("id,name").maybeSingle();
	if (error) throw friendly(error);
	if (!row) throw new Error("Category not found in this workspace");
	return row;
});
var deleteCategory_createServerFn_handler = createServerRpc({
	id: "f00b1b3697d9da4487b6bfbb64feeb6c5c6e02d6d09275a2d82bfe090fad4cc4",
	name: "deleteCategory",
	filename: "src/lib/category.functions.ts"
}, (opts) => deleteCategory.__executeServer(opts));
var deleteCategory = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => deleteCategorySchema.parse(input)).handler(deleteCategory_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "categories", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	const { count, error: countError } = await context.supabase.from("assets").select("id", {
		count: "exact",
		head: true
	}).eq("organization_id", organizationId).eq("category_id", data.categoryId);
	if (countError) throw new Error("Category usage could not be checked. Please retry.");
	if ((count ?? 0) > 0) throw new Error(`This category is used by ${count} asset${count === 1 ? "" : "s"} and cannot be deleted`);
	const { data: rows, error } = await context.supabase.from("asset_categories").delete().eq("id", data.categoryId).eq("organization_id", organizationId).select("id");
	if (error) throw friendly(error);
	if (!rows?.length) throw new Error("Category not found in this workspace");
	return { id: data.categoryId };
});
var setCategoryTemplate_createServerFn_handler = createServerRpc({
	id: "bd3c810c64a7c79079723fbda524376c57ced68e541bc8e40db90cba1c7f2685",
	name: "setCategoryTemplate",
	filename: "src/lib/category.functions.ts"
}, (opts) => setCategoryTemplate.__executeServer(opts));
var setCategoryTemplate = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => setCategoryTemplateSchema.parse(input)).handler(setCategoryTemplate_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "templates", "edit");
	const organizationId = await managerOrg(context.supabase, context.userId);
	const { data: cat } = await context.supabase.from("asset_categories").select("id").eq("id", data.categoryId).eq("organization_id", organizationId).maybeSingle();
	if (!cat) throw new Error("Category not found in this workspace");
	const table = context.supabase.from("category_templates");
	const { error } = data.templateKey ? await table.upsert({
		category_id: data.categoryId,
		organization_id: organizationId,
		template_key: data.templateKey,
		updated_by: context.userId,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}) : await table.delete().eq("category_id", data.categoryId).eq("organization_id", organizationId);
	if (error) throw new Error("Excel template setting could not be saved. Please retry.");
	return {
		categoryId: data.categoryId,
		templateKey: data.templateKey
	};
});
//#endregion
export { createCategory_createServerFn_handler, deleteCategory_createServerFn_handler, setCategoryTemplate_createServerFn_handler, updateCategory_createServerFn_handler };
