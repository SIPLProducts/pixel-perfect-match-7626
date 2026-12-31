import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { a as numberType, c as stringType, o as objectType, r as enumType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { G as transferSchema, I as requireAppAuth, N as parentCategoryName, m as editTransferSchema, t as accessFor } from "./app-auth-_TJFnUwS.mjs";
import { c as updateAssetSchema, n as assetSchema, o as importAssetsSchema, r as assetValues } from "./asset-import-D7gWNmRA.mjs";
import { n as qrPrintCounts, r as qrPrintSchema } from "./qr-print-tracking-XoTEeeHr.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { requireScreenAccess } from "./screen-access.server-CCG4vaQU.mjs";
import { n as restoreListSapFields, t as assetSapSelect } from "./asset-list-projection-BewZqxvo.mjs";
import { n as readUserScope, t as assetScopeFilters } from "./user-scope-piAXY9L2.mjs";
import { t as readAllRows } from "./read-all-rows-DY8vy9Gm.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset360.functions-DAjbEhvp.js
function qrPrintHistory(records, profiles) {
	const names = new Map(profiles.map((profile) => [profile.id, profile.full_name]));
	return records.map((record) => ({
		...record,
		user_name: names.get(record.created_by)?.trim() || null
	})).sort((a, b) => b.created_at.localeCompare(a.created_at) || a.id.localeCompare(b.id));
}
async function getMemberships(supabase, userId) {
	const { data, error } = await supabase.from("user_roles").select("organization_id, role, active, custom_role_id").eq("user_id", userId);
	if (error) throw new Error(error.message);
	return data ?? [];
}
async function getMembership(supabase, userId) {
	return (await getMemberships(supabase, userId)).find((m) => m.active) ?? null;
}
async function scopeFilters(supabase, userId, role) {
	const { data } = await supabase.from("profiles").select("preferences").eq("id", userId).maybeSingle();
	const prefs = data?.preferences ?? {};
	const details = prefs["user_details"] && typeof prefs["user_details"] === "object" ? prefs["user_details"] : {};
	return assetScopeFilters(readUserScope(details), role);
}
var bootstrapWorkspace_createServerFn_handler = createServerRpc({
	id: "dedc8087c9bea6d5812719bf10f1eeafb60e494040222bfdfedfc480e9ac1a7b",
	name: "bootstrapWorkspace",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => bootstrapWorkspace.__executeServer(opts));
var bootstrapWorkspace = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => objectType({ fullName: stringType().trim().min(2).max(100) }).parse(input)).handler(bootstrapWorkspace_createServerFn_handler, async ({ data, context }) => {
	const memberships = await getMemberships(context.supabase, context.userId);
	const existing = memberships.find((m) => m.active) ?? memberships[0];
	if (existing) {
		if (!existing.active) throw new Error("Your access has been deactivated");
		return { organizationId: existing.organization_id };
	}
	const { supabaseAdmin } = await import("./client.server-BlnvGJA3.mjs").then((n) => n.t).then((n) => n.t);
	const organizationId = crypto.randomUUID();
	const slug = `demo-${context.userId.slice(0, 8)}-${Date.now().toString(36)}`;
	const { error: orgError } = await supabaseAdmin.from("organizations").insert({
		id: organizationId,
		name: "Sharvi Infotech Demo",
		slug,
		mode: "standalone"
	});
	if (orgError) throw new Error(orgError.message);
	const { error: roleError } = await supabaseAdmin.from("user_roles").insert({
		user_id: context.userId,
		organization_id: organizationId,
		role: "super_admin"
	});
	if (roleError) throw new Error(roleError.message);
	const { error: profileError } = await supabaseAdmin.from("profiles").upsert({
		id: context.userId,
		organization_id: organizationId,
		full_name: data.fullName,
		job_title: "Operations Manager"
	});
	if (profileError) throw new Error(profileError.message);
	const { data: categories, error: categoryError } = await supabaseAdmin.from("asset_categories").insert([
		["Laptops", "LAP"],
		["Desktops", "DTP"],
		["Air Conditioners", "AC"],
		["Chairs", "CHR"],
		["Tables", "TBL"],
		["Printers", "PRN"],
		["Mobiles", "MOB"],
		["Vehicles", "VEH"],
		["Networking Equipment", "NET"]
	].map(([name, prefix]) => ({
		organization_id: organizationId,
		name,
		prefix
	}))).select("id,name,prefix");
	if (categoryError || !categories) throw new Error(categoryError?.message ?? "Could not create categories");
	const locationRows = [
		{
			organization_id: organizationId,
			code: "HYD",
			name: "Hyderabad Campus",
			type: "plant"
		},
		{
			organization_id: organizationId,
			code: "GNT",
			name: "Guntur Office",
			type: "plant"
		},
		{
			organization_id: organizationId,
			code: "HYD-A",
			name: "Building A",
			type: "building"
		}
	];
	const { data: locations, error: locationError } = await supabaseAdmin.from("locations").insert(locationRows).select("id,name");
	if (locationError || !locations) throw new Error(locationError?.message ?? "Could not create locations");
	const departmentRows = [
		"Finance",
		"Information Technology",
		"Facilities",
		"Operations",
		"Human Resources"
	].map((name, index) => ({
		organization_id: organizationId,
		code: `D${String(index + 1).padStart(2, "0")}`,
		name,
		location_id: locations[index % locations.length]?.id ?? null
	}));
	const { data: departments, error: departmentError } = await supabaseAdmin.from("departments").insert(departmentRows).select("id,name");
	if (departmentError || !departments) throw new Error(departmentError?.message ?? "Could not create departments");
	const { data: employees, error: employeeError } = await supabaseAdmin.from("employees").insert([
		"Aarav Mehta",
		"Meera Rao",
		"Devraj Sen",
		"Priya Nair",
		"Kiran Patel",
		"Ananya Iyer",
		"Ravi Kumar",
		"Sana Khan",
		"Arjun Das",
		"Neha Gupta",
		"Vikram Singh",
		"Ishita Shah"
	].map((full_name, index) => ({
		organization_id: organizationId,
		employee_code: `EMP-${String(index + 1).padStart(4, "0")}`,
		full_name,
		email: `${full_name.toLowerCase().replaceAll(" ", ".")}@sharvi.demo`,
		designation: index % 3 === 0 ? "Manager" : "Specialist",
		department_id: departments[index % departments.length]?.id ?? null,
		location_id: locations[index % locations.length]?.id ?? null
	}))).select("id");
	if (employeeError || !employees) throw new Error(employeeError?.message ?? "Could not create employees");
	const statuses = [
		"active",
		"assigned",
		"under_maintenance",
		"active",
		"active",
		"missing",
		"in_stock"
	];
	const conditions = [
		"new",
		"good",
		"good",
		"average",
		"good"
	];
	const assets = Array.from({ length: 54 }, (_, index) => {
		const category = categories[index % categories.length];
		return {
			organization_id: organizationId,
			category_id: category?.id ?? null,
			location_id: locations[index % locations.length]?.id ?? null,
			department_id: departments[index % departments.length]?.id ?? null,
			assigned_employee_id: index % 3 === 0 ? employees[index % employees.length]?.id ?? null : null,
			asset_id: `${category?.prefix}-${String(index + 1).padStart(6, "0")}`,
			name: `${category?.name ?? "Asset"} ${String(index + 1).padStart(2, "0")}`,
			manufacturer: [
				"Dell",
				"HP",
				"Daikin",
				"Godrej",
				"Cisco"
			][index % 5] ?? "Sharvi",
			model: `M-${2020 + index % 7}-${index + 11}`,
			serial_number: `SN-${organizationId.slice(0, 4).toUpperCase()}-${String(1e4 + index)}`,
			purchase_value: 18e3 + index * 3750,
			current_value: 12e3 + index * 2500,
			status: statuses[index % statuses.length] ?? "active",
			condition: conditions[index % conditions.length] ?? "good",
			company: "Sharvi Infotech",
			company_code: "SIPL",
			plant: locations[index % locations.length]?.name ?? "Main Plant",
			criticality: index % 8 === 0 ? "high" : "medium",
			capitalization_date: (/* @__PURE__ */ new Date(Date.now() - (90 + index * 47) * 864e5)).toISOString().slice(0, 10),
			warranty_end: new Date(Date.now() + (index - 20) * 864e5 * 10).toISOString().slice(0, 10),
			created_by: context.userId
		};
	});
	const { data: createdAssets, error: assetError } = await supabaseAdmin.from("assets").insert(assets).select("id,organization_id");
	if (assetError || !createdAssets) throw new Error(assetError?.message ?? "Could not create demo assets");
	const { error: qrError } = await supabaseAdmin.from("asset_qr_codes").insert(createdAssets.map((asset) => ({
		organization_id: asset.organization_id,
		asset_id: asset.id,
		generated_by: context.userId
	})));
	if (qrError) throw new Error(qrError.message);
	return { organizationId };
});
function assetRowsQuery(supabase, organizationId) {
	return supabase.from("assets").select("id,asset_id,source,name,asset_type,category_id,remarks,manufacturer,model,serial_number,plant,company_code,status,condition,location_id,department_id,assigned_employee_id,purchase_date,capitalization_date,purchase_value,current_value,warranty_end,created_at,external_asset_number,asset_subnumber,depreciation_key,depreciation_start_date,cost_center,planned_life,erp_location,special_depreciation,supplier,accumulated_depreciation,quantity,wbs_element,starting_book_value,base_unit,currency,write_ups,transaction_acquisition_value,transferred_accumulated_depreciation,planned_depreciation,erp_reference_1,erp_reference_2,erp_reference_3,erp_reference_4,sap_fields,asset_categories(name,prefix),locations(name),departments(name),employees(full_name),asset_qr_codes(token,active)").eq("organization_id", organizationId).order("created_at", { ascending: false }).order("id");
}
var getWorkspaceAssetPage_createServerFn_handler = createServerRpc({
	id: "4f2883b1b5875a9eb7488845228030e646d409eb6b5d369f3835b0d9cd872d61",
	name: "getWorkspaceAssetPage",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => getWorkspaceAssetPage.__executeServer(opts));
var getWorkspaceAssetPage = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((input) => objectType({
	offset: numberType().int().min(0),
	limit: numberType().int().min(1).max(1e3)
}).parse(input)).handler(getWorkspaceAssetPage_createServerFn_handler, async ({ context, data }) => {
	await requireAssetRead(context.supabase, context.userId);
	const membership = await getMembership(context.supabase, context.userId);
	if (!membership) throw new Error("Workspace not found");
	const select = "id,asset_id,source,name,asset_type,category_id,remarks,manufacturer,model,serial_number,plant,company_code,status,condition,location_id,department_id,assigned_employee_id,purchase_date,capitalization_date,purchase_value,current_value,warranty_end,created_at,external_asset_number,asset_subnumber,depreciation_key,depreciation_start_date,cost_center,planned_life,erp_location,special_depreciation,supplier,accumulated_depreciation,quantity,wbs_element,starting_book_value,base_unit,currency,write_ups,transaction_acquisition_value,transferred_accumulated_depreciation,planned_depreciation,erp_reference_1,erp_reference_2,erp_reference_3,erp_reference_4,__SAP__,asset_categories(name,prefix),locations(name),departments(name),employees(full_name),asset_qr_codes(token,active)".replace("__SAP__", assetSapSelect);
	let query = context.supabase.from("assets").select(select, data.offset === 0 ? { count: "exact" } : {}).eq("organization_id", membership.organization_id);
	for (const f of await scopeFilters(context.supabase, context.userId, membership.role)) query = query.filter(f.column, "in", f.list);
	const result = await query.order("created_at", { ascending: false }).order("id").range(data.offset, data.offset + data.limit - 1).returns();
	if (result.error) throw new Error("Assets could not be loaded");
	return Response.json({
		assets: (result.data ?? []).map(restoreListSapFields),
		total: result.count
	}, { headers: { "Cache-Control": "no-store" } });
});
var getWorkspaceAssetSapDetails_createServerFn_handler = createServerRpc({
	id: "adffe9c16c6d1a79653663c9da05709c1432b21b652e715f2df6b4e235729e61",
	name: "getWorkspaceAssetSapDetails",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => getWorkspaceAssetSapDetails.__executeServer(opts));
var getWorkspaceAssetSapDetails = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((input) => objectType({ assetId: stringType().uuid() }).parse(input)).handler(getWorkspaceAssetSapDetails_createServerFn_handler, async ({ context, data }) => {
	await requireAssetRead(context.supabase, context.userId);
	const membership = await getMembership(context.supabase, context.userId);
	if (!membership) throw new Error("Workspace not found");
	let query = context.supabase.from("assets").select("sap_fields").eq("id", data.assetId).eq("organization_id", membership.organization_id);
	for (const f of await scopeFilters(context.supabase, context.userId, membership.role)) query = query.filter(f.column, "in", f.list);
	const result = await query.single();
	if (result.error) throw new Error("Asset details could not be loaded");
	return result.data;
});
var getWorkspaceData_createServerFn_handler = createServerRpc({
	id: "6357d213c74b2ba1c822200b79ed0c23f2bcf284973bd282571b4f2b66315684",
	name: "getWorkspaceData",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => getWorkspaceData.__executeServer(opts));
var getWorkspaceData = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(getWorkspaceData_createServerFn_handler, async ({ context }) => Response.json(await loadWorkspaceData(context), { headers: { "Cache-Control": "no-store" } }));
var getWorkspaceAssets_createServerFn_handler = createServerRpc({
	id: "25daa77851609f08990fc7db9b832e44a588c61358ca78aa70e081d80394491e",
	name: "getWorkspaceAssets",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => getWorkspaceAssets.__executeServer(opts));
var getWorkspaceAssets = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(getWorkspaceAssets_createServerFn_handler, async ({ context }) => {
	const result = await loadWorkspaceData(context, true);
	return Response.json({ assets: result.needsOnboarding ? [] : result.assets }, { headers: { "Cache-Control": "no-store" } });
});
async function loadWorkspaceData(context, includeAssets = false) {
	const memberships = await getMemberships(context.supabase, context.userId);
	const membership = memberships.find((m) => m.active) ?? null;
	if (!membership) return {
		needsOnboarding: true,
		deactivated: memberships.length > 0
	};
	const organizationId = membership.organization_id;
	const permissionResult = await context.supabase.from("role_screen_permissions").select("role,module,can_view,can_edit").eq("organization_id", organizationId);
	if (permissionResult.error) throw new Error("Screen permissions could not be loaded");
	const customResult = membership.custom_role_id ? await context.supabase.from("custom_role_permissions").select("module,can_view,can_edit").eq("organization_id", organizationId).eq("custom_role_id", membership.custom_role_id) : {
		data: [],
		error: null
	};
	if (customResult.error) throw new Error("Screen permissions could not be loaded");
	const effectiveRole = membership.custom_role_id ? `custom:${membership.custom_role_id}` : membership.role;
	const roleRecord = membership.custom_role_id ? await context.supabase.from("custom_roles").select("name").eq("organization_id", organizationId).eq("id", membership.custom_role_id).single() : null;
	const permissions = [...permissionResult.data ?? [], ...(customResult.data ?? []).map((p) => ({
		...p,
		role: effectiveRole
	}))];
	const canReadAssets = [
		"assets",
		"dashboard",
		"reports",
		"excel",
		"qr",
		"transfers",
		"service"
	].some((m) => accessFor(effectiveRole, m, permissions).view);
	const loadAssets = async () => {
		const fs = await scopeFilters(context.supabase, context.userId, membership.role);
		return readAllRows((from, to) => {
			let q = assetRowsQuery(context.supabase, organizationId);
			for (const f of fs) q = q.filter(f.column, "in", f.list);
			return q.range(from, to);
		});
	};
	const [organization, profile, assets, categories, locations, departments] = await Promise.all([
		context.supabase.from("organizations").select("id,name,mode").eq("id", organizationId).single(),
		context.supabase.from("profiles").select("full_name,job_title,avatar_url,preferences").eq("id", context.userId).maybeSingle(),
		includeAssets && canReadAssets ? loadAssets() : Promise.resolve({
			data: [],
			error: null
		}),
		readAllRows((from, to) => context.supabase.from("asset_categories").select("id,name,prefix,description,parent_id").eq("organization_id", organizationId).order("name").order("id").range(from, to)),
		readAllRows((from, to) => context.supabase.from("locations").select("id,name,type,code,parent_id,status").eq("organization_id", organizationId).order("name").order("id").range(from, to)),
		readAllRows((from, to) => context.supabase.from("departments").select("id,name,code").eq("organization_id", organizationId).order("name").order("id").range(from, to))
	]);
	const [employees, transfers, maintenance, verifications, events] = await Promise.all([
		readAllRows((from, to) => context.supabase.from("employees").select("id,full_name,employee_code,designation,status,email,mobile,department_id,location_id,manager_id").eq("organization_id", organizationId).order("full_name").order("id").range(from, to)),
		readAllRows((from, to) => context.supabase.from("asset_transfers").select("id,asset_id,status,transfer_date,reason,remarks,from_location_id,to_location_id,from_employee_id,to_employee_id,created_at,updated_at,created_by,approved_by,assets(asset_id,name)").eq("organization_id", organizationId).order("created_at", { ascending: false }).order("id").range(from, to)),
		readAllRows((from, to) => context.supabase.from("maintenance_requests").select("id,title,status,maintenance_type,next_maintenance_date,cost,remarks,photo_path,source,created_at,updated_at,service_provider,technician,start_date,completion_date,parts_used,assets(asset_id,name)").eq("organization_id", organizationId).order("created_at", { ascending: false }).order("id").range(from, to)),
		readAllRows((from, to) => context.supabase.from("asset_verifications").select("id,status,verified_at,assets(asset_id,name)").eq("organization_id", organizationId).order("verified_at", { ascending: false }).order("id").range(from, to)),
		readAllRows((from, to) => context.supabase.from("asset_events").select("id,event_type,summary,created_at,assets(asset_id,name)").eq("organization_id", organizationId).order("created_at", { ascending: false }).order("id").range(from, to))
	]);
	const attachments = await readAllRows((from, to) => context.supabase.from("asset_attachments").select("id,asset_id,document_type,file_name,file_size,created_at").eq("organization_id", organizationId).order("created_at", { ascending: false }).order("id").range(from, to));
	const [prints, printUsers] = await Promise.all([readAllRows((from, to) => context.supabase.from("asset_qr_prints").select("id,asset_id,action,created_at,created_by").eq("organization_id", organizationId).order("created_at", { ascending: false }).order("id").range(from, to)), readAllRows((from, to) => context.supabase.from("profiles").select("id,full_name").eq("organization_id", organizationId).order("id").range(from, to))]);
	const printCounts = qrPrintCounts(prints.data ?? []);
	const [cars, carMessages] = await Promise.all([readAllRows((from, to) => context.supabase.from("cars").select("*").eq("organization_id", organizationId).order("created_at", { ascending: false }).order("id").range(from, to)), readAllRows((from, to) => context.supabase.from("car_messages").select("id,car_id,reason,message,status,created_at").eq("organization_id", organizationId).order("created_at", { ascending: false }).order("id").range(from, to))]);
	if (cars.error || carMessages.error) throw new Error("Car records could not be loaded");
	const printHistory = qrPrintHistory(prints.data ?? [], printUsers.data ?? []);
	const firstError = [
		prints,
		printUsers,
		attachments,
		organization,
		profile,
		assets,
		categories,
		locations,
		departments,
		employees,
		transfers,
		maintenance,
		verifications,
		events
	].find((result) => result.error)?.error;
	if (firstError) throw new Error(firstError.message);
	const serviceRequests = [];
	for (let offset = 0; offset < (maintenance.data ?? []).length; offset += 6) {
		const batch = await Promise.all((maintenance.data ?? []).slice(offset, offset + 6).map(async (request) => {
			const photo = request.photo_path ? await context.supabase.storage.from("breakdown-photos").createSignedUrl(request.photo_path, 3600) : null;
			return {
				...request,
				photo_url: photo?.data?.signedUrl ?? null
			};
		}));
		serviceRequests.push(...batch);
	}
	return {
		needsOnboarding: false,
		cars: cars.data ?? [],
		carMessages: carMessages.data ?? [],
		organization: organization.data,
		profile: profile.data,
		role: effectiveRole,
		roleLabel: roleRecord?.data?.name ?? membership.role.replaceAll("_", " "),
		permissions,
		workspaceUsers: printUsers.data ?? [],
		qrPrintHistory: printHistory,
		attachments: attachments.data ?? [],
		assets: (assets.data ?? []).map((asset) => ({
			...asset,
			qr_print_count: printCounts.get(asset.id) ?? 0,
			parent_category_name: parentCategoryName(categories.data ?? [], asset.category_id)
		})),
		categories: categories.data ?? [],
		locations: locations.data ?? [],
		departments: departments.data ?? [],
		employees: employees.data ?? [],
		transfers: transfers.data ?? [],
		maintenance: serviceRequests,
		verifications: verifications.data ?? [],
		events: events.data ?? []
	};
}
var recordQrPrints_createServerFn_handler = createServerRpc({
	id: "8528308b08500c8d9d58390564f0df41d88fc0bc170df3ad23ae98fe2979f2b2",
	name: "recordQrPrints",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => recordQrPrints.__executeServer(opts));
var recordQrPrints = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => qrPrintSchema.parse(input)).handler(recordQrPrints_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "qr", "edit");
	const { data: count, error } = await context.supabase.rpc("record_asset_qr_prints", {
		_operation_id: data.operationId,
		_asset_ids: data.assetIds,
		_action: data.action
	});
	if (error) throw new Error("Labels were prepared, but the QR print count could not be saved.");
	return { count: count ?? 0 };
});
async function validateAssetReferences(supabase, organizationId, data) {
	const references = [
		["asset_categories", data.categoryId],
		["locations", data.locationId],
		["departments", data.departmentId],
		["employees", data.employeeId]
	];
	await Promise.all(references.map(async ([table, id]) => {
		if (!id) return;
		const { data: row, error } = await supabase.from(table).select("id").eq("id", id).eq("organization_id", organizationId).maybeSingle();
		if (error || !row) throw new Error("Select a valid category, location, department and custodian from this workspace");
	}));
}
var createAsset_createServerFn_handler = createServerRpc({
	id: "0811083433814af4ec17d93dd32ca5b9eda6eea899d1dace0248fc3e530aa9ef",
	name: "createAsset",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => createAsset.__executeServer(opts));
var createAsset = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => assetSchema.parse(input)).handler(createAsset_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "assets", "edit");
	const membership = await getMembership(context.supabase, context.userId);
	if (!membership) throw new Error("Workspace not found");
	await validateAssetReferences(context.supabase, membership.organization_id, data);
	const { data: category, error: categoryError } = await context.supabase.from("asset_categories").select("prefix").eq("id", data.categoryId).eq("organization_id", membership.organization_id).single();
	if (categoryError) throw new Error(categoryError.message);
	const { count } = await context.supabase.from("assets").select("id", {
		count: "exact",
		head: true
	}).eq("organization_id", membership.organization_id).eq("category_id", data.categoryId);
	const assetId = `${category.prefix}-${String((count ?? 0) + 1).padStart(6, "0")}`;
	const { data: asset, error } = await context.supabase.from("assets").insert({
		...assetValues(data),
		organization_id: membership.organization_id,
		asset_id: assetId,
		created_by: context.userId,
		updated_by: context.userId
	}).select("id,asset_id").single();
	if (error) throw new Error(error.message);
	const { error: qrError } = await context.supabase.from("asset_qr_codes").insert({
		organization_id: membership.organization_id,
		asset_id: asset.id,
		generated_by: context.userId
	});
	if (qrError) throw new Error(qrError.message);
	return asset;
});
var importAssets_createServerFn_handler = createServerRpc({
	id: "137e22f2d28ea5b86c23e34ec9edf80b48ad573af25381bf3dfa6610db171bd1",
	name: "importAssets",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => importAssets.__executeServer(opts));
var importAssets = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => importAssetsSchema.parse(input)).handler(importAssets_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "excel", "edit");
	const membership = await getMembership(context.supabase, context.userId);
	if (!membership) throw new Error("Workspace not found");
	const { data: count, error } = await context.supabase.rpc("import_asset_rows", {
		_organization_id: membership.organization_id,
		_rows: data.rows.map(assetValues)
	});
	if (error) throw new Error("Import was not saved. Check for duplicate serial numbers and valid workspace details, then retry.");
	return { count: count ?? 0 };
});
var updateAsset_createServerFn_handler = createServerRpc({
	id: "1d8cf63b8bddce7cc6a6eb00ef7463fb57acb55f190239dbad46464e78045be2",
	name: "updateAsset",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => updateAsset.__executeServer(opts));
var updateAsset = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateAssetSchema.parse(input)).handler(updateAsset_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "assets", "edit");
	const membership = await getMembership(context.supabase, context.userId);
	if (!membership) throw new Error("Workspace not found");
	await validateAssetReferences(context.supabase, membership.organization_id, data);
	const { data: asset, error } = await context.supabase.from("assets").update({
		...assetValues(data),
		updated_by: context.userId
	}).eq("id", data.assetId).eq("organization_id", membership.organization_id).select("id,asset_id").single();
	if (error || !asset) throw new Error("Could not save this asset in your workspace");
	return asset;
});
var createTransfer_createServerFn_handler = createServerRpc({
	id: "2e6ec56850c55736b09d5aa7f897f4c14cca0d8aa0d008e97ac6de8d4702f5c0",
	name: "createTransfer",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => createTransfer.__executeServer(opts));
var createTransfer = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => transferSchema.parse(input)).handler(createTransfer_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "transfers", "edit");
	const membership = await getMembership(context.supabase, context.userId);
	if (!membership) throw new Error("Workspace not found");
	const [{ data: asset, error: assetError }, { data: location, error: locationError }] = await Promise.all([context.supabase.from("assets").select("id,location_id,assigned_employee_id").eq("id", data.assetId).eq("organization_id", membership.organization_id).single(), context.supabase.from("locations").select("id").eq("id", data.toLocationId).eq("organization_id", membership.organization_id).single()]);
	if (assetError || !asset) throw new Error("Asset not found in this workspace");
	if (locationError || !location) throw new Error("Destination location not found");
	if (asset.location_id === data.toLocationId && (asset.assigned_employee_id ?? null) === (data.toEmployeeId ?? null)) throw new Error("Choose a different location or custodian");
	if (data.toEmployeeId) {
		const { data: employee, error: employeeError } = await context.supabase.from("employees").select("id").eq("id", data.toEmployeeId).eq("organization_id", membership.organization_id).single();
		if (employeeError || !employee) throw new Error("Custodian not found in this workspace");
	}
	const { data: existing } = await context.supabase.from("asset_transfers").select("id").eq("asset_id", data.assetId).in("status", ["pending", "approved"]).limit(1).maybeSingle();
	if (existing) throw new Error("This asset already has an open transfer");
	const { data: transfer, error } = await context.supabase.from("asset_transfers").insert({
		organization_id: membership.organization_id,
		asset_id: data.assetId,
		from_location_id: asset.location_id,
		to_location_id: data.toLocationId,
		from_employee_id: asset.assigned_employee_id,
		to_employee_id: data.toEmployeeId ?? null,
		transfer_date: data.transferDate,
		reason: data.reason,
		remarks: data.remarks || null,
		status: "pending",
		created_by: context.userId
	}).select("id,status").single();
	if (error) throw new Error(error.message);
	return transfer;
});
var updateTransfer_createServerFn_handler = createServerRpc({
	id: "91b21a995df6b94685a5b44de9a96b5f5fd21457e81607dd287633d3714c40d4",
	name: "updateTransfer",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => updateTransfer.__executeServer(opts));
var updateTransfer = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => editTransferSchema.parse(input)).handler(updateTransfer_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "transfers", "edit");
	if (!await getMembership(context.supabase, context.userId)) throw new Error("You do not have permission to edit transfers");
	const { data: id, error } = await context.supabase.rpc("edit_asset_transfer", {
		_transfer_id: data.transferId,
		_expected_updated_at: data.expectedUpdatedAt,
		_to_location_id: data.toLocationId,
		...data.toEmployeeId ? { _to_employee_id: data.toEmployeeId } : {},
		_transfer_date: data.transferDate,
		_reason: data.reason,
		...data.remarks !== void 0 ? { _remarks: data.remarks } : {}
	});
	if (error) throw new Error(error.message);
	return { id };
});
var processTransfer_createServerFn_handler = createServerRpc({
	id: "fd44e79aefc4432826f21789972d66c1d4f60708020a0391b016c133588d00dd",
	name: "processTransfer",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => processTransfer.__executeServer(opts));
var processTransfer = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => objectType({
	transferId: stringType().uuid(),
	action: enumType([
		"approve",
		"reject",
		"complete"
	])
}).parse(input)).handler(processTransfer_createServerFn_handler, async ({ data, context }) => {
	await requireScreenAccess(context.supabase, context.userId, "transfers", "edit");
	if (!await getMembership(context.supabase, context.userId)) throw new Error("You do not have permission to process transfers");
	const { data: status, error } = await context.supabase.rpc("process_asset_transfer", {
		_transfer_id: data.transferId,
		_action: data.action
	});
	if (error) throw new Error(error.message);
	return { status };
});
var getPublicAsset_createServerFn_handler = createServerRpc({
	id: "e043c9ece28795aad917437103ebbd524c2a8e631084aa3861f70b44c8dc6c72",
	name: "getPublicAsset",
	filename: "src/lib/asset360.functions.ts"
}, (opts) => getPublicAsset.__executeServer(opts));
var getPublicAsset = createServerFn({ method: "GET" }).inputValidator((input) => objectType({ token: stringType().uuid() }).parse(input)).handler(getPublicAsset_createServerFn_handler, async ({ data }) => {
	const url = process.env["SUPABASE_URL"];
	const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
	if (!url || !key) throw new Error("Public asset verification is unavailable");
	const { data: asset, error } = await createClient(url, key, {
		auth: {
			persistSession: false,
			autoRefreshToken: false,
			storage: void 0
		},
		global: { fetch: (input, init) => {
			const headers = new Headers(init?.headers);
			if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
			headers.set("apikey", key);
			return fetch(input, {
				...init,
				headers
			});
		} }
	}).rpc("get_public_asset_details", { _token: data.token }).maybeSingle();
	if (error) throw new Error(error.message);
	return asset;
});
async function requireAssetRead(supabase, userId) {
	const membership = await getMembership(supabase, userId);
	if (!membership) throw new Error("Workspace access required");
	for (const m of [
		"assets",
		"dashboard",
		"reports",
		"excel",
		"qr",
		"transfers",
		"service"
	]) {
		const c = await supabase.rpc("has_screen_access", {
			_organization_id: membership.organization_id,
			_module: m,
			_action: "view"
		});
		if (!c.error && c.data) return;
	}
	throw new Error("Asset view access required");
}
//#endregion
export { bootstrapWorkspace_createServerFn_handler, createAsset_createServerFn_handler, createTransfer_createServerFn_handler, getPublicAsset_createServerFn_handler, getWorkspaceAssetPage_createServerFn_handler, getWorkspaceAssetSapDetails_createServerFn_handler, getWorkspaceAssets_createServerFn_handler, getWorkspaceData_createServerFn_handler, importAssets_createServerFn_handler, processTransfer_createServerFn_handler, recordQrPrints_createServerFn_handler, updateAsset_createServerFn_handler, updateTransfer_createServerFn_handler };
