import { o as __toESM } from "../_runtime.mjs";
import { a as numberType, c as stringType, o as objectType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset-import-D7gWNmRA.js
var assetSchema = objectType({
	name: stringType().trim().min(2, "Enter at least 2 characters").max(120),
	categoryId: stringType().uuid("Select a category"),
	serialNumber: stringType().trim().max(100).optional(),
	manufacturer: stringType().trim().max(100).optional(),
	model: stringType().trim().max(100).optional(),
	status: enumType([
		"active",
		"in_stock",
		"assigned",
		"under_maintenance",
		"under_repair",
		"missing",
		"damaged",
		"retired",
		"disposed"
	]),
	condition: enumType([
		"new",
		"good",
		"average",
		"poor",
		"damaged"
	]),
	locationId: stringType().uuid().optional(),
	departmentId: stringType().uuid().optional(),
	employeeId: stringType().uuid().optional(),
	purchaseValue: numberType().nonnegative().max(999999999999).optional(),
	currentValue: numberType().nonnegative().max(999999999999).optional(),
	plant: stringType().trim().max(100).optional(),
	companyCode: stringType().trim().max(50).optional(),
	installationDate: stringType().date().optional(),
	warrantyEnd: stringType().date().optional(),
	remarks: stringType().trim().max(1e3).optional(),
	externalAssetNumber: stringType().trim().max(100).optional(),
	assetSubnumber: stringType().trim().max(100).optional(),
	depreciationKey: stringType().trim().max(100).optional(),
	depreciationStartDate: stringType().date().optional(),
	costCenter: stringType().trim().max(100).optional(),
	plannedLife: stringType().trim().max(100).optional(),
	erpLocation: stringType().trim().max(100).optional(),
	specialDepreciation: numberType().finite().optional(),
	supplier: stringType().trim().max(100).optional(),
	accumulatedDepreciation: numberType().finite().optional(),
	quantity: numberType().finite().optional(),
	wbsElement: stringType().trim().max(100).optional(),
	startingBookValue: numberType().finite().optional(),
	baseUnit: stringType().trim().max(100).optional(),
	currency: stringType().trim().max(100).optional(),
	writeUps: numberType().finite().optional(),
	transactionAcquisitionValue: numberType().finite().optional(),
	transferredAccumulatedDepreciation: numberType().finite().optional(),
	plannedDepreciation: numberType().finite().optional(),
	erpReference1: stringType().trim().max(100).optional(),
	erpReference2: stringType().trim().max(100).optional(),
	erpReference3: stringType().trim().max(100).optional(),
	erpReference4: stringType().trim().max(100).optional()
});
var updateAssetSchema = assetSchema.extend({ assetId: stringType().uuid() });
function assetValues(data) {
	return {
		name: data.name,
		category_id: data.categoryId,
		serial_number: data.serialNumber || null,
		manufacturer: data.manufacturer || null,
		model: data.model || null,
		plant: data.plant || null,
		company_code: data.companyCode || null,
		status: data.status,
		condition: data.condition,
		location_id: data.locationId || null,
		department_id: data.departmentId || null,
		assigned_employee_id: data.employeeId || null,
		purchase_value: data.purchaseValue ?? null,
		current_value: data.currentValue ?? null,
		capitalization_date: data.installationDate || null,
		warranty_end: data.warrantyEnd || null,
		remarks: data.remarks || null,
		external_asset_number: data.externalAssetNumber || null,
		asset_subnumber: data.assetSubnumber || null,
		depreciation_key: data.depreciationKey || null,
		depreciation_start_date: data.depreciationStartDate || null,
		cost_center: data.costCenter || null,
		planned_life: data.plannedLife || null,
		erp_location: data.erpLocation || null,
		special_depreciation: data.specialDepreciation ?? null,
		supplier: data.supplier || null,
		accumulated_depreciation: data.accumulatedDepreciation ?? null,
		quantity: data.quantity ?? null,
		wbs_element: data.wbsElement || null,
		starting_book_value: data.startingBookValue ?? null,
		base_unit: data.baseUnit || null,
		currency: data.currency || null,
		write_ups: data.writeUps ?? null,
		transaction_acquisition_value: data.transactionAcquisitionValue ?? null,
		transferred_accumulated_depreciation: data.transferredAccumulatedDepreciation ?? null,
		planned_depreciation: data.plannedDepreciation ?? null,
		erp_reference_1: data.erpReference1 || null,
		erp_reference_2: data.erpReference2 || null,
		erp_reference_3: data.erpReference3 || null,
		erp_reference_4: data.erpReference4 || null
	};
}
var assetErpFields = [
	{
		key: "externalAssetNumber",
		column: "external_asset_number",
		label: "Asset (ERP number)",
		type: "text",
		section: "ERP identification"
	},
	{
		key: "assetSubnumber",
		column: "asset_subnumber",
		label: "Sub-number",
		type: "text",
		section: "ERP identification"
	},
	{
		key: "depreciationKey",
		column: "depreciation_key",
		label: "Depreciation key",
		type: "text",
		section: "Depreciation & life"
	},
	{
		key: "depreciationStartDate",
		column: "depreciation_start_date",
		label: "Depreciation calculation start date",
		type: "date",
		section: "Depreciation & life"
	},
	{
		key: "costCenter",
		column: "cost_center",
		label: "Cost center",
		type: "text",
		section: "ERP identification"
	},
	{
		key: "plannedLife",
		column: "planned_life",
		label: "Life",
		type: "text",
		section: "Depreciation & life"
	},
	{
		key: "erpLocation",
		column: "erp_location",
		label: "Location (ERP code)",
		type: "text",
		section: "ERP identification"
	},
	{
		key: "specialDepreciation",
		column: "special_depreciation",
		label: "Special depreciation",
		type: "number",
		section: "Depreciation & life"
	},
	{
		key: "supplier",
		column: "supplier",
		label: "Supplier",
		type: "text",
		section: "ERP identification"
	},
	{
		key: "accumulatedDepreciation",
		column: "accumulated_depreciation",
		label: "Accumulated depreciation",
		type: "number",
		section: "Depreciation & life"
	},
	{
		key: "quantity",
		column: "quantity",
		label: "Quantity",
		type: "number",
		section: "ERP identification"
	},
	{
		key: "wbsElement",
		column: "wbs_element",
		label: "WBS element",
		type: "text",
		section: "ERP identification"
	},
	{
		key: "startingBookValue",
		column: "starting_book_value",
		label: "Starting book value",
		type: "number",
		section: "Financial movements"
	},
	{
		key: "baseUnit",
		column: "base_unit",
		label: "Base unit of measure",
		type: "text",
		section: "ERP identification"
	},
	{
		key: "currency",
		column: "currency",
		label: "Currency",
		type: "text",
		section: "Financial movements"
	},
	{
		key: "writeUps",
		column: "write_ups",
		label: "Write-ups",
		type: "number",
		section: "Financial movements"
	},
	{
		key: "transactionAcquisitionValue",
		column: "transaction_acquisition_value",
		label: "Transaction acquisition value",
		type: "number",
		section: "Financial movements"
	},
	{
		key: "transferredAccumulatedDepreciation",
		column: "transferred_accumulated_depreciation",
		label: "Transferred accumulated depreciation",
		type: "number",
		section: "Financial movements"
	},
	{
		key: "plannedDepreciation",
		column: "planned_depreciation",
		label: "Planned depreciation",
		type: "number",
		section: "Depreciation & life"
	},
	{
		key: "erpReference1",
		column: "erp_reference_1",
		label: "Reference (1)",
		type: "text",
		section: "Additional references"
	},
	{
		key: "erpReference2",
		column: "erp_reference_2",
		label: "Reference (2)",
		type: "text",
		section: "Additional references"
	},
	{
		key: "erpReference3",
		column: "erp_reference_3",
		label: "Reference (3)",
		type: "text",
		section: "Additional references"
	},
	{
		key: "erpReference4",
		column: "erp_reference_4",
		label: "Reference (4)",
		type: "text",
		section: "Additional references"
	}
];
function erpDisplayValue(value) {
	if (value == null || value === "") return "—";
	return typeof value === "number" ? new Intl.NumberFormat("en-IN", { maximumFractionDigits: 6 }).format(value) : value;
}
var importAssetsSchema = objectType({ rows: arrayType(assetSchema).min(1).max(500) });
var importFields = [
	{
		key: "name",
		label: "Asset description / name",
		type: "text"
	},
	{
		key: "categoryId",
		label: "Category",
		type: "reference"
	},
	{
		key: "parentCategory",
		label: "Parent category",
		type: "text"
	},
	{
		key: "serialNumber",
		label: "Serial number",
		type: "text"
	},
	{
		key: "manufacturer",
		label: "Manufacturer",
		type: "text"
	},
	{
		key: "model",
		label: "Equipment / model",
		type: "text"
	},
	{
		key: "companyCode",
		label: "Company code",
		type: "text"
	},
	{
		key: "plant",
		label: "Plant",
		type: "text"
	},
	{
		key: "locationId",
		label: "Location",
		type: "reference"
	},
	{
		key: "departmentId",
		label: "Department",
		type: "reference"
	},
	{
		key: "employeeId",
		label: "Custodian code",
		type: "reference"
	},
	{
		key: "purchaseValue",
		label: "Cumulative acquisition value",
		type: "number"
	},
	{
		key: "currentValue",
		label: "Ending book value",
		type: "number"
	},
	{
		key: "installationDate",
		label: "Capitalized on / installation date",
		type: "date"
	},
	{
		key: "warrantyEnd",
		label: "Warranty end",
		type: "date"
	},
	{
		key: "status",
		label: "Status",
		type: "text"
	},
	{
		key: "condition",
		label: "Condition",
		type: "text"
	},
	...assetErpFields,
	{
		key: "remarks",
		label: "Remarks",
		type: "text"
	}
];
var importColumns = importFields.map((field) => field.label);
var headerAliases = {
	"asset name": "asset description / name",
	"model": "equipment / model",
	"acquisition value": "cumulative acquisition value",
	"book value": "ending book value",
	"installation date": "capitalized on / installation date"
};
var normalize = (value) => value.trim().toLowerCase();
function validateImportRows(rows, masters) {
	const headers = rows[0]?.map((value) => headerAliases[normalize(value)] ?? normalize(value)) ?? [];
	if (!headers.includes("asset description / name") || !headers.includes("category")) throw new Error("The first row must include Asset description / name and Category columns");
	const unknown = headers.filter((value) => value && !importColumns.some((column) => normalize(column) === value));
	if (unknown.length) throw new Error(`Unknown columns: ${unknown.join(", ")}. Use the Excel template.`);
	if (new Set(headers.filter(Boolean)).size !== headers.filter(Boolean).length) throw new Error("Duplicate column headings are not allowed");
	const nonempty = rows.slice(1).map((cells, index) => ({
		cells,
		row: index + 2
	})).filter((item) => item.cells.some((cell) => cell.trim()));
	if (!nonempty.length || nonempty.length > 500) throw new Error("Upload between 1 and 500 asset rows");
	const serials = new Set(masters.assets.map((asset) => normalize(asset.serial_number ?? "")).filter(Boolean));
	return nonempty.map(({ cells, row }) => {
		const errors = [];
		const get = (label) => (cells[headers.indexOf(headerAliases[normalize(label)] ?? normalize(label))] ?? "").trim();
		const lookup = (label, records, required = false) => {
			const value = get(label);
			if (!value && !required) return void 0;
			const matches = records.filter((item) => normalize(item.name) === normalize(value));
			if (matches.length !== 1) {
				errors.push(`${label}: select an existing, unambiguous name`);
				return;
			}
			const match = matches[0];
			if (match && match.status && match.status !== "active") {
				errors.push(`${label}: "${value}" is inactive`);
				return;
			}
			return match?.id;
		};
		const categoryLookup = () => {
			const id = lookup("Category", masters.categories, true);
			if (!id) return void 0;
			if (masters.categories.some((c) => c.parent_id === id)) {
				errors.push(`Category: "${get("Category")}" is a parent category; use one of its subcategories`);
				return;
			}
			const parentName = get("Parent category");
			const actual = masters.categories.find((c) => c.id === masters.categories.find((x) => x.id === id)?.parent_id)?.name ?? "";
			if (parentName && normalize(parentName) !== normalize(actual)) {
				errors.push(`Parent category: "${parentName}" does not match ${actual ? `"${actual}"` : "a top-level category"}`);
				return;
			}
			return id;
		};
		const employee = get("Custodian code");
		const employeeMatch = employee ? masters.employees.find((item) => normalize(item.employee_code) === normalize(employee)) : void 0;
		const employeeInactive = !!employeeMatch?.status && employeeMatch.status !== "active";
		const employeeId = employeeInactive ? void 0 : employeeMatch?.id;
		if (employee && !employeeMatch) errors.push("Custodian code: employee not found");
		if (employeeInactive) errors.push(`Custodian code: "${employee}" is inactive`);
		const serial = get("Serial number");
		if (serial && serials.has(normalize(serial))) errors.push("Serial number already exists or is repeated in this file");
		if (serial) serials.add(normalize(serial));
		const values = Object.fromEntries(importFields.map((field) => {
			const value = get(field.label);
			return [field.key, value === "" ? void 0 : field.type === "number" ? Number(value) : value];
		}));
		const parsed = assetSchema.safeParse({
			...values,
			name: get("Asset name"),
			categoryId: categoryLookup(),
			serialNumber: serial,
			manufacturer: get("Manufacturer"),
			model: get("Model"),
			plant: get("Plant"),
			companyCode: get("Company code"),
			locationId: lookup("Location", masters.locations),
			departmentId: lookup("Department", masters.departments),
			employeeId,
			status: normalize(get("Status") || "active").replaceAll(" ", "_"),
			condition: normalize(get("Condition") || "good"),
			purchaseValue: get("Acquisition value") ? Number(get("Acquisition value")) : void 0,
			currentValue: get("Book value") ? Number(get("Book value")) : void 0,
			installationDate: get("Installation date") || void 0,
			warrantyEnd: get("Warranty end") || void 0,
			remarks: get("Remarks")
		});
		if (!parsed.success) errors.push(...parsed.error.issues.map((issue) => `${String(issue.path[0])}: ${issue.message}`));
		const result = {
			row,
			name: get("Asset name"),
			category: get("Category"),
			serial,
			errors
		};
		if (parsed.success && !errors.length) result.data = parsed.data;
		return result;
	});
}
async function readAssetWorkbook(file) {
	if (!/\.xlsx$/i.test(file.name)) throw new Error("Choose an Excel .xlsx file");
	if (file.size > 20971520) throw new Error("The Excel file must be smaller than 20 MB");
	const { Workbook } = await import("../_libs/exceljs+[...].mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const workbook = new Workbook();
	await workbook.xlsx.load(await file.arrayBuffer());
	const sheet = workbook.getWorksheet("Assets") ?? workbook.worksheets[0];
	if (!sheet) throw new Error("This workbook has no asset sheet");
	if (sheet.rowCount > 1e3 || sheet.columnCount > 50) throw new Error("Use the template with no more than 500 asset rows");
	const rows = [];
	sheet.eachRow({ includeEmpty: true }, (row) => {
		const cells = [];
		for (let column = 1; column <= sheet.columnCount; column++) {
			const cell = row.getCell(column);
			const value = cell.value;
			if (value && typeof value === "object" && ("formula" in value || "sharedFormula" in value)) throw new Error("Formula cells are not accepted; paste values only");
			cells.push(value instanceof Date ? value.toISOString().slice(0, 10) : cell.text);
		}
		rows.push(cells);
	});
	return rows;
}
async function createAssetTemplateWorkbook(masters) {
	const { Workbook } = await import("../_libs/exceljs+[...].mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const workbook = new Workbook();
	const sheet = workbook.addWorksheet("Assets");
	sheet.addRow(importColumns);
	sheet.columns = importColumns.map((header) => ({ width: header.includes("date") ? 22 : 24 }));
	sheet.getRow(1).font = {
		name: "Arial",
		bold: true,
		color: { argb: "FFFFFFFF" }
	};
	sheet.getRow(1).fill = {
		type: "pattern",
		pattern: "solid",
		fgColor: { argb: "FF2563EB" }
	};
	sheet.views = [{
		state: "frozen",
		ySplit: 1
	}];
	sheet.autoFilter = {
		from: {
			row: 1,
			column: 1
		},
		to: {
			row: 1,
			column: importColumns.length
		}
	};
	importFields.forEach((field, index) => {
		const column = sheet.getColumn(index + 1);
		column.font = {
			name: "Arial",
			size: 11
		};
		column.numFmt = field.type === "number" ? "0.######" : field.type === "date" ? "yyyy-mm-dd" : "@";
	});
	const reference = workbook.addWorksheet("Reference");
	reference.addRow([
		"Category",
		"Parent category",
		"Location",
		"Department",
		"Custodian code"
	]);
	const assignable = masters.categories.filter((c) => !masters.categories.some((x) => x.parent_id === c.id));
	const parentOf = (c) => masters.categories.find((p) => p.id === c?.parent_id)?.name ?? "";
	const length = Math.max(assignable.length, masters.locations.length, masters.departments.length, masters.employees.length);
	for (let i = 0; i < length; i++) reference.addRow([
		assignable[i]?.name ?? "",
		parentOf(assignable[i]),
		masters.locations[i]?.name ?? "",
		masters.departments[i]?.name ?? "",
		masters.employees[i]?.employee_code ?? ""
	]);
	reference.columns.forEach((column) => {
		column.width = 30;
	});
	reference.getRow(1).font = {
		name: "Arial",
		bold: true
	};
	const notes = workbook.addWorksheet("Notes");
	[
		"Asset description / name and Category are required. Category, Location and Department must match the Reference sheet. Use a subcategory, not a parent. Parent category is optional and only checked against the Category.",
		"Custodian code must match an existing employee code. Blank optional fields remain empty.",
		"Dates: YYYY-MM-DD or Excel date cells. Amounts: numbers without currency symbols; use the Currency field for the asset currency.",
		"Asset (ERP number), Sub-number, Depreciation key, Life, and Location (ERP code) are text: preserve leading zeroes and notation such as 000/000.",
		"ERP Location is separate from the workspace Location. Application asset IDs and QR tokens are generated automatically.",
		"Warranty certificates, equipment manuals and drawings must be attached from the asset page after import; Excel does not upload document files.",
		"Status: active, in_stock, assigned, under_maintenance, under_repair, missing, damaged, retired, disposed. Default: active.",
		"Condition: new, good, average, poor, damaged. Default: good.",
		"Maximum 500 assets per file, 20 MB. Paste values only; formulas are not accepted.",
		"New assets only. Existing asset IDs and QR labels are never overwritten. Duplicate serial numbers are rejected."
	].forEach((note) => notes.addRow([note]));
	notes.getColumn(1).width = 120;
	notes.eachRow((row) => {
		row.font = {
			name: "Arial",
			size: 11
		};
		row.alignment = { wrapText: true };
		row.height = 32;
	});
	return workbook;
}
async function downloadAssetTemplate(masters) {
	const buffer = await (await createAssetTemplateWorkbook(masters)).xlsx.writeBuffer();
	const url = URL.createObjectURL(new Blob([new Uint8Array(buffer)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
	const link = document.createElement("a");
	link.href = url;
	link.download = "HBL-Asset360-Import-Template.xlsx";
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
//#endregion
export { erpDisplayValue as a, updateAssetSchema as c, downloadAssetTemplate as i, validateImportRows as l, assetSchema as n, importAssetsSchema as o, assetValues as r, readAssetWorkbook as s, assetErpFields as t };
