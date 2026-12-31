import { o as __toESM } from "../_runtime.mjs";
import { a as numberType, c as stringType, n as booleanType, o as objectType, r as enumType, s as recordType, t as arrayType, u as unknownType } from "../_libs/zod.mjs";
import { S as useSearch, b as Link, w as useHydrated, x as useNavigate, y as getRouteApi } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { l as require_react_dom, u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime, a as Overlay2, c as Title2, d as DialogContent, f as DialogDescription, h as DialogTitle, i as Description2, l as Dialog, m as DialogPortal, n as Cancel, o as Portal2, p as DialogOverlay, r as Content2, s as Root2, t as Action, u as DialogClose } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as buttonVariants, r as cn, t as Button } from "./button-hDCtgy_2.mjs";
import { n as Label, r as useServerFn, t as Input } from "./label-qnXlIeKW.mjs";
import { t as createSsrRpc } from "./createSsrRpc-dIqBzviY.mjs";
import { A as normalizeEmployeeCode, B as roleSummary, D as locationTypes, E as locationStatusSchema, F as permissionUpdateSchema, G as transferSchema, H as selectableLocations, I as requireAppAuth, J as updateLocationSchema, K as updateCategorySchema, M as parentBlocker, P as permissionModules, Q as wouldCreateManagerLoop, T as locationSchema, V as selectableEmployees, W as transferActions, X as userStatus, Z as wouldCreateCycle, _ as employeeCodeConflict, a as canManageUsers, b as employeeStatusSchema, c as categorySchema, d as createUserSchema, f as deactivationBlocker, g as editableModuleCount, h as editUserDetailsSchema, i as canEditTransfer, j as normalizePrefix, k as normalizeCode, l as categoryTree, n as appRoles, o as categoryConflict, p as deleteCategorySchema, q as updateEmployeeSchema, r as assignableCategories, s as categoryPath, t as accessFor, v as employeeDeactivationBlocker, w as locationConflict, y as employeeSchema, z as roleInfo } from "./app-auth-_TJFnUwS.mjs";
import { a as erpDisplayValue, i as downloadAssetTemplate, l as validateImportRows, n as assetSchema, s as readAssetWorkbook, t as assetErpFields } from "./asset-import-D7gWNmRA.mjs";
import { t as deliverTrackedLabels } from "./qr-print-tracking-XoTEeeHr.mjs";
import { c as importAssets, d as updateAsset, f as updateTransfer, l as processTransfer, n as createAsset, o as getWorkspaceAssetSapDetails, r as createTransfer, t as bootstrapWorkspace, u as recordQrPrints } from "./asset360.functions-C-LgGznm.mjs";
import { $ as Cog, A as Menu, B as History, C as Plus, Ct as ArrowRightLeft, D as Paperclip, Dt as Activity, E as Pencil, Et as Archive, F as LoaderCircle, G as FileText, H as Funnel, I as LayoutDashboard, J as Factory, K as FileSpreadsheet, L as Layers, M as LogOut, N as Lock, Q as Columns3, R as Laptop, S as Power, T as Play, Tt as ArrowDown, U as Fuel, V as Hammer, X as EyeOff, Y as Eye, Z as Download, _ as Save, _t as Building2, a as UserPlus, b as QrCode, bt as ArrowUp, c as Trash2, ct as ChevronUp, d as ShieldCheck, dt as ChevronDown, et as CodeXml, f as Shapes, ft as Check, g as Scale, gt as CalendarClock, h as Search, i as UserRound, it as Circle, j as Mail, k as Minus, lt as ChevronRight, mt as Camera, n as Wrench, nt as ClipboardList, o as UserCog, ot as CircleCheck, p as Settings, pt as Car, q as FileBraces, r as Users, rt as ClipboardCheck, s as Upload, st as CircleAlert, t as X, tt as Clock3, u as Sofa, ut as ChevronLeft, v as RotateCcw, vt as Boxes, w as Plug, wt as ArrowLeft, x as Printer, xt as ArrowUpRight, y as RefreshCw, yt as Bell, z as IndianRupee } from "../_libs/lucide-react.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent$1, o as DialogTitle$1, r as DialogDescription$1, s as Textarea, t as Dialog$1 } from "./textarea-CUUC2tdu.mjs";
import { a as validateDocumentFile, i as documentTypes, t as DOCUMENT_ACCEPT } from "./asset-document-schema-DdjVUNIw.mjs";
import { a as categoryMatches, c as inDateRange, d as summaryMonths, f as tileForName, i as assetSapStatus, l as orderedSummary, n as assetClassTiles, o as collectAssetPages, p as warrantyWithin, s as emptyAssetFilters, t as addedByMonth, u as shortInr } from "./asset-read-DGA1CdJH.mjs";
import { a as registerRawValue, i as registerFilterOptions, n as exportAssetRegisterXlsx, r as registerDisplayValue, t as assetRegisterColumns } from "./asset-register-columns-C_iKGloo.mjs";
import { n as readUserScope, r as userScopeOptions } from "./user-scope-piAXY9L2.mjs";
import { t as supabase } from "./client-D5MKdwts.mjs";
import { i as setCategoryTemplateSchema, n as downloadTemplateFile, r as resolveTemplate, t as assetTemplates } from "./asset-templates-Dq5OpB-D.mjs";
import { n as customRoleSchema, r as roleLabel, t as customRoleKey } from "./custom-roles-VNAapmV5.mjs";
import { a as cwipFiltersSchema, i as cwipColumns, o as defaultCwipFilters, r as cwipAssetId, s as isCwipEndpoint } from "./cwip-Bx9PpRtj.mjs";
import { n as selectCwipPage, t as cwipLabel } from "./cwip-labels-DqWWH-kQ.mjs";
import { a as parseHeaders, i as methodTone, l as sapMethods, n as flattenJson, r as mergeFieldNames, s as sapAuthTypes, u as sapModules } from "./sap-api-DLGLNtsx.mjs";
import { a as mapSapRows, i as isSapSyncRunStale, l as selectAssetQrEndpoint, s as retrySapBatch } from "./sap-sync-schedule-BcT0SZJt.mjs";
import { t as saveSapBatches } from "./sap-sync-pool-zzwxs8LX.mjs";
import { r as serviceStatuses, t as serviceRequestSchema } from "./service-request-schema-CiT-WDEU.mjs";
import { a as useQuery, i as useSuspenseQuery, n as useIsFetching, s as useQueryClient, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { _ as subscribeBulkSync, a as assetProgressKey, b as workspaceQueryOptions, c as beginBulkSync, d as endBulkSync, f as exportMatchingAssets, g as scopeChangingTable, h as readAssetPage, i as assetPreviewKey, l as cwipDetailFilters, m as pdfCardSize, n as assetOptionsQuery, o as assetSummaryQuery, p as isBulkSyncing, r as assetPageQuery, s as assetTotalKey, t as assetDetailFilters, u as dashboardOverviewSearch, x as workspaceSubscriptions, y as workspaceAssetsQueryOptions } from "./asset-read-query-BL_ch3Jr.mjs";
import { i as recordCwipQrPrints, n as getCwipQrHistory, t as getCwipLabels } from "./cwip-qr.functions-CWVogPbc.mjs";
import { c as saveScreenPermissions, i as listUsers, l as setUserActive, n as createUser, o as readUserScopeChoices, r as deleteUser, s as resendInvite, u as updateUserDetails } from "./user-management.functions-CdOidQaA.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as CheckboxIndicator, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { a as Label2, c as Root2$1, d as SubTrigger2, f as Trigger, i as ItemIndicator2, l as Separator2, n as Content2$1, o as Portal2$1, r as Item2, s as RadioItem2, t as CheckboxItem2, u as SubContent2 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select+[...].mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
import { t as require_jspdf_node_min } from "../_libs/jspdf.mjs";
import { i as Trigger$1, n as Portal, r as Root2$2, t as Content2$2 } from "../_libs/radix-ui__react-popover.mjs";
import { a as Bar, c as ResponsiveContainer, i as CartesianGrid, l as Tooltip, n as YAxis, o as LabelList, r as XAxis, s as Cell, t as BarChart } from "../_libs/recharts+[...].mjs";
import { a as Trigger$2, i as Root3, n as Portal$1, r as Provider, t as Content2$3 } from "../_libs/radix-ui__react-tooltip.mjs";
import { i as Trigger$3, n as List, r as Root2$3, t as Content } from "../_libs/radix-ui__react-tabs.mjs";
import { n as Root, t as Indicator } from "../_libs/radix-ui__react-progress.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/workspace-DlOdNdQn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom());
var import_lib = /* @__PURE__ */ __toESM(require_lib());
var import_jspdf_node_min = require_jspdf_node_min();
var WorkspaceHeadingContext = (0, import_react.createContext)(null);
function WorkspacePageTitle({ children }) {
	const slots = (0, import_react.useContext)(WorkspaceHeadingContext);
	if (!slots) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "workspace-page-title",
		children
	});
	return slots.title ? (0, import_react_dom.createPortal)(children, slots.title) : null;
}
function WorkspacePageActions({ children }) {
	const slots = (0, import_react.useContext)(WorkspaceHeadingContext);
	if (!slots) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "workspace-page-actions",
		children
	});
	return slots.actions ? (0, import_react_dom.createPortal)(children, slots.actions) : null;
}
var readCwip = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	filters: cwipFiltersSchema,
	mode: enumType([
		"summary",
		"page",
		"options"
	]),
	offset: numberType().int().min(0).default(0),
	limit: numberType().int().min(1).max(1e3).default(100)
}).parse(d)).handler(createSsrRpc("7a55b97fe42b54a8ce41aceac8c9662c68adc5e595a5b48920d3b7ea9c36d202"));
var configureCwipApi = createServerFn({ method: "POST" }).middleware([requireAppAuth]).handler(createSsrRpc("d78fbeeb1101e0250fefd4210fe516e32e3df38358b2271d45e2f4a206ed6780"));
var syncCwip = createServerFn({ method: "POST" }).middleware([requireAppAuth]).handler(createSsrRpc("d4158c64f32e6db688374b0711e27617211ae7bfc6322cb0beca537d46ff47bd"));
function cwipSidebarRequest() {
	return {
		mode: "page",
		filters: {
			...defaultCwipFilters(),
			status: []
		},
		offset: 0,
		limit: 1
	};
}
/** Capture only marked summaries, never controls, filters or the register. */
async function downloadDashboardCards(root, title, organization) {
	const cards = Array.from(root.querySelectorAll("[data-pdf-card]")).filter((card) => !card.parentElement?.closest("[data-pdf-card]"));
	if (!cards.length) throw new Error("No dashboard cards to export");
	const [{ default: capture }, { jsPDF }] = await Promise.all([import("../_libs/html2canvas-pro.mjs").then((n) => n.t), import("../_libs/jspdf.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))]);
	await document.fonts.ready;
	const doc = new jsPDF({
		orientation: "landscape",
		unit: "mm",
		format: "a4"
	});
	for (const [index, card] of cards.entries()) {
		const canvas = await capture(card, {
			scale: 2,
			backgroundColor: "#F4F7FF",
			logging: false,
			onclone: (cloned) => {
				cloned.querySelectorAll("[data-pdf-exclude]").forEach((el) => el.remove());
			}
		});
		if (!canvas.width || !canvas.height) throw new Error("A dashboard card could not be rendered");
		if (index) doc.addPage();
		doc.setTextColor(37, 99, 235);
		doc.setFontSize(16);
		doc.text(title, 14, 13);
		doc.setFontSize(9);
		doc.setTextColor(70, 70, 90);
		doc.text(`${organization} | ${(/* @__PURE__ */ new Date()).toLocaleString("en-IN")}`, 14, 20);
		const size = pdfCardSize(canvas.width, canvas.height);
		doc.addImage(canvas.toDataURL("image/jpeg", .92), "JPEG", 14, 29, size.width, size.height);
		doc.setFontSize(8);
		doc.text(`Page ${index + 1} of ${cards.length}`, 283, 203, { align: "right" });
	}
	doc.save(`${title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.pdf`);
}
function randomId() {
	const c = globalThis.crypto;
	if (c && typeof c.randomUUID === "function") return c.randomUUID();
	const b = /* @__PURE__ */ new Uint8Array(16);
	if (c && typeof c.getRandomValues === "function") c.getRandomValues(b);
	else for (let i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
	b[6] = b[6] & 15 | 64;
	b[8] = b[8] & 63 | 128;
	const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
	return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
var labelSizes = {
	compact: {
		name: "Compact · 50 × 25 mm",
		width: 50,
		height: 25
	},
	standard: {
		name: "Standard · 70 × 40 mm",
		width: 70,
		height: 40
	},
	large: {
		name: "Large · 100 × 60 mm",
		width: 100,
		height: 60
	}
};
function labelLayout(size) {
	const { width, height } = labelSizes[size];
	if (size === "compact") return {
		width,
		height,
		paddingX: 2,
		paddingY: 1.8,
		gap: 2,
		qrSize: 20,
		textPt: 4.6,
		lineHeightMm: 2.1,
		nameLines: 2,
		textGapMm: 50.8 / 96
	};
	if (size === "large") return {
		width,
		height,
		paddingX: 4,
		paddingY: 4,
		gap: 4,
		qrSize: 48,
		textPt: 8,
		lineHeightMm: 4,
		nameLines: 2,
		textGapMm: 50.8 / 96
	};
	return {
		width,
		height,
		paddingX: 3,
		paddingY: 3,
		gap: 3,
		qrSize: 32,
		textPt: 5.2,
		lineHeightMm: 3,
		nameLines: 3,
		textGapMm: 50.8 / 96
	};
}
function labelMetaLines(asset, _organization, size) {
	const date = asset.capitalization_date?.slice(0, 10);
	const capitalizedOn = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date.split("-").reverse().join("/") : date;
	const plantColumn = assetRegisterColumns.find((column) => column.heading === "Plant");
	const plantNameColumn = assetRegisterColumns.find((column) => column.heading === "Plant Name");
	const plant = [registerRawValue(asset, plantColumn), registerRawValue(asset, plantNameColumn)].filter(Boolean).join(" - ");
	return [
		plant ? `Plant: ${plant}` : "",
		`Capitalized on: ${capitalizedOn || "—"}`,
		size === "compact" ? "" : `S.NO: ${asset.serial_number?.trim() || "—"}`
	].filter(Boolean);
}
var labelScanHeadings = [
	"Asset Description",
	"Asset Class Name",
	"Plant Name",
	"Profit Center",
	"Cost Center",
	"Supplier Name",
	"Capitalized On"
];
/** New labels contain their scan details directly, so scanning needs no server, sign-in or VPN. */
function labelScanText(asset) {
	return labelScanHeadings.map((heading) => {
		const column = assetRegisterColumns.find((item) => item.heading === heading);
		if (!column) throw new Error(`Missing QR scan field: ${heading}`);
		return `${heading}: ${registerDisplayValue(asset, column).replace(/\s+/g, " ").trim() || "—"}`;
	}).join("\n");
}
async function labelQr(asset) {
	if (!asset.asset_qr_codes?.token) throw new Error(`${asset.asset_id} has no QR token`);
	return import_lib.toDataURL(labelScanText(asset), {
		width: 600,
		margin: 1,
		errorCorrectionLevel: "M"
	});
}
function fitPdfLines(pdf, text, maxWidth, maxLines) {
	const lines = pdf.splitTextToSize(text, maxWidth);
	if (lines.length <= maxLines) return lines;
	const kept = lines.slice(0, maxLines);
	let last = kept[maxLines - 1] ?? "";
	while (last.length > 1 && pdf.getTextWidth(`${last}…`) > maxWidth) last = last.slice(0, -1);
	kept[maxLines - 1] = `${last.trimEnd()}…`;
	return kept;
}
/** Measured once for every renderer: wrapped names are one block, each followed by 2px. */
function labelTextLayout(asset, size, organization) {
	const layout = labelLayout(size);
	const widthMm = layout.width - layout.paddingX * 2 - layout.qrSize - layout.gap;
	const pdf = new import_jspdf_node_min.jsPDF({ unit: "mm" });
	const blocks = [
		{
			kind: "id",
			text: asset.asset_id,
			fontPt: layout.textPt,
			bold: true,
			maxLines: 1
		},
		{
			kind: "name",
			text: asset.name,
			fontPt: layout.textPt,
			bold: true,
			maxLines: layout.nameLines
		},
		...labelMetaLines(asset, organization, size).map((text) => ({
			kind: "meta",
			text,
			fontPt: layout.textPt,
			bold: true,
			maxLines: 1
		}))
	].map((spec) => {
		pdf.setFont("helvetica", spec.bold ? "bold" : "normal");
		pdf.setFontSize(spec.fontPt);
		const lines = fitPdfLines(pdf, spec.text, widthMm, spec.kind === "meta" ? 2 : spec.maxLines);
		const lineHeightMm = Math.max(layout.lineHeightMm, spec.fontPt * 25.4 / 72 * 1.2);
		return {
			kind: spec.kind,
			lines,
			fontPt: spec.fontPt,
			bold: spec.bold,
			lineHeightMm,
			heightMm: lines.length * lineHeightMm
		};
	});
	const heightMm = blocks.reduce((sum, block) => sum + block.heightMm + layout.textGapMm, 0);
	if (heightMm > layout.height - layout.paddingY * 2) throw new Error("Label text does not fit the selected sticker size");
	return {
		blocks,
		widthMm,
		heightMm,
		topMm: (layout.height - heightMm) / 2
	};
}
async function buildLabelsPdf(assets, size, organization) {
	if (!assets.length) throw new Error("Select at least one asset");
	const layout = labelLayout(size);
	const orientation = layout.width >= layout.height ? "landscape" : "portrait";
	const pdf = new import_jspdf_node_min.jsPDF({
		orientation,
		unit: "mm",
		format: [layout.width, layout.height],
		compress: true
	});
	for (let index = 0; index < assets.length; index++) {
		const asset = assets[index];
		if (!asset) continue;
		if (index > 0) pdf.addPage([layout.width, layout.height], orientation);
		const qrY = (layout.height - layout.qrSize) / 2;
		pdf.addImage(await labelQr(asset), "PNG", layout.paddingX, qrY, layout.qrSize, layout.qrSize);
		const textX = layout.paddingX + layout.qrSize + layout.gap;
		const text = labelTextLayout(asset, size, organization);
		let top = text.topMm;
		for (const block of text.blocks) {
			pdf.setFont("helvetica", block.bold ? "bold" : "normal");
			pdf.setFontSize(block.fontPt);
			for (const [lineIndex, line] of block.lines.entries()) pdf.text(line, textX, top + lineIndex * block.lineHeightMm + block.fontPt * 25.4 / 72, { baseline: "alphabetic" });
			top += block.heightMm + layout.textGapMm;
		}
	}
	return pdf;
}
function escapeHtml(value) {
	return value.replace(/[&<>"']/g, (character) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&#39;"
	})[character] ?? character);
}
async function buildLabelsPrintDocument(assets, size, organization) {
	if (!assets.length) throw new Error("Select at least one asset");
	const layout = labelLayout(size);
	const qrImages = await Promise.all(assets.map(labelQr));
	const labels = assets.map((asset, index) => {
		const text = labelTextLayout(asset, size, organization);
		return `<article class="label"><img src="${qrImages[index]}" alt=""/><div class="details" style="height:${text.heightMm}mm">${text.blocks.map((block) => `<div class="text-block" style="font-size:${block.fontPt}pt;font-weight:${block.bold ? 700 : 400};line-height:${block.lineHeightMm}mm;height:${block.heightMm}mm">${block.lines.map((line) => `<div>${escapeHtml(line)}</div>`).join("")}</div>`).join("")}</div></article>`;
	});
	return `<!doctype html><html><head><meta charset="utf-8"><style>
    @page { size: ${layout.width}mm ${layout.height}mm; margin: 0; }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; width: ${layout.width}mm; background: #fff; }
    .label { width: ${layout.width}mm; height: ${layout.height}mm; display: grid; grid-template-columns: ${layout.qrSize}mm minmax(0, 1fr); align-items: center; column-gap: ${layout.gap}mm; padding: ${layout.paddingY}mm ${layout.paddingX}mm; overflow: hidden; break-after: page; page-break-after: always; }
    .label:last-child { break-after: auto; page-break-after: auto; }
    .label img { display: block; width: ${layout.qrSize}mm; height: ${layout.qrSize}mm; }
    .details { min-width: 0; font-family: Arial, Helvetica, sans-serif; color: #000; }
    .text-block { margin: 0 0 ${layout.textGapMm}mm; white-space: nowrap; }
  </style></head><body>${labels.join("")}</body></html>`;
}
function printLabelsInFrame(html) {
	return new Promise((resolve, reject) => {
		const frame = document.createElement("iframe");
		frame.setAttribute("aria-hidden", "true");
		frame.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;height:297mm;border:0";
		let settled = false;
		const cleanup = () => frame.remove();
		const fail = (message) => {
			if (settled) return;
			settled = true;
			window.clearTimeout(timer);
			cleanup();
			reject(new Error(message));
		};
		const timer = window.setTimeout(() => fail("The print window did not open. Please use Download PDF instead."), 3e4);
		frame.onload = () => {
			try {
				const printWindow = frame.contentWindow;
				if (!printWindow) throw new Error("Print frame unavailable");
				printWindow.focus();
				printWindow.print();
				if (settled) return;
				settled = true;
				window.clearTimeout(timer);
				window.setTimeout(cleanup, 1e3);
				resolve();
			} catch {
				fail("Your browser could not open the print window. Please use Download PDF instead.");
			}
		};
		frame.srcdoc = html;
		document.body.appendChild(frame);
	});
}
function LabelDialog({ open, onOpenChange, assets, organization, source = "assets" }) {
	const [size, setSize] = (0, import_react.useState)("compact");
	const [previews, setPreviews] = (0, import_react.useState)({});
	const [busy, setBusy] = (0, import_react.useState)(false);
	const inProgress = (0, import_react.useRef)(false);
	const recordAsset = useServerFn(recordQrPrints);
	const recordCwip = useServerFn(recordCwipQrPrints);
	const prepareCwip = useServerFn(getCwipLabels);
	const record = source === "cwip" ? recordCwip : recordAsset;
	const queryClient = useQueryClient();
	const ready = assets.filter((asset) => asset.asset_qr_codes?.token);
	const first = ready[0];
	const layout = labelLayout(size);
	const scale = size === "compact" ? 7.2 : size === "standard" ? 5.6 : 4.2;
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		if (!open || !ready.length) {
			setPreviews({});
			return;
		}
		setPreviews({});
		(async () => {
			const batchSize = 12;
			for (let i = 0; i < ready.length; i += batchSize) {
				const slice = ready.slice(i, i + batchSize);
				const entries = await Promise.all(slice.map(async (asset) => [asset.id, await labelQr(asset)]));
				if (cancelled) return;
				setPreviews((prev) => ({
					...prev,
					...Object.fromEntries(entries)
				}));
			}
		})().catch(() => {
			if (!cancelled) toast.error("Could not prepare QR preview");
		});
		return () => {
			cancelled = true;
		};
	}, [open, assets]);
	async function exportLabels(print) {
		if (inProgress.current || !ready.length) return;
		if (ready.length > 500) {
			toast.error("Select up to 500 assets per label batch.");
			return;
		}
		inProgress.current = true;
		setBusy(true);
		try {
			const current = source === "cwip" ? await prepareCwip({ data: { assetIds: ready.map((a) => a.id) } }) : ready;
			const operationId = randomId();
			await deliverTrackedLabels(async () => {
				if (print) await printLabelsInFrame(await buildLabelsPrintDocument(current, size, organization));
				else await (await buildLabelsPdf(current, size, organization)).save(source === "cwip" ? "HBL-CWIP-QR-Labels.pdf" : "HBL-Asset360-QR-Labels.pdf", { returnPromise: true });
			}, () => record({ data: {
				operationId,
				assetIds: ready.map((asset) => asset.id),
				action: print ? "print" : "pdf"
			} }));
			queryClient.invalidateQueries({ queryKey: ["workspace"] });
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not prepare labels");
		} finally {
			inProgress.current = false;
			setBusy(false);
		}
	}
	async function downloadPng() {
		if (!first || inProgress.current) return;
		inProgress.current = true;
		setBusy(true);
		try {
			const current = source === "cwip" ? (await prepareCwip({ data: { assetIds: [first.id] } }))[0] : first;
			const link = document.createElement("a");
			link.href = await labelQr(current);
			link.download = `${first.asset_id}-qr.png`;
			const operationId = randomId();
			await deliverTrackedLabels(() => link.click(), () => record({ data: {
				operationId,
				assetIds: [first.id],
				action: "png"
			} }));
			queryClient.invalidateQueries({ queryKey: ["workspace"] });
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not download QR code");
		} finally {
			inProgress.current = false;
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
			className: "max-h-[90svh] overflow-y-auto sm:max-w-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, { children: "QR labels" }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							ready.length,
							" ",
							ready.length === 1 ? "asset" : "assets",
							" selected"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: size,
						onValueChange: (value) => setSize(value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-full sm:w-60",
							"aria-label": "Label size",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.entries(labelSizes).map(([key, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: key,
							children: value.name
						}, key)) })]
					})]
				}),
				assets.length !== ready.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					role: "status",
					className: "text-sm text-warning",
					children: [assets.length - ready.length, " assets have no QR token and will not be included."]
				}),
				ready.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-[52vh] space-y-3 overflow-y-auto pr-1",
					children: ready.map((asset) => {
						const src = previews[asset.id];
						const text = labelTextLayout(asset, size, organization);
						const length = (mm) => `${mm / layout.width * 100}cqw`;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto overflow-hidden rounded border border-border bg-card shadow-xs",
							style: {
								width: `${layout.width * scale}px`,
								maxWidth: "100%",
								containerType: "inline-size"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									aspectRatio: `${layout.width} / ${layout.height}`,
									padding: `${length(layout.paddingY)} ${length(layout.paddingX)}`,
									display: "grid",
									gridTemplateColumns: `${length(layout.qrSize)} minmax(0, 1fr)`,
									alignItems: "center",
									columnGap: length(layout.gap)
								},
								children: [src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src,
									alt: `QR code for ${asset.asset_id}`,
									style: {
										width: length(layout.qrSize),
										height: length(layout.qrSize)
									},
									className: "block shrink-0"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										width: length(layout.qrSize),
										height: length(layout.qrSize)
									},
									className: "grid shrink-0 place-items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "min-w-0 text-foreground",
									style: {
										height: length(text.heightMm),
										fontFamily: "Arial, Helvetica, sans-serif"
									},
									children: text.blocks.map((block, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											fontSize: length(block.fontPt * 25.4 / 72),
											fontWeight: block.bold ? 700 : 400,
											lineHeight: length(block.lineHeightMm),
											height: length(block.heightMm),
											marginBottom: length(layout.textGapMm),
											whiteSpace: "nowrap"
										},
										children: block.lines.map((line, lineIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: line }, lineIndex))
									}, index))
								})]
							})
						}, asset.id);
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-10 text-center text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "mx-auto mb-3" }), "No QR labels available for this selection."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap justify-end gap-2",
					children: [
						ready.length === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: downloadPng,
							disabled: busy,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "QR PNG"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => exportLabels(false),
							disabled: busy || !ready.length,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Download PDF"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => exportLabels(true),
							disabled: busy || !ready.length,
							children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {}), "Print labels"]
						})
					]
				})
			]
		})
	});
}
function CwipQrHistory({ assetId }) {
	const [page, setPage] = (0, import_react.useState)(0);
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const load = useServerFn(getCwipQrHistory);
	const result = useQuery({
		queryKey: [
			"workspace",
			user.id,
			"cwip",
			"qr-history",
			assetId,
			page
		],
		queryFn: () => load({ data: {
			assetId,
			page
		} }),
		refetchInterval: 6e4
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-6 border-t border-border pt-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display font-bold",
			children: "QR print and download history"
		}), result.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			role: "alert",
			className: "mt-3 text-sm text-destructive",
			children: [result.error.message, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => void result.refetch(),
				children: "Retry"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-xs text-muted-foreground",
				children: [result.data?.total ?? "—", " outputs · previews are not counted"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-3",
				children: result.data?.entries.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-lg border border-border p-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: p.action === "print" ? "Print labels" : p.action === "pdf" ? "Download PDF" : "QR PNG"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 break-words text-xs text-muted-foreground",
						children: [
							new Date(p.created_at).toLocaleString("en-IN"),
							" · ",
							p.created_by_name
						]
					})]
				}, p.id))
			}),
			result.data?.total === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: "No QR outputs yet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					disabled: page === 0,
					onClick: () => setPage(page - 1),
					children: "Previous history"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					disabled: !result.data || (page + 1) * 25 >= result.data.total,
					onClick: () => setPage(page + 1),
					children: "Next history"
				})]
			})
		] })]
	});
}
var ScreenAccessContext = (0, import_react.createContext)({
	role: "viewer",
	permissions: []
});
function useScreenAccess(module) {
	const { role, permissions } = (0, import_react.useContext)(ScreenAccessContext);
	return accessFor(role, module, permissions);
}
var badgeVariants = cva("inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
		secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
		destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
		outline: "text-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
var Popover = Root2$2;
var PopoverTrigger = Trigger$1;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2$2, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = Content2$2.displayName;
var Sheet = Dialog;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
/** Checkbox multi-select filter. An empty selection means all items. */
function MultiSelectFilter({ options, value, onChange, allLabel, allSelectedLabel, pluralNoun, label: fieldLabel, ariaLabel, emptyLabel = "No options available", searchable = true, disabled, className }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const showSearch = searchable;
	const visible = query.trim() ? options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase())) : options;
	const single = value.length === 1 ? options.find((o) => o.value === value[0])?.label ?? value[0] : "";
	const isFiltered = value.length > 0 && value.length < options.length;
	const buttonLabel = value.length === 0 ? allLabel : options.length > 0 && value.length === options.length ? allSelectedLabel ?? allLabel : value.length === 1 ? single : `${value.length} selected`;
	const toggle = (v) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
	const selectVisible = () => onChange(Array.from(/* @__PURE__ */ new Set([...value, ...visible.map((o) => o.value)])));
	const deselectVisible = () => {
		const visibleSet = new Set(visible.map((o) => o.value));
		onChange(value.filter((v) => !visibleSet.has(v)));
	};
	const trigger = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			type: "button",
			variant: "outline",
			disabled,
			"aria-label": ariaLabel ?? fieldLabel ?? allLabel,
			className: `w-full justify-between font-normal ${isFiltered ? "border-primary bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary" : ""} ${className ?? ""}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: buttonLabel
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-4 shrink-0 ${isFiltered ? "text-primary" : "opacity-50"}` })]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
		align: "start",
		className: "min-w-64 w-[var(--radix-popover-trigger-width)] p-0",
		children: [
			showSearch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-border p-2.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-2.5 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "h-9 pl-8 text-sm",
						placeholder: "Search values",
						value: query,
						onChange: (e) => setQuery(e.target.value)
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 border-b border-border",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: selectVisible,
					className: "px-3 py-2 text-center text-xs font-semibold text-foreground transition-colors hover:bg-accent",
					children: "Select All"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: deselectVisible,
					className: "border-l border-border px-3 py-2 text-center text-xs font-semibold text-foreground transition-colors hover:bg-accent",
					children: "Deselect All"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-h-64 overflow-y-auto p-1.5",
				children: [visible.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "p-2 text-xs text-muted-foreground",
					children: emptyLabel
				}), visible.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm hover:bg-accent",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						className: "rounded-[3px]",
						checked: value.includes(o.value),
						onCheckedChange: () => toggle(o.value)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						title: o.label,
						children: o.label
					})]
				}, o.value))]
			})
		]
	})] });
	if (!fieldLabel) return trigger;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-medium text-muted-foreground",
			children: fieldLabel
		}), trigger]
	});
}
/** Checkbox plant picker. An empty selection means "All plants". */
function PlantMultiSelect({ plants, plantNames, value, onChange, label, disabled, className, prefix = "" }) {
	const options = plants.map((p) => {
		const name = plantNames?.[p]?.trim();
		return {
			value: p,
			label: name ? `${p} — ${name}` : `${prefix}${p}`
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
		options,
		value,
		onChange,
		allLabel: "All plants",
		ariaLabel: "Filter by plant",
		emptyLabel: "No plants available",
		...label !== void 0 ? { label } : {},
		...disabled !== void 0 ? { disabled } : {},
		...className !== void 0 ? { className } : {}
	});
}
/** Shared presentation palette: distinct hues, identical on Assets and CWIP. */
var additionColors = Array.from({ length: 12 }, (_, i) => `var(--addition-${i + 1})`);
var additionGradients = additionColors.map((color) => [
	`color-mix(in oklab, ${color} 65%, var(--background))`,
	color,
	`color-mix(in oklab, ${color} 85%, var(--foreground))`
]);
function groupFor(year) {
	if (year < 2e3) return {
		name: "Up to 1999",
		start: null,
		end: 1999
	};
	if (year < 2020) {
		const start = Math.floor(year / 10) * 10;
		return {
			name: `${start}–${start + 9}`,
			start,
			end: start + 9
		};
	}
	const start = 2020 + Math.floor((year - 2020) / 5) * 5;
	return {
		name: `${start}–${start + 4}`,
		start,
		end: start + 4
	};
}
/** Aggregate already-scoped yearly summaries; never reads the asset register. */
function decadeAdditions(rows) {
	const groups = /* @__PURE__ */ new Map();
	for (const row of rows) {
		if (!/^\d{4}$/.test(row.name) || !Number.isFinite(row.count) || !Number.isFinite(row.value)) continue;
		const year = Number(row.name);
		if (year < 1) continue;
		const spec = groupFor(year);
		let group = groups.get(spec.name);
		if (!group) {
			group = {
				...spec,
				years: /* @__PURE__ */ new Map()
			};
			groups.set(spec.name, group);
		}
		const current = group.years.get(year) ?? {
			name: String(year),
			count: 0,
			value: 0
		};
		current.count += row.count;
		current.value += row.value;
		group.years.set(year, current);
	}
	return [...groups.values()].sort((a, b) => (a.start ?? -1) - (b.start ?? -1)).map((group) => {
		const years = group.start === null ? [...group.years.values()].sort((a, b) => Number(a.name) - Number(b.name)) : Array.from({ length: (group.end ?? group.start) - group.start + 1 }, (_, i) => {
			const year = group.start + i;
			return group.years.get(year) ?? {
				name: String(year),
				count: 0,
				value: 0
			};
		});
		return {
			name: group.name,
			count: years.reduce((sum, year) => sum + year.count, 0),
			value: years.reduce((sum, year) => sum + year.value, 0),
			years
		};
	});
}
var currency$1 = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0
});
function DecadeTip({ row, noun }) {
	if (!useHydrated()) return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "tooltip",
		"aria-label": `${row.name} yearly breakdown`,
		className: "fixed right-4 top-4 z-[100] w-[340px] max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover p-4 text-xs text-popover-foreground shadow-xl",
		style: {
			maxHeight: "calc(100vh - 2rem)",
			overflowY: "auto"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 font-bold",
				children: row.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: noun }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.count.toLocaleString("en-IN") })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full tabular-nums",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "pb-2 text-left",
							children: "Year"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "pb-2 text-right",
							children: "Count"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "pb-2 text-right",
							children: "End book val"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: row.years.map((year) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "py-1",
						children: year.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right",
						children: year.count.toLocaleString("en-IN")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right",
						children: currency$1.format(year.value)
					})
				] }, year.name)) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 flex justify-between gap-3 border-t border-border pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total End book val" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: currency$1.format(row.value) })]
			})
		]
	}), document.body);
}
function DecadeAdditionsChart({ years, noun = "Assets" }) {
	const gradientId = `decade-${(0, import_react.useId)().replace(/:/g, "")}`;
	const data = (0, import_react.useMemo)(() => decadeAdditions(years), [years]);
	const [focused, setFocused] = (0, import_react.useState)(null);
	const focusedRow = data.find((row) => row.name === focused);
	if (!data.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-10 text-center text-sm text-muted-foreground",
		children: "No dated records in this selection."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "region",
		"aria-label": "Year-wise additions chart",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-[180px]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data,
						margin: {
							top: 24,
							left: 4,
							right: 12
						},
						accessibilityLayer: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: additionGradients.map(([light, middle, deep], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: `${gradientId}-${i}`,
								x1: "0",
								y1: "0",
								x2: "1",
								y2: "1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: light
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "18%",
										stopColor: middle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: deep
									})
								]
							}, i)) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								vertical: false,
								stroke: "var(--border)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "name",
								tick: {
									fontSize: 10,
									fill: "var(--foreground)"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								width: 52,
								tickFormatter: shortInr,
								tick: {
									fontSize: 10,
									fill: "var(--muted-foreground)"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								allowEscapeViewBox: {
									x: true,
									y: true
								},
								wrapperStyle: {
									zIndex: 100,
									pointerEvents: "none"
								},
								content: ({ active, payload }) => active && payload?.[0]?.payload && !focusedRow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecadeTip, {
									row: payload[0].payload,
									noun
								}) : null
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Bar, {
								isAnimationActive: false,
								dataKey: "value",
								radius: [
									4,
									4,
									1,
									1
								],
								maxBarSize: 20,
								children: [data.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: `url(#${gradientId}-${i % additionGradients.length})` }, row.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelList, {
									dataKey: "count",
									position: "top",
									style: {
										fontSize: 10,
										fill: "var(--foreground)",
										fontWeight: 600
									}
								})]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 flex flex-wrap justify-center gap-1",
				children: data.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-label": `${row.name} yearly breakdown`,
					className: "rounded-lg border border-border bg-background/50 px-2 py-1 text-[10px] tabular-nums focus-visible:outline-2 focus-visible:outline-ring",
					onMouseEnter: () => setFocused(row.name),
					onMouseLeave: () => setFocused(null),
					onFocus: () => setFocused(row.name),
					onBlur: () => setFocused(null),
					onClick: () => setFocused(focused === row.name ? null : row.name),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-2 inline-block size-2 rounded-full",
							style: { background: `linear-gradient(135deg, ${additionGradients[i % additionGradients.length]?.join(", ")})` }
						}),
						row.name,
						" · ",
						row.count.toLocaleString("en-IN"),
						" ",
						noun.toLowerCase()
					]
				}, row.name))
			}),
			focusedRow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecadeTip, {
				row: focusedRow,
				noun
			})
		]
	});
}
/** All Asset QR Report API response keys with readable labels, in the API document's order. Values live in assets.sap_fields. */
var sapReportFields = [
	["BUKRS", "Company Code"],
	["ANLN0", "Internal Asset Number"],
	["ANLN1", "Asset Number"],
	["ANLN2", "Asset Sub-number"],
	["ANLKL", "Asset Class"],
	["TXT50", "Asset Description"],
	["GSBER", "Business Area"],
	["KTANSW", "Balance Sheet APC Account"],
	["KANSW", "Acquisition Value"],
	["KUMAFA", "Accumulated Depreciation"],
	["BUCHWERT", "Book Value"],
	["AFABE", "Depreciation Area"],
	["AKTIV", "Capitalization Date"],
	["ERGSO", "Balance Sheet Item"],
	["XANLGR", "Asset Group Indicator"],
	["BTR1", "Separate Cumulative Acquisition Value"],
	["BTR2", "Separate Cumulative Ordinary Depreciation"],
	["BTR3", "Write-ups"],
	["BTR4", "Transfer Accumulated Depreciation"],
	["BTR5", "Cumulative Special Depreciation"],
	["BTR6", "Start Book Value"],
	["BTR7", "Cumulative Unplanned Depreciation"],
	["BTR8", "Planned Depreciation"],
	["BTR9", "Cumulative Transfer Reserve"],
	["BTR10", "Planned Special Depreciation"],
	["BTR11", "Planned Unplanned Depreciation"],
	["BTR12", "Planned Transfer Reserve"],
	["BTR13", "Transfer Special Depreciation"],
	["BTR14", "Transfer Unplanned Depreciation"],
	["BTR15", "Transfer Manual Depreciation"],
	["BTR16", "Transfer Ordinary Depreciation"],
	["BTR17", "End Book Value"],
	["BTR18", "Cumulative Ordinary Depreciation"],
	["BTR19", "Planned Ordinary Depreciation"],
	["BTR20", "Acquisition / Transfer Reserve"],
	["BTR21", "Cumulative Acquisition Value"],
	["BTR22", "Accumulated Depreciation (BTR22)"],
	["BTR23", "Planned Depreciation (BTR23)"],
	["BTR24", "Depreciation Transfer-Out"],
	["BTR25", "Depreciation Transfer-In"],
	["WAERS", "Currency"],
	["AFASL", "Depreciation Key"],
	["AFABG", "Depreciation Calculation Start Date"],
	["SAFBG", "Special Depreciation Start Date"],
	["DAUER", "Useful Life"],
	["MENGE", "Asset Quantity"],
	["MEINS", "Base Unit of Measure"],
	["WERKS", "Plant"],
	["PLT_NAME", "Plant - Short Name"],
	["KOSTL", "Cost Center"],
	["STORT", "Asset Location"],
	["LIFNR", "Supplier Number"],
	["POSNR", "WBS Element"],
	["ZZACCQ", "Acquisition Amount"],
	["ZZTRANS_OUT", "Transfer-Out Amount"],
	["ZZTRANS_IN", "Transfer-In Amount"],
	["ZZSCARP", "Scrap Amount"],
	["ZZSALES", "Sales Amount"],
	["ZZDADDITION", "Depreciation Addition"],
	["ZZDTRANS_OUT", "Depreciation Transfer-Out (ZZ)"],
	["ZZDTRANS_IN", "Depreciation Transfer-In (ZZ)"],
	["ZZDSCARP", "Depreciation Scrap"],
	["ZZDSALES", "Depreciation Sales"],
	["TXA50", "Asset Description (Additional Text)"],
	["SERNR", "Serial Number"],
	["INVNR", "Inventory Number"],
	["PRCTR", "Profit Center"],
	["NAME1", "Supplier Name"],
	["EXP_LIFE", "Expected Useful Life"],
	["REM_LIFE", "Remaining Useful Life"],
	["ZASSET_TYPE", "Asset Type"],
	["ZASSET_CAT", "Asset Category"],
	["ZASSET_STAT", "Status"]
];
var full = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0
});
var tileIcons = {
	"Plant & Machinery": Factory,
	Computers: Laptop,
	"Factory Equimt": Cog,
	Vehicles: Car,
	"D G SET": Fuel,
	"Fur & Fixtures": Sofa,
	"Weighing Scales": Scale,
	"Dies&Jigs": Hammer,
	"Ofc Equip": Printer,
	Software: CodeXml,
	"LAND & BUILDINGS": Building2,
	Others: Shapes
};
var tileTones = [
	"#2563EB",
	"#0EA5E9",
	"#10B981",
	"#F59E0B",
	"#8B5CF6",
	"#EC4899",
	"#14B8A6",
	"#F97316",
	"#6366F1",
	"#06B6D4",
	"#A855F7"
];
/** Fixed colour per asset class tile, shared by the tiles and the asset table rows. */
function classTone(tileName) {
	const i = assetClassTiles.indexOf(tileName);
	return i < 0 ? "#94A3B8" : tileTones[i % tileTones.length];
}
var assetClassTone = (className) => classTone(className ? tileForName(className) : "Others");
function summaryValueInsights(s) {
	const months = summaryMonths(s, (/* @__PURE__ */ new Date()).getFullYear());
	const sections = [
		{
			title: "Asset class tiles (End book val)",
			headings: [
				"Tile",
				"Assets",
				"End book val"
			],
			rows: [[
				"All assets",
				s.total,
				Math.round(s.totalValue)
			], ...s.tiles.map((t) => [
				t.name,
				t.count,
				Math.round(t.value)
			])]
		},
		{
			title: "Top 20 profit centres",
			headings: [
				"Profit centre",
				"Assets",
				"End book val"
			],
			rows: s.profit.map((r) => [
				r.name,
				r.count,
				Math.round(r.value)
			])
		},
		{
			title: "Top 20 assets",
			headings: [
				"Description",
				"Asset class name",
				"Plant",
				"End book val"
			],
			rows: s.equipmentBars.map((r) => [
				r.name,
				r.details?.find((d) => d[0] === "Asset class name")?.[1] ?? "",
				r.details?.find((d) => d[0] === "Plant")?.[1] ?? "",
				Math.round(r.value)
			])
		},
		{
			title: "Top 20 cost centres",
			headings: [
				"Cost centre",
				"Assets",
				"End book val"
			],
			rows: s.cost.map((r) => [
				r.name,
				r.count,
				Math.round(r.value)
			])
		},
		{
			title: "Year wise adding",
			headings: [
				"Year",
				"Assets",
				"End book val"
			],
			rows: decadeAdditions(s.years).map((r) => [
				r.name,
				r.count,
				Math.round(r.value)
			])
		},
		{
			title: `Month wise adding ${(/* @__PURE__ */ new Date()).getFullYear()}`,
			headings: [
				"Month",
				"Assets",
				"End book val"
			],
			rows: months.map((r) => [
				r.name,
				r.count,
				Math.round(r.value)
			])
		}
	];
	return {
		tiles: s.tiles,
		totalValue: s.totalValue,
		profit: s.profit,
		cost: s.cost,
		equipmentBars: s.equipmentBars.map((r) => ({
			...r,
			details: r.details ?? []
		})),
		years: s.years,
		monthly: s.months,
		sections
	};
}
var cardWashes = {
	sky: "linear-gradient(135deg, color-mix(in oklab, #38BDF8 22%, var(--card)) 0%, color-mix(in oklab, #5EEAD4 18%, var(--card)) 100%)",
	peach: "linear-gradient(135deg, color-mix(in oklab, #FDBA74 26%, var(--card)) 0%, color-mix(in oklab, #C4B5FD 20%, var(--card)) 100%)",
	rose: "linear-gradient(135deg, color-mix(in oklab, #F9A8D4 26%, var(--card)) 0%, color-mix(in oklab, #FBCFE8 14%, var(--card)) 100%)",
	violet: "linear-gradient(135deg, color-mix(in oklab, #93C5FD 26%, var(--card)) 0%, color-mix(in oklab, #C4B5FD 26%, var(--card)) 100%)",
	mint: "linear-gradient(135deg, color-mix(in oklab, #99F6E4 24%, var(--card)) 0%, color-mix(in oklab, #BAE6FD 22%, var(--card)) 100%)"
};
var cardEdges = {
	sky: "#7DD3FC",
	peach: "#FDBA74",
	rose: "#F9A8D4",
	violet: "#A5B4FC",
	mint: "#5EEAD4"
};
function Card({ title, subtitle, children, action, tone = "sky" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-pdf-card": true,
		className: "insight-card relative h-full min-w-0 rounded-xl border shadow-sm transition hover:z-20 hover:shadow-lg",
		style: {
			background: cardWashes[tone],
			borderColor: cardEdges[tone]
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "inline-block border-b-2 pb-1 font-display text-sm font-bold tracking-tight",
						style: { borderColor: cardEdges[tone] },
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-[11px] text-muted-foreground",
						children: subtitle
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-pdf-exclude": true,
					children: action
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2",
				children
			})]
		})
	});
}
var monthSpectrum = additionColors;
var pillColors = [
	"#2563EB",
	"#14A38B",
	"#3E9A5C",
	"#E8962E",
	"#9B51C9",
	"#DC4B5C",
	"#3B8CF0",
	"#17AFC2",
	"#C9962F",
	"#6366F1"
];
function BarTip({ active, payload }) {
	const row = payload?.[0]?.payload;
	if (!active || !row) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-[260px] max-w-[80vw] rounded-xl border border-border bg-popover p-3 text-xs text-popover-foreground shadow-lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-1.5 break-words font-semibold text-foreground",
				children: row.name
			}),
			(row.details ?? [["Assets", row.count.toLocaleString("en-IN")]]).map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "shrink-0 text-muted-foreground",
					children: k
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 break-words text-right font-medium",
					children: v || "—"
				})]
			}, k)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1.5 flex justify-between gap-4 border-t border-border pt-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground",
					children: "End book val"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-bold",
					children: full.format(row.value)
				})]
			})
		]
	});
}
function ValueBars({ data, gradient, spectrum, highlight }) {
	const chartId = `month-${(0, import_react.useId)().replace(/:/g, "")}`;
	if (!data.length || !spectrum && data.every((d) => !d.value && !d.count)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-10 text-center text-sm text-muted-foreground",
		children: "No data yet"
	});
	if (spectrum) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-[180px]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				margin: {
					top: 20,
					left: 4,
					right: 8
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: spectrum.map((color, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${chartId}-${i}`,
						x1: "0",
						y1: "0",
						x2: "0",
						y2: "1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: `color-mix(in oklab, ${color} 70%, var(--background))`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "45%",
								stopColor: color
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: `color-mix(in oklab, ${color} 85%, var(--foreground))`
							})
						]
					}, color)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						vertical: false,
						stroke: "var(--border)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "name",
						interval: 0,
						angle: -45,
						textAnchor: "end",
						height: 40,
						tick: {
							fontSize: 10,
							fill: "var(--foreground)"
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						tickFormatter: shortInr,
						width: 48,
						tick: {
							fontSize: 10,
							fill: "var(--muted-foreground)"
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						allowEscapeViewBox: {
							x: false,
							y: true
						},
						wrapperStyle: { zIndex: 50 },
						content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarTip, {}),
						cursor: {
							fill: "var(--muted)",
							opacity: .4
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Bar, {
						isAnimationActive: false,
						dataKey: "value",
						radius: [
							4,
							4,
							1,
							1
						],
						maxBarSize: 20,
						children: [data.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
							fill: `url(#${chartId}-${i % spectrum.length})`,
							fillOpacity: 1,
							stroke: i === highlight ? "var(--foreground)" : "none",
							strokeWidth: i === highlight ? 2 : 0
						}, d.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelList, {
							dataKey: "count",
							position: "top",
							style: {
								fontSize: 10,
								fill: "var(--foreground)",
								fontWeight: 600
							}
						})]
					})
				]
			})
		})
	});
	const max = Math.max(...data.map((d) => d.value), 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-1.5",
		children: data.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "group/bar relative",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-1 flex items-baseline justify-between gap-3 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 truncate font-semibold text-foreground",
						title: d.name,
						children: d.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 font-bold tabular-nums text-foreground",
						children: shortInr(d.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-3 overflow-hidden rounded-full border border-white/70 shadow-[inset_0_1px_3px_rgba(0,0,0,0.08)]",
					style: { background: "color-mix(in oklab, white 75%, transparent)" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full transition-all",
						style: {
							width: `${Math.max(4, d.value / max * 100)}%`,
							background: `linear-gradient(180deg, color-mix(in oklab, ${pillColors[i % pillColors.length]} 55%, white) 0%, ${pillColors[i % pillColors.length]} 70%)`,
							boxShadow: `0 2px 6px -1px color-mix(in oklab, ${pillColors[i % pillColors.length]} 55%, transparent), inset 0 1px 0 rgba(255,255,255,0.5)`
						}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute left-0 top-full z-50 mt-1 hidden group-hover/bar:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarTip, {
						active: true,
						payload: [{ payload: d }]
					})
				})
			]
		}, `${d.name}-${i}`))
	});
}
function ValueInsights({ insights, total, selected, onSelect, onAsset, detailTile }) {
	const sameAs = (codes) => codes.length > 0 && codes.length === selected.length && codes.every((c) => selected.includes(c));
	const yearOptions = [.../* @__PURE__ */ new Set([(/* @__PURE__ */ new Date()).getFullYear(), ...insights.years.map((y) => Number(y.name))])].sort((a, b) => b - a);
	const tiles = detailTile ? [{
		name: detailTile,
		count: total,
		value: insights.totalValue,
		codes: selected
	}] : [{
		name: "All assets",
		count: total,
		value: insights.totalValue,
		codes: []
	}, ...insights.tiles];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			"data-pdf-card": true,
			"aria-label": "Asset class tiles",
			className: "dashboard-tiles grid gap-2",
			"data-single": tiles.length === 1,
			children: tiles.map((t, i) => {
				const Icon = i === 0 ? Layers : tileIcons[t.name] ?? Shapes;
				const tone = i === 0 ? "var(--primary)" : classTone(t.name);
				const active = i === 0 ? selected.length === 0 : sameAs(t.codes);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: i > 0 && !t.codes.length,
					onClick: () => onSelect(i === 0 ? [] : t.codes, t.name),
					title: full.format(t.value),
					className: `group relative min-w-0 overflow-hidden dashboard-tile rounded-xl border p-2 text-left transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-default disabled:opacity-60 disabled:hover:translate-y-0 ${active ? "ring-2 ring-primary/40 shadow-lg" : "shadow-sm"}`,
					style: {
						background: `linear-gradient(135deg, color-mix(in oklab, ${tone} 20%, var(--card)) 0%, color-mix(in oklab, ${tone} 6%, var(--card)) 100%)`,
						borderColor: active ? "var(--primary)" : `color-mix(in oklab, ${tone} 40%, transparent)`
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute inset-x-0 top-0 h-1",
							style: { background: tone }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dashboard-tile-top",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-5 shrink-0 place-items-center rounded-md",
									style: {
										background: `color-mix(in oklab, ${tone} 22%, var(--card))`,
										color: tone
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "dashboard-tile-label",
									children: t.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "dashboard-tile-count",
									children: t.count.toLocaleString("en-IN")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "dashboard-tile-amount",
							title: full.format(t.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndianRupee, { className: "size-3 shrink-0" }), shortInr(t.value).replace("₹", "")]
						})
					]
				}, t.name);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"data-pdf-card": true,
			className: "grid gap-3 md:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					tone: "sky",
					title: "Top 20 Profit Centres",
					subtitle: "Ranked by End book val",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValueBars, {
						data: insights.profit,
						gradient: "profit"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					tone: "peach",
					title: "Top 20 Assets",
					subtitle: "Assets with the highest End book val",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValueBars, {
						data: insights.equipmentBars,
						gradient: "equip"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					tone: "rose",
					title: "Top 20 Cost Centres",
					subtitle: "Ranked by End book val",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValueBars, {
						data: insights.cost,
						gradient: "cost"
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "dashboard-additions grid gap-3 md:grid-cols-2",
			"aria-label": "Year and month additions",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				tone: "violet",
				title: "Year wise adding",
				subtitle: "End book val by Capitalized On · up to 1999, decades to 2019, then five-year groups · tooltip shows each year",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecadeAdditionsChart, { years: insights.years })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyAdditionsCard, {
				months: insights.monthly ?? yearOptions.flatMap((y) => addedByMonth(insights.dated ?? [], y).map((m, i) => ({
					key: `${y}-${String(i + 1).padStart(2, "0")}`,
					count: m.count,
					value: m.value
				}))),
				years: yearOptions,
				title: "Month wise adding",
				noun: "Assets"
			})]
		})
	] });
}
/** Shared monthly summary presentation for both dashboards; never uses the visible table page. */
function MonthlyAdditionsCard({ months, years, title = "Month-wise additions", noun = "CWIP records" }) {
	const now = /* @__PURE__ */ new Date();
	const [year, setYear] = (0, import_react.useState)(now.getFullYear());
	const options = [.../* @__PURE__ */ new Set([now.getFullYear(), ...years])].filter(Number.isFinite).sort((a, b) => b - a);
	const rows = summaryMonths({ months }, year).map((row) => ({
		...row,
		details: [[noun, row.count.toLocaleString("en-IN")]]
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		tone: "mint",
		title,
		subtitle: `Jan–Dec ${year} by Capitalized On · labels show record count`,
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value: String(year),
			onValueChange: (v) => setYear(Number(v)),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				className: "h-7 w-[90px] text-xs",
				"aria-label": "Month wise year",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: String(y),
				children: y
			}, y)) })]
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValueBars, {
			data: rows,
			spectrum: monthSpectrum,
			highlight: year === now.getFullYear() ? now.getMonth() : void 0
		})
	});
}
var currency = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0
});
var colors = [
	"#2563EB",
	"#7C3AED",
	"#06B6D4",
	"#EC4899",
	"#10B981"
];
var tone = (code) => colors[[...code].reduce((n, c) => n + c.charCodeAt(0), 0) % colors.length];
var adapted = (r) => ({
	...r,
	asset_id: cwipAssetId(r)
});
function CwipScreen({ dashboard = false, workspace }) {
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const search = useSearch({ strict: false });
	const navigate = useNavigate();
	const base = {
		plants: search.cwipPlants ?? [],
		profits: search.cwipProfits ?? [],
		costs: search.cwipCosts ?? [],
		classes: search.cwipClasses ?? [],
		status: search.cwipStatus ?? ["active"],
		q: search.cwipQ ?? ""
	};
	const tile = dashboard ? search.cwipTile : void 0;
	const filters = {
		...cwipDetailFilters(base, tile),
		q: tile ? search.cwipDetailQ ?? base.q : base.q
	};
	const cards = (0, import_react.useRef)(null);
	const page = Math.max(0, Math.floor(search.cwipPage ?? 0));
	const update = (f, p = 0) => {
		navigate({
			to: dashboard ? "/cwip-dashboard" : "/cwip",
			search: {
				cwipTile: tile,
				cwipPlants: f.plants,
				cwipProfits: f.profits,
				cwipCosts: f.costs,
				cwipClasses: tile ? base.classes : f.classes,
				cwipStatus: f.status,
				cwipQ: tile ? base.q : f.q,
				cwipDetailQ: tile ? f.q : void 0,
				cwipPage: p
			},
			replace: true
		});
	};
	const load = useServerFn(readCwip);
	const run = useServerFn(syncCwip);
	const qc = useQueryClient();
	const editable = useScreenAccess("cwip").edit;
	const cwipView = useScreenAccess("cwip").view;
	const canLabel = useScreenAccess("qr").edit && cwipView;
	const options = useQuery({
		queryKey: [
			"workspace",
			user.id,
			"cwip",
			"options"
		],
		queryFn: () => load({ data: {
			mode: "options",
			filters: {
				...defaultCwipFilters(),
				status: []
			}
		} }),
		staleTime: 6e4,
		refetchInterval: 6e4
	});
	const summary = useQuery({
		queryKey: [
			"workspace",
			user.id,
			"cwip",
			"summary",
			filters
		],
		queryFn: () => load({ data: {
			mode: "summary",
			filters
		} }),
		staleTime: 6e4,
		refetchInterval: 6e4
	});
	const rows = useQuery({
		queryKey: [
			"workspace",
			user.id,
			"cwip",
			"page",
			filters,
			page
		],
		queryFn: () => load({ data: {
			mode: "page",
			filters,
			offset: page * 100,
			limit: 100
		} }),
		staleTime: 6e4,
		refetchInterval: 6e4
	});
	const mutation = useMutation({
		mutationFn: () => run(),
		onSuccess: (r) => {
			toast.success(`CWIP sync: ${r.inserted} new, ${r.updated} updated, ${r.skipped} unchanged`);
			qc.invalidateQueries({ queryKey: [
				"workspace",
				user.id,
				"cwip"
			] });
		},
		onError: (e) => {
			toast.error(e.message);
			qc.invalidateQueries({ queryKey: [
				"workspace",
				user.id,
				"cwip"
			] });
		}
	});
	const [hidden, setHidden] = (0, import_react.useState)([]);
	const [exporting, setExporting] = (0, import_react.useState)(false);
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [picked, setPicked] = (0, import_react.useState)([]);
	const [labels, setLabels] = (0, import_react.useState)([]);
	const [labelsOpen, setLabelsOpen] = (0, import_react.useState)(false);
	const selectedIds = picked.map((r) => r.id);
	const selectRows = (ids) => setPicked([...new Map([...picked, ...rows.data?.rows ?? []].filter((r) => ids.includes(r.id)).map((r) => [r.id, r])).values()]);
	const openLabels = (records) => {
		setLabels(records.map(cwipLabel));
		setLabelsOpen(true);
	};
	const columns = cwipColumns.filter((c) => !hidden.includes(c.heading));
	const groups = summary.data?.groups ?? [];
	async function download() {
		setExporting(true);
		try {
			const all = [];
			let total = Infinity;
			while (all.length < total) {
				const r = await load({ data: {
					mode: "page",
					filters,
					offset: all.length,
					limit: 1e3
				} });
				if (total !== Infinity && r.total !== total) throw new Error("CWIP changed during export. Please retry.");
				total = r.total;
				if (!r.rows.length && all.length < total) throw new Error("CWIP export is incomplete. Please retry.");
				all.push(...r.rows);
			}
			await exportAssetRegisterXlsx(all.map(adapted), {
				columns,
				workspace: `${workspace} • ${JSON.stringify(filters)}`,
				title: "CWIP Register",
				filename: "cwip-register",
				status: (r) => String(r["status"] ?? "")
			});
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "CWIP export failed");
		} finally {
			setExporting(false);
		}
	}
	async function downloadPdf() {
		setExporting(true);
		try {
			if (!cards.current) throw new Error("Dashboard is not ready");
			await downloadDashboardCards(cards.current, tile ? `CWIP Dashboard - ${tile}` : "CWIP Dashboard", workspace);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "CWIP PDF failed");
		} finally {
			setExporting(false);
		}
	}
	const error = rows.error ?? summary.error ?? options.error;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 soft-enter",
		children: [
			dashboard && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WorkspacePageTitle, { children: [tile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/cwip-dashboard",
					search: {
						...search,
						cwipTile: void 0,
						cwipDetailQ: void 0,
						cwipPage: 0
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Back to Dashboard"]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display font-bold",
				children: tile ? `CWIP Dashboard - ${tile}` : "CWIP Dashboard"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WorkspacePageActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				disabled: exporting || summary.isFetching || rows.isFetching || !rows.data?.total || !!error,
				onClick: () => void download(),
				children: "Download Excel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				disabled: exporting || summary.isFetching || !summary.data?.total || !!error,
				onClick: () => void downloadPdf(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Download PDF"]
			})] })] }),
			!tile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: ["Get IN95 series (CWIP)", summary.data?.lastSyncedAt ? ` • Last synced ${new Date(summary.data.lastSyncedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST` : ""]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled: !editable || mutation.isPending,
					onClick: () => mutation.mutate(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: mutation.isPending ? "animate-spin" : "" }), mutation.isPending ? "Syncing CWIP…" : "Sync CWIP"]
				}) })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-panel compact-filter-card compact-filter-row rounded-xl p-3",
				children: [[
					"plants",
					"profits",
					"costs",
					"classes"
				].map((kind, i) => {
					const names = [
						"plants",
						"profit centres",
						"cost centres",
						"asset classes"
					];
					const choices = new Map((options.data?.groups ?? []).filter((g) => g.kind === kind).map((g) => [g.code, {
						value: g.code,
						label: g.code && g.label && g.label !== g.code ? `${g.code} - ${g.label}` : g.code || g.label || "Unknown"
					}]));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
						ariaLabel: `CWIP ${names[i]}`,
						options: [...choices.values()],
						value: filters[kind],
						onChange: (v) => update({
							...filters,
							[kind]: v
						}),
						allLabel: `All ${names[i]}`
					}, kind);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
					ariaLabel: "CWIP status",
					allLabel: "All statuses",
					options: [
						"active",
						"inactive",
						"retired",
						"disposed"
					].map((value) => ({
						value,
						label: value[0].toUpperCase() + value.slice(1)
					})),
					value: filters.status,
					onChange: (v) => update({
						...filters,
						status: v
					})
				})]
			})] }),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "flex flex-wrap items-center gap-3 text-sm text-destructive",
				children: [error.message, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => {
						rows.refetch();
						summary.refetch();
						options.refetch();
					},
					children: "Retry"
				})]
			}),
			dashboard && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: cards,
				className: "space-y-3",
				"aria-label": "Dashboard cards",
				"aria-busy": summary.isPending,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-pdf-card": true,
						className: "dashboard-tiles grid gap-2",
						"data-single": !!tile,
						children: !tile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
							label: "All CWIP",
							count: summary.data?.total,
							value: summary.data?.value,
							code: "all",
							onClick: () => void navigate({
								to: "/cwip-dashboard",
								search: {
									...search,
									cwipTile: "All CWIP",
									cwipPage: 0
								}
							})
						}), groups.filter((g) => g.kind === "classes").map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
							label: `${g.code} - ${g.label}`,
							count: g.count,
							value: g.value,
							code: g.code,
							onClick: () => void navigate({
								to: "/cwip-dashboard",
								search: {
									...search,
									cwipTile: g.code,
									cwipPage: 0
								}
							})
						}, g.code))] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
							label: tile === "All CWIP" ? tile : `${tile} - ${groups.find((g) => g.kind === "classes" && g.code === tile)?.label ?? ""}`,
							count: summary.data?.total,
							value: summary.data?.value,
							code: tile,
							onClick: () => {}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "dashboard-additions cwip-chart-row grid gap-2",
						"aria-label": "Year and month additions",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupCard, {
								title: "CWIP ageing",
								subtitle: "Age from Capitalized On (AKTIV) • counts and End book val",
								kind: "ageing",
								groups,
								tone: "peach"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								title: "Year-wise additions",
								subtitle: "End book val by Capitalized On · up to 1999, decades to 2019, then five-year groups · tooltip shows each year",
								tone: "violet",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecadeAdditionsChart, {
									noun: "CWIP records",
									years: groups.filter((g) => g.kind === "years").map((g) => ({
										name: g.code,
										count: g.count,
										value: g.value
									}))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyAdditionsCard, {
								months: groups.filter((g) => g.kind === "months").map((g) => ({
									key: g.code,
									count: g.count,
									value: g.value
								})),
								years: groups.filter((g) => g.kind === "years").map((g) => Number(g.code))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-pdf-card": true,
						className: "grid gap-3 md:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupCard, {
								title: "Top 20 Plants",
								subtitle: "CWIP by plant",
								kind: "plants",
								groups,
								tone: "sky"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupCard, {
								title: "Top 20 Profit Centres",
								subtitle: "CWIP by profit centre",
								kind: "profits",
								groups,
								tone: "peach"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupCard, {
								title: "Top 20 Cost Centres",
								subtitle: "CWIP by cost centre",
								kind: "costs",
								groups,
								tone: "rose"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupCard, {
						title: "Top 20 Suppliers",
						subtitle: "CWIP by supplier • End book val",
						kind: "suppliers",
						groups,
						tone: "mint"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel overflow-hidden rounded-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "compact-toolbar flex flex-wrap items-center justify-between gap-2 border-b border-border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display font-bold",
							children: dashboard ? "CWIP details" : "Get IN95 series (CWIP)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: rows.data ? `${rows.data.total.toLocaleString("en-IN")} records matching` : ""
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-3 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"aria-label": "Search CWIP",
										placeholder: "Search CWIP records…",
										className: "pl-9",
										value: filters.q,
										onChange: (e) => update({
											...filters,
											q: e.target.value
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Columns3, {}), "Columns"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
									className: "max-h-80 overflow-y-auto",
									children: cwipColumns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 py-1 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											checked: !hidden.includes(c.heading),
											onCheckedChange: (v) => setHidden(v ? hidden.filter((h) => h !== c.heading) : [...hidden, c.heading])
										}), c.heading]
									}, c.heading))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: !picked.length || !canLabel,
									onClick: () => openLabels(picked),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {}),
										"QR labels (",
										picked.length,
										")"
									]
								}),
								!dashboard && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: exporting || !rows.data || !!error,
									onClick: () => void download(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), exporting ? "Preparing export…" : "Download Excel"]
								}) })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							"aria-label": "CWIP register",
							className: "w-full whitespace-nowrap text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-primary/5 text-left text-xs text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											"aria-label": "Select all displayed CWIP records",
											checked: !!rows.data?.rows.length && rows.data.rows.every((r) => selectedIds.includes(r.id)),
											onCheckedChange: (v) => selectRows(selectCwipPage(selectedIds, (rows.data?.rows ?? []).map((r) => r.id), v === true))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "sticky left-0 z-10 bg-background px-4 py-3",
										children: "Asset ID"
									}),
									columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: c.heading
									}, c.heading)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "QR prints"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Status"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.data?.rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "cursor-pointer border-t border-border",
								style: { background: `color-mix(in oklab, ${tone(r.asset_class)} 7%, var(--background))` },
								onClick: () => setSelected(r),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3",
										onClick: (e) => e.stopPropagation(),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											"aria-label": `Select CWIP ${cwipAssetId(r)}`,
											checked: selectedIds.includes(r.id),
											onCheckedChange: (v) => selectRows(v === true ? [...selectedIds, r.id] : selectedIds.filter((id) => id !== r.id))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "sticky left-0 bg-background px-4 py-3 font-bold text-primary",
										style: { borderLeft: `4px solid ${tone(r.asset_class)}` },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSelected(r),
											children: cwipAssetId(r)
										})
									}),
									columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "max-w-80 truncate px-4 py-3",
										title: registerDisplayValue(adapted(r), c),
										children: [c.heading === "Asset Class" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mr-2 inline-block size-2 rounded-full",
											style: { background: tone(r.asset_class) }
										}), registerDisplayValue(adapted(r), c)]
									}, c.heading)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-right tabular-nums",
										children: r.qr_print_count ?? 0
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "outline",
											children: r.status
										})
									})
								]
							}, r.id)) })]
						}), rows.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-busy": "true",
							className: "h-40 animate-pulse bg-muted/20"
						}) : !rows.data?.rows.length && !error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "p-10 text-center text-sm text-muted-foreground",
							children: "No CWIP records match. Sync CWIP to load the API data."
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 border-t border-border p-4 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Page ",
							page + 1,
							rows.data ? ` of ${Math.max(1, Math.ceil(rows.data.total / 100))}` : ""
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								disabled: page === 0 || rows.isPending,
								onClick: () => update(filters, page - 1),
								children: "Previous"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								disabled: !rows.data || (page + 1) * 100 >= rows.data.total,
								onClick: () => update(filters, page + 1),
								children: "Next"
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: !!selected,
				onOpenChange: (v) => !v && setSelected(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
					className: "overflow-y-auto sm:max-w-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "CWIP details" }) }), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "mt-5 font-bold text-primary",
							children: [
								cwipAssetId(selected),
								" • ",
								selected.description
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "mt-4",
							disabled: !canLabel,
							onClick: () => openLabels([selected]),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {}), "QR label"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 grid grid-cols-2 gap-4",
							children: [cwipColumns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-muted-foreground",
								children: c.heading
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 break-words text-sm",
								children: registerDisplayValue(adapted(selected), c)
							})] }, c.heading)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-muted-foreground",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.status })] })]
						}),
						cwipView && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CwipQrHistory, { assetId: selected.id }, selected.id)
					] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelDialog, {
				open: labelsOpen,
				onOpenChange: setLabelsOpen,
				assets: labels,
				organization: workspace,
				source: "cwip"
			})
		]
	});
}
function Tile({ label, count, value, code, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: "dashboard-tile min-w-0 rounded-xl border p-2 text-left shadow-sm transition hover:shadow-lg",
		style: {
			background: `linear-gradient(135deg,color-mix(in oklab, ${tone(code)} 16%, var(--card)),var(--card))`,
			borderColor: `${tone(code)}55`
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "dashboard-tile-top",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boxes, { className: "size-4 shrink-0 text-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "dashboard-tile-label",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "dashboard-tile-count",
					children: count?.toLocaleString("en-IN") ?? "—"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "dashboard-tile-amount text-primary",
			title: value === void 0 ? "—" : currency.format(value),
			children: value === void 0 ? "—" : shortInr(value)
		})]
	});
}
function GroupCard({ title, subtitle, kind, groups, tone: cardTone }) {
	let rows = groups.filter((g) => g.kind === kind);
	if (kind === "ageing") rows = [
		"0–1 yr",
		"1–2 yrs",
		"2–3 yrs",
		"3–5 yrs",
		"5+ yrs",
		"Unknown date",
		"Future date"
	].map((code) => rows.find((r) => r.code === code) ?? {
		code,
		label: "",
		kind,
		count: 0,
		value: 0
	}).filter((r) => !["Unknown date", "Future date"].includes(r.code) || r.count > 0);
	else if (kind === "years") rows.sort((a, b) => a.code.localeCompare(b.code));
	else rows = rows.slice(0, 20);
	const max = Math.max(1, ...rows.map((r) => Math.abs(r.value)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		title,
		subtitle,
		tone: cardTone,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"aria-label": title,
			className: "space-y-1.5",
			children: [rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				title: `${r.code} ${r.label} • ${r.count} records • ${currency.format(r.value)}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-1 flex justify-between gap-3 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 truncate font-medium",
						children: [r.code, r.label && !["Age", "Year"].includes(r.label) && r.label !== r.code ? ` - ${r.label}` : ""]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 font-semibold tabular-nums",
						children: currency.format(r.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-3 flex-1 rounded-full bg-background/60",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full shadow-sm",
							style: {
								width: `${Math.abs(r.value) / max * 100}%`,
								background: `linear-gradient(180deg,color-mix(in oklab, ${colors[i % colors.length]} 55%, white),${colors[i % colors.length]} 55%,color-mix(in oklab, ${colors[i % colors.length]} 80%, black))`
							}
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "w-14 text-right text-xs tabular-nums",
						children: [r.count, " items"]
					})]
				})]
			}, `${r.code}:${r.label}`)), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 py-8 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-4" }), "No CWIP records in this selection."]
			})]
		})
	});
}
var DropdownMenu = Root2$1;
var DropdownMenuTrigger = Trigger;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SubTrigger2, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = SubTrigger2.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubContent2, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = SubContent2.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal2$1, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = Content2$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = Item2.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CheckboxItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = CheckboxItem2.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = RadioItem2.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label2, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = Label2.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator2, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = Separator2.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
/** Preserve the code as the filter identity; the description is only its label. */
function assetClassFilterOptions(assets) {
	const codeColumn = assetRegisterColumns.find((c) => c.heading === "Asset Class");
	const nameColumn = assetRegisterColumns.find((c) => c.heading === "Asset Class Name");
	if (!codeColumn) return [];
	const names = /* @__PURE__ */ new Map();
	for (const asset of assets) {
		const code = registerDisplayValue(asset, codeColumn);
		const name = nameColumn ? registerDisplayValue(asset, nameColumn) : "—";
		if (code !== "—" && name !== "—" && !names.has(code)) names.set(code, name);
	}
	return registerFilterOptions(assets, codeColumn).map((value) => ({
		value,
		label: names.has(value) ? `${value} - ${names.get(value)}` : value
	}));
}
function selectedFilterSummary(label, allLabel, values) {
	return values.length ? `${label}: ${values.join(", ")}` : allLabel;
}
var headings = assetRegisterColumns.map((c) => c.heading);
var PRIMARY = [
	"Plant",
	"Asset Class",
	"Location"
];
function AssetRegister({ assets, allAssets, search, setSearch, hidden, onHiddenChange, selected, setSelected, onAsset, onEdit, onLabels, workspace, loading = false }) {
	const canEdit = useScreenAccess("assets").edit;
	const canLabel = useScreenAccess("qr").edit;
	const canExport = useScreenAccess("excel").view;
	const [filters, setFilters] = (0, import_react.useState)({});
	const [status, setStatus] = (0, import_react.useState)(["active"]);
	const [page, setPage] = (0, import_react.useState)(0);
	const localOptions = (0, import_react.useMemo)(() => Object.fromEntries(assetRegisterColumns.filter((c) => PRIMARY.includes(c.heading)).map((c) => {
		if (c.heading === "Asset Class") return [c.heading, assetClassFilterOptions(allAssets)];
		const values = registerFilterOptions(allAssets, c);
		if (c.heading === "Plant") {
			const names = /* @__PURE__ */ new Map();
			for (const a of allAssets) {
				const code = registerDisplayValue(a, c);
				const nameCol = assetRegisterColumns.find((x) => x.heading === "Plant Name");
				const name = nameCol ? registerDisplayValue(a, nameCol) : "—";
				if (code !== "—" && name !== "—" && !names.has(code)) names.set(code, name);
			}
			return [c.heading, values.map((v) => ({
				value: v,
				label: names.has(v) ? `${v} - ${names.get(v)}` : v
			}))];
		}
		return [c.heading, values.map((v) => ({
			value: v,
			label: v
		}))];
	})), [allAssets]);
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const requested = {
		types: filters["Asset Class"] ?? [],
		plants: filters["Plant"] ?? [],
		locations: filters["Location"] ?? [],
		status,
		q: search.trim(),
		register: true
	};
	const choices = useQuery(assetOptionsQuery(user.id));
	const result = useQuery(assetPageQuery(user.id, requested, page, 100));
	const options = choices.data ? {
		"Plant": choices.data.plants,
		"Asset Class": choices.data.assetClasses,
		"Location": choices.data.locations
	} : localOptions;
	const statusOptions = [{
		value: "active",
		label: "Active"
	}, {
		value: "inactive",
		label: "Inactive"
	}];
	const active = Object.entries(filters).filter(([, v]) => v.length);
	const shown = result.data?.assets ?? [];
	const pageCount = Math.max(1, Math.ceil((result.data?.total ?? 0) / 100)), current = page;
	const rows = shown;
	const [exporting, setExporting] = (0, import_react.useState)(false);
	const [pickedRows, setPickedRows] = (0, import_react.useState)([]);
	const exportRows = async () => {
		setExporting(true);
		try {
			const rows = await exportMatchingAssets(requested);
			await exportAssetRegisterXlsx(rows, {
				columns: visible,
				workspace: workspace ?? "HBL Asset360",
				status: (a) => assetSapStatus(a)
			});
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not export assets");
		} finally {
			setExporting(false);
		}
	};
	const visible = assetRegisterColumns.filter((c) => !hidden.includes(c.heading));
	const setFilter = (h, v) => {
		setFilters((f) => ({
			...f,
			[h]: v
		}));
		setPage(0);
	};
	const hasFilters = Boolean(search) || status.length > 0 || active.length > 0;
	const reset = () => {
		setSearch("");
		setFilters({});
		setStatus(["active"]);
		setPage(0);
	};
	const picked = [...new Map([...pickedRows, ...shown].filter((a) => selected.includes(a.id)).map((a) => [a.id, a])).values()];
	const selectRows = (ids) => {
		setPickedRows([...new Map([...pickedRows, ...shown].filter((a) => ids.includes(a.id)).map((a) => [a.id, a])).values()]);
		setSelected(ids);
	};
	const filterFor = (h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
		label: h,
		ariaLabel: `Filter by ${h}`,
		options: options[h] ?? [],
		value: filters[h] ?? [],
		onChange: (v) => setFilter(h, v),
		allLabel: `All`,
		className: "bg-card/60"
	}, h);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 soft-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-label": "Asset filters",
			className: "compact-filter-card rounded-xl border border-glass-border bg-glass p-4 shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-toolbar flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative min-w-64 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-10 bg-card/60 pl-9",
							placeholder: "Search asset, plant, location, cost center…",
							value: search,
							onChange: (e) => {
								setSearch(e.target.value);
								setPage(0);
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "gradientOutline",
						onClick: reset,
						disabled: !hasFilters,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), "Reset"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: exporting || !canExport || !result.data?.total,
						onClick: () => void exportRows(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), exporting ? "Preparing export…" : "Export"]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "gradientOutline",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {}),
								"Columns",
								hidden.length ? ` (${headings.length - hidden.length}/${headings.length})` : ""
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
						align: "end",
						className: "max-h-96 w-64 overflow-y-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-2 py-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => onHiddenChange([]),
									children: "Show all"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
							headings.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-accent/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									className: "size-4 accent-primary",
									checked: !hidden.includes(h),
									onChange: (e) => onHiddenChange(e.target.checked ? hidden.filter((x) => x !== h) : [...hidden, h])
								}), h]
							}, h))
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => onLabels(picked),
						disabled: !picked.length || !canLabel,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {}),
							"QR labels (",
							picked.length,
							")"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-filter-row mt-2",
				children: [PRIMARY.map(filterFor), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
					label: "Status",
					options: statusOptions,
					value: status,
					onChange: (v) => {
						setStatus(v);
						setPage(0);
					},
					allLabel: "All",
					className: "bg-card/60"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-label": "Asset table",
			className: "overflow-hidden rounded-xl border border-glass-border bg-glass shadow-sm",
			children: [
				(result.error || choices.error) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					role: "alert",
					className: "p-4 text-sm text-destructive",
					children: [(result.error ?? choices.error)?.message, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => {
							result.refetch();
							choices.refetch();
						},
						children: "Retry"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-busy": result.isPending,
					className: "max-h-[70vh] overflow-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-max min-w-full border-separate border-spacing-0 text-left text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "sticky top-0 z-10 bg-brand-gradient text-[11px] uppercase tracking-wider text-primary-foreground shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "sticky left-0 z-30 w-10 min-w-10 max-w-10 bg-[#2563EB] px-3 py-3.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										"aria-label": "Select all filtered assets",
										className: "size-4 accent-primary",
										checked: rows.length > 0 && rows.every((a) => selected.includes(a.id)),
										onChange: (e) => selectRows(e.target.checked ? Array.from(/* @__PURE__ */ new Set([...selected, ...rows.map((a) => a.id)])) : selected.filter((id) => !rows.some((a) => a.id === id)))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "sticky left-10 z-30 border-r border-primary-foreground/20 bg-[linear-gradient(90deg,#2563EB,#3B5BEF)] px-3 py-3.5 font-bold",
									children: "Asset ID"
								}),
								visible.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: `whitespace-nowrap px-3 py-3 font-semibold ${c.kind === "number" ? "text-right" : ""}`,
									children: c.heading
								}, c.heading)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 text-right font-semibold",
									children: "QR prints"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-3 py-3" })
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [rows.map((a, i) => {
							const st = assetSapStatus(a);
							const zebra = i % 2 ? "bg-card/40" : "bg-card";
							const solid = selected.includes(a.id) ? "bg-[#EDE9FE]" : i % 2 ? "bg-[#F1F5FB]" : "bg-white dark:bg-slate-900";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								onClick: () => onAsset(a),
								className: `group cursor-pointer ${zebra} hover:bg-accent/50`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: `sticky left-0 z-[2] w-10 min-w-10 max-w-10 border-t border-border px-3 py-2.5 ${solid} group-hover:bg-[#E0E7FF]`,
										onClick: (e) => e.stopPropagation(),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											"aria-label": `Select ${a.asset_id}`,
											className: "size-4 accent-primary",
											checked: selected.includes(a.id),
											onChange: (e) => selectRows(e.target.checked ? [...selected, a.id] : selected.filter((id) => id !== a.id))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: `sticky left-10 z-[2] whitespace-nowrap border-r border-t border-border px-3 py-2.5 text-sm shadow-[4px_0_6px_-4px_rgba(0,0,0,0.15)] ${solid} group-hover:bg-[#E0E7FF]`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-flex rounded-md bg-primary/10 px-2 py-0.5 font-mono font-bold text-[#1E3A8A] ring-1 ring-primary/25 dark:text-primary-foreground",
											children: a.asset_id
										})
									}),
									visible.map((c) => {
										const v = registerDisplayValue(a, c);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: `border-t border-border px-3 py-2.5 ${c.kind === "number" ? "whitespace-nowrap text-right tabular-nums" : c.heading === "Asset Description" ? "min-w-72 font-medium" : "whitespace-nowrap"} ${v === "—" ? "text-muted-foreground/60" : ""} ${c.kind === "number" && v.startsWith("-") ? "text-destructive" : ""}`,
											children: v
										}, c.heading);
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border-t border-border px-3 py-2.5 text-right tabular-nums",
										children: a.qr_print_count ?? 0
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border-t border-border px-3 py-2.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${st === "active" ? "bg-success/15 text-success" : st === "inactive" ? "bg-destructive/15 text-destructive" : "bg-muted text-muted-foreground"}`,
											children: st.replace(/_/g, " ")
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border-t border-border px-3 py-2.5",
										onClick: (e) => e.stopPropagation(),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											disabled: !canEdit,
											size: "sm",
											variant: "ghost",
											"aria-label": `Edit ${a.asset_id}`,
											onClick: () => onEdit(a),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
										})
									})
								]
							}, a.id);
						}), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							colSpan: visible.length + 5,
							className: "p-10 text-center text-sm text-muted-foreground",
							children: result.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 animate-pulse rounded bg-muted/40" }) : "No assets match these filters."
						}) })] })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-t border-border p-4 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						result.data?.total?.toLocaleString("en-IN") ?? "—",
						" of ",
						choices.data?.total.toLocaleString("en-IN") ?? "—",
						" assets · page ",
						current + 1,
						" of ",
						pageCount
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: current === 0,
							onClick: () => setPage(current - 1),
							children: "Previous"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: current + 1 >= pageCount,
							onClick: () => setPage(current + 1),
							children: "Next"
						})]
					})]
				})
			]
		})]
	});
}
function useWorkspaceSync(organizationId, userId) {
	const client = useQueryClient();
	const [status, setStatus] = (0, import_react.useState)("Connecting");
	(0, import_react.useEffect)(() => {
		if (!organizationId) return;
		let disposed = false;
		let timer;
		let refreshing = false;
		let dirty = false;
		let connectedOnce = false;
		const refresh = async () => {
			if (disposed || !navigator.onLine || isBulkSyncing(userId)) return;
			dirty = true;
			if (refreshing) return;
			refreshing = true;
			try {
				while (dirty && !disposed && !isBulkSyncing(userId)) {
					dirty = false;
					await Promise.all([client.invalidateQueries({ queryKey: ["workspace", userId] }, { cancelRefetch: false }), client.invalidateQueries({ queryKey: ["workspace-users", userId] }, { cancelRefetch: false })]);
				}
			} finally {
				refreshing = false;
			}
		};
		const schedule = () => {
			if (timer) return;
			timer = setTimeout(() => {
				timer = void 0;
				refresh();
			}, 1e3);
		};
		const channel = supabase.channel(`workspace:${organizationId}:${userId}`);
		for (const { table, filter } of workspaceSubscriptions(organizationId, userId)) channel.on("postgres_changes", {
			event: "*",
			schema: "public",
			table,
			filter
		}, () => {
			if (scopeChangingTable(table)) {
				client.resetQueries({ predicate: (q) => q.queryKey[0] === "workspace" && q.queryKey[1] === userId && q.queryKey.length > 2 });
				import("./asset-device-cache-CuR79MDR.mjs").then((n) => n.t).then((n) => n.t).then((m) => m.clearRegisterCache());
			}
			schedule();
		});
		channel.subscribe((state) => {
			if (disposed) return;
			setStatus(!navigator.onLine ? "Offline" : state === "SUBSCRIBED" ? "Live updates" : "Reconnecting");
			if (state === "SUBSCRIBED") {
				if (connectedOnce) schedule();
				connectedOnce = true;
			}
		});
		const online = () => {
			setStatus(channel.state === "joined" ? "Live updates" : "Reconnecting");
			schedule();
		};
		const offline = () => setStatus("Offline");
		const visible = () => {
			if (document.visibilityState === "visible") schedule();
		};
		if (!navigator.onLine) offline();
		window.addEventListener("online", online);
		window.addEventListener("offline", offline);
		document.addEventListener("visibilitychange", visible);
		return () => {
			disposed = true;
			if (timer) clearTimeout(timer);
			window.removeEventListener("online", online);
			window.removeEventListener("offline", offline);
			document.removeEventListener("visibilitychange", visible);
			supabase.removeChannel(channel);
		};
	}, [
		client,
		organizationId,
		userId
	]);
	return status;
}
var uploadAssetDocument = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => {
	if (!(input instanceof FormData)) throw new Error("Invalid attachment");
	return input;
}).handler(createSsrRpc("ee2a97d38a81d9e7b786181a68885f7c8e40abfeeb11ebdcc4040bd98f27c851"));
var downloadAssetDocument = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => objectType({ id: stringType().uuid() }).parse(input)).handler(createSsrRpc("c453141c13b5413d2e3c76c08858fee0bdf2f92b51219d2962773da249e3b166"));
function AssetDocumentList({ documents }) {
	const download = useServerFn(downloadAssetDocument);
	const [busy, setBusy] = (0, import_react.useState)(null);
	async function open(document) {
		setBusy(document.id);
		try {
			const result = await download({ data: { id: document.id } });
			const link = window.document.createElement("a");
			link.href = result.url;
			link.download = document.file_name;
			link.rel = "noopener";
			link.click();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not download attachment");
		} finally {
			setBusy(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "divide-y divide-glass-border",
		children: documents.map((document) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 items-center gap-3 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-5 shrink-0 text-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "break-all text-sm font-medium",
						children: document.file_name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							documentTypes.find((type) => type.id === document.document_type)?.label,
							" · ",
							(document.file_size / 1024 / 1024).toFixed(2),
							" MB"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					size: "icon",
					"aria-label": `Download ${document.file_name}`,
					title: "Download attachment",
					disabled: busy !== null,
					onClick: () => open(document),
					children: busy === document.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {})
				})
			]
		}, document.id))
	});
}
function AssetDocumentPicker({ pending, onChange, existing }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-b border-glass-border py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
				className: "mb-5 flex items-center gap-2 font-display text-base font-bold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "size-4" }), "Asset attachments"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 sm:grid-cols-2 xl:grid-cols-3",
				children: documentTypes.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: `attachment-${type.id}`,
							className: "mb-2 block text-sm font-medium",
							children: type.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: `attachment-${type.id}`,
							type: "file",
							multiple: true,
							accept: DOCUMENT_ACCEPT,
							className: "block w-full min-w-0 text-sm text-muted-foreground file:mr-3 file:rounded-md file:border file:border-input file:bg-glass-strong file:px-3 file:py-2 file:text-foreground",
							onChange: (event) => {
								const added = [];
								for (const file of Array.from(event.target.files ?? [])) try {
									validateDocumentFile(file);
									added.push({
										id: randomId(),
										type: type.id,
										file
									});
								} catch (error) {
									toast.error(`${file.name}: ${error instanceof Error ? error.message : "Invalid file"}`);
								}
								onChange([...pending, ...added]);
								event.target.value = "";
							}
						}),
						pending.filter((document) => document.type === type.id).map((document) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 flex-1 break-all text-xs",
								children: document.file.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon",
								title: "Remove selected attachment",
								"aria-label": `Remove ${document.file.name}`,
								onClick: () => onChange(pending.filter((item) => item.id !== document.id)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}, document.id))
					]
				}, type.id))
			}),
			existing.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssetDocumentList, { documents: existing })
			})
		]
	});
}
var requestedAt = new Intl.DateTimeFormat("en-IN", {
	day: "2-digit",
	month: "short",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit",
	timeZoneName: "short"
});
var actionLabels = {
	print: "Print requested",
	pdf: "PDF download",
	png: "PNG download"
};
function QrPrintHistory({ entries }) {
	const [page, setPage] = (0, import_react.useState)(0);
	const pages = Math.max(1, Math.ceil(entries.length / 10));
	const current = Math.min(page, pages - 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "QR print history",
		className: "border-t border-glass-border pt-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display font-bold",
				children: "QR print history"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-xs tabular-nums text-muted-foreground",
				children: [entries.length, " requests"]
			})]
		}), entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "No QR print or download requests recorded."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "divide-y divide-glass-border",
			children: entries.slice(current * 10, current * 10 + 10).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-3 py-3",
				children: [entry.action === "print" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mt-0.5 size-4 shrink-0 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mt-0.5 size-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-1 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: actionLabels[entry.action] ?? entry.action
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
							dateTime: entry.created_at,
							className: "block text-xs text-muted-foreground",
							children: requestedAt.format(new Date(entry.created_at))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "break-words",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Requested by "
							}), entry.user_name ?? `User ${entry.created_by}`]
						})
					]
				})]
			}, entry.id))
		}), pages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-xs text-muted-foreground",
				children: [
					"Page ",
					current + 1,
					" of ",
					pages
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					"aria-label": "Previous history page",
					disabled: current === 0,
					onClick: () => setPage(current - 1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					"aria-label": "Next history page",
					disabled: current === pages - 1,
					onClick: () => setPage(current + 1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
				})]
			})]
		})] })]
	});
}
function AssetForm({ data, asset, onClose }) {
	const client = useQueryClient();
	const create = useServerFn(createAsset);
	const update = useServerFn(updateAsset);
	const initialForm = () => ({
		...Object.fromEntries(assetErpFields.map((field) => [field.key, asset?.[field.column] == null ? "" : String(asset[field.column])])),
		name: asset?.name ?? "",
		categoryId: asset?.category_id ?? "",
		serialNumber: asset?.serial_number ?? "",
		manufacturer: asset?.manufacturer ?? "",
		model: asset?.model ?? "",
		plant: asset?.plant ?? "",
		companyCode: asset?.company_code ?? "",
		status: asset?.status ?? "active",
		condition: asset?.condition ?? "good",
		locationId: asset?.location_id ?? "",
		departmentId: asset?.department_id ?? "",
		employeeId: asset?.assigned_employee_id ?? "",
		purchaseValue: asset?.purchase_value == null ? "" : String(asset.purchase_value),
		currentValue: asset?.current_value == null ? "" : String(asset.current_value),
		installationDate: asset?.capitalization_date ?? "",
		warrantyEnd: asset?.warranty_end ?? "",
		remarks: asset?.remarks ?? ""
	});
	const [form, setForm] = (0, import_react.useState)(initialForm);
	const upload = useServerFn(uploadAssetDocument);
	const savedAsset = (0, import_react.useRef)(null);
	const [pendingDocuments, setPendingDocuments] = (0, import_react.useState)([]);
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)("");
	const [errors, setErrors] = (0, import_react.useState)({});
	const [dirty, setDirty] = (0, import_react.useState)(false);
	const set = (key, value) => {
		setForm((current) => ({
			...current,
			[key]: value
		}));
		setDirty(true);
		setErrors((current) => ({
			...current,
			[key]: ""
		}));
	};
	const close = () => {
		if (!dirty || window.confirm("Discard unsaved asset changes?")) onClose();
	};
	const mutation = useMutation({
		mutationFn: async () => {
			const parsed = assetSchema.safeParse({
				...form,
				...Object.fromEntries(assetErpFields.map((field) => [field.key, form[field.key] === "" ? void 0 : field.type === "number" ? Number(form[field.key]) : form[field.key]])),
				locationId: form.locationId || void 0,
				departmentId: form.departmentId || void 0,
				employeeId: form.employeeId || void 0,
				purchaseValue: form.purchaseValue === "" ? void 0 : Number(form.purchaseValue),
				currentValue: form.currentValue === "" ? void 0 : Number(form.currentValue),
				installationDate: form.installationDate || void 0,
				warrantyEnd: form.warrantyEnd || void 0
			});
			if (!parsed.success) {
				const next = {};
				parsed.error.issues.forEach((issue) => {
					next[String(issue.path[0])] = issue.message;
				});
				setErrors(next);
				throw new Error("Please check the highlighted asset details");
			}
			const existingId = asset?.id ?? savedAsset.current?.id;
			const result = existingId ? await update({ data: {
				...parsed.data,
				assetId: existingId
			} }) : await create({ data: parsed.data });
			savedAsset.current = result;
			for (const document of pendingDocuments) {
				setUploadProgress(`Uploading ${document.file.name}…`);
				const payload = new FormData();
				payload.set("assetId", result.id);
				payload.set("documentType", document.type);
				payload.set("file", document.file);
				try {
					await upload({ data: payload });
				} catch (error) {
					await client.invalidateQueries({ queryKey: ["workspace"] });
					throw new Error(`Asset saved. ${document.file.name} was not uploaded: ${error instanceof Error ? error.message : "Please retry"}. Save again to retry remaining attachments.`);
				}
				setPendingDocuments((current) => current.filter((item) => item.id !== document.id));
			}
			setUploadProgress("");
			return result;
		},
		onSuccess: async (result) => {
			await client.invalidateQueries({ queryKey: ["workspace"] });
			toast.success(`${result.asset_id} ${asset ? "updated" : "registered"}`);
			onClose();
		},
		onError: (error) => {
			setUploadProgress("");
			toast.error(error.message);
		}
	});
	const locked = (_key) => false;
	const field = (key, label, child) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
				htmlFor: `asset-${key}`,
				className: "mb-2 flex items-center gap-2",
				children: [label, locked(key) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary",
					children: "From SAP"
				})]
			}),
			child,
			errors[key] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-destructive",
				role: "alert",
				children: errors[key]
			})
		]
	}, key);
	const input = (key, label, type = "text", maxLength = 100) => field(key, label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		id: `asset-${key}`,
		readOnly: locked(key),
		"aria-invalid": Boolean(errors[key]),
		value: form[key],
		onChange: (e) => set(key, e.target.value),
		type,
		maxLength,
		min: type === "number" && !assetErpFields.some((field) => field.key === key) ? 0 : void 0,
		max: type === "number" ? 999999999999 : void 0,
		step: type === "number" ? "any" : void 0,
		className: "w-full bg-glass-strong"
	}));
	const select = (key, label, options, optional = false) => field(key, label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
		disabled: locked(key),
		value: form[key] || "none",
		onValueChange: (value) => set(key, value === "none" ? "" : value),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
			id: `asset-${key}`,
			"aria-invalid": Boolean(errors[key]),
			className: "w-full bg-glass-strong",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
			value: "none",
			children: optional ? "Unassigned" : "Select category"
		}), options.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
			value: item.id,
			children: item.name
		}, item.id))] })]
	}));
	const section = (title, children) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-b border-glass-border py-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mb-5 font-display text-base font-bold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-3",
			children
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "soft-enter",
		"aria-label": asset ? "Edit asset form" : "Add asset form",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 border-b border-glass-border pb-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex w-full flex-wrap items-center gap-3 sm:w-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					onClick: close,
					disabled: mutation.isPending,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Back to assets"]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-sm font-semibold text-primary",
				children: asset?.asset_id ?? "New asset"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			noValidate: true,
			onSubmit: (event) => {
				event.preventDefault();
				mutation.mutate();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					disabled: mutation.isPending,
					children: [
						section("Asset identification", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							input("name", "Asset description / name *", "text", 120),
							select("categoryId", "Category *", categoryGroups(data.categories, form.categoryId)),
							input("serialNumber", "Serial number"),
							input("manufacturer", "Manufacturer"),
							input("model", "Equipment / model"),
							input("companyCode", "Company code", "text", 50)
						] })),
						section("Location & ownership", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							input("plant", "Plant"),
							select("locationId", "Location", selectableLocations(data.locations, asset?.location_id), true),
							select("departmentId", "Department", data.departments, true),
							select("employeeId", "Custodian", selectableEmployees(data.employees, asset?.assigned_employee_id).map((x) => ({
								id: x.id,
								name: x.full_name
							})), true)
						] })),
						section("Value & lifecycle", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							input("purchaseValue", "Cumulative acquisition value", "number"),
							input("currentValue", "Ending book value", "number"),
							input("installationDate", "Capitalized on / installation date", "date"),
							input("warrantyEnd", "Warranty end", "date"),
							select("status", "Status", assetSchema.shape.status.options.map((id) => ({
								id,
								name: id.replaceAll("_", " ")
							}))),
							select("condition", "Condition", assetSchema.shape.condition.options.map((id) => ({
								id,
								name: id
							})))
						] })),
						[
							"ERP identification",
							"Depreciation & life",
							"Financial movements",
							"Additional references"
						].map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: section(title, assetErpFields.filter((field) => field.section === title).map((field) => input(field.key, field.label, field.type))) }, title)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssetDocumentPicker, {
							pending: pendingDocuments,
							onChange: (documents) => {
								setPendingDocuments(documents);
								setDirty(true);
							},
							existing: data.attachments.filter((document) => document.asset_id === (asset?.id ?? savedAsset.current?.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "py-6",
							children: field("remarks", "Remarks", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "asset-remarks",
								value: form.remarks,
								onChange: (e) => set("remarks", e.target.value),
								maxLength: 1e3,
								rows: 3,
								className: "w-full rounded-md border border-input bg-glass-strong p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
							}))
						})
					]
				}),
				uploadProgress && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "mb-4 text-sm text-primary",
					children: uploadProgress
				}),
				mutation.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "mb-4 text-sm text-destructive",
					children: mutation.error.message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-end gap-3 border-t border-glass-border py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: close,
						disabled: mutation.isPending,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						variant: "hero",
						disabled: mutation.isPending,
						children: [mutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), asset ? "Save changes" : "Register asset"]
					})]
				})
			]
		})]
	});
}
/** Assignable categories labelled "Parent › Subcategory", sorted so each parent's group stays together. */
function categoryGroups(categories, keepId) {
	const allowed = assignableCategories(categories);
	const kept = categories.find((c) => c.id === keepId && !allowed.includes(c));
	return [...allowed, ...kept ? [kept] : []].map((c) => {
		const parent = categories.find((p) => p.id === c.parent_id)?.name;
		return {
			id: c.id,
			name: parent ? `${parent} › ${c.name}` : c.name
		};
	}).sort((a, b) => a.name.localeCompare(b.name));
}
var STANDARD = "__standard";
function useCategoryTemplates() {
	return useQuery({
		queryKey: ["workspace", "category-templates"],
		queryFn: async () => {
			const { data, error } = await supabase.from("category_templates").select("category_id,template_key");
			if (error) throw error;
			return data ?? [];
		}
	});
}
function TemplateDownload({ data, variant = "outline", label = "Download Excel template" }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [choice, setChoice] = (0, import_react.useState)(STANDARD);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const links = useCategoryTemplates();
	const categories = data.categories.filter((c) => !data.categories.some((x) => x.parent_id === c.id)).map((c) => ({
		...c,
		path: categoryPath(data.categories.find((p) => p.id === c.parent_id)?.name, c.name)
	})).sort((a, b) => a.path.localeCompare(b.path));
	const selected = data.categories.find((c) => c.id === choice);
	const template = selected ? resolveTemplate(selected.id, data.categories, links.data ?? []) : null;
	const download = async () => {
		setBusy(true);
		try {
			if (choice === STANDARD) await downloadAssetTemplate(data);
			else if (template) await downloadTemplateFile(template);
			setOpen(false);
		} catch {
			toast.error("Could not download the Excel template. Please try again.");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		variant,
		onClick: () => setOpen(true),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {}), label]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, { children: "Download Excel template" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, { children: "Choose the asset category to get its format." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "template-category",
				children: "Asset category"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: choice,
				onValueChange: setChoice,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					id: "template-category",
					className: "mt-2 w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: STANDARD,
					children: "Standard Asset360 template (all categories)"
				}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: c.id,
					children: c.path
				}, c.id))] })]
			})] }),
			selected && (links.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Checking template…"
			}) : template ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm",
				children: ["Format: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: template.label
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: [
					"No Excel template is configured for ",
					selected.name,
					". Ask a manager to set one in Categories."
				]
			})),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => setOpen(false),
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				disabled: busy || !!selected && !template,
				onClick: download,
				children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {}), "Download"]
			})] })
		] })
	})] });
}
function AssetImport({ data, onClose }) {
	const input = (0, import_react.useRef)(null);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [filename, setFilename] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [completed, setCompleted] = (0, import_react.useState)(null);
	const save = useServerFn(importAssets);
	const client = useQueryClient();
	const invalid = rows.filter((row) => row.errors.length).length;
	async function upload(file) {
		setBusy(true);
		setError("");
		setRows([]);
		setCompleted(null);
		setFilename(file.name);
		try {
			setRows(validateImportRows(await readAssetWorkbook(file), data));
		} catch (e) {
			setError(e instanceof Error ? e.message : "Could not read this Excel file");
		} finally {
			setBusy(false);
		}
	}
	async function importRows() {
		if (!rows.length || invalid) return;
		setBusy(true);
		setError("");
		try {
			const values = rows.flatMap((row) => row.data ? [row.data] : []);
			const result = await save({ data: { rows: values } });
			setCompleted(result.count);
			setRows([]);
			await client.invalidateQueries({ queryKey: ["workspace"] });
			toast.success(`${result.count} assets imported with QR labels`);
		} catch (e) {
			setError(e instanceof Error ? e.message : "Import failed; no assets were saved");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "soft-enter",
		"aria-label": "Excel asset import",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap justify-between gap-3 border-b border-glass-border pb-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				onClick: onClose,
				disabled: busy,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Back to assets"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemplateDownload, {
				data,
				label: "Download template"
			})]
		}), completed !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "py-12 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto size-12 text-success" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-4 font-display text-xl font-bold",
					children: [completed, " assets imported"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-6",
					onClick: onClose,
					children: "View asset master"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-5 border-b border-glass-border py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-10 shrink-0 text-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold",
							children: "Excel workbook"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 break-all text-sm text-muted-foreground",
							children: filename || ".xlsx · up to 500 assets · 20 MB"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: input,
						type: "file",
						accept: ".xlsx",
						"aria-label": "Upload assets Excel file",
						className: "hidden",
						onChange: (event) => {
							const file = event.target.files?.[0];
							if (file) upload(file);
							event.target.value = "";
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: busy,
						onClick: () => input.current?.click(),
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}), filename ? "Choose another file" : "Choose Excel file"]
					})
				]
			}),
			rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display font-bold",
					children: "Import preview"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: `text-sm ${invalid ? "text-destructive" : "text-success"}`,
					children: [
						rows.length - invalid,
						" ready · ",
						invalid,
						" with errors"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-h-[450px] overflow-auto rounded-md border border-glass-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[650px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "sticky top-0 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
							"Row",
							"Asset name",
							"Category",
							"Serial number",
							"Validation"
						].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 text-xs font-semibold text-muted-foreground",
							children: label
						}, label)) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-glass-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: row.row
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: row.name || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: row.category || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: row.serial || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "max-w-80 px-4 py-3",
								children: row.errors.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1 text-xs text-destructive",
									children: row.errors.map((error, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: error }, i))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-success",
									children: "Ready"
								})
							})
						]
					}, row.row)) })]
				})
			})] }),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-5 text-sm text-destructive",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap justify-end gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: onClose,
					disabled: busy,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "hero",
					disabled: busy || !rows.length || invalid > 0,
					onClick: importRows,
					children: [
						busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}),
						"Import ",
						rows.length || "",
						" assets"
					]
				})]
			})
		] })]
	});
}
var updateServiceRequest = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => serviceRequestSchema.parse(input)).handler(createSsrRpc("362539be8977adc2fc95fbb5f8cd563a1ce5e703847aeae9d5927c6f69dae4ed"));
function ServiceRequestForm({ request, onDone, onCancel, onSavingChange }) {
	const [values, setValues] = (0, import_react.useState)({
		title: request.title,
		status: request.status,
		remarks: request.remarks ?? "",
		serviceProvider: request.service_provider ?? "",
		technician: request.technician ?? "",
		partsUsed: request.parts_used ?? "",
		cost: String(request.cost),
		startDate: request.start_date ?? "",
		completionDate: request.completion_date ?? "",
		nextMaintenanceDate: request.next_maintenance_date ?? ""
	});
	const [saving, setSaving] = (0, import_react.useState)(false);
	const busy = (0, import_react.useRef)(false);
	const [error, setError] = (0, import_react.useState)("");
	const saveRequest = useServerFn(updateServiceRequest);
	const queryClient = useQueryClient();
	function change(key, value) {
		setValues((current) => ({
			...current,
			[key]: value
		}));
		setError("");
	}
	async function submit(event) {
		event.preventDefault();
		if (busy.current) return;
		const parsed = serviceRequestSchema.safeParse({
			...values,
			cost: values.cost.trim() ? Number(values.cost) : NaN,
			requestId: request.id,
			expectedUpdatedAt: request.updated_at
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Check the request details");
			return;
		}
		busy.current = true;
		setSaving(true);
		onSavingChange(true);
		setError("");
		try {
			await saveRequest({ data: parsed.data });
			await queryClient.invalidateQueries({ queryKey: ["workspace"] });
			toast.success("Service request updated");
			onDone();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Could not save the service request");
			queryClient.invalidateQueries({ queryKey: ["workspace"] });
		} finally {
			busy.current = false;
			setSaving(false);
			onSavingChange(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				disabled: saving,
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "service-title",
							children: "Request title *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "service-title",
							value: values.title,
							onChange: (e) => change("title", e.target.value),
							required: true,
							minLength: 3,
							maxLength: 160
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "service-status",
							children: "Status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: values.status,
							onValueChange: (v) => change("status", v),
							disabled: saving,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "service-status",
								"aria-label": "Service status",
								className: "w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: serviceStatuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: status,
								children: status.charAt(0).toUpperCase() + status.slice(1)
							}, status)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "service-details",
							children: "Service / breakdown details"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "service-details",
							rows: 4,
							value: values.remarks,
							maxLength: 2e3,
							onChange: (e) => change("remarks", e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [["serviceProvider", "Service provider"], ["technician", "Technician"]].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: `service-${key}`,
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `service-${key}`,
								value: values[key],
								maxLength: 160,
								onChange: (e) => change(key, e.target.value)
							})]
						}, key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "service-cost",
								children: "Recorded cost (INR)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "service-cost",
								type: "number",
								min: 0,
								max: 999999999999,
								step: "0.01",
								required: true,
								value: values.cost,
								onChange: (e) => change("cost", e.target.value)
							})]
						}), [
							["startDate", "Service start date"],
							["completionDate", "Completion date"],
							["nextMaintenanceDate", "Next maintenance date"]
						].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: `service-${key}`,
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `service-${key}`,
								type: "date",
								value: values[key],
								onChange: (e) => change(key, e.target.value)
							})]
						}, key))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "service-parts",
							children: "Parts used / work performed"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "service-parts",
							rows: 3,
							value: values.partsUsed,
							maxLength: 2e3,
							onChange: (e) => change("partsUsed", e.target.value)
						})]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "break-words text-sm text-destructive",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-end gap-2 border-t border-border pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "outline",
					disabled: saving,
					onClick: onCancel,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), "Cancel"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					disabled: saving,
					children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-4" }), saving ? "Saving…" : "Save changes"]
				})]
			})
		]
	});
}
var pretty$6 = (value) => value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
var date$1 = (value) => new Date(value).toLocaleDateString("en-IN", {
	day: "2-digit",
	month: "short",
	year: "numeric"
});
var money = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0
});
function RequestStatus({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
		variant: "outline",
		className: `gap-1.5 border-transparent ${value === "completed" ? "bg-success/10 text-success" : value === "pending" ? "bg-warning/10 text-foreground" : value === "approved" ? "bg-primary/10 text-primary" : value === "rejected" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-current" }), pretty$6(value)]
	});
}
function RequestFilter({ label, value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-medium text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value,
			onValueChange: onChange,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				"aria-label": label,
				className: "w-full bg-glass-strong",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map(([key, name]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: key,
				children: name
			}, key)) })]
		})]
	});
}
function ServiceRequests({ data }) {
	const canEdit = useScreenAccess("service").edit;
	const [search, setSearch] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [source, setSource] = (0, import_react.useState)("all");
	const [type, setType] = (0, import_react.useState)("all");
	const [sort, setSort] = (0, import_react.useState)("newest");
	const [page, setPage] = (0, import_react.useState)(1);
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [photoFailed, setPhotoFailed] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const queryClient = useQueryClient();
	const refreshing = useIsFetching({ queryKey: ["workspace"] }) > 0;
	const selected = data.maintenance.find((r) => r.id === selectedId);
	const types = [...new Set(data.maintenance.map((r) => r.maintenance_type))].sort();
	const requests = data.maintenance.filter((r) => (status === "all" || r.status === status) && (source === "all" || r.source === source) && (type === "all" || r.maintenance_type === type) && [
		r.id,
		r.title,
		r.assets?.asset_id,
		r.assets?.name,
		r.remarks
	].some((v) => v?.toLowerCase().includes(search.trim().toLowerCase()))).sort((a, b) => sort === "oldest" ? a.created_at.localeCompare(b.created_at) : a.created_at === b.created_at ? a.id.localeCompare(b.id) : b.created_at.localeCompare(a.created_at));
	const totalPages = Math.max(1, Math.ceil(requests.length / 10));
	const currentPage = Math.min(page, totalPages);
	const shown = requests.slice((currentPage - 1) * 10, currentPage * 10);
	const filtered = Boolean(search || status !== "all" || source !== "all" || type !== "all");
	const reset = () => {
		setSearch("");
		setStatus("all");
		setSource("all");
		setType("all");
		setSort("newest");
		setPage(1);
	};
	const open = (r) => {
		setSelectedId(r.id);
		setPhotoFailed(false);
		setEditing(null);
	};
	const cancelEdit = () => {
		if (!saving && window.confirm("Discard unsaved service request changes?")) setEditing(null);
	};
	const closeRequest = () => {
		if (saving) return;
		if (editing && !window.confirm("Discard unsaved service request changes?")) return;
		setEditing(null);
		setSelectedId(null);
	};
	const metrics = [
		{
			label: "Total requests",
			value: requests.length,
			icon: ClipboardList,
			tone: "text-primary bg-primary/10"
		},
		{
			label: "Pending",
			value: requests.filter((r) => r.status === "pending").length,
			icon: Clock3,
			tone: "text-warning bg-warning/10"
		},
		{
			label: "Completed",
			value: requests.filter((r) => r.status === "completed").length,
			icon: CircleCheck,
			tone: "text-success bg-success/10"
		},
		{
			label: "From QR labels",
			value: requests.filter((r) => r.source === "qr").length,
			icon: QrCode,
			tone: "text-info bg-info/10"
		}
	];
	const beginEdit = (request) => {
		setEditing({ ...request });
		setSelectedId(null);
	};
	if (editing) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-bold",
					children: "Edit service request"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 break-words text-sm text-muted-foreground",
					children: [
						editing.assets?.asset_id,
						" · ",
						editing.assets?.name
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				disabled: saving,
				onClick: cancelEdit,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Back to requests"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-3xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceRequestForm, {
				request: editing,
				onSavingChange: setSaving,
				onDone: () => setEditing(null),
				onCancel: cancelEdit
			}, editing.id)
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 xl:grid-cols-4",
				children: metrics.map(({ label, value, icon: Icon, tone }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "workspace-summary-card glass-panel rounded-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-muted-foreground",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-3xl font-bold tabular-nums",
						children: value
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `grid size-9 shrink-0 place-items-center rounded-lg ${tone}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
					})]
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-filter-card space-y-2 border-y border-border py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-3 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": "Search service requests",
							placeholder: "Search request, asset or description…",
							value: search,
							onChange: (e) => {
								setSearch(e.target.value);
								setPage(1);
							},
							className: "bg-glass-strong pl-9"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						disabled: refreshing,
						onClick: async () => {
							try {
								await queryClient.refetchQueries({
									queryKey: ["workspace"],
									type: "active"
								}, { throwOnError: true });
								setPhotoFailed(false);
							} catch {
								toast.error("Could not refresh service requests. Please retry.");
							}
						},
						children: [
							refreshing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Refresh"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only sm:hidden",
								children: "Refresh service requests"
							})
						]
					}) })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "compact-filter-row items-end",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestFilter, {
							label: "Request status",
							value: status,
							onChange: (v) => {
								setStatus(v);
								setPage(1);
							},
							options: [["all", "All statuses"], ...[
								"pending",
								"approved",
								"completed",
								"cancelled",
								"rejected",
								"draft"
							].map((s) => [s, pretty$6(s)])]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestFilter, {
							label: "Request source",
							value: source,
							onChange: (v) => {
								setSource(v);
								setPage(1);
							},
							options: [
								["all", "All sources"],
								["qr", "QR label"],
								["portal", "Portal"]
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestFilter, {
							label: "Service type",
							value: type,
							onChange: (v) => {
								setType(v);
								setPage(1);
							},
							options: [["all", "All service types"], ...types.map((t) => [t, pretty$6(t)])]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestFilter, {
							label: "Sort by",
							value: sort,
							onChange: (v) => {
								setSort(v);
								setPage(1);
							},
							options: [["newest", "Newest first"], ["oldest", "Oldest first"]]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							onClick: reset,
							disabled: !filtered && sort === "newest",
							className: "justify-self-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }), "Reset"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-bold",
					children: "Request register"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"Showing ",
						requests.length,
						" of ",
						data.maintenance.length,
						" requests"
					]
				})]
			}),
			shown.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden overflow-x-auto md:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[700px] text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "border-b border-border bg-glass",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
								"Request / asset",
								"Status",
								"Source / type",
								"Reported",
								"Cost",
								""
							].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								className: "px-3 py-3 text-xs font-semibold text-muted-foreground",
								children: h
							}, i)) })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: shown.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "transition-colors hover:bg-glass",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "max-w-xs px-3 py-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "link",
											className: "h-auto max-w-full justify-start whitespace-normal p-0 text-left font-semibold text-foreground",
											onClick: () => open(r),
											children: r.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-primary",
													children: r.assets?.asset_id ?? "—"
												}),
												" · ",
												r.assets?.name ?? "—"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestStatus, { value: r.status })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-3 py-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "flex items-center gap-1.5 text-xs",
											children: [r.source === "qr" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "size-3.5 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-3.5 text-muted-foreground" }), r.source === "qr" ? "QR label" : pretty$6(r.source)]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: pretty$6(r.maintenance_type)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "whitespace-nowrap px-3 py-4 text-xs",
										children: [date$1(r.created_at), r.photo_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 flex items-center gap-1 text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-3" }), "Photo attached"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "whitespace-nowrap px-3 py-4 text-xs tabular-nums",
										children: money.format(r.cost)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-2 py-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											"aria-label": `View request: ${r.title}`,
											title: "View request",
											onClick: () => open(r),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })
										})
									})
								]
							}, r.id))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 md:hidden",
					children: shown.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "glass-panel min-w-0 rounded-lg p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestStatus, { value: r.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: r.source === "qr" ? "QR label" : pretty$6(r.source)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 break-words font-display font-bold",
								children: r.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 break-words text-xs text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-primary",
										children: r.assets?.asset_id
									}),
									" · ",
									r.assets?.name
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: date$1(r.created_at) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pretty$6(r.maintenance_type) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "mt-4 w-full",
								variant: "outline",
								onClick: () => open(r),
								children: [r.photo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" }), "View request"]
							})
						]
					}, r.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-t border-border pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Page ",
							currentPage,
							" of ",
							totalPages
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "icon",
							"aria-label": "Previous page",
							disabled: currentPage === 1,
							onClick: () => setPage(currentPage - 1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "icon",
							"aria-label": "Next page",
							disabled: currentPage === totalPages,
							onClick: () => setPage(currentPage + 1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
						})]
					})]
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-14 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "mx-auto size-10 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-display font-bold",
						children: filtered ? "No matching requests" : "No service requests yet"
					}),
					filtered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "mt-4",
						onClick: reset,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }), "Clear filters"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
				open: Boolean(selected),
				onOpenChange: (value) => {
					if (!value) closeRequest();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
					className: "max-h-[90dvh] overflow-y-auto sm:max-w-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
						className: "break-words pr-5",
						children: selected?.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription$1, { children: [
						selected?.assets?.asset_id,
						" · ",
						selected?.assets?.name
					] })] }), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								disabled: !canEdit,
								variant: "outline",
								onClick: () => beginEdit(selected),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), "Edit request / status"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestStatus, { value: selected.status }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "secondary",
									children: selected.source === "qr" ? "QR label" : pretty$6(selected.source)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									children: pretty$6(selected.maintenance_type)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "grid grid-cols-2 gap-4 border-y border-border py-4",
							children: [
								["Reported", new Date(selected.created_at).toLocaleString("en-IN")],
								["Last updated", new Date(selected.updated_at).toLocaleString("en-IN")],
								["Recorded cost", money.format(selected.cost)],
								["Service provider", selected.service_provider || "—"],
								["Technician", selected.technician || "—"],
								["Service start", selected.start_date ? date$1(selected.start_date) : "Not scheduled"],
								["Completion date", selected.completion_date ? date$1(selected.completion_date) : "—"],
								["Next maintenance", selected.next_maintenance_date ? date$1(selected.next_maintenance_date) : "Not scheduled"],
								["Asset", selected.assets?.name ?? "—"]
							].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs text-muted-foreground",
									children: label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 break-words text-sm font-medium",
									children: value
								})]
							}, label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mb-2 text-sm font-semibold",
							children: "Service / breakdown details"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground",
							children: selected.remarks || "No additional details recorded."
						})] }),
						selected.parts_used && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mb-2 text-sm font-semibold",
							children: "Parts used / work performed"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-wrap break-words text-sm text-muted-foreground",
							children: selected.parts_used
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "mb-3 flex items-center gap-2 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4 text-primary" }), "Reported photo"]
						}), selected.photo_url && !photoFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: selected.photo_url,
							alt: "Reported equipment breakdown",
							className: "max-h-96 w-full rounded-lg bg-muted object-contain",
							onError: () => setPhotoFailed(true)
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-lg bg-muted p-4 text-sm text-muted-foreground",
							children: photoFailed ? "Photo could not be loaded. Refresh the request list and try again." : "No photo attached."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Request reference"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 break-all font-mono text-xs",
								children: selected.id
							})]
						})
					] })]
				})
			})
		]
	});
}
function TransferForm({ data, transfer, onClose }) {
	const [values, setValues] = (0, import_react.useState)({
		assetId: transfer?.asset_id ?? "",
		toLocationId: transfer?.to_location_id ?? "",
		toEmployeeId: transfer?.to_employee_id ?? "none",
		transferDate: transfer?.transfer_date ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
		reason: transfer?.reason ?? "",
		remarks: transfer?.remarks ?? ""
	});
	const [dirty, setDirty] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const busy = (0, import_react.useRef)(false);
	const create = useServerFn(createTransfer);
	const update = useServerFn(updateTransfer);
	const client = useQueryClient();
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const [assetSearch, setAssetSearch] = (0, import_react.useState)(transfer?.assets?.asset_id ?? "");
	const assetPage = useQuery(assetPageQuery(user.id, {
		types: [],
		plants: [],
		locations: [],
		status: [],
		q: assetSearch
	}, 0, 50));
	const [chosen, setChosen] = (0, import_react.useState)(null);
	const assets = [...new Map([
		...data.assets,
		...assetPage.data?.assets ?? [],
		...chosen ? [chosen] : []
	].map((a) => [a.id, a])).values()];
	const asset = assets.find((a) => a.id === values.assetId);
	const change = (key, value) => {
		if (key === "assetId") setChosen(assets.find((a) => a.id === value) ?? null);
		setValues((v) => ({
			...v,
			[key]: value
		}));
		setDirty(true);
		setError("");
	};
	const close = () => {
		if (!saving && (!dirty || window.confirm("Discard unsaved transfer changes?"))) onClose();
	};
	async function submit(e) {
		e.preventDefault();
		if (busy.current) return;
		const parsed = transferSchema.safeParse({
			...values,
			toEmployeeId: values.toEmployeeId === "none" ? void 0 : values.toEmployeeId
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Check transfer details");
			return;
		}
		busy.current = true;
		setSaving(true);
		setError("");
		try {
			if (transfer) await update({ data: {
				...parsed.data,
				transferId: transfer.id,
				expectedUpdatedAt: transfer.updated_at
			} });
			else await create({ data: parsed.data });
			await client.invalidateQueries({ queryKey: ["workspace"] });
			toast.success(transfer ? "Transfer updated and awaiting approval" : "Transfer submitted for approval");
			onClose();
		} catch (e) {
			setError(e instanceof Error ? e.message : "Could not save transfer");
			client.invalidateQueries({ queryKey: ["workspace"] });
		} finally {
			busy.current = false;
			setSaving(false);
		}
	}
	const selector = (key, label, options, disabled = false) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: `transfer-${key}`,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value: values[key] || "none",
			onValueChange: (v) => change(key, v === "none" && key !== "toEmployeeId" ? "" : v),
			disabled: saving || disabled,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				id: `transfer-${key}`,
				className: "w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: "none",
				children: key === "toEmployeeId" ? "Unassigned" : "Select…"
			}), options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: o.id,
				children: o.name
			}, o.id))] })]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap justify-between gap-3 border-b border-border pb-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-bold",
				children: transfer ? "Edit asset transfer" : "New asset transfer"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				disabled: saving,
				onClick: close,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Back to transfers"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "max-w-3xl space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					disabled: saving,
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-5 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								"aria-label": "Search assets for transfer",
								placeholder: "Search asset ID or description…",
								disabled: Boolean(transfer),
								value: assetSearch,
								onChange: (e) => setAssetSearch(e.target.value),
								className: "mb-3"
							}), selector("assetId", "Asset", assets.filter((a) => a.id === transfer?.asset_id || !data.transfers.some((t) => t.asset_id === a.id && ["pending", "approved"].includes(t.status))).map((a) => ({
								id: a.id,
								name: `${a.asset_id} · ${a.name}`
							})), Boolean(transfer))] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "transfer-date",
									children: "Transfer date"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "transfer-date",
									type: "date",
									required: true,
									value: values.transferDate,
									onChange: (e) => change("transferDate", e.target.value)
								})]
							})]
						}),
						asset && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid gap-4 border-y border-border py-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "From location"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-sm font-medium",
								children: data.locations.find((l) => l.id === (transfer ? transfer.from_location_id : asset.location_id))?.name ?? "Unassigned"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "From custodian"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-sm font-medium",
								children: data.employees.find((e) => e.id === (transfer ? transfer.from_employee_id : asset.assigned_employee_id))?.full_name ?? "Unassigned"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-5 sm:grid-cols-2",
							children: [selector("toLocationId", "Destination location", selectableLocations(data.locations, transfer?.to_location_id)), selector("toEmployeeId", "New custodian", data.employees.filter((e) => e.status === "active" || e.id === values.toEmployeeId).map((e) => ({
								id: e.id,
								name: `${e.full_name} · ${e.employee_code}`
							})))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "transfer-reason",
								children: "Reason"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "transfer-reason",
								required: true,
								minLength: 3,
								maxLength: 200,
								value: values.reason,
								onChange: (e) => change("reason", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "transfer-remarks",
								children: "Remarks"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "transfer-remarks",
								maxLength: 1e3,
								rows: 3,
								value: values.remarks,
								onChange: (e) => change("remarks", e.target.value)
							})]
						})
					]
				}),
				assetPage.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "text-sm text-destructive",
					children: assetPage.error.message
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "break-words text-sm text-destructive",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-end gap-2 border-t border-border pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						disabled: saving,
						onClick: close,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						disabled: saving,
						children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-4" }), saving ? "Saving…" : transfer ? "Save changes" : "Submit transfer"]
					})]
				})
			]
		})]
	});
}
var pretty$5 = (v) => v.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
var date = (v) => new Date(v).toLocaleDateString("en-IN", {
	day: "2-digit",
	month: "short",
	year: "numeric"
});
function Status$1({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: value === "completed" ? "border-success/20 bg-success/10 text-success" : value === "approved" ? "border-primary/20 bg-primary/10 text-primary" : value === "pending" ? "border-warning/20 bg-warning/10 text-foreground" : "bg-muted text-muted-foreground",
		children: pretty$5(value)
	});
}
function Filter$1({ label, value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value,
			onValueChange: onChange,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				"aria-label": label,
				className: "w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: "all",
				children: "All"
			}), options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: o.id,
				children: o.name
			}, o.id))] })]
		})]
	});
}
function Transfers({ data }) {
	const [search, setSearch] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [location, setLocation] = (0, import_react.useState)("all");
	const [custodian, setCustodian] = (0, import_react.useState)("all");
	const [sort, setSort] = (0, import_react.useState)("newest");
	const [start, setStart] = (0, import_react.useState)("");
	const [end, setEnd] = (0, import_react.useState)("");
	const [page, setPage] = (0, import_react.useState)(1);
	const [form, setForm] = (0, import_react.useState)(null);
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [historyAsset, setHistoryAsset] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const client = useQueryClient();
	const process = useServerFn(processTransfer);
	const refreshing = useIsFetching({ queryKey: ["workspace"] }) > 0;
	const canManage = useScreenAccess("transfers").edit;
	const locationName = (id) => id ? data.locations.find((l) => l.id === id)?.name ?? id : "Unassigned";
	const employeeName = (id) => id ? data.employees.find((e) => e.id === id)?.full_name ?? id : "Unassigned";
	const userName = (id) => id ? data.workspaceUsers.find((u) => u.id === id)?.full_name || `User ${id}` : "—";
	const selected = data.transfers.find((t) => t.id === selectedId);
	const history = data.transfers.filter((t) => t.asset_id === historyAsset).sort((a, b) => b.transfer_date.localeCompare(a.transfer_date) || b.created_at.localeCompare(a.created_at) || a.id.localeCompare(b.id));
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const asset = useQuery({
		...assetPageQuery(user.id, {
			types: [],
			plants: [],
			locations: [],
			status: [],
			q: history[0]?.assets?.asset_id ?? ""
		}, 0, 1),
		enabled: Boolean(historyAsset && history[0]?.assets?.asset_id)
	}).data?.assets.find((a) => a.id === historyAsset) ?? data.assets.find((a) => a.id === historyAsset);
	const requests = data.transfers.filter((t) => (status === "all" || t.status === status) && (location === "all" || t.from_location_id === location || t.to_location_id === location) && (custodian === "all" || t.from_employee_id === custodian || t.to_employee_id === custodian) && (!start || t.transfer_date >= start) && (!end || t.transfer_date <= end) && [
		t.id,
		t.assets?.asset_id,
		t.assets?.name,
		t.reason,
		t.remarks,
		locationName(t.from_location_id),
		locationName(t.to_location_id),
		employeeName(t.from_employee_id),
		employeeName(t.to_employee_id)
	].some((v) => v?.toLowerCase().includes(search.trim().toLowerCase()))).sort((a, b) => sort === "oldest" ? a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id) : b.created_at.localeCompare(a.created_at) || a.id.localeCompare(b.id));
	const totalPages = Math.max(1, Math.ceil(requests.length / 10));
	const currentPage = Math.min(page, totalPages);
	const shown = requests.slice((currentPage - 1) * 10, currentPage * 10);
	const change = (setter) => (v) => {
		setter(v);
		setPage(1);
	};
	const reset = () => {
		setSearch("");
		setStatus("all");
		setLocation("all");
		setCustodian("all");
		setStart("");
		setEnd("");
		setSort("newest");
		setPage(1);
	};
	async function action(t, next) {
		if (busy) return;
		if (!window.confirm(next === "complete" ? "Complete this transfer and update the asset location and custodian?" : `${pretty$5(next)} this transfer?`)) return;
		setBusy(true);
		try {
			await process({ data: {
				transferId: t.id,
				action: next
			} });
			await client.invalidateQueries({ queryKey: ["workspace"] });
			toast.success(`Transfer ${next === "approve" ? "approved" : next === "complete" ? "completed" : "rejected"}`);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not update transfer");
			client.invalidateQueries({ queryKey: ["workspace"] });
		} finally {
			setBusy(false);
		}
	}
	const actions = (t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-2",
		children: [canManage && canEditTransfer(t.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			disabled: busy,
			onClick: () => {
				setSelectedId(null);
				setHistoryAsset(null);
				setForm({ ...t });
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), "Edit transfer"]
		}), canManage && transferActions(t.status).map((next) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: next === "reject" ? "outline" : "default",
			disabled: busy,
			onClick: () => void action(t, next),
			children: [next === "approve" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }) : next === "complete" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), next === "complete" ? "Complete transfer" : pretty$5(next)]
		}, next))]
	});
	const movement = (t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 border-y border-border py-4 sm:grid-cols-[1fr_auto_1fr]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "From"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 break-words text-sm font-semibold",
					children: locationName(t.from_location_id)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 break-words text-xs text-muted-foreground",
					children: employeeName(t.from_employee_id)
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "size-4 self-center text-primary" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "To"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 break-words text-sm font-semibold",
					children: locationName(t.to_location_id)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 break-words text-xs text-muted-foreground",
					children: employeeName(t.to_employee_id)
				})
			] })
		]
	});
	if (form) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransferForm, {
		data,
		transfer: form === "new" ? null : form,
		onClose: () => setForm(null)
	});
	if (historyAsset) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-between gap-3 border-b border-border pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-bold",
					children: "Asset transfer history"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 break-words text-sm text-muted-foreground",
					children: [
						asset?.asset_id ?? history[0]?.assets?.asset_id,
						" · ",
						asset?.name ?? history[0]?.assets?.name
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: () => setHistoryAsset(null),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Back to transfers"]
				})]
			}),
			asset && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-xs text-muted-foreground",
					children: "Current location"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 text-sm font-semibold",
					children: locationName(asset.location_id)
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-xs text-muted-foreground",
					children: "Current custodian"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 text-sm font-semibold",
					children: employeeName(asset.assigned_employee_id)
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: history.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "space-y-3 py-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold",
								children: date(t.transfer_date)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status$1, { value: t.status })]
						}),
						movement(t),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "break-words text-sm",
							children: t.reason
						}),
						t.remarks && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "break-words text-sm text-muted-foreground",
							children: t.remarks
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "break-words text-xs text-muted-foreground",
							children: [
								"Requested by ",
								userName(t.created_by),
								" · ",
								new Date(t.created_at).toLocaleString("en-IN")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => {
								setHistoryAsset(null);
								setSelectedId(t.id);
							},
							children: "View transfer"
						})
					]
				}, t.id))
			}),
			!history.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-10 text-sm text-muted-foreground",
				children: "No transfer history recorded."
			})
		]
	});
	if (selected) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "max-w-4xl space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-between gap-3 border-b border-border pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-bold",
					children: "Transfer details"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 break-words text-sm text-muted-foreground",
					children: [
						selected.assets?.asset_id,
						" · ",
						selected.assets?.name
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					disabled: busy,
					onClick: () => setSelectedId(null),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Back to transfers"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status$1, { value: selected.status }),
			movement(selected),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					["Transfer date", date(selected.transfer_date)],
					["Requested by", userName(selected.created_by)],
					["Requested", new Date(selected.created_at).toLocaleString("en-IN")],
					["Last updated", new Date(selected.updated_at).toLocaleString("en-IN")],
					["Approved / completed by", userName(selected.approved_by)]
				].map(([l, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-xs text-muted-foreground",
					children: l
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 break-words text-sm font-medium",
					children: v
				})] }, l))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold",
				children: "Reason"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 break-words text-sm",
				children: selected.reason
			})] }),
			selected.remarks && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold",
				children: "Remarks"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 whitespace-pre-wrap break-words text-sm text-muted-foreground",
				children: selected.remarks
			})] }),
			actions(selected),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: () => {
					setSelectedId(null);
					setHistoryAsset(selected.asset_id);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-4" }), "Asset transfer history"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "break-all border-t border-border pt-4 font-mono text-xs text-muted-foreground",
				children: selected.id
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 xl:grid-cols-4",
				children: [
					{
						label: "Total transfers",
						value: requests.length,
						icon: ArrowRightLeft
					},
					{
						label: "Pending",
						value: requests.filter((t) => t.status === "pending").length,
						icon: Clock3
					},
					{
						label: "Approved",
						value: requests.filter((t) => t.status === "approved").length,
						icon: CircleCheck
					},
					{
						label: "Completed",
						value: requests.filter((t) => t.status === "completed").length,
						icon: History
					}
				].map(({ label, value, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "workspace-summary-card glass-panel rounded-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-muted-foreground",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-3xl font-bold tabular-nums",
						children: value
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5 shrink-0 text-primary" })]
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-filter-card space-y-2 border-y border-border py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative min-w-48 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-3 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": "Search transfers",
							placeholder: "Search asset, reason, location or custodian…",
							value: search,
							onChange: (e) => change(setSearch)(e.target.value),
							className: "pl-9"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WorkspacePageActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						disabled: refreshing,
						onClick: async () => {
							try {
								await client.refetchQueries({
									queryKey: ["workspace"],
									type: "active"
								}, { throwOnError: true });
							} catch {
								toast.error("Could not refresh transfers");
							}
						},
						children: [refreshing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-4" }), "Refresh"]
					}), canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => setForm("new"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "New transfer"]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "compact-filter-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter$1, {
							label: "Transfer status",
							value: status,
							onChange: change(setStatus),
							options: [
								"pending",
								"approved",
								"completed",
								"rejected",
								"cancelled",
								"draft"
							].map((id) => ({
								id,
								name: pretty$5(id)
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter$1, {
							label: "Transfer location",
							value: location,
							onChange: change(setLocation),
							options: data.locations
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter$1, {
							label: "Transfer custodian",
							value: custodian,
							onChange: change(setCustodian),
							options: data.employees.map((e) => ({
								id: e.id,
								name: e.full_name
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "transfer-from-date",
								children: "From date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "transfer-from-date",
								type: "date",
								value: start,
								max: end || void 0,
								onChange: (e) => change(setStart)(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "transfer-to-date",
								children: "To date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "transfer-to-date",
								type: "date",
								value: end,
								min: start || void 0,
								onChange: (e) => change(setEnd)(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: sort,
								onValueChange: change(setSort),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									"aria-label": "Sort transfers",
									className: "w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "newest",
									children: "Newest first"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "oldest",
									children: "Oldest first"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": "Reset transfer filters",
								title: "Reset filters",
								onClick: reset,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" })
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-bold",
					children: "Transfer register"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"Showing ",
						requests.length,
						" of ",
						data.transfers.length,
						" transfers"
					]
				})]
			}),
			shown.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden overflow-x-auto md:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[850px] text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "border-b border-border bg-glass",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
								"Asset",
								"From location / custodian",
								"To location / custodian",
								"Date",
								"Status",
								""
							].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 text-xs text-muted-foreground",
								children: h
							}, i)) })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: shown.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "max-w-64 px-3 py-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "link",
										className: "h-auto whitespace-normal p-0 text-left font-semibold",
										onClick: () => setSelectedId(t.id),
										children: [
											t.assets?.asset_id,
											" · ",
											t.assets?.name
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 break-words text-xs text-muted-foreground",
										children: t.reason
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-3 py-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium",
										children: locationName(t.from_location_id)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: employeeName(t.from_employee_id)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-3 py-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium",
										children: locationName(t.to_location_id)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: employeeName(t.to_employee_id)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "whitespace-nowrap px-3 py-4 text-xs",
									children: date(t.transfer_date)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status$1, { value: t.status })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-2 py-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												"aria-label": `View transfer: ${t.reason}`,
												title: "View transfer",
												onClick: () => setSelectedId(t.id),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
											}),
											canManage && canEditTransfer(t.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												"aria-label": `Edit transfer: ${t.reason}`,
												title: "Edit transfer",
												onClick: () => setForm({ ...t }),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												"aria-label": `Transfer history: ${t.assets?.asset_id}`,
												title: "Asset transfer history",
												onClick: () => setHistoryAsset(t.asset_id),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-4" })
											})
										]
									})
								})
							] }, t.id))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 md:hidden",
					children: shown.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "glass-panel space-y-3 rounded-lg p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs text-primary",
									children: t.assets?.asset_id
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status$1, { value: t.status })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "break-words text-sm font-bold",
								children: t.assets?.name
							}),
							movement(t),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									date(t.transfer_date),
									" · ",
									t.reason
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: () => setSelectedId(t.id),
									children: "View transfer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									"aria-label": `Transfer history: ${t.assets?.asset_id}`,
									onClick: () => setHistoryAsset(t.asset_id),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-4" }), "History"]
								})]
							})
						]
					}, t.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-t border-border pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Page ",
							currentPage,
							" of ",
							totalPages
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "icon",
							"aria-label": "Previous transfer page",
							disabled: currentPage === 1,
							onClick: () => setPage(currentPage - 1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "icon",
							"aria-label": "Next transfer page",
							disabled: currentPage === totalPages,
							onClick: () => setPage(currentPage + 1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
						})]
					})]
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-12 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "mx-auto size-10 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-display font-bold",
						children: "No transfers match this view"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "mt-4",
						onClick: reset,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }), "Clear filters"]
					})
				]
			})
		]
	});
}
var AlertDialog = Root2;
var AlertDialogPortal = Portal2;
var AlertDialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay2, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = Overlay2.displayName;
var AlertDialogContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = Content2.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title2, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = Title2.displayName;
var AlertDialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description2, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = Description2.displayName;
var AlertDialogAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Action, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = Action.displayName;
var AlertDialogCancel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cancel, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = Cancel.displayName;
var createCategory = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => categorySchema.parse(input)).handler(createSsrRpc("1fd7a1cbb41e3c90e0ce7ecf4933cf3c8f78e3c65bcc7912be5b34a083868ca6"));
var updateCategory = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateCategorySchema.parse(input)).handler(createSsrRpc("c1513fd340e368df1cd6fa34140686b2261483797a4a1d351f274c844ffc6df1"));
var deleteCategory = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => deleteCategorySchema.parse(input)).handler(createSsrRpc("f00b1b3697d9da4487b6bfbb64feeb6c5c6e02d6d09275a2d82bfe090fad4cc4"));
var setCategoryTemplate = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => setCategoryTemplateSchema.parse(input)).handler(createSsrRpc("bd3c810c64a7c79079723fbda524376c57ced68e541bc8e40db90cba1c7f2685"));
function Categories({ data }) {
	const canManage = useScreenAccess("categories").edit;
	const [search, setSearch] = (0, import_react.useState)("");
	const [parentFilter, setParentFilter] = (0, import_react.useState)("all");
	const [collapsed, setCollapsed] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const toggle = (id) => setCollapsed((prev) => {
		const next = new Set(prev);
		next.has(id) ? next.delete(id) : next.add(id);
		return next;
	});
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(null);
	const queryClient = useQueryClient();
	const remove = useServerFn(deleteCategory);
	const usage = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const asset of data.assets) if (asset.category_id) map.set(asset.category_id, (map.get(asset.category_id) ?? 0) + 1);
		return map;
	}, [data.assets]);
	const term = search.trim().toLowerCase();
	const parents = data.categories.filter((c) => !c.parent_id);
	const total = (c) => (usage.get(c.id) ?? 0) + data.categories.filter((s) => s.parent_id === c.id).reduce((n, s) => n + (usage.get(s.id) ?? 0), 0);
	const matches = (c) => !term || [
		c.name,
		c.prefix,
		c.description ?? ""
	].some((v) => v.toLowerCase().includes(term));
	const filtering = term !== "" || parentFilter !== "all";
	const rows = categoryTree(data.categories).filter(({ row }) => {
		const top = row.parent_id ?? row.id;
		if (parentFilter !== "all" && top !== parentFilter) return false;
		return matches(row) || !row.parent_id && data.categories.some((s) => s.parent_id === row.id && matches(s)) || !!row.parent_id && matches(data.categories.find((p) => p.id === row.parent_id));
	}).filter(({ row, depth }) => filtering || !depth || !collapsed.has(row.parent_id ?? ""));
	const deleteMutation = useMutation({
		mutationFn: (id) => remove({ data: { categoryId: id } }),
		onSuccess: () => {
			toast.success("Category deleted");
			setDeleting(null);
			queryClient.invalidateQueries({ queryKey: ["workspace"] });
		},
		onError: (error) => {
			toast.error(error.message);
			setDeleting(null);
		}
	});
	if (editing) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryForm, {
		data,
		category: editing === "new" ? null : editing,
		onClose: () => setEditing(null)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-lg border border-glass-border bg-glass soft-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-toolbar compact-filter-card flex flex-col gap-2 border-b border-glass-border p-3 sm:flex-row sm:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": "Search categories",
							className: "h-10 bg-glass-strong pl-9",
							placeholder: "Search name, prefix or description…",
							value: search,
							onChange: (e) => setSearch(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: parentFilter,
						onValueChange: setParentFilter,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							"aria-label": "Filter by parent category",
							className: "h-10 w-full bg-glass-strong sm:w-64",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All parent categories"
						}), parents.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: p.id,
							children: p.name
						}, p.id))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "hero",
						onClick: () => setEditing("new"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Add category"]
					}) })
				]
			}),
			rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[720px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-[10px] uppercase tracking-wider text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
							"Name",
							"Prefix",
							"Description",
							"Assets",
							""
						].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: h
						}, h)) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map(({ row: c, depth }) => {
						const used = usage.get(c.id) ?? 0;
						const children = data.categories.filter((s) => s.parent_id === c.id).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: `border-t border-glass-border ${depth ? "" : "bg-glass-strong/40"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: `px-4 py-3 ${depth ? "pl-10 text-foreground" : "font-semibold"}`,
									children: !depth && children > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => toggle(c.id),
										"aria-expanded": !collapsed.has(c.id),
										"aria-label": `${collapsed.has(c.id) ? "Show" : "Hide"} subcategories of ${c.name}`,
										className: "inline-flex items-center gap-1.5 rounded text-left hover:opacity-80 focus-visible:outline focus-visible:outline-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-4 shrink-0 transition-transform ${collapsed.has(c.id) ? "-rotate-90" : ""}` }),
											c.name,
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-muted-foreground",
												children: [
													children,
													" subcategor",
													children === 1 ? "y" : "ies"
												]
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [depth ? "└ " : "", c.name] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										children: c.prefix
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "max-w-md px-4 py-3 text-muted-foreground",
									children: c.description || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: children ? `${total(c)} total` : used
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-right",
									children: canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "ghost",
											onClick: () => setEditing(c),
											"aria-label": `Edit ${c.name}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), "Edit"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "ghost",
											disabled: used > 0 || children > 0,
											title: used ? `Used by ${used} assets` : children ? "Has subcategories" : void 0,
											onClick: () => setDeleting(c),
											"aria-label": `Delete ${c.name}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), used ? `Used by ${used}` : children ? "Has subcategories" : "Delete"]
										})]
									})
								})
							]
						}, c.id);
					}) })]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid place-items-center gap-2 p-10 text-center text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, { className: "size-6" }), data.categories.length ? "No categories match your search." : "No categories yet."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-glass-border p-4 text-xs text-muted-foreground",
				children: [
					"Showing ",
					rows.length,
					" of ",
					data.categories.length,
					" categories (",
					parents.length,
					" top-level)",
					canManage ? "" : " · read-only access"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!deleting,
				onOpenChange: (open) => !open && !deleteMutation.isPending && setDeleting(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Delete ",
					deleting?.name,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This category is not used by any asset. Deleting it cannot be undone." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					disabled: deleteMutation.isPending,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogAction, {
					disabled: deleteMutation.isPending,
					onClick: (e) => {
						e.preventDefault();
						if (deleting) deleteMutation.mutate(deleting.id);
					},
					children: [deleteMutation.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), "Delete"]
				})] })] })
			})
		]
	});
}
function CategoryForm({ data, category, onClose }) {
	const canTemplate = useScreenAccess("templates").edit;
	const [name, setName] = (0, import_react.useState)(category?.name ?? "");
	const [prefix, setPrefix] = (0, import_react.useState)(category?.prefix ?? "");
	const [description, setDescription] = (0, import_react.useState)(category?.description ?? "");
	const [parentId, setParentId] = (0, import_react.useState)(category?.parent_id ?? "");
	const used = (0, import_react.useMemo)(() => new Set(data.assets.map((a) => a.category_id).filter((v) => !!v)), [data.assets]);
	const hasChildren = !!category && data.categories.some((c) => c.parent_id === category.id);
	const parentOptions = data.categories.filter((c) => !c.parent_id && c.id !== category?.id && !used.has(c.id));
	const [errors, setErrors] = (0, import_react.useState)({});
	const links = useCategoryTemplates();
	const ownLink = category ? links.data?.find((l) => l.category_id === category.id)?.template_key ?? "" : "";
	const [templateKey, setTemplateKey] = (0, import_react.useState)(null);
	const templateValue = templateKey ?? ownLink;
	const inherited = parentId ? resolveTemplate(parentId, data.categories, links.data ?? []) : null;
	const saveTemplate = useServerFn(setCategoryTemplate);
	const queryClient = useQueryClient();
	const create = useServerFn(createCategory);
	const update = useServerFn(updateCategory);
	const mutation = useMutation({
		mutationFn: async (values) => {
			const row = category ? await update({ data: {
				...values,
				categoryId: category.id
			} }) : await create({ data: values });
			if (templateKey !== null && templateKey !== ownLink) await saveTemplate({ data: {
				categoryId: row.id,
				templateKey: templateKey || null
			} });
			return row;
		},
		onSuccess: () => {
			toast.success(category ? "Category updated" : "Category added");
			queryClient.invalidateQueries({ queryKey: ["workspace"] });
			onClose();
		},
		onError: (error) => toast.error(error.message)
	});
	const submit = (event) => {
		event.preventDefault();
		const parsed = categorySchema.safeParse({
			name,
			prefix,
			description,
			parentId: parentId || null
		});
		if (!parsed.success) {
			setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
			return;
		}
		const conflict = categoryConflict(data.categories, parsed.data.name, parsed.data.prefix, category?.id);
		if (conflict) {
			setErrors({ [conflict]: conflict === "name" ? "A category with this name already exists" : "This prefix is already used by another category" });
			return;
		}
		const blocker = parentBlocker(data.categories, category?.id, parsed.data.parentId, used);
		if (blocker) {
			setErrors({ parentId: blocker });
			return;
		}
		setErrors({});
		mutation.mutate(parsed.data);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "glass-panel max-w-2xl space-y-5 rounded-2xl p-6 soft-enter",
		noValidate: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-bold",
					children: category ? "Edit category" : "Add category"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "ghost",
					onClick: onClose,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Back to categories"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "category-name",
					children: "Name *"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "category-name",
					className: "mt-2 bg-glass-strong",
					value: name,
					maxLength: 60,
					onChange: (e) => setName(e.target.value),
					"aria-invalid": !!errors["name"]
				}),
				errors["name"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-destructive",
					children: errors["name"]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "category-parent",
					children: "Parent category"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: parentId || "none",
					onValueChange: (v) => setParentId(v === "none" ? "" : v),
					disabled: hasChildren,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id: "category-parent",
						className: "mt-2 w-full bg-glass-strong",
						"aria-invalid": !!errors["parentId"],
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "none",
						children: "None (top-level category)"
					}), parentOptions.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: p.id,
						children: p.name
					}, p.id))] })]
				}),
				errors["parentId"] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-destructive",
					children: errors["parentId"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: hasChildren ? "This category has subcategories, so it stays top-level." : "Parents used directly by assets can't be chosen. Assets always use the subcategory."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "category-prefix",
					children: "Prefix *"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "category-prefix",
					className: "mt-2 bg-glass-strong uppercase",
					value: prefix,
					maxLength: 6,
					onChange: (e) => setPrefix(normalizePrefix(e.target.value)),
					"aria-invalid": !!errors["prefix"]
				}),
				errors["prefix"] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-destructive",
					children: errors["prefix"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: ["2–6 letters or digits, used for new asset IDs (e.g. LAP-000001).", category && " Existing asset IDs and QR labels never change."]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "category-template",
					children: "Excel template"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					disabled: !canTemplate,
					value: templateValue || "none",
					onValueChange: (v) => setTemplateKey(v === "none" ? "" : v),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id: "category-template",
						className: "mt-2 w-full bg-glass-strong",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "none",
						children: inherited ? `Same as parent (${inherited.label})` : "None"
					}), assetTemplates.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: t.key,
						children: t.label
					}, t.key))] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Format offered when downloading the Excel template for this category. Subcategories without their own choice use the parent's."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "category-description",
					children: "Description"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "category-description",
					className: "mt-2 bg-glass-strong",
					value: description,
					maxLength: 500,
					onChange: (e) => setDescription(e.target.value)
				}),
				errors["description"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-destructive",
					children: errors["description"]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					onClick: onClose,
					disabled: mutation.isPending,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "hero",
					disabled: mutation.isPending,
					children: [mutation.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), category ? "Save changes" : "Add category"]
				})]
			})
		]
	});
}
var saveCustomRole = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((v) => customRoleSchema.parse(v)).handler(createSsrRpc("2b1ed3cc25aa66a170b2176d1b32dc2a1b480b5d78d04f0eecb974f39821d3b2"));
var deleteCustomRole = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(createSsrRpc("a5df7a0f8bc9b978a7ffb0e95651873082ce4dd98f3c53df0d191ba5add5d148"));
function CustomRoleDialog({ role, permissions, onClose }) {
	const [name, setName] = (0, import_react.useState)(role?.name ?? "");
	const [description, setDescription] = (0, import_react.useState)(role?.description ?? "");
	const [rows, setRows] = (0, import_react.useState)(() => permissionModules.map((m) => {
		const p = permissions.find((p) => p.role === customRoleKey(role?.id ?? "") && p.module === m.id);
		return {
			module: m.id,
			can_view: p?.can_view ?? false,
			can_edit: p?.can_edit ?? false
		};
	}));
	const save = useServerFn(saveCustomRole);
	const qc = useQueryClient();
	const mutation = useMutation({
		mutationFn: () => save({ data: customRoleSchema.parse({
			id: role?.id ?? null,
			name,
			description,
			permissions: rows
		}) }),
		onSuccess: () => {
			toast.success("Role saved");
			onClose();
			Promise.all([qc.invalidateQueries({ queryKey: ["workspace-users"] }), qc.invalidateQueries({ predicate: (q) => q.queryKey[0] === "workspace" && q.queryKey.length === 2 })]);
		},
		onError: (e) => toast.error(e.message)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent$1, {
			className: "max-h-[90vh] overflow-y-auto sm:max-w-2xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => {
					e.preventDefault();
					mutation.mutate();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, { children: role ? "Edit role" : "Create role" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, { children: "Custom roles have no access until you select screens. Edit also enables View." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "my-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "role-name",
								children: "Role name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "role-name",
								value: name,
								onChange: (e) => setName(e.target.value),
								maxLength: 80,
								required: true
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "role-description",
								children: "Role description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "role-description",
								value: description,
								onChange: (e) => setDescription(e.target.value),
								maxLength: 500
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full border-collapse text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border p-2 text-left",
										children: "Screen"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border p-2",
										children: "View"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border p-2",
										children: "Edit"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: permissionModules.map((m) => {
									const p = rows.find((p) => p.module === m.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border p-2",
										children: m.label
									}), ["view", "edit"].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border p-2 text-center",
										children: a === "edit" && !m.edit ? "—" : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											"aria-label": `Role ${m.label} ${a}`,
											checked: a === "view" ? p.can_view : p.can_edit,
											disabled: mutation.isPending,
											onCheckedChange: (v) => setRows((rows) => rows.map((p) => p.module !== m.id ? p : a === "view" ? {
												...p,
												can_view: v === true,
												can_edit: v === true && p.can_edit
											} : {
												...p,
												can_edit: v === true,
												can_view: v === true || p.can_view
											}))
										})
									}, a))] }, m.id);
								}) })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: onClose,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: mutation.isPending,
						type: "submit",
						children: "Save role"
					})] })
				]
			})
		})
	});
}
function PermissionsEditor({ permissions, customRoles, customPermissions, focusRole, editable }) {
	const [draft, setDraft] = (0, import_react.useState)(null);
	const rows = draft ?? [...permissions, ...customPermissions];
	const roles = [...appRoles, ...customRoles.map((r) => customRoleKey(r.id))];
	const saveCustom = useServerFn(saveCustomRole);
	const client = useQueryClient();
	const save = useServerFn(saveScreenPermissions);
	const mutation = useMutation({
		mutationFn: async () => {
			await save({ data: { permissions: permissionUpdateSchema.parse({ permissions: rows.filter((p) => !p.role.startsWith("custom:")) }).permissions } });
			for (const r of customRoles) await saveCustom({ data: {
				id: r.id,
				name: r.name,
				description: r.description,
				permissions: rows.filter((p) => p.role === customRoleKey(r.id)).map(({ module, can_view, can_edit }) => ({
					module,
					can_view,
					can_edit
				}))
			} });
		},
		onSuccess: () => {
			setDraft(null);
			toast.success("Screen permissions saved");
			Promise.all([client.invalidateQueries({ queryKey: ["workspace-users"] }), client.invalidateQueries({ predicate: (q) => q.queryKey[0] === "workspace" && q.queryKey.length === 2 })]);
		},
		onError: (e) => toast.error(e.message)
	});
	const change = (role, module, action, checked) => {
		const current = accessFor(role, module, rows);
		const next = action === "view" ? {
			can_view: checked,
			can_edit: checked && Boolean(current.edit)
		} : {
			can_view: checked || current.view,
			can_edit: checked
		};
		setDraft([...rows.filter((p) => p.role !== role || p.module !== module), {
			role,
			module,
			...next
		}]);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 border-y border-border py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display font-semibold",
				children: "Screen permissions"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "gradientOutline",
					disabled: !draft || mutation.isPending,
					onClick: () => setDraft(null),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "Discard"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled: !editable || !draft || mutation.isPending,
					onClick: () => mutation.mutate(),
					children: [mutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save permissions"]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-auto rounded-lg border border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "min-w-[1150px] w-full border-collapse text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("thead", {
					className: "bg-brand-gradient text-primary-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "border border-border px-4 py-3 text-left",
						children: "Screen"
					}), roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
						colSpan: 2,
						className: "border border-border border-l-4 border-l-primary/40 px-2 py-3 text-center",
						children: [roleLabel(r, customRoles), canManageUsers(r) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mx-auto mt-1 size-3" })]
					}, r))] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "border border-border" }), roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "border border-border border-l-4 border-l-primary/40 pb-3 text-xs",
						children: "View"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "border border-border pb-3 text-xs",
						children: "Edit"
					})] }, r))] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: permissionModules.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "border border-border bg-background px-4 py-3 text-left font-medium",
					children: m.label
				}), roles.map((r) => {
					const a = accessFor(r, m.id, rows);
					const locked = canManageUsers(r);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: ["view", "edit"].map((action) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: `border border-border py-3 text-center ${action === "view" ? "border-l-4 border-l-primary/40" : ""} ${focusRole === r ? "bg-primary/5" : "bg-background"}`,
						children: a[action] === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "mx-auto size-4 text-muted-foreground" }) : locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mx-auto size-4 text-success" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							"aria-label": `${roleLabel(r, customRoles)} ${m.label} ${action}`,
							checked: Boolean(a[action]),
							disabled: !editable || mutation.isPending,
							onCheckedChange: (v) => change(r, m.id, action, v === true)
						})
					}, action)) }, r);
				})] }, m.id)) })]
			})
		})]
	});
}
var TooltipProvider = Provider;
var Tooltip$1 = Root3;
var TooltipTrigger = Trigger$2;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal$1, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2$3, {
	ref,
	sideOffset,
	className: cn("z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)", className),
	...props
}) }));
TooltipContent.displayName = Content2$3.displayName;
var Tabs = Root2$3;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
	ref,
	className: cn("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", className),
	...props
}));
TabsList.displayName = List.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trigger$3, {
	ref,
	className: cn("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow", className),
	...props
}));
TabsTrigger.displayName = Trigger$3.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content, {
	ref,
	className: cn("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className),
	...props
}));
TabsContent.displayName = Content.displayName;
var statusLabel = {
	active: "Active",
	invited: "Invited",
	deactivated: "Deactivated"
};
var statusVariant = {
	active: "border-success/30 bg-success/10 text-success",
	invited: "border-warning/30 bg-warning/10 text-warning",
	deactivated: "border-destructive/30 bg-destructive/10 text-destructive"
};
var fmtDate = (v) => v ? new Intl.DateTimeFormat("en-IN", {
	day: "2-digit",
	month: "short",
	year: "numeric"
}).format(new Date(v)) : "—";
var initials = (u) => (u.full_name || u.email).split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
var short = (label, v) => v.length ? `${label}: ${v.slice(0, 2).join(", ")}${v.length > 2 ? ` +${v.length - 2}` : ""}` : "";
function scopeText(u) {
	const raw = u.details && typeof u.details === "object" ? u.details : {};
	const d = raw["user_details"] && typeof raw["user_details"] === "object" ? raw["user_details"] : {};
	const sc = readUserScope(d);
	return [
		short("Plant", sc.plantCodes),
		short("PC", sc.profitCentres),
		short("Class", sc.assetClasses)
	].filter(Boolean).join(" · ");
}
function UsersAccess({ assets = [] }) {
	const localScope = (0, import_react.useMemo)(() => userScopeOptions(assets), [assets]);
	const list = useServerFn(listUsers);
	const { user: sessionUser } = getRouteApi("/_authenticated").useRouteContext();
	const readChoices = useServerFn(readUserScopeChoices);
	const options = useQuery({
		queryKey: [
			"workspace",
			sessionUser.id,
			"user-scope-choices"
		],
		queryFn: () => readChoices(),
		staleTime: 6e4,
		refetchInterval: 6e4
	});
	const scope = options.data ? {
		plants: options.data.plants,
		profitCentres: options.data.profitCentres,
		assetClasses: options.data.assetClasses
	} : localScope;
	const query = useQuery({
		queryKey: ["workspace-users", sessionUser.id],
		queryFn: () => list(),
		refetchInterval: 6e4
	});
	const [tab, setTab] = (0, import_react.useState)("users");
	const [focusRole, setFocusRole] = (0, import_react.useState)(null);
	const users = query.data?.users ?? [];
	const counts = {
		total: users.length,
		active: users.filter((u) => userStatus(u) === "active").length,
		invited: users.filter((u) => userStatus(u) === "invited").length,
		deactivated: users.filter((u) => !u.active).length
	};
	if (query.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-busy": "true",
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-64 animate-pulse rounded bg-muted/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-48 animate-pulse rounded bg-muted/30" })]
	});
	if (query.error) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-panel rounded-2xl p-8 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-destructive",
			children: query.error.message
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			variant: "outline",
			onClick: () => query.refetch(),
			children: "Retry"
		})]
	});
	if (!query.data) return null;
	const loaded = query.data;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
			children: [
				["Total users", counts.total],
				["Active", counts.active],
				["Invited", counts.invited],
				["Deactivated", counts.deactivated]
			].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "workspace-summary-card workspace-summary-text glass-panel rounded-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-display text-2xl font-bold",
					children: value
				})]
			}, label))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			value: tab,
			onValueChange: setTab,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "users",
						children: "Users"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "roles",
						children: "Roles"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "matrix",
						children: "Permission matrix"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "users",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersTab, {
						editable: loaded.editable,
						users,
						callerId: loaded.callerId,
						assignable: loaded.assignable,
						customRoles: loaded.customRoles,
						workspace: loaded.workspaceName,
						scope,
						departments: loaded.departments
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "roles",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RolesTab, {
						editable: loaded.editable,
						customRoles: loaded.customRoles,
						customPermissions: loaded.customPermissions,
						permissions: loaded.permissions,
						users,
						onView: (r) => {
							setFocusRole(r);
							setTab("matrix");
						}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "matrix",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PermissionsEditor, {
						customRoles: loaded.customRoles,
						customPermissions: loaded.customPermissions,
						permissions: loaded.permissions,
						focusRole,
						editable: loaded.editable
					})
				})
			]
		})]
	});
}
function UsersTab({ editable, users, callerId, assignable, customRoles, workspace, scope, departments }) {
	const [search, setSearch] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [toggling, setToggling] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(null);
	const qc = useQueryClient();
	const setActiveFn = useServerFn(setUserActive);
	const resendFn = useServerFn(resendInvite);
	const deleteFn = useServerFn(deleteUser);
	const refresh = () => qc.invalidateQueries({ queryKey: ["workspace-users"] });
	const toggle = useMutation({
		mutationFn: (u) => setActiveFn({ data: {
			userId: u.user_id,
			active: !u.active
		} }),
		onSuccess: (_, u) => {
			toast.success(u.active ? "User deactivated" : "User reactivated");
			setToggling(null);
			refresh();
		},
		onError: (e) => toast.error(e.message)
	});
	const remove = useMutation({
		mutationFn: (u) => deleteFn({ data: { userId: u.user_id } }),
		onSuccess: () => {
			toast.success("User deleted");
			setDeleting(null);
			refresh();
		},
		onError: (e) => toast.error(e.message)
	});
	const resend = useMutation({
		mutationFn: (u) => resendFn({ data: { userId: u.user_id } }),
		onSuccess: () => toast.success("Invitation re-sent"),
		onError: (e) => toast.error(e.message)
	});
	const rows = (0, import_react.useMemo)(() => users.filter((u) => (role === "all" || u.role === role) && (status === "all" || userStatus(u) === status) && `${u.full_name} ${u.email}`.toLowerCase().includes(search.toLowerCase())), [
		users,
		role,
		status,
		search
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-panel rounded-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 border-b p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display font-semibold",
					children: "Users"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: rows.length === users.length ? `${users.length} ${users.length === 1 ? "user" : "users"}` : `${rows.length} of ${users.length} users`
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled: !editable,
					onClick: () => setEditing("new"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {}), "Create user"]
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-filter-card compact-filter-row border-b p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": "Search users",
							className: "pl-9",
							placeholder: "Search name or email",
							value: search,
							onChange: (e) => setSearch(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: role,
						onValueChange: setRole,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "lg:w-48",
							"aria-label": "Filter by role",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All roles"
						}), [...appRoles, ...customRoles.map((r) => customRoleKey(r.id))].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: r,
							children: roleLabel(r, customRoles)
						}, r))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: status,
						onValueChange: setStatus,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "lg:w-40",
							"aria-label": "Filter by status",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All statuses"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "active",
								children: "Active"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "invited",
								children: "Invited"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "deactivated",
								children: "Deactivated"
							})
						] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[1000px] text-sm [&_td]:whitespace-nowrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-left text-xs uppercase tracking-wider text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3",
								children: "User"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3",
								children: "Role"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3",
								children: "Access scope"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3",
								children: "Status"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3",
								children: "Joined"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 text-right",
								children: "Actions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 text-right",
								children: "Delete"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						colSpan: 7,
						className: "px-4 py-12 text-center text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "mx-auto mb-2 size-6" }), "No users match these filters."]
					}) }) : rows.map((u) => {
						const s = userStatus(u);
						const self = u.user_id === callerId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary",
											children: initials(u)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-medium",
												children: [u.full_name || "—", self && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "ml-2 text-xs text-muted-foreground",
													children: "(you)"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "truncate text-xs text-muted-foreground",
												children: u.email
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "secondary",
										children: roleLabel(u.role, customRoles)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "max-w-[260px] px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-3.5" }), workspace]
									}), scopeText(u) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 truncate text-xs text-foreground/80",
										title: scopeText(u),
										children: scopeText(u)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: statusVariant[s],
										children: statusLabel[s]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-muted-foreground",
									title: u.last_sign_in_at ? `Last sign-in ${fmtDate(u.last_sign_in_at)}` : "Never signed in",
									children: fmtDate(u.created_at)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-1",
										children: [
											s === "invited" && editable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "ghost",
												disabled: resend.isPending,
												onClick: () => resend.mutate(u),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {}), "Resend"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "ghost",
												disabled: !editable,
												onClick: () => setEditing(u),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), "Edit"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "ghost",
												disabled: self || !editable,
												title: self ? "You cannot change your own status" : void 0,
												onClick: () => setToggling(u),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, {}), u.active ? "Deactivate" : "Activate"]
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										variant: "ghost",
										className: "text-destructive hover:bg-destructive/10 hover:text-destructive",
										disabled: self || !editable,
										"aria-label": `Delete ${u.full_name || u.email}`,
										title: self ? "You cannot delete yourself" : "Delete user",
										onClick: () => setDeleting(u),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
									})
								})
							]
						}, u.user_id);
					}) })]
				})
			}),
			editing === "new" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateUserDialog, {
				customRoles,
				assignable,
				workspace,
				scope,
				departments,
				onClose: () => setEditing(null)
			}),
			editing && editing !== "new" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateUserDialog, {
				customRoles,
				user: editing,
				self: editing.user_id === callerId,
				assignable,
				workspace,
				scope,
				departments,
				onClose: () => setEditing(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!deleting,
				onOpenChange: (o) => !o && setDeleting(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Delete ",
					deleting?.full_name || deleting?.email,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "They are removed from this workspace and can no longer sign in. Assets, transfers and requests they created stay. This cannot be undone." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogAction, {
					className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
					disabled: remove.isPending,
					onClick: (e) => {
						e.preventDefault();
						if (deleting) remove.mutate(deleting);
					},
					children: [remove.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), "Delete"]
				})] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!toggling,
				onOpenChange: (o) => !o && setToggling(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					toggling?.active ? "Deactivate" : "Reactivate",
					" ",
					toggling?.full_name || toggling?.email,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: toggling?.active ? "They lose access to this workspace. Membership in any other workspace is not affected, and their history stays." : "They can sign in again with their current role." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogAction, {
					disabled: toggle.isPending,
					onClick: (e) => {
						e.preventDefault();
						if (toggling) toggle.mutate(toggling);
					},
					children: [toggle.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), toggling?.active ? "Deactivate" : "Reactivate"]
				})] })] })
			})
		]
	});
}
var emptyCreate = {
	firstName: "",
	lastName: "",
	username: "",
	email: "",
	contact: "",
	info1: "",
	departmentId: "",
	purchaseGroup: "",
	distributionChannel: "",
	status: "active",
	role: "",
	password: "",
	confirmPassword: ""
};
function CreateUserDialog({ user, self = false, assignable, customRoles, workspace, scope, departments, onClose }) {
	const raw = user?.details && typeof user.details === "object" ? user.details : {};
	const details = raw["user_details"] && typeof raw["user_details"] === "object" ? raw["user_details"] : {};
	const textDetail = (key) => typeof details[key] === "string" ? String(details[key]) : "";
	const [form, setForm] = (0, import_react.useState)({
		...emptyCreate,
		firstName: textDetail("first_name") || user?.full_name.split(" ")[0] || "",
		lastName: textDetail("last_name") || (details["first_name"] ? "" : user?.full_name.split(" ").slice(1).join(" ")) || "",
		username: textDetail("username"),
		contact: textDetail("contact"),
		info1: textDetail("info_1"),
		departmentId: textDetail("department_id"),
		purchaseGroup: textDetail("purchase_group"),
		distributionChannel: textDetail("distribution_channel"),
		email: user?.email ?? "",
		status: user && !user.active ? "inactive" : "active",
		role: user?.role ?? (assignable.includes("client_tester") ? "client_tester" : assignable[0] ?? "")
	});
	const [lists, setLists] = (0, import_react.useState)(() => readUserScope(details));
	const [force, setForce] = (0, import_react.useState)(!user);
	const [show, setShow] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({});
	const qc = useQueryClient();
	const createFn = useServerFn(createUser);
	const updateFn = useServerFn(updateUserDetails);
	const set = (k, v) => setForm((f) => ({
		...f,
		[k]: v
	}));
	const payload = () => ({
		...form,
		...lists,
		departmentId: form.departmentId || null,
		forcePasswordChange: force
	});
	const save = useMutation({
		mutationFn: async () => user ? updateFn({ data: editUserDetailsSchema.parse({
			...payload(),
			userId: user.user_id
		}) }) : createFn({ data: createUserSchema.parse(payload()) }),
		onSuccess: () => {
			toast.success(user ? "User updated" : `User ${form.email.trim()} created`);
			onClose();
			Promise.all([qc.invalidateQueries({ queryKey: ["workspace-users"] }), qc.invalidateQueries({ predicate: (q) => q.queryKey[0] === "workspace" && q.queryKey.length === 2 })]);
		},
		onError: (e) => toast.error(e.message)
	});
	function submit(e) {
		e.preventDefault();
		const parsed = user ? editUserDetailsSchema.safeParse({
			...payload(),
			userId: user.user_id
		}) : createUserSchema.safeParse(payload());
		if (!parsed.success) {
			setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
			return;
		}
		setErrors({});
		save.mutate();
	}
	const err = (k) => errors[k] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-1 text-xs text-destructive",
		children: errors[k]
	});
	const text = (k, label, max, opts = {}) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			htmlFor: `cu-${k}`,
			children: [label, opts.required && " *"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id: `cu-${k}`,
			className: "mt-1.5",
			type: opts.type ?? "text",
			readOnly: Boolean(user && k === "email"),
			value: form[k],
			maxLength: max,
			autoComplete: opts.auto ?? "off",
			"aria-invalid": !!errors[k],
			onChange: (e) => set(k, e.target.value)
		}),
		err(k)
	] });
	const multi = (k, label, noun, items) => {
		const known = new Set(items.map((i) => i.value));
		const opts = [...items, ...lists[k].filter((v) => !known.has(v)).map((v) => ({
			value: v,
			label: v
		}))];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
				className: "mt-1.5 w-full",
				options: opts,
				value: lists[k],
				onChange: (v) => setLists((l) => ({
					...l,
					[k]: v
				})),
				allLabel: "All (unrestricted)",
				allSelectedLabel: `${lists[k].length} selected`,
				pluralNoun: noun,
				ariaLabel: label,
				emptyLabel: "No values in Assets or CWIP yet"
			}),
			err(k)
		] });
	};
	const pick = (k, label, items) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value: form[k] || "none",
			onValueChange: (v) => set(k, v === "none" ? "" : v),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				className: "mt-1.5",
				"aria-label": label,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: "none",
				children: "Not assigned"
			}), items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
				value: i.id,
				children: [
					i.code,
					" · ",
					i.name
				]
			}, i.id))] })]
		}),
		err(k)
	] });
	const pw = (k, label) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			htmlFor: `cu-${k}`,
			children: [label, user ? "" : " *"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mt-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: `cu-${k}`,
				className: "pr-11",
				type: show ? "text" : "password",
				value: form[k],
				maxLength: 72,
				autoComplete: "new-password",
				"aria-invalid": !!errors[k],
				onChange: (e) => set(k, e.target.value)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				size: "icon",
				variant: "ghost",
				className: "absolute right-0.5 top-0.5 size-8",
				onClick: () => setShow(!show),
				"aria-label": show ? "Hide password" : "Show password",
				children: show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
			})]
		}),
		err(k)
	] });
	const section = (title, body) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-4 border-t pt-5 first:border-t-0 first:pt-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-sm font-semibold uppercase tracking-wider text-muted-foreground",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: body
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent$1, {
			className: "max-h-[90vh] overflow-y-auto sm:max-w-5xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				noValidate: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, { children: user ? "Edit user" : "Create user" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription$1, { children: [
						"Joins ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-foreground",
							children: workspace
						}),
						". Fields marked * are required."
					] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						disabled: save.isPending,
						className: "my-5 space-y-5",
						children: [
							section("Basic information", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								text("firstName", "First name", 50, { required: true }),
								text("lastName", "Last name", 50),
								text("username", "Username", 30),
								text("email", "Email", 255, {
									required: true,
									type: "email"
								}),
								text("contact", "Contact", 20, { type: "tel" }),
								text("info1", "Info 1", 255)
							] })),
							section("Contact & organisation", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								multi("plantCodes", "Plant", "plants", scope.plants),
								multi("profitCentres", "Profit centre", "profit centres", scope.profitCentres),
								multi("assetClasses", "Asset class", "asset classes", scope.assetClasses),
								pick("departmentId", "Department", departments),
								text("purchaseGroup", "Purchase group", 50),
								text("distributionChannel", "Distribution channel", 50)
							] })),
							section("Access", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Role *" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										disabled: self,
										value: form.role,
										onValueChange: (v) => set("role", v),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											className: "mt-1.5",
											"aria-label": "Role",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select role" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: assignable.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: r,
											children: roleLabel(r, customRoles)
										}, r)) })]
									}),
									err("role")
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Status *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									disabled: self,
									value: form.status,
									onValueChange: (v) => set("status", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "mt-1.5",
										"aria-label": "Status",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "active",
										children: "Active"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "inactive",
										children: "Inactive"
									})] })]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden lg:block" }),
								pw("password", user ? "New password" : "Password"),
								pw("confirmPassword", user ? "Confirm new password" : "Confirm password"),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 text-sm sm:col-span-2 lg:col-span-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											checked: force,
											onCheckedChange: (v) => setForce(v === true)
										}),
										"Require a password change at ",
										user ? "next" : "first",
										" sign-in",
										user && " (only when a new password is set)"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground sm:col-span-2 lg:col-span-3",
									children: "Saved passwords cannot be displayed. You can set a password while creating a user or change it while editing."
								}),
								user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground sm:col-span-2 lg:col-span-3",
									children: "Leave the password fields blank to keep the current password."
								})
							] })),
							!user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "rounded-md bg-primary/5 p-3 text-xs text-muted-foreground",
								children: "Share the initial password privately. It is never stored or shown in Asset360. Existing accounts can't be created again."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: onClose,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						disabled: save.isPending,
						children: [save.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), user ? "Save changes" : "Create user"]
					})] })
				]
			})
		})
	});
}
function RolesTab({ permissions, users, onView, editable, customRoles, customPermissions }) {
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(null);
	const fn = useServerFn(deleteCustomRole);
	const qc = useQueryClient();
	const remove = useMutation({
		mutationFn: () => fn({ data: { id: deleting.id } }),
		onSuccess: () => {
			setDeleting(null);
			toast.success("Role deleted");
			qc.invalidateQueries({ queryKey: ["workspace-users"] });
		},
		onError: (e) => toast.error(e.message)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display font-semibold",
					children: "Roles"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [appRoles.length, " system roles"]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled: !editable,
					onClick: () => setEditing("new"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Create role"]
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
				children: appRoles.map((r) => {
					const n = users.filter((u) => u.role === r).length;
					const s = roleSummary(r, permissions);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel flex flex-col rounded-2xl p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display font-semibold",
										children: roleInfo[r].label
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "outline",
									className: "mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3" }), "System"]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										tabIndex: 0,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "icon",
											variant: "ghost",
											onClick: () => onView(r),
											disabled: !editable,
											"aria-label": `Edit ${roleInfo[r].label}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, { children: "Edit screen permissions" })] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 flex-1 text-sm text-muted-foreground",
								children: roleInfo[r].description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid grid-cols-3 gap-2 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-muted/50 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-lg font-bold",
											children: s.viewCount
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-muted-foreground",
											children: ["View of ", permissionModules.length]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-muted/50 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-lg font-bold",
											children: s.editCount
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-muted-foreground",
											children: ["Edit of ", editableModuleCount]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-muted/50 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-lg font-bold",
											children: n
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-muted-foreground",
											children: n === 1 ? "User" : "Users"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs text-muted-foreground",
								children: s.restricted.length ? `Restricted access: ${s.restricted.join(", ")}` : "Operational access only; master data and users locked."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								className: "mt-4 self-start",
								onClick: () => onView(r),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {}), "View permissions"]
							})
						]
					}, r);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
				children: customRoles.map((r) => {
					const members = users.filter((u) => u.role === customRoleKey(r.id));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": `custom-role-${r.id}`,
						className: "glass-panel rounded-2xl p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold",
								children: r.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								children: "Custom"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "my-3 text-sm",
								children: r.description || "Custom screen permissions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm",
								children: [members.length, " users"]
							}),
							members.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: ["Reassign before deletion: ", members.map((u) => u.full_name || u.email).join(", ")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										disabled: !editable,
										onClick: () => setEditing(r),
										children: "Edit role"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										disabled: !editable || members.length > 0,
										onClick: () => setDeleting(r),
										children: "Delete role"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "ghost",
										onClick: () => onView(customRoleKey(r.id)),
										children: "View permissions"
									})
								]
							})
						]
					}, r.id);
				})
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomRoleDialog, {
				role: editing === "new" ? null : editing,
				permissions: customPermissions,
				onClose: () => setEditing(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!deleting,
				onOpenChange: (o) => !o && setDeleting(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Delete role ",
					deleting?.name,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Deletes this custom role and its permissions. System roles are protected." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					disabled: remove.isPending,
					onClick: (e) => {
						e.preventDefault();
						remove.mutate();
					},
					children: "Delete role"
				})] })] })
			})
		]
	}) });
}
var createLocation = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => locationSchema.parse(input)).handler(createSsrRpc("a98d3d69fbafd3db925deb032e85c7142a63c27d5865cbd80cc8f2d5457e484f"));
var updateLocation = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateLocationSchema.parse(input)).handler(createSsrRpc("dd6b4d7d958d9729c7dc3d78aa5ff45fe5dbf4891ad9a18ead912345c53b3d1b"));
var setLocationStatus = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => locationStatusSchema.parse(input)).handler(createSsrRpc("8d819ac4f6c786cc4a655483a59208af45cd6fb05f61f4b60fe49af5ad47016f"));
var pretty$4 = (v) => v.replaceAll("_", " ").replace(/^./, (c) => c.toUpperCase());
function Locations({ data }) {
	const canManage = useScreenAccess("locations").edit;
	const [search, setSearch] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [toggling, setToggling] = (0, import_react.useState)(null);
	const queryClient = useQueryClient();
	const toggle = useServerFn(setLocationStatus);
	const byId = (0, import_react.useMemo)(() => new Map(data.locations.map((l) => [l.id, l])), [data.locations]);
	const usage = (0, import_react.useMemo)(() => {
		const assets = /* @__PURE__ */ new Map();
		const children = /* @__PURE__ */ new Map();
		for (const a of data.assets) if (a.location_id) assets.set(a.location_id, (assets.get(a.location_id) ?? 0) + 1);
		for (const l of data.locations) if (l.parent_id) children.set(l.parent_id, (children.get(l.parent_id) ?? 0) + 1);
		return {
			assets,
			children
		};
	}, [data.assets, data.locations]);
	const openDestinations = data.transfers.filter((t) => ["pending", "approved"].includes(t.status)).map((t) => t.to_location_id ?? "");
	const term = search.trim().toLowerCase();
	const rows = data.locations.filter((l) => (status === "all" || (l.status ?? "active") === status) && (!term || [
		l.code,
		l.name,
		l.type,
		byId.get(l.parent_id ?? "")?.name ?? ""
	].some((v) => v.toLowerCase().includes(term))));
	const mutation = useMutation({
		mutationFn: (l) => toggle({ data: {
			locationId: l.id,
			status: l.status === "inactive" ? "active" : "inactive"
		} }),
		onSuccess: (row) => {
			toast.success(row.status === "active" ? "Location reactivated" : "Location deactivated");
			setToggling(null);
			queryClient.invalidateQueries({ queryKey: ["workspace"] });
		},
		onError: (e) => {
			toast.error(e.message);
			setToggling(null);
		}
	});
	if (editing) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationForm, {
		data,
		location: editing === "new" ? null : editing,
		onClose: () => setEditing(null)
	});
	const blocker = toggling && toggling.status !== "inactive" ? deactivationBlocker(toggling.id, data.locations, openDestinations) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-lg border border-glass-border bg-glass soft-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-toolbar compact-filter-card flex flex-col gap-2 border-b border-glass-border p-3 sm:flex-row sm:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": "Search locations",
							className: "h-10 bg-glass-strong pl-9",
							placeholder: "Search code, name, type or parent…",
							value: search,
							onChange: (e) => setSearch(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: status,
						onValueChange: setStatus,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-40 bg-glass-strong",
							"aria-label": "Filter by status",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All statuses"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "active",
								children: "Active"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "inactive",
								children: "Inactive"
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "hero",
						onClick: () => setEditing("new"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Add location"]
					}) })
				]
			}),
			rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[820px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-[10px] uppercase tracking-wider text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
							"Code",
							"Name",
							"Type",
							"Parent location",
							"Status",
							"Assets",
							"Children",
							""
						].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: h
						}, h)) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((l) => {
						const inactive = l.status === "inactive";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-glass-border",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										children: l.code
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 font-medium",
									children: l.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: pretty$4(l.type)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-muted-foreground",
									children: byId.get(l.parent_id ?? "")?.name ?? "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: inactive ? "secondary" : "default",
										children: inactive ? "Inactive" : "Active"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: usage.assets.get(l.id) ?? 0
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: usage.children.get(l.id) ?? 0
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-right",
									children: canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "ghost",
											onClick: () => setEditing(l),
											"aria-label": `Edit ${l.name}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), "Edit"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "ghost",
											onClick: () => setToggling(l),
											"aria-label": `${inactive ? "Reactivate" : "Deactivate"} ${l.name}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, {}), inactive ? "Reactivate" : "Deactivate"]
										})]
									})
								})
							]
						}, l.id);
					}) })]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid place-items-center gap-2 p-10 text-center text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-6" }), data.locations.length ? "No locations match your filters." : "No locations yet."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-glass-border p-4 text-xs text-muted-foreground",
				children: [
					"Showing ",
					rows.length,
					" of ",
					data.locations.length,
					" locations",
					canManage ? "" : " · read-only access"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!toggling,
				onOpenChange: (open) => !open && !mutation.isPending && setToggling(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					toggling?.status === "inactive" ? "Reactivate" : "Deactivate",
					" ",
					toggling?.name,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: blocker ?? (toggling?.status === "inactive" ? "It will be available again for new assets and transfers." : "It will be hidden from new assets and transfers. Existing assets, transfers and history keep this location.") })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					disabled: mutation.isPending,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogAction, {
					disabled: mutation.isPending || !!blocker,
					onClick: (e) => {
						e.preventDefault();
						if (toggling) mutation.mutate(toggling);
					},
					children: [mutation.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), toggling?.status === "inactive" ? "Reactivate" : "Deactivate"]
				})] })] })
			})
		]
	});
}
function LocationForm({ data, location, onClose }) {
	const [form, setForm] = (0, import_react.useState)({
		code: location?.code ?? "",
		name: location?.name ?? "",
		type: location?.type ?? "",
		parentId: location?.parent_id ?? "",
		status: location?.status === "inactive" ? "inactive" : "active"
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const queryClient = useQueryClient();
	const create = useServerFn(createLocation);
	const update = useServerFn(updateLocation);
	const set = (k, v) => setForm((f) => ({
		...f,
		[k]: v
	}));
	const parents = data.locations.filter((l) => l.id !== location?.id && (l.status !== "inactive" || l.id === location?.parent_id) && !wouldCreateCycle(data.locations, location?.id, l.id));
	const mutation = useMutation({
		mutationFn: (values) => location ? update({ data: {
			...values,
			locationId: location.id
		} }) : create({ data: values }),
		onSuccess: () => {
			toast.success(location ? "Location updated" : "Location added");
			queryClient.invalidateQueries({ queryKey: ["workspace"] });
			onClose();
		},
		onError: (e) => toast.error(e.message)
	});
	const submit = (e) => {
		e.preventDefault();
		const parsed = locationSchema.safeParse({
			...form,
			parentId: form.parentId || null
		});
		if (!parsed.success) {
			setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
			return;
		}
		if (locationConflict(data.locations, parsed.data.code, location?.id)) {
			setErrors({ code: "This location code is already used in your workspace" });
			return;
		}
		if (wouldCreateCycle(data.locations, location?.id, parsed.data.parentId)) {
			setErrors({ parentId: "A location cannot be placed under itself or one of its own children" });
			return;
		}
		setErrors({});
		mutation.mutate(parsed.data);
	};
	const err = (k) => errors[k] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-1 text-xs text-destructive",
		children: errors[k]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "glass-panel max-w-2xl space-y-5 rounded-2xl p-6 soft-enter",
		noValidate: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-bold",
					children: location ? "Edit location" : "Add location"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "ghost",
					onClick: onClose,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Back to locations"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				disabled: mutation.isPending,
				className: "grid gap-5 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "location-code",
							children: "Code *"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "location-code",
							className: "mt-2 bg-glass-strong uppercase",
							value: form.code,
							maxLength: 20,
							onChange: (e) => set("code", normalizeCode(e.target.value)),
							"aria-invalid": !!errors["code"]
						}),
						err("code")
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "location-name",
							children: "Name *"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "location-name",
							className: "mt-2 bg-glass-strong",
							value: form.name,
							maxLength: 100,
							onChange: (e) => set("name", e.target.value),
							"aria-invalid": !!errors["name"]
						}),
						err("name")
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "location-type",
							children: "Type *"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.type,
							onValueChange: (v) => set("type", v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "location-type",
								className: "mt-2 w-full bg-glass-strong",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select type" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: locationTypes.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: t,
								children: pretty$4(t)
							}, t)) })]
						}),
						err("type")
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "location-parent",
							children: "Parent location"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.parentId || "none",
							onValueChange: (v) => set("parentId", v === "none" ? "" : v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "location-parent",
								className: "mt-2 w-full bg-glass-strong",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "none",
								children: "No parent"
							}), parents.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: p.id,
								children: [
									p.code,
									" · ",
									p.name
								]
							}, p.id))] })]
						}),
						err("parentId")
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "location-status",
						children: "Status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: form.status,
						onValueChange: (v) => set("status", v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "location-status",
							className: "mt-2 w-full bg-glass-strong",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "active",
							children: "Active"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "inactive",
							children: "Inactive"
						})] })]
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					onClick: onClose,
					disabled: mutation.isPending,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "hero",
					disabled: mutation.isPending,
					children: [mutation.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), location ? "Save changes" : "Add location"]
				})]
			})
		]
	});
}
var createEmployee = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => employeeSchema.parse(input)).handler(createSsrRpc("69f48ee0c6ebf8297a900e5c3aa9a93fee7eceb39906c682bcc6f7373158dd9d"));
var updateEmployee = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => updateEmployeeSchema.parse(input)).handler(createSsrRpc("02adbf0158361849e14045485995f2d637f48dfe2398c2e978a2ea26f6c5062e"));
var setEmployeeStatus = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((input) => employeeStatusSchema.parse(input)).handler(createSsrRpc("2e66e683b02bd96b2bef2d9c054ce09a11722d16b14bdd7018efc0c47b88bbd9"));
function Employees({ data }) {
	const canManage = useScreenAccess("employees").edit;
	const [search, setSearch] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [toggling, setToggling] = (0, import_react.useState)(null);
	const queryClient = useQueryClient();
	const toggle = useServerFn(setEmployeeStatus);
	const byId = (0, import_react.useMemo)(() => new Map(data.employees.map((e) => [e.id, e])), [data.employees]);
	const deptName = (id) => data.departments.find((d) => d.id === id)?.name ?? "";
	const locName = (id) => data.locations.find((l) => l.id === id)?.name ?? "";
	const assigned = (0, import_react.useMemo)(() => {
		const m = /* @__PURE__ */ new Map();
		for (const a of data.assets) if (a.assigned_employee_id) m.set(a.assigned_employee_id, (m.get(a.assigned_employee_id) ?? 0) + 1);
		return m;
	}, [data.assets]);
	const openCustodians = data.transfers.filter((t) => ["pending", "approved"].includes(t.status)).map((t) => t.to_employee_id ?? "");
	const term = search.trim().toLowerCase();
	const rows = data.employees.filter((e) => (status === "all" || (e.status ?? "active") === status) && (!term || [
		e.employee_code,
		e.full_name,
		e.email ?? "",
		e.designation ?? "",
		deptName(e.department_id)
	].some((v) => v.toLowerCase().includes(term))));
	const mutation = useMutation({
		mutationFn: (e) => toggle({ data: {
			employeeId: e.id,
			status: e.status === "inactive" ? "active" : "inactive"
		} }),
		onSuccess: (row) => {
			toast.success(row.status === "active" ? "Employee reactivated" : "Employee deactivated");
			setToggling(null);
			queryClient.invalidateQueries({ queryKey: ["workspace"] });
		},
		onError: (e) => {
			toast.error(e.message);
			setToggling(null);
		}
	});
	if (editing) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeForm, {
		data,
		employee: editing === "new" ? null : editing,
		onClose: () => setEditing(null)
	});
	const deactivating = toggling && toggling.status !== "inactive";
	const blocker = deactivating ? employeeDeactivationBlocker(toggling.id, openCustodians) : null;
	const count = toggling ? assigned.get(toggling.id) ?? 0 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-lg border border-glass-border bg-glass soft-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-toolbar compact-filter-card flex flex-col gap-2 border-b border-glass-border p-3 sm:flex-row sm:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": "Search employees",
							className: "h-10 bg-glass-strong pl-9",
							placeholder: "Search code, name, email, designation or department…",
							value: search,
							onChange: (e) => setSearch(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: status,
						onValueChange: setStatus,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-40 bg-glass-strong",
							"aria-label": "Filter by status",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All statuses"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "active",
								children: "Active"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "inactive",
								children: "Inactive"
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "hero",
						onClick: () => setEditing("new"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Add employee"]
					}) })
				]
			}),
			rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[960px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-[10px] uppercase tracking-wider text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
							"Code",
							"Name",
							"Designation",
							"Department",
							"Location",
							"Manager",
							"Status",
							"Assets",
							""
						].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3",
							children: h
						}, h)) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((e) => {
						const inactive = e.status === "inactive";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-glass-border",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										children: e.employee_code
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-medium",
										children: e.full_name
									}), e.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: e.email
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: e.designation || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-muted-foreground",
									children: deptName(e.department_id) || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-muted-foreground",
									children: locName(e.location_id) || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-muted-foreground",
									children: byId.get(e.manager_id ?? "")?.full_name ?? "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: inactive ? "secondary" : "default",
										children: inactive ? "Inactive" : "Active"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: assigned.get(e.id) ?? 0
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-right",
									children: canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "ghost",
											onClick: () => setEditing(e),
											"aria-label": `Edit ${e.full_name}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), "Edit"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "ghost",
											onClick: () => setToggling(e),
											"aria-label": `${inactive ? "Reactivate" : "Deactivate"} ${e.full_name}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, {}), inactive ? "Reactivate" : "Deactivate"]
										})]
									})
								})
							]
						}, e.id);
					}) })]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid place-items-center gap-2 p-10 text-center text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-6" }), data.employees.length ? "No employees match your filters." : "No employees yet."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-glass-border p-4 text-xs text-muted-foreground",
				children: [
					"Showing ",
					rows.length,
					" of ",
					data.employees.length,
					" employees",
					canManage ? "" : " · read-only access"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!toggling,
				onOpenChange: (open) => !open && !mutation.isPending && setToggling(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					deactivating ? "Deactivate" : "Reactivate",
					" ",
					toggling?.full_name,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: blocker ?? (deactivating ? `They will be hidden from new assignments and transfers.${count ? ` Their ${count} assigned asset${count > 1 ? "s stay" : " stays"} assigned.` : ""} Existing transfers and history keep this employee.` : "They will be available again for new assignments and transfers.") })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					disabled: mutation.isPending,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogAction, {
					disabled: mutation.isPending || !!blocker,
					onClick: (ev) => {
						ev.preventDefault();
						if (toggling) mutation.mutate(toggling);
					},
					children: [mutation.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), deactivating ? "Deactivate" : "Reactivate"]
				})] })] })
			})
		]
	});
}
function EmployeeForm({ data, employee, onClose }) {
	const [form, setForm] = (0, import_react.useState)({
		code: employee?.employee_code ?? "",
		fullName: employee?.full_name ?? "",
		email: employee?.email ?? "",
		mobile: employee?.mobile ?? "",
		designation: employee?.designation ?? "",
		departmentId: employee?.department_id ?? "",
		locationId: employee?.location_id ?? "",
		managerId: employee?.manager_id ?? "",
		status: employee?.status === "inactive" ? "inactive" : "active"
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const queryClient = useQueryClient();
	const create = useServerFn(createEmployee);
	const update = useServerFn(updateEmployee);
	const set = (k, v) => setForm((f) => ({
		...f,
		[k]: v
	}));
	const managers = selectableEmployees(data.employees, employee?.manager_id).filter((e) => e.id !== employee?.id && !wouldCreateManagerLoop(data.employees, employee?.id, e.id));
	const mutation = useMutation({
		mutationFn: (values) => employee ? update({ data: {
			...values,
			employeeId: employee.id
		} }) : create({ data: values }),
		onSuccess: () => {
			toast.success(employee ? "Employee updated" : "Employee added");
			queryClient.invalidateQueries({ queryKey: ["workspace"] });
			onClose();
		},
		onError: (e) => toast.error(e.message)
	});
	const submit = (e) => {
		e.preventDefault();
		const parsed = employeeSchema.safeParse({
			...form,
			departmentId: form.departmentId || null,
			locationId: form.locationId || null,
			managerId: form.managerId || null
		});
		if (!parsed.success) {
			setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
			return;
		}
		if (employeeCodeConflict(data.employees, parsed.data.code, employee?.id)) {
			setErrors({ code: "This employee code is already used in your workspace" });
			return;
		}
		if (wouldCreateManagerLoop(data.employees, employee?.id, parsed.data.managerId)) {
			setErrors({ managerId: "An employee cannot report to themselves or someone who reports to them" });
			return;
		}
		setErrors({});
		mutation.mutate(parsed.data);
	};
	const err = (k) => errors[k] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-1 text-xs text-destructive",
		children: errors[k]
	});
	const text = (k, label, max) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: `employee-${k}`,
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id: `employee-${k}`,
			className: `mt-2 bg-glass-strong${k === "code" ? " uppercase" : ""}`,
			value: form[k],
			maxLength: max,
			onChange: (e) => set(k, k === "code" ? normalizeEmployeeCode(e.target.value) : e.target.value),
			"aria-invalid": !!errors[k]
		}),
		err(k)
	] });
	const pick = (k, label, options) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: `employee-${k}`,
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value: form[k] || "none",
			onValueChange: (v) => set(k, v === "none" ? "" : v),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				id: `employee-${k}`,
				className: "mt-2 w-full bg-glass-strong",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: "none",
				children: "None"
			}), options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: o.id,
				children: o.name
			}, o.id))] })]
		}),
		err(k)
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "glass-panel max-w-3xl space-y-5 rounded-2xl p-6 soft-enter",
		noValidate: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-bold",
					children: employee ? "Edit employee" : "Add employee"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "ghost",
					onClick: onClose,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Back to employees"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				disabled: mutation.isPending,
				className: "grid gap-5 sm:grid-cols-2",
				children: [
					text("code", "Employee code *", 20),
					text("fullName", "Full name *", 100),
					text("email", "Email", 255),
					text("mobile", "Mobile", 20),
					text("designation", "Designation", 100),
					pick("departmentId", "Department", data.departments),
					pick("locationId", "Location", selectableLocations(data.locations, employee?.location_id)),
					pick("managerId", "Manager", managers.map((m) => ({
						id: m.id,
						name: `${m.employee_code} · ${m.full_name}`
					}))),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "employee-status",
						children: "Status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: form.status,
						onValueChange: (v) => set("status", v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "employee-status",
							className: "mt-2 w-full bg-glass-strong",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "active",
							children: "Active"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "inactive",
							children: "Inactive"
						})] })]
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					onClick: onClose,
					disabled: mutation.isPending,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "hero",
					disabled: mutation.isPending,
					children: [mutation.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), employee ? "Save changes" : "Add employee"]
				})]
			})
		]
	});
}
function latestAssetTransfers(transfers) {
	const latest = /* @__PURE__ */ new Map();
	for (const transfer of transfers) {
		const previous = latest.get(transfer.asset_id);
		if (!previous || transfer.created_at > previous.created_at || transfer.created_at === previous.created_at && transfer.id > previous.id) latest.set(transfer.asset_id, transfer);
	}
	return latest;
}
function reportHeaderRows(meta, title) {
	return [
		["HBL Asset360 — " + title],
		["Organization", meta.organization],
		["Generated", meta.generatedAt],
		["Applied filters", meta.filters.join(" | ") || "None"]
	];
}
function save(blob, filename) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
var csvCell = (value) => `"${String(value ?? "").replaceAll("\"", "\"\"")}"`;
function exportReportCsv(table, meta, filename) {
	const lines = [
		...reportHeaderRows(meta, table.title),
		[],
		table.headings,
		...table.rows
	];
	save(new Blob([`\uFEFF${lines.map((r) => r.map(csvCell).join(",")).join("\n")}`], { type: "text/csv;charset=utf-8" }), `${filename}.csv`);
}
async function exportReportXlsx(tables, meta, filename) {
	const { Workbook } = await import("../_libs/exceljs+[...].mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const workbook = new Workbook();
	for (const table of tables) {
		const sheet = workbook.addWorksheet(table.title.slice(0, 31).replace(/[\\/?*[\]:]/g, " "));
		reportHeaderRows(meta, table.title).forEach((row, i) => {
			const r = sheet.addRow(row);
			if (i === 0) r.font = {
				bold: true,
				size: 14
			};
			else r.getCell(1).font = { bold: true };
		});
		sheet.addRow([]);
		const head = sheet.addRow(table.headings);
		head.font = {
			bold: true,
			color: { argb: "FFFFFFFF" }
		};
		head.eachCell((cell) => {
			cell.fill = {
				type: "pattern",
				pattern: "solid",
				fgColor: { argb: "FF1D4ED8" }
			};
		});
		sheet.views = [{
			state: "frozen",
			ySplit: head.number
		}];
		table.rows.forEach((row) => sheet.addRow(row.map((v) => v ?? "")));
		table.headings.forEach((h, i) => {
			const width = Math.max(h.length, ...table.rows.slice(0, 200).map((r) => String(r[i] ?? "").length));
			sheet.getColumn(i + 1).width = Math.min(48, Math.max(10, width + 2));
		});
	}
	const buffer = await workbook.xlsx.writeBuffer();
	save(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), `${filename}.xlsx`);
}
var toneClass = {
	primary: "bg-primary/10 text-primary",
	info: "bg-info/10 text-info",
	success: "bg-success/10 text-success",
	warning: "bg-warning/10 text-warning",
	destructive: "bg-destructive/10 text-destructive"
};
function EmptyState({ title, description, icon: Icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-48 place-items-center rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "mx-auto size-8 text-muted-foreground" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-semibold",
				children: title
			}),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: description
			})
		] })
	});
}
var day = (v) => v ? v.slice(0, 10) : "";
var pretty$3 = (v) => v ? v.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "";
function Reports({ data }) {
	const [category, setCategory] = (0, import_react.useState)("all");
	const [location, setLocation] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [warrantyDays, setWarrantyDays] = (0, import_react.useState)("90");
	const statuses = [
		"active",
		"in_stock",
		"assigned",
		"under_maintenance",
		"under_repair",
		"missing",
		"damaged",
		"retired",
		"disposed"
	];
	(0, import_react.useMemo)(() => new Map(data.locations.map((l) => [l.id, l.name])), [data.locations]);
	(0, import_react.useMemo)(() => new Map(data.employees.map((e) => [e.id, e.full_name])), [data.employees]);
	const assets = (0, import_react.useMemo)(() => data.assets.filter((a) => categoryMatches(a, category) && (location === "all" || a.locations?.name === location) && (status === "all" || a.status === status)), [
		data.assets,
		category,
		location,
		status
	]);
	(0, import_react.useMemo)(() => new Set(assets.map((a) => a.asset_id)), [assets]);
	(0, import_react.useMemo)(() => new Set(assets.map((a) => a.id)), [assets]);
	const hasFilters = category !== "all" || location !== "all" || status !== "all" || !!from || !!to;
	const reset = () => {
		setCategory("all");
		setLocation("all");
		setStatus("all");
		setFrom("");
		setTo("");
	};
	const tables = (0, import_react.useMemo)(() => buildReportTables(data, category, location, status, from, to, warrantyDays), [
		data,
		category,
		location,
		status,
		from,
		to,
		warrantyDays
	]);
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const choices = useQuery(assetOptionsQuery(user.id));
	const [busy, setBusy] = (0, import_react.useState)(false);
	const meta = () => ({
		organization: data.organization?.name ?? "Organization",
		generatedAt: new Intl.DateTimeFormat("en-IN", {
			dateStyle: "medium",
			timeStyle: "short"
		}).format(/* @__PURE__ */ new Date()),
		filters: [
			category !== "all" && `Category: ${category}`,
			location !== "all" && `Location: ${location}`,
			status !== "all" && `Status: ${pretty$3(status)}`,
			from && `From: ${from}`,
			to && `To: ${to}`
		].filter(Boolean)
	});
	const run = async (table, file, kind) => {
		setBusy(true);
		try {
			const all = await exportMatchingAssets(emptyAssetFilters());
			const complete = buildReportTables({
				...data,
				assets: all
			}, category, location, status, from, to, warrantyDays);
			const actual = Object.values(complete).find((t) => t.title === table.title);
			if (!actual || !actual.rows.length) {
				toast.error("No matching records to export");
				return;
			}
			if (kind === "csv") exportReportCsv(actual, meta(), file);
			else await exportReportXlsx([actual], meta(), file);
			toast.success(`${actual.title} downloaded`);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not create the file");
		} finally {
			setBusy(false);
		}
	};
	const cards = [
		{
			table: tables.register,
			file: "HBL-Asset360-Asset-Register",
			description: "All asset and ERP fields with value, custodian, QR prints and latest transfer.",
			icon: Boxes,
			tone: "primary"
		},
		{
			table: tables.service,
			file: "HBL-Asset360-Service-Requests",
			description: "Breakdown and service records with status, provider and dates.",
			icon: Wrench,
			tone: "warning"
		},
		{
			table: tables.transfers,
			file: "HBL-Asset360-Transfers",
			description: "Location and custodian movements with approval status.",
			icon: ArrowRightLeft,
			tone: "info"
		},
		{
			table: tables.warranty,
			file: `HBL-Asset360-Warranty-${warrantyDays}d`,
			description: "Assets whose warranty ends within the selected window.",
			icon: CalendarClock,
			tone: "destructive",
			extra: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: warrantyDays,
				onValueChange: setWarrantyDays,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					className: "mt-3 h-8 w-32",
					"aria-label": "Warranty window",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
					"30",
					"60",
					"90"
				].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
					value: d,
					children: [
						"Next ",
						d,
						" days"
					]
				}, d)) })]
			})
		},
		{
			table: tables.prints,
			file: "HBL-Asset360-QR-Print-History",
			description: "Every recorded QR print, PDF and PNG output per asset.",
			icon: QrCode,
			tone: "success"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5 soft-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "glass-panel compact-filter-card rounded-xl p-3",
			"aria-label": "Report filters",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-sm font-bold",
					children: "Report filters"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [choices.data?.total.toLocaleString("en-IN") ?? "—", " accessible assets. Filters and dates apply to downloads."]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: reset,
					disabled: !hasFilters,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), "Reset"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-filter-row mt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: category,
						onValueChange: setCategory,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							"aria-label": "Filter by category",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All categories"
						}), data.categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: c.name,
							children: c.name
						}, c.id))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: location,
						onValueChange: setLocation,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							"aria-label": "Filter by location",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All locations"
						}), data.locations.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: l.name,
							children: l.name
						}, l.id))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: status,
						onValueChange: setStatus,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							"aria-label": "Filter by status",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All statuses"
						}), statuses.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: s,
							children: pretty$3(s)
						}, s))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "date",
						value: from,
						max: to || void 0,
						onChange: (e) => setFrom(e.target.value),
						"aria-label": "From date"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "date",
						value: to,
						min: from || void 0,
						onChange: (e) => setTo(e.target.value),
						"aria-label": "To date"
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 md:grid-cols-2 xl:grid-cols-3",
			children: cards.map(({ table, file, description, icon: Icon, tone, extra }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "workspace-report-card glass-panel flex flex-col rounded-xl p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `grid size-10 place-items-center rounded-xl ${toneClass[tone]}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded-full bg-muted px-2.5 py-1 text-xs font-semibold",
							children: [table.title === "Asset register" && !hasFilters ? choices.data?.total.toLocaleString("en-IN") ?? "—" : "Filtered", " rows"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-display font-bold",
						children: table.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 flex-1 text-sm text-muted-foreground",
						children: description
					}),
					extra,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							disabled: busy || choices.isPending,
							onClick: () => void run(table, file, "xlsx"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-4" }), busy ? "Preparing…" : "Excel"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							disabled: busy || choices.isPending,
							onClick: () => void run(table, file, "csv"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "CSV"]
						})]
					})
				]
			}, file))
		})]
	});
}
function buildReportTables(data, category, location, status, from, to, warrantyDays) {
	const locName = new Map(data.locations.map((l) => [l.id, l.name])), empName = new Map(data.employees.map((e) => [e.id, e.full_name]));
	const assets = data.assets.filter((a) => categoryMatches(a, category) && (location === "all" || a.locations?.name === location) && (status === "all" || a.status === status));
	const assetCodes = new Set(assets.map((a) => a.asset_id)), assetIds = new Set(assets.map((a) => a.id));
	const hasFilters = category !== "all" || location !== "all" || status !== "all" || !!from || !!to;
	const latest = latestAssetTransfers(data.transfers);
	const register = {
		title: "Asset register",
		headings: [
			"Asset ID",
			"Name",
			"Serial number",
			"Plant",
			"Company code",
			"Parent category",
			"Category",
			"Location",
			"Custodian",
			"Status",
			"Condition",
			"Acquisition value",
			"Current value",
			"Warranty end",
			"QR prints",
			"Latest transfer",
			"Latest transfer status",
			...assetErpFields.map((f) => f.label)
		],
		rows: assets.filter((a) => inDateRange(a.created_at, from, to)).map((a) => {
			const t = latest.get(a.id);
			return [
				a.asset_id,
				a.name,
				a.serial_number,
				a.plant,
				a.company_code,
				a.parent_category_name,
				a.asset_categories?.name ?? "",
				a.locations?.name ?? "",
				a.employees?.full_name ?? "",
				pretty$3(a.status),
				pretty$3(a.condition),
				Number(a.purchase_value ?? 0),
				Number(a.current_value ?? 0),
				day(a.warranty_end),
				a.qr_print_count ?? 0,
				day(t?.transfer_date ?? t?.created_at),
				pretty$3(t?.status),
				...assetErpFields.map((f) => erpDisplayValue(a[f.column]))
			];
		})
	};
	const service = {
		title: "Service requests",
		headings: [
			"Asset ID",
			"Asset",
			"Title",
			"Type",
			"Status",
			"Source",
			"Service provider",
			"Technician",
			"Cost",
			"Raised",
			"Updated",
			"Completed"
		],
		rows: data.maintenance.filter((m) => (!hasFilters || assetCodes.has(m.assets?.asset_id ?? "")) && inDateRange(m.created_at, from, to)).map((m) => [
			m.assets?.asset_id ?? "",
			m.assets?.name ?? "",
			m.title,
			pretty$3(m.maintenance_type),
			pretty$3(m.status),
			pretty$3(m.source),
			m.service_provider ?? "",
			m.technician ?? "",
			m.cost == null ? "" : Number(m.cost),
			day(m.created_at),
			day(m.updated_at),
			day(m.completion_date)
		])
	};
	const transfers = {
		title: "Transfers",
		headings: [
			"Asset ID",
			"Asset",
			"From location",
			"To location",
			"From custodian",
			"To custodian",
			"Status",
			"Approved",
			"Reason",
			"Transfer date",
			"Created"
		],
		rows: data.transfers.filter((t) => assetIds.has(t.asset_id) && inDateRange(t.transfer_date ?? t.created_at, from, to)).map((t) => [
			t.assets?.asset_id ?? "",
			t.assets?.name ?? "",
			locName.get(t.from_location_id ?? "") ?? "",
			locName.get(t.to_location_id ?? "") ?? "",
			empName.get(t.from_employee_id ?? "") ?? "",
			empName.get(t.to_employee_id ?? "") ?? "",
			pretty$3(t.status),
			t.approved_by ? "Yes" : "No",
			t.reason ?? "",
			day(t.transfer_date),
			day(t.created_at)
		])
	};
	const warranty = {
		title: `Warranty expiring in ${warrantyDays} days`,
		headings: [
			"Asset ID",
			"Name",
			"Category",
			"Location",
			"Warranty end",
			"Status"
		],
		rows: assets.filter((a) => warrantyWithin(a.warranty_end, Number(warrantyDays))).sort((x, y) => String(x.warranty_end).localeCompare(String(y.warranty_end))).map((a) => [
			a.asset_id,
			a.name,
			a.asset_categories?.name ?? "",
			a.locations?.name ?? "",
			day(a.warranty_end),
			pretty$3(a.status)
		])
	};
	const codeById = new Map(data.assets.map((a) => [a.id, a]));
	return {
		register,
		service,
		transfers,
		warranty,
		prints: {
			title: "QR print history",
			headings: [
				"Asset ID",
				"Asset",
				"Output",
				"Printed by",
				"Date & time"
			],
			rows: data.qrPrintHistory.filter((p) => assetIds.has(p.asset_id) && inDateRange(p.created_at, from, to)).map((p) => [
				codeById.get(p.asset_id)?.asset_id ?? "",
				codeById.get(p.asset_id)?.name ?? "",
				pretty$3(p.action),
				p.user_name ?? p.created_by,
				new Date(p.created_at).toLocaleString("en-IN")
			])
		}
	};
}
var pretty$2 = (v) => v.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
function AuditTrail({ data }) {
	const [q, setQ] = (0, import_react.useState)("");
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const rows = (0, import_react.useMemo)(() => data.events.filter((e) => inDateRange(e.created_at, from, to) && [
		e.summary,
		e.event_type,
		e.assets?.asset_id,
		e.assets?.name
	].some((v) => String(v ?? "").toLowerCase().includes(q.toLowerCase()))), [
		data.events,
		q,
		from,
		to
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-panel rounded-xl p-3 soft-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Recorded workspace events, newest first"
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
					variant: "outline",
					children: [
						rows.length,
						" of ",
						data.events.length,
						" events"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-filter-row mt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "pl-9",
							placeholder: "Search event, asset ID or name",
							value: q,
							onChange: (e) => setQ(e.target.value),
							"aria-label": "Search audit trail"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "date",
						value: from,
						onChange: (e) => setFrom(e.target.value),
						"aria-label": "From date"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "date",
						value: to,
						onChange: (e) => setTo(e.target.value),
						"aria-label": "To date"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 overflow-x-auto",
				children: rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border text-left text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4",
								children: "Date & time"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4",
								children: "Event"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4",
								children: "Asset"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2",
								children: "Summary"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.slice(0, 500).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border/60 align-top",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "whitespace-nowrap py-2.5 pr-4 text-muted-foreground",
								children: new Date(e.created_at).toLocaleString("en-IN")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2.5 pr-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "secondary",
									children: pretty$2(e.event_type)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-2.5 pr-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									className: "block",
									children: e.assets?.asset_id ?? "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: e.assets?.name
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2.5",
								children: e.summary
							})
						]
					}, e.id)) })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: History,
					title: "No events match",
					description: "Adjust the search or date range."
				})
			})
		]
	});
}
var PAGE = 50;
var classNameCol = assetRegisterColumns.find((c) => c.heading === "Asset Class Name");
var pretty$1 = (v) => v.replace(/_/g, " ").replace(/^\w/, (x) => x.toUpperCase());
/** Same columns and formats as Asset master, in the Dashboard's card design. */
var rowValues = (a) => [
	a.asset_id,
	...assetRegisterColumns.map((c) => registerDisplayValue(a, c)),
	pretty$1(assetSapStatus(a))
];
function DashboardAssetTable({ assets: all, onAsset, organization = "Organization", filters = [], readFilters, query = "", onQuery, hideDownload = false }) {
	const [page, setPage] = (0, import_react.useState)(0);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const requested = {
		...readFilters,
		q: query.trim()
	};
	const result = useQuery(assetPageQuery(user.id, requested, page, PAGE));
	const assets = result.data?.assets ?? [];
	const total = result.data?.total;
	(0, import_react.useEffect)(() => setPage(0), [readFilters, query]);
	const download = async () => {
		setBusy(true);
		try {
			const assets = await exportMatchingAssets(requested);
			await exportReportXlsx([{
				title: "Asset details",
				headings: [
					"Asset ID",
					...assetRegisterColumns.map((c) => c.heading),
					"Status"
				],
				rows: assets.map((a) => rowValues(a).map((v) => v === "—" ? "" : v))
			}], {
				organization,
				generatedAt: new Intl.DateTimeFormat("en-IN", {
					dateStyle: "medium",
					timeStyle: "short"
				}).format(/* @__PURE__ */ new Date()),
				filters: [...filters, ...query.trim() ? [`Search: ${query.trim()}`] : []]
			}, "dashboard-asset-details");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not create the file");
		} finally {
			setBusy(false);
		}
	};
	const pages = Math.max(1, Math.ceil((total ?? 0) / PAGE));
	const rows = assets;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "glass-panel min-w-0 overflow-hidden rounded-2xl",
		"aria-label": "Asset details table",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1 bg-linear-to-r from-primary to-accent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-toolbar flex flex-wrap items-center justify-between gap-2 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-sm font-bold tracking-tight",
						children: "Asset details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 text-[11px] text-muted-foreground",
						children: [
							total?.toLocaleString("en-IN") ?? "—",
							" assets matching the Dashboard filters",
							query.trim() ? " and search" : "",
							" · same columns as Asset master"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 text-xs text-foreground/80",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-56",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								"aria-label": "Search asset details",
								placeholder: "Search assets…",
								value: query,
								onChange: (e) => onQuery?.(e.target.value),
								className: "h-8 pl-8"
							})]
						}),
						!hideDownload && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							disabled: busy || !total,
							onClick: download,
							children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Download Excel"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: page === 0,
							onClick: () => setPage(page - 1),
							children: "Previous"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums",
							children: [
								"Page ",
								page + 1,
								" of ",
								pages
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: page + 1 >= pages,
							onClick: () => setPage(page + 1),
							children: "Next"
						})
					]
				})]
			}),
			result.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				role: "alert",
				className: "px-5 text-sm text-destructive",
				children: [result.error.message, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => void result.refetch(),
					children: "Retry"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-busy": result.isPending,
				className: "max-h-[620px] overflow-auto border-t border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-max min-w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "sticky top-0 z-20 bg-[#EEF4FF] text-xs font-bold text-[#2563EB] shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "sticky left-0 z-30 bg-[#EEF4FF] px-3 py-3.5 font-bold",
									children: "Asset ID"
								}),
								assetRegisterColumns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: `whitespace-nowrap px-3 py-3.5 font-bold ${c.kind === "number" ? "text-right" : ""}`,
									children: c.heading
								}, c.heading)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3.5 font-bold",
									children: "Status"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.length ? rows.map((a) => {
						const tone = assetClassTone(String(registerRawValue(a, classNameCol) ?? ""));
						const bg = `color-mix(in oklab, ${tone} 9%, white)`;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							onClick: () => onAsset(a),
							className: "cursor-pointer border-b border-border/60 transition-[filter] hover:brightness-95",
							style: { background: bg },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "sticky left-0 z-10 whitespace-nowrap px-3 py-2.5 font-mono text-xs font-bold text-[#2563EB]",
									style: { background: bg },
									children: a.asset_id
								}),
								assetRegisterColumns.map((c) => {
									const isClass = c.heading === "Asset Class";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: `max-w-[280px] truncate whitespace-nowrap px-3 py-2.5 ${c.kind === "number" ? "text-right tabular-nums" : ""} ${isClass ? "border-l-[3px] font-semibold" : ""}`,
										style: isClass ? { borderLeftColor: tone } : void 0,
										children: [isClass && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mr-2 inline-block size-2.5 rounded-full align-middle",
											style: { background: tone }
										}), registerDisplayValue(a, c)]
									}, c.heading);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "whitespace-nowrap px-3 py-2.5",
									children: pretty$1(assetSapStatus(a))
								})
							]
						}, a.id);
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: assetRegisterColumns.length + 2,
						className: "py-10 text-center text-muted-foreground",
						children: result.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-5 h-8 animate-pulse rounded bg-muted/40" }) : "No assets match the filters"
					}) }) })]
				})
			})
		]
	});
}
/** Dashboard exports use small requests to avoid long wide-row server calls. */
function dashboardTableRows(filters) {
	return collectAssetPages((offset, limit) => readAssetPage({ data: {
		filters,
		offset,
		limit
	} }), 100);
}
var route = getRouteApi("/_authenticated/dashboard");
function Dashboard({ data, onAsset }) {
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const search = route.useSearch();
	const navigate = route.useNavigate();
	const base = {
		types: search.dashTypes ?? [],
		plants: search.dashPlants ?? [],
		locations: search.dashLocations ?? [],
		status: search.dashStatus ?? ["active"],
		q: search.dashQ ?? ""
	};
	const filters = {
		...assetDetailFilters(base, search.dashTile, search.dashCodes),
		q: search.dashTile ? search.dashDetailQ ?? base.q : base.q
	};
	const [exporting, setExporting] = (0, import_react.useState)(false);
	const cards = (0, import_react.useRef)(null);
	const options = useQuery(assetOptionsQuery(user.id)), summary = useQuery(assetSummaryQuery(user.id, filters));
	const set = (key, value) => {
		const keys = {
			types: "dashTypes",
			plants: "dashPlants",
			locations: "dashLocations",
			status: "dashStatus",
			q: "dashQ",
			register: "register"
		};
		navigate({
			to: ".",
			search: (prev) => ({
				...prev,
				[keys[key]]: value
			}),
			replace: true
		});
	};
	const filterLabels = [
		selectedFilterSummary("Asset type", "All asset types", filters.types),
		selectedFilterSummary("Plant", "All plants", filters.plants),
		selectedFilterSummary("Location", "All locations", filters.locations),
		selectedFilterSummary("Status", "All statuses", filters.status)
	];
	const title = search.dashTile ? `Asset Dashboard - ${search.dashTile}` : "Asset Dashboard";
	async function runExport(format) {
		setExporting(true);
		try {
			if (format === "pdf") {
				if (!cards.current) throw new Error("Dashboard is not ready");
				await downloadDashboardCards(cards.current, title, data.organization?.name ?? "Organization");
			} else {
				const rows = await dashboardTableRows(filters);
				await exportReportXlsx([{
					title: "Asset details",
					headings: [
						"Asset ID",
						...assetRegisterColumns.map((c) => c.heading),
						"Status"
					],
					rows: rows.map((a) => [
						a.asset_id,
						...assetRegisterColumns.map((c) => registerDisplayValue(a, c)),
						assetSapStatus(a)
					])
				}], {
					organization: data.organization?.name ?? "Organization",
					generatedAt: (/* @__PURE__ */ new Date()).toLocaleString("en-IN"),
					filters: [...filterLabels, ...filters.q ? [`Search: ${filters.q}`] : []]
				}, "dashboard-asset-details");
			}
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not create the file");
		} finally {
			setExporting(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 soft-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WorkspacePageTitle, { children: [search.dashTile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/dashboard",
					search: dashboardOverviewSearch(search),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Back to Dashboard"]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display font-bold",
				children: title
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WorkspacePageActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				disabled: exporting || summary.isFetching || !summary.data?.total || !!summary.error || !!options.error,
				onClick: () => void runExport("xlsx"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {}), "Download Excel"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				disabled: exporting || summary.isFetching || !summary.data?.total || !!summary.error || !!options.error,
				onClick: () => void runExport("pdf"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Download PDF"]
			})] }),
			!search.dashTile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel compact-filter-card p-3",
				"aria-label": "Asset Dashboard filters",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-sm font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "mr-2 inline size-4" }), "Asset Dashboard filters"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: summary.data && options.data ? `${summary.data.total.toLocaleString("en-IN")} of ${options.data.total.toLocaleString("en-IN")} assets match` : "Your workspace assets"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => void navigate({
							to: ".",
							search: search.screen ? { screen: search.screen } : {},
							replace: true
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "Reset"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "compact-filter-row mt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
							value: base.types,
							onChange: (v) => set("types", v),
							options: options.data?.types ?? [],
							allLabel: "All asset types",
							ariaLabel: "Filter by asset type"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
							value: base.plants,
							onChange: (v) => set("plants", v),
							options: options.data?.plants ?? [],
							allLabel: "All plants",
							ariaLabel: "Filter by plant"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
							value: base.locations,
							onChange: (v) => set("locations", v),
							options: options.data?.locations ?? [],
							allLabel: "All locations",
							ariaLabel: "Filter by location"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
							value: base.status,
							onChange: (v) => set("status", v),
							options: [{
								value: "active",
								label: "Active"
							}, {
								value: "inactive",
								label: "Inactive"
							}],
							allLabel: "All statuses",
							ariaLabel: "Filter by status"
						})
					]
				})]
			}),
			(summary.error || options.error) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "text-sm text-destructive",
				children: [(summary.error ?? options.error)?.message, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => {
						summary.refetch();
						options.refetch();
					},
					children: "Retry"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: cards,
				className: "space-y-3",
				"aria-label": "Dashboard cards",
				"aria-busy": summary.isPending,
				children: summary.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValueInsights, {
					insights: {
						...summaryValueInsights(orderedSummary(summary.data)),
						tiles: orderedSummary(summary.data).tiles.filter((t) => summary.data.visible.includes(t.name))
					},
					total: summary.data.total,
					selected: filters.types,
					...search.dashTile ? { detailTile: search.dashTile } : {},
					onSelect: (codes, name) => {
						if (!search.dashTile) navigate({
							to: ".",
							search: (prev) => ({
								...prev,
								dashTile: name,
								dashCodes: codes
							})
						});
					},
					onAsset
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardAssetTable, {
				assets: [],
				onAsset,
				organization: data.organization?.name ?? "Organization",
				filters: filterLabels,
				readFilters: filters,
				query: filters.q,
				onQuery: (q) => void navigate({
					to: ".",
					search: (prev) => ({
						...prev,
						...search.dashTile ? { dashDetailQ: q } : { dashQ: q }
					}),
					replace: true
				}),
				hideDownload: true
			})
		]
	});
}
var Progress = import_react.forwardRef(({ className, value, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	className: cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Indicator, {
		className: "h-full w-full flex-1 bg-primary transition-all",
		style: { transform: `translateX(-${100 - (value || 0)}%)` }
	})
}));
Progress.displayName = Root.displayName;
var fieldsSchema = arrayType(recordType(stringType(), unknownType())).max(500);
var endpointBase = objectType({
	name: stringType().trim().min(1).max(120),
	description: stringType().max(500).default(""),
	module: enumType(sapModules),
	path: stringType().trim().min(1).max(1e3),
	method: enumType(sapMethods),
	auth_type: enumType(sapAuthTypes)
});
var endpointUpdate = endpointBase.partial().extend({
	id: stringType().uuid(),
	api_type: enumType(["fetch", "sync"]).optional(),
	active: booleanType().optional(),
	request_fields: fieldsSchema.optional(),
	response_fields: fieldsSchema.optional(),
	extra_headers: recordType(stringType(), stringType()).optional(),
	credential_user: stringType().max(200).nullable().optional(),
	credential_password: stringType().max(500).optional()
});
var getSapSettings = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(createSsrRpc("f789ffdd2e7aff19a644fab92c166697e32cbfd1dfc83b1b99aced60bdc10382"));
var getSapTestLogs = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ endpointId: stringType().uuid() }).parse(d)).handler(createSsrRpc("accd540ae3b6db704dab4d91c91fcc72273327d3cf4199d7421f9bb2a17b4197"));
var createSapEndpoint = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => endpointBase.parse(d)).handler(createSsrRpc("fe076a9b3f0c521e8cc260aae6d5df97bd7c3e5aaf0f57e0e91aa91b9cfd8877"));
var updateSapEndpoint = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => endpointUpdate.parse(d)).handler(createSsrRpc("e24f3651845c4d42884ff923a72bb773e2553baca3dc888a95786c010ecb4807"));
var deleteSapEndpoint = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ id: stringType().uuid() }).parse(d)).handler(createSsrRpc("944163d5773e6807614822be16870628d6493ebc129c5f0987b7dc53e04e9687"));
var connSchema = objectType({
	environment: stringType().max(60).optional(),
	base_url: stringType().max(500).optional(),
	technical_user: stringType().max(200).optional(),
	connection_mode: enumType(["direct", "proxy"]).optional(),
	deployment_mode: enumType(["cloud", "self_hosted"]).optional(),
	middleware_url: stringType().max(500).optional(),
	middleware_port: numberType().int().min(1).max(65535).optional(),
	password: stringType().max(500).optional(),
	shared_secret: stringType().max(500).optional()
});
var saveSapConnection = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => connSchema.parse(d)).handler(createSsrRpc("2ba89f22c616f93179f78ce6b7731028eed33d30a23fb04c0cd06e565ec3b9b0"));
var testSap = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	target: enumType([
		"connection",
		"middleware",
		"endpoint"
	]),
	endpointId: stringType().uuid().optional()
}).parse(d)).handler(createSsrRpc("349383f875ad1dcbbb24ff06f98e5a0ce2e2bb91a3e0de260102d4c2af8fe84a"));
var fetchSapData = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({ endpointId: stringType().uuid() }).parse(d)).handler(createSsrRpc("bacf58d73863276cd10301f17425cb5a9281debd00d25eab0dff70277465af16"));
var getSapSyncStatus = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(createSsrRpc("8acfe3977c2d14193094a359edf55be2b1b1f51638d0cdb7858d58bdece25589"));
var getSapSchedule = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(createSsrRpc("c8e17d07520bf8fc81c4b022cee9576c50b7e83d6c4f73f4bc84608748421d07"));
var saveSapSchedule = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	enabled: booleanType(),
	days: arrayType(numberType().int().min(0).max(6)).max(7),
	time_of_day: stringType().regex(/^([01]\d|2[0-3]):(00|15|30|45)$/)
}).parse(d)).handler(createSsrRpc("5b04f3d6a9eb5203758da2b2eb5dbafda321e238445d9372491d4feed2e9ea54"));
var startSapSyncRun = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	totalRecords: numberType().int().min(1).max(1e6),
	resumeId: stringType().uuid().optional()
}).parse(d)).handler(createSsrRpc("3a33e0d06fc1ea580f20ede334367b76ec34f2c9290c1b042cf4556564806143"));
var finishSapSyncRun = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	runId: stringType().uuid(),
	status: enumType([
		"completed",
		"failed",
		"cancelled"
	]),
	error: stringType().max(500).optional()
}).parse(d)).handler(createSsrRpc("79d4b042a5aa50fda5533c9a50fcfc92cf3567daaa945a2b823032fe46c10051"));
var syncSapAssets = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	rows: arrayType(recordType(stringType(), unknownType())).min(1).max(250),
	runId: stringType().uuid(),
	batchIndex: numberType().int().min(0)
}).parse(d)).handler(createSsrRpc("0fe38c1be327708744247606dfd848211d4b04caa47f3cca6b3e629abc080381"));
var runSapSyncNow = createServerFn({ method: "POST" }).middleware([requireAppAuth]).inputValidator((d) => objectType({
	endpointId: stringType().uuid(),
	plants: arrayType(stringType().max(60)).max(500).optional()
}).parse(d)).handler(createSsrRpc("5656163ee4d15277ccc8b67eb50e3cc89c8b2d9bdc170a0de20aeff38c9b7fef"));
/** Pulls the ASSET QR API from SAP API Settings and saves rows into the asset register with QR codes. */
function SapSyncDialog({ open, onOpenChange }) {
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const busy = (0, import_react.useRef)(false);
	const load = useServerFn(getSapSettings);
	const run = useServerFn(fetchSapData);
	const sync = useServerFn(syncSapAssets);
	const syncNow = useServerFn(runSapSyncNow);
	const status = useServerFn(getSapSyncStatus);
	const startRun = useServerFn(startSapSyncRun);
	const finishRun = useServerFn(finishSapSyncRun);
	const queryClient = useQueryClient();
	const settings = useQuery({
		queryKey: ["sap-settings"],
		queryFn: () => load(),
		enabled: open
	});
	const endpoints = (settings.data?.endpoints ?? []).filter((e) => e.active);
	const endpoint = selectAssetQrEndpoint(endpoints);
	const [phase, setPhase] = (0, import_react.useState)("idle");
	const [rows, setRows] = (0, import_react.useState)([]);
	const [plantSel, setPlantSel] = (0, import_react.useState)([]);
	const [done, setDone] = (0, import_react.useState)(0);
	const [totals, setTotals] = (0, import_react.useState)({
		inserted: 0,
		updated: 0,
		skipped: 0
	});
	const cancel = (0, import_react.useRef)(false);
	const [fetchStart, setFetchStart] = (0, import_react.useState)(0);
	const [now, setNow] = (0, import_react.useState)(0);
	const live = useQuery({
		queryKey: ["sap-sync-status", "live"],
		queryFn: () => status(),
		enabled: phase === "server",
		refetchInterval: 3e3
	});
	(0, import_react.useEffect)(() => {
		if (phase !== "fetching" && phase !== "server") return;
		const id = setInterval(() => setNow(Date.now()), 1e3);
		return () => clearInterval(id);
	}, [phase]);
	const elapsed = Math.max(0, Math.floor((now - fetchStart) / 1e3));
	const resume = (0, import_react.useRef)(null);
	const plants = (0, import_react.useMemo)(() => Array.from(new Set(rows.map((r) => String(r["WERKS"] ?? "").trim()).filter(Boolean))).sort(), [rows]);
	const selected = (0, import_react.useMemo)(() => mapSapRows(plantSel.length === 0 ? rows : rows.filter((r) => plantSel.includes(String(r["WERKS"] ?? "").trim()))), [rows, plantSel]);
	async function fetchRows() {
		if (!endpoint || busy.current) return;
		busy.current = true;
		setPhase("fetching");
		const began = Date.now();
		setFetchStart(began);
		setNow(began);
		try {
			const response = await run({ data: { endpointId: endpoint.id } });
			if (!response.ok) throw new Error("SAP results could not be loaded. Please try again.");
			const r = await response.json();
			if (!r.ok) {
				toast.error(r.message);
				setPhase("idle");
				return;
			}
			setRows(r.rows);
			setPhase("ready");
		} catch (e) {
			toast.error(e.message);
			setPhase("idle");
		} finally {
			busy.current = false;
		}
	}
	async function syncServer() {
		if (!endpoint || busy.current) return;
		busy.current = true;
		setPhase("server");
		const began = Date.now();
		setFetchStart(began);
		setNow(began);
		beginBulkSync(user.id);
		try {
			await queryClient.cancelQueries({ queryKey: ["workspace", user.id] });
			const r = await syncNow({ data: { endpointId: endpoint.id } });
			if (!r.ok) throw new Error(r.message);
			setTotals({
				inserted: r.inserted,
				updated: r.updated,
				skipped: r.skipped
			});
			toast.success(`SAP sync finished: ${r.inserted} added, ${r.updated} updated, ${r.skipped} unchanged`);
		} catch (e) {
			toast.error(e.message);
		} finally {
			endBulkSync(user.id);
			busy.current = false;
			setPhase("idle");
			queryClient.invalidateQueries({ queryKey: ["workspace", user.id] });
			queryClient.invalidateQueries({ queryKey: ["sap-sync-status"] });
		}
	}
	async function start() {
		if (busy.current) return;
		busy.current = true;
		cancel.current = false;
		setPhase("syncing");
		beginBulkSync(user.id);
		setDone(0);
		setTotals({
			inserted: 0,
			updated: 0,
			skipped: 0
		});
		const t = {
			inserted: 0,
			updated: 0,
			skipped: 0
		};
		let runId;
		try {
			await queryClient.cancelQueries({ queryKey: ["workspace", user.id] });
			const previous = resume.current?.rows === selected ? resume.current : null;
			const started = await startRun({ data: {
				totalRecords: selected.length,
				...previous ? { resumeId: previous.id } : {}
			} });
			runId = started.id;
			resume.current = {
				id: runId,
				rows: selected
			};
			Object.assign(t, {
				inserted: started.inserted,
				updated: started.updated,
				skipped: started.skipped
			});
			setTotals({ ...t });
			setDone(started.processed);
			const batchRunId = runId;
			let processed = started.processed;
			await saveSapBatches({
				count: Math.ceil(selected.length / 250),
				committed: started.committedIndexes,
				stopped: () => cancel.current,
				save: async (index) => {
					const slice = selected.slice(index * 250, (index + 1) * 250);
					const r = await retrySapBatch(() => sync({ data: {
						rows: slice,
						runId: batchRunId,
						batchIndex: index
					} }));
					t.inserted += r.inserted;
					t.updated += r.updated;
					t.skipped += r.skipped;
					processed += slice.length;
					setTotals({ ...t });
					setDone(Math.min(selected.length, processed));
				}
			});
			await finishRun({ data: {
				runId,
				status: cancel.current ? "cancelled" : "completed"
			} });
			if (!cancel.current) resume.current = null;
			toast.success(`SAP sync ${cancel.current ? "stopped" : "finished"}: ${t.inserted} added, ${t.updated} updated`);
		} catch (e) {
			const message = e.message;
			if (runId) await finishRun({ data: {
				runId,
				status: "failed",
				error: message.slice(0, 500)
			} }).catch(() => void 0);
			toast.error(message);
		} finally {
			endBulkSync(user.id);
			busy.current = false;
			setPhase("done");
			queryClient.invalidateQueries({ queryKey: ["workspace", user.id] });
			queryClient.invalidateQueries({ queryKey: ["sap-sync-status"] });
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
		open,
		onOpenChange: (v) => {
			if (phase !== "syncing" && phase !== "fetching" && phase !== "server") onOpenChange(v);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
			className: "sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, { children: "Sync assets from SAP" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, { children: "New SAP assets are added with a QR code. Existing SAP assets are updated and keep their QR code. Manually added assets are never changed." })] }), settings.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto size-6 animate-spin text-primary" }) : !endpoint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "No active SAP API. Add one in SAP API Settings."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm",
						children: ["Source: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: endpoint.name })]
					}),
					phase === "server" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-primary" }),
								live.data?.latest?.status === "running" && (live.data.latest.total_records ?? 0) > 0 ? `Saving ${live.data.latest.processed_records.toLocaleString()} of ${live.data.latest.total_records.toLocaleString()}…` : "Fetching from SAP…",
								" ",
								String(Math.floor(elapsed / 60)).padStart(2, "0"),
								":",
								String(elapsed % 60).padStart(2, "0")
							]
						}), live.data?.latest?.status === "running" && (live.data.latest.total_records ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: live.data.latest.processed_records / live.data.latest.total_records * 100 })]
					}),
					phase === "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "hero",
						className: "w-full",
						onClick: syncServer,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {}), "Sync all assets now"]
					}),
					(phase === "idle" || phase === "fetching") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "w-full",
						onClick: fetchRows,
						disabled: phase === "fetching",
						children: phase === "fetching" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
							"Fetching from SAP… ",
							String(Math.floor(elapsed / 60)).padStart(2, "0"),
							":",
							String(elapsed % 60).padStart(2, "0"),
							" "
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Load and choose plants first" })
					}),
					phase !== "idle" && phase !== "fetching" && phase !== "server" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [rows.length.toLocaleString(), " records received from SAP."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlantMultiSelect, {
							plants,
							value: plantSel,
							onChange: setPlantSel,
							disabled: phase === "syncing",
							prefix: "Plant "
						}),
						phase !== "ready" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: selected.length ? done / selected.length * 100 : 0 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									done.toLocaleString(),
									" of ",
									selected.length.toLocaleString(),
									" · ",
									totals.inserted,
									" added · ",
									totals.updated,
									" updated",
									totals.skipped ? ` · ${totals.skipped} unchanged or skipped` : ""
								]
							})]
						}),
						phase === "syncing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							className: "w-full",
							onClick: () => {
								cancel.current = true;
							},
							children: "Stop after current batches"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "hero",
							className: "w-full",
							onClick: start,
							disabled: !selected.length,
							children: phase === "done" ? resume.current?.rows === selected ? "Resume sync" : "Sync again" : `Sync ${selected.length.toLocaleString()} assets`
						})
					] })
				]
			})]
		})
	});
}
var dateTime = new Intl.DateTimeFormat("en-IN", {
	day: "2-digit",
	month: "short",
	hour: "2-digit",
	minute: "2-digit"
});
var formatTime = (value) => dateTime.format(new Date(value));
/** Compact administrator-only status beside the existing Sync SAP action. */
function SapSyncStatus() {
	const load = useServerFn(getSapSyncStatus);
	const query = useQuery({
		queryKey: ["sap-sync-status"],
		queryFn: () => load(),
		refetchInterval: 3e4,
		refetchOnWindowFocus: "always"
	});
	if (query.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-busy": "true",
		className: "h-9 w-40 animate-pulse rounded bg-muted/30"
	});
	if (query.error || !query.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
		variant: "outline",
		className: "h-9 gap-2 border-destructive/30 bg-destructive/10 px-3 text-destructive",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-3.5" }), "Sync status unavailable"]
	});
	const { configured, latest, lastSyncedAt, nextAutomaticAt } = query.data;
	const interrupted = latest?.status === "running" && isSapSyncRunStale(latest.started_at, /* @__PURE__ */ new Date());
	const running = latest?.status === "running" && !interrupted;
	const failed = latest?.status === "failed" || interrupted;
	const title = failed ? latest.error_message ?? "The last SAP sync failed" : "Scheduled sync includes every plant; change days and time in SAP API Settings";
	const lastText = running ? `Syncing · ${latest.processed_records.toLocaleString()} of ${latest.total_records.toLocaleString()} processed` : lastSyncedAt ? `Last synced ${formatTime(lastSyncedAt)}` : "Not synced yet";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-9 items-center gap-2 rounded-lg border border-glass-border bg-card/50 px-3 py-1.5 text-xs",
		title,
		"aria-live": "polite",
		children: [running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 shrink-0 animate-spin text-warning" }) : failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-4 shrink-0 text-destructive" }) : configured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 shrink-0 text-success" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-medium",
			children: configured ? lastText : "SAP sync needs setup"
		}), configured && nextAutomaticAt && !running && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-[10px] text-muted-foreground",
			children: ["Next ", formatTime(nextAutomaticAt)]
		})] })]
	});
}
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var dayNames = [
	"Sunday",
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday"
];
var times = Array.from({ length: 96 }, (_, i) => `${String(Math.floor(i / 4)).padStart(2, "0")}:${String(i % 4 * 15).padStart(2, "0")}`);
var label12 = (t) => {
	const [h = 0, m = 0] = t.split(":").map(Number);
	return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
var fmt = new Intl.DateTimeFormat("en-IN", {
	weekday: "short",
	day: "2-digit",
	month: "short",
	hour: "2-digit",
	minute: "2-digit",
	timeZone: "Asia/Kolkata"
});
/** Weekly automatic sync for the Asset QR Report API (India time). */
function SapScheduleTab({ editable }) {
	const load = useServerFn(getSapSchedule);
	const saveFn = useServerFn(saveSapSchedule);
	const qc = useQueryClient();
	const query = useQuery({
		queryKey: ["sap-schedule"],
		queryFn: () => load()
	});
	const [enabled, setEnabled] = (0, import_react.useState)(true);
	const [days, setDays] = (0, import_react.useState)(["0"]);
	const [time, setTime] = (0, import_react.useState)("22:00");
	(0, import_react.useEffect)(() => {
		if (query.data) {
			setEnabled(query.data.enabled);
			setDays(query.data.days.map(String));
			setTime(query.data.time_of_day);
		}
	}, [query.data]);
	const save = useMutation({
		mutationFn: () => saveFn({ data: {
			enabled,
			days: days.map(Number),
			time_of_day: time
		} }),
		onSuccess: () => {
			toast.success("Schedule saved");
			qc.invalidateQueries({ queryKey: ["sap-schedule"] });
			qc.invalidateQueries({ queryKey: ["sap-sync-status"] });
		},
		onError: (e) => toast.error(e.message)
	});
	if (query.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-busy": "true",
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-64 animate-pulse rounded bg-muted/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-48 animate-pulse rounded bg-muted/30" })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-panel mt-4 space-y-5 rounded-2xl p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display font-bold",
					children: "Automatic sync"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "At the chosen days and time (India time) all plants are fetched; new assets are added and existing ones updated."
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					id: "sched-on",
					disabled: !editable,
					checked: enabled,
					onCheckedChange: setEnabled
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "sched-on",
					children: enabled ? "On" : "Off"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Days" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultiSelectFilter, {
						ariaLabel: "Days",
						allLabel: "Choose days",
						pluralNoun: "days",
						searchable: false,
						options: dayNames.map((n, i) => ({
							value: String(i),
							label: n
						})),
						value: days,
						onChange: setDays,
						disabled: !editable || !enabled
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Time" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: time,
						onValueChange: setTime,
						disabled: !editable || !enabled,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							"aria-label": "Time",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
							className: "max-h-72",
							children: times.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: t,
								children: label12(t)
							}, t))
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: enabled && query.data?.nextRunAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Next run: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: fmt.format(new Date(query.data.nextRunAt))
				})] }) : "Automatic sync is off."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				disabled: !editable || save.isPending || enabled && !days.length,
				onClick: () => save.mutate(),
				children: [save.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save schedule"]
			})
		]
	});
}
function SapEndpointDetail({ endpoint, onBack }) {
	const editable = useScreenAccess("sap-api").edit;
	const isAssetQr = !isCwipEndpoint(endpoint) && (/asset\s*qr/i.test(endpoint.name) || endpoint.path.includes("/asset/qr/report"));
	const qc = useQueryClient();
	const update = useServerFn(updateSapEndpoint);
	const run = useServerFn(testSap);
	const logsFn = useServerFn(getSapTestLogs);
	const logs = useQuery({
		queryKey: ["sap-test-logs", endpoint.id],
		queryFn: () => logsFn({ data: { endpointId: endpoint.id } })
	});
	const [running, setRunning] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	async function save(patch, msg = "Endpoint saved") {
		try {
			await update({ data: {
				id: endpoint.id,
				...patch
			} });
			await qc.invalidateQueries({ queryKey: sapQueryKey });
			toast.success(msg);
			return true;
		} catch (e) {
			toast.error(e.message);
			return false;
		}
	}
	async function runTest() {
		setRunning(true);
		try {
			const r = await run({ data: {
				target: "endpoint",
				endpointId: endpoint.id
			} });
			setResult(r);
			r.ok ? toast.success(`${r.message} · ${r.latency} ms`) : toast.error(r.message);
			await logs.refetch();
		} catch (e) {
			toast.error(e.message);
		} finally {
			setRunning(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5 soft-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel rounded-2xl p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: onBack,
					className: "flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), "SAP API Settings / APIs"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold",
							children: endpoint.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MethodBadge, { method: endpoint.method }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							children: endpoint.module
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								disabled: !editable,
								checked: endpoint.active,
								onCheckedChange: (v) => save({ active: v }, v ? "Endpoint activated" : "Endpoint deactivated"),
								"aria-label": "Active"
							}), endpoint.active ? "Active" : "Inactive"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "ml-auto",
							variant: "outline",
							onClick: runTest,
							disabled: !editable || running,
							children: [running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {}), "Test Endpoint"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-mono text-xs text-muted-foreground",
					children: endpoint.path
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "config",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "flex-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "config",
							children: "Configuration"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "request",
							children: "Request Fields"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "response",
							children: "Response Fields"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "credentials",
							children: "Credentials & Headers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "test",
							children: "Test Runner"
						}),
						isAssetQr && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "schedule",
							children: "Scheduler"
						})
					]
				}),
				isAssetQr && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "schedule",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SapScheduleTab, { editable: Boolean(editable) })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "config",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("fieldset", {
						disabled: !editable,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfigTab, {
							endpoint,
							save
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "request",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("fieldset", {
						disabled: !editable,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestTab, {
							endpoint,
							save
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "response",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("fieldset", {
						disabled: !editable,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponseTab, {
							endpoint,
							save
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "credentials",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("fieldset", {
						disabled: !editable,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CredentialsTab, {
							endpoint,
							save
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "test",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel mt-4 rounded-2xl p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: runTest,
										disabled: !editable || running,
										children: [running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), "Run Test"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
										status: result?.status,
										running
									}),
									result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm text-muted-foreground",
										children: [
											result.latency,
											" ms · ",
											result.message
										]
									})
								]
							}),
							result?.counts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 grid gap-3 sm:grid-cols-3",
								children: [
									["Total received", result.counts.received],
									["New (will be added)", result.counts.toInsert],
									["Existing (will be updated)", result.counts.toUpdate]
								].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-glass-border bg-card/55 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase text-foreground/80",
										children: k
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-display text-2xl font-bold",
										children: v.toLocaleString()
									})]
								}, k))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "mt-4 max-h-96 overflow-auto rounded-xl border border-glass-border bg-card/55 p-4 font-mono text-xs",
								children: result ? prettyBody(result.body) || result.message : "Run a test to see the response."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-6 font-display font-bold",
								children: "Execution log"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "text-left text-xs uppercase text-muted-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2",
												children: "Time"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Latency" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Message" })
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [(logs.data ?? []).map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t border-glass-border",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: new Date(l.created_at).toLocaleString("en-IN")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: l.status ?? 0 }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [l.latency_ms ?? "—", " ms"] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "text-muted-foreground",
												children: l.message
											})
										]
									}, l.id)), !logs.data?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										colSpan: 4,
										className: "py-4 text-center text-muted-foreground",
										children: "No test runs yet."
									}) })] })]
								})
							})
						]
					})
				})
			]
		})]
	});
}
var prettyBody = (b) => {
	try {
		return JSON.stringify(JSON.parse(b), null, 2);
	} catch {
		return b;
	}
};
function ConfigTab({ endpoint, save }) {
	const [f, setF] = (0, import_react.useState)({
		name: endpoint.name,
		description: endpoint.description,
		module: endpoint.module,
		path: endpoint.path,
		method: endpoint.method,
		auth_type: endpoint.auth_type,
		api_type: endpoint.api_type,
		active: endpoint.active
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-panel mt-4 rounded-2xl p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 md:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "bg-card/55",
						value: f.name,
						onChange: (e) => setF({
							...f,
							name: e.target.value
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Module",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
						label: "Module",
						value: f.module,
						onChange: (v) => setF({
							...f,
							module: v
						}),
						options: sapModules
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Description",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							className: "bg-card/55",
							value: f.description,
							onChange: (e) => setF({
								...f,
								description: e.target.value
							})
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Endpoint Path",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "bg-card/55 font-mono",
							value: f.path,
							onChange: (e) => setF({
								...f,
								path: e.target.value
							})
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "HTTP Method",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
						label: "HTTP Method",
						value: f.method,
						onChange: (v) => setF({
							...f,
							method: v
						}),
						options: sapMethods
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Auth Type",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
						label: "Auth Type",
						value: f.auth_type,
						onChange: (v) => setF({
							...f,
							auth_type: v
						}),
						options: sapAuthTypes
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "API Type",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
						label: "API Type",
						value: f.api_type,
						onChange: (v) => setF({
							...f,
							api_type: v
						}),
						options: ["fetch", "sync"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end gap-2 pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						checked: f.active,
						onCheckedChange: (v) => setF({
							...f,
							active: v
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Active" })]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 flex justify-end",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => {
					if (!f.name.trim() || !f.path.trim()) {
						toast.error("Name and endpoint path are required");
						return;
					}
					save(f);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save"]
			})
		})]
	});
}
function moveRow(rows, i, d) {
	const r = [...rows];
	const j = i + d;
	if (j < 0 || j >= r.length) return r;
	const t = r[i];
	const target = r[j];
	if (t === void 0 || target === void 0) return r;
	r[i] = target;
	r[j] = t;
	return r;
}
var resort = (rows) => rows.map((r, i) => ({
	...r,
	sort: i + 1
}));
function RequestTab({ endpoint, save }) {
	const [rows, setRows] = (0, import_react.useState)(endpoint.request_fields ?? []);
	const make = (name, sort) => ({
		name,
		source: "static",
		default_value: "",
		required: false,
		sort
	});
	const set = (i, p) => setRows(rows.map((r, k) => k === i ? {
		...r,
		...p
	} : r));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldsPanel, {
		title: "Request fields",
		importLabel: "Import from JSON Payload",
		headers: [
			"Field Name",
			"Source",
			"Default Value",
			"Required",
			"Order",
			""
		],
		count: rows.length,
		onAdd: () => setRows([...rows, make("", rows.length + 1)]),
		onImport: (names, replace) => setRows(mergeFieldNames(rows, names, make, replace)),
		onSave: () => save({ request_fields: resort(rows) }, "Request fields saved"),
		children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
			className: "border-t border-glass-border",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "bg-card/55 font-mono text-xs",
						value: r.name,
						onChange: (e) => set(i, { name: e.target.value })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "p-2 w-36",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
						label: "Source",
						value: r.source,
						onChange: (v) => set(i, { source: v }),
						options: [
							"static",
							"column",
							"expr",
							"secret"
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "bg-card/55",
						value: r.default_value,
						onChange: (e) => set(i, { default_value: e.target.value })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "p-2 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						checked: r.required,
						onCheckedChange: (v) => set(i, { required: !!v })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowControls, {
					i,
					n: rows.length,
					onMove: (d) => setRows(resort(moveRow(rows, i, d))),
					onRemove: () => setRows(resort(rows.filter((_, k) => k !== i)))
				})
			]
		}, i))
	});
}
function ResponseTab({ endpoint, save }) {
	const [rows, setRows] = (0, import_react.useState)(endpoint.response_fields ?? []);
	const make = (name, sort) => ({
		name,
		target_table: "",
		target_column: "",
		transform: "",
		sort
	});
	const set = (i, p) => setRows(rows.map((r, k) => k === i ? {
		...r,
		...p
	} : r));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldsPanel, {
		title: "Response fields",
		importLabel: "Import from JSON Response",
		headers: [
			"Field Name",
			"Target Table",
			"Target Column",
			"Transform Expression",
			"Order",
			""
		],
		count: rows.length,
		onAdd: () => setRows([...rows, make("", rows.length + 1)]),
		onImport: (names, replace) => setRows(mergeFieldNames(rows, names, make, replace)),
		onSave: () => save({ response_fields: resort(rows) }, "Response fields saved"),
		children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
			className: "border-t border-glass-border",
			children: [[
				"name",
				"target_table",
				"target_column",
				"transform"
			].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "p-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "bg-card/55 font-mono text-xs",
					value: r[k],
					onChange: (e) => set(i, { [k]: e.target.value })
				})
			}, k)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowControls, {
				i,
				n: rows.length,
				onMove: (d) => setRows(resort(moveRow(rows, i, d))),
				onRemove: () => setRows(resort(rows.filter((_, k) => k !== i)))
			})]
		}, i))
	});
}
function RowControls({ i, n, onMove, onRemove }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
		className: "p-2 text-center text-xs text-muted-foreground",
		children: i + 1
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
		className: "p-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					"aria-label": "Move up",
					disabled: i === 0,
					onClick: () => onMove(-1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					"aria-label": "Move down",
					disabled: i === n - 1,
					onClick: () => onMove(1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					"aria-label": "Remove",
					className: "text-destructive",
					onClick: onRemove,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
				})
			]
		})
	})] });
}
function FieldsPanel({ title, importLabel, headers, count, onAdd, onImport, onSave, children }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-panel mt-4 rounded-2xl p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display font-bold",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "outline",
						children: count
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: () => setOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBraces, {}), importLabel]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: onAdd,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Add field"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: onSave,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save"]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-left text-xs uppercase text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: headers.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "p-2 font-semibold",
							children: h
						}, h)) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [children, !count && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: headers.length,
						className: "p-6 text-center text-muted-foreground",
						children: "No fields yet. Add one or import from JSON."
					}) })] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsonImportDialog, {
				open,
				onOpenChange: setOpen,
				title: importLabel,
				onImport
			})
		]
	});
}
function JsonImportDialog({ open, onOpenChange, title, onImport }) {
	const [text, setText] = (0, import_react.useState)("");
	const [names, setNames] = (0, import_react.useState)([]);
	const [picked, setPicked] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [error, setError] = (0, import_react.useState)("");
	const [replace, setReplace] = (0, import_react.useState)(false);
	function parse() {
		try {
			const n = flattenJson(JSON.parse(text));
			setNames(n);
			setPicked(new Set(n));
			setError(n.length ? "" : "No fields found");
		} catch (e) {
			setError(e.message);
			setNames([]);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
			className: "max-w-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, { children: title }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					className: "min-h-40 bg-card/55 font-mono text-xs",
					placeholder: "{\"HEADER\":{\"PLANT\":\"1000\"},\"ITEMS\":[{\"MATERIAL\":\"M-01\"}]}",
					value: text,
					onChange: (e) => setText(e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: parse,
						children: "Parse JSON"
					}), error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-destructive",
						children: error
					})]
				}),
				names.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-56 space-y-1 overflow-auto rounded-xl border border-glass-border p-3",
					children: names.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 font-mono text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							checked: picked.has(n),
							onCheckedChange: (v) => {
								const s = new Set(picked);
								v ? s.add(n) : s.delete(n);
								setPicked(s);
							}
						}), n]
					}, n))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							checked: !replace,
							onChange: () => setReplace(false)
						}), "Merge"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							checked: replace,
							onChange: () => setReplace(true)
						}), "Replace Existing"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => onOpenChange(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled: !picked.size,
					onClick: () => {
						onImport(names.filter((n) => picked.has(n)), replace);
						onOpenChange(false);
						setText("");
						setNames([]);
						toast.success(`${picked.size} fields added — click Save to keep them`);
					},
					children: [
						"Import ",
						picked.size,
						" fields"
					]
				})] })
			]
		})
	});
}
function CredentialsTab({ endpoint, save }) {
	const [user, setUser] = (0, import_react.useState)(endpoint.credential_user ?? "");
	const [pw, setPw] = (0, import_react.useState)("");
	const [headers, setHeaders] = (0, import_react.useState)(JSON.stringify(endpoint.extra_headers ?? {}, null, 2));
	const parsed = parseHeaders(headers);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 grid gap-5 xl:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel rounded-2xl p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display font-bold",
					children: "Credential override"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Optional. Leave empty to use the global SAP technical user."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Username",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "bg-card/55",
							value: user,
							onChange: (e) => setUser(e.target.value),
							autoComplete: "off"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Password" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SecretInput, {
						value: pw,
						onChange: setPw,
						saved: endpoint.password_set
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "mt-5",
					onClick: async () => {
						if (await save({
							credential_user: user.trim() || null,
							credential_password: pw || void 0
						}, "Credentials saved")) setPw("");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save credentials"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel rounded-2xl p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display font-bold",
					children: "Extra headers"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					className: "mt-4 min-h-48 bg-card/55 font-mono text-xs",
					value: headers,
					onChange: (e) => setHeaders(e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `mt-2 text-xs ${parsed.ok ? "text-success" : "text-destructive"}`,
					children: parsed.ok ? "Valid JSON" : parsed.error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "mt-4",
					disabled: !parsed.ok,
					onClick: () => parsed.ok && save({ extra_headers: parsed.value }, "Headers saved"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save headers"]
				})
			]
		})]
	});
}
var sapQueryKey = ["sap-api-settings"];
function MethodBadge({ method }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: methodTone[method],
		children: method
	});
}
function StatusBadge({ status, running }) {
	if (running) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: "bg-warning/15 text-warning border-warning/30",
		children: "Pending"
	});
	if (status === void 0) return null;
	const ok = status >= 200 && status < 300;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
		variant: "outline",
		className: ok ? "bg-success/15 text-success border-success/30" : "bg-destructive/15 text-destructive border-destructive/30",
		children: [status || "Error", ok ? " OK" : ""]
	});
}
function SecretInput({ value, onChange, saved, placeholder }) {
	const [show, setShow] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mt-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			type: show ? "text" : "password",
			className: "bg-card/55 pr-10",
			value,
			onChange: (e) => onChange(e.target.value),
			placeholder: saved ? "Leave blank to keep the saved value" : placeholder,
			autoComplete: "new-password"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": show ? "Hide" : "Show",
			onClick: () => setShow(!show),
			className: "absolute right-3 top-2.5 text-muted-foreground",
			children: show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
		})]
	}), saved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: "mt-2 bg-success/15 text-success border-success/30",
		children: placeholder?.includes("secret") ? "Secret is saved" : "Password is saved"
	})] });
}
function SapApiSettings() {
	const fetchSettings = useServerFn(getSapSettings);
	const query = useQuery({
		queryKey: sapQueryKey,
		queryFn: () => fetchSettings()
	});
	const [editing, setEditing] = (0, import_react.useState)(null);
	if (query.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-busy": "true",
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-64 animate-pulse rounded bg-muted/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-48 animate-pulse rounded bg-muted/30" })]
	});
	if (query.error || !query.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "glass-panel rounded-2xl p-6 text-sm text-destructive",
		children: query.error?.message ?? "SAP settings could not be loaded"
	});
	const endpoint = query.data.endpoints.find((e) => e.id === editing);
	if (endpoint) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SapEndpointDetail, {
		endpoint,
		onBack: () => setEditing(null)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5 soft-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel flex items-center gap-4 rounded-2xl p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid size-11 place-items-center rounded-xl bg-primary/10 text-primary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plug, { className: "size-5" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Register dynamic SAP/REST endpoints and configure connection and middleware settings."
			}) })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "apis",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "apis",
						children: "APIs"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "connection",
						children: "SAP Connection"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "middleware",
						children: "Middleware Configuration"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "apis",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApiList, {
						endpoints: query.data.endpoints,
						onEdit: setEditing
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "connection",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionTab, { settings: query.data.connection })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "middleware",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiddlewareTab, { settings: query.data.connection })
				})
			]
		})]
	});
}
function useTest() {
	const run = useServerFn(testSap);
	const [running, setRunning] = (0, import_react.useState)(null);
	const [results, setResults] = (0, import_react.useState)({});
	async function test(key, args) {
		setRunning(key);
		try {
			const r = await run(args);
			setResults((s) => ({
				...s,
				[key]: r
			}));
			r.ok ? toast.success(`${r.message} · ${r.latency} ms`) : toast.error(`${r.message}${r.latency ? ` · ${r.latency} ms` : ""}`);
			return r;
		} catch (e) {
			toast.error(e.message);
			return;
		} finally {
			setRunning(null);
		}
	}
	return {
		test,
		running,
		results
	};
}
function ApiList({ endpoints, onEdit }) {
	const editable = useScreenAccess("sap-api").edit;
	const qc = useQueryClient();
	const [search, setSearch] = (0, import_react.useState)("");
	const [module, setModule] = (0, import_react.useState)("all");
	const [creating, setCreating] = (0, import_react.useState)(false);
	const [deleting, setDeleting] = (0, import_react.useState)(null);
	const update = useServerFn(updateSapEndpoint);
	const remove = useServerFn(deleteSapEndpoint);
	const { test, running, results } = useTest();
	const configure = useServerFn(configureCwipApi);
	const cwipSetup = useMutation({
		mutationFn: () => configure(),
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: sapQueryKey });
			toast.success("Get IN95 series (CWIP) API added");
		},
		onError: (e) => toast.error(e.message)
	});
	const q = search.toLowerCase();
	const shown = endpoints.filter((e) => (module === "all" || e.module === module) && `${e.name} ${e.path}`.toLowerCase().includes(q));
	async function toggle(e, active) {
		try {
			await update({ data: {
				id: e.id,
				active
			} });
			await qc.invalidateQueries({ queryKey: sapQueryKey });
			toast.success(active ? "Endpoint activated" : "Endpoint deactivated");
		} catch (err) {
			toast.error(err.message);
		}
	}
	async function confirmDelete() {
		if (!deleting) return;
		try {
			await remove({ data: { id: deleting.id } });
			await qc.invalidateQueries({ queryKey: sapQueryKey });
			toast.success("Endpoint deleted");
		} catch (err) {
			toast.error(err.message);
		}
		setDeleting(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-panel mt-4 overflow-hidden rounded-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "compact-toolbar compact-filter-card flex flex-col gap-2 border-b border-glass-border p-3 sm:flex-row sm:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "outline",
						children: [endpoints.length, " APIs"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "bg-card/60 pl-9",
							placeholder: "Search API name or endpoint path…",
							value: search,
							onChange: (e) => setSearch(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: module,
						onValueChange: setModule,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-full bg-card/60 lg:w-44",
							"aria-label": "Module",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All Modules"
						}), sapModules.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: m,
							children: m
						}, m))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WorkspacePageActions, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: !editable || cwipSetup.isPending || endpoints.some(isCwipEndpoint),
						onClick: () => cwipSetup.mutate(),
						children: "Add CWIP API"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: !editable,
						onClick: () => setCreating(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "New Endpoint"]
					})] })
				]
			}),
			shown.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-left text-xs uppercase text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
							"Name",
							"Description",
							"Module",
							"Method",
							"Endpoint Path",
							"Status",
							"Actions"
						].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: h
						}, h)) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: shown.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-glass-border hover:bg-primary/5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 font-semibold",
								children: e.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "max-w-56 truncate px-4 py-3 text-muted-foreground",
								children: e.description || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									children: e.module
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MethodBadge, { method: e.method })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "max-w-72 truncate px-4 py-3 font-mono text-xs",
								children: e.path
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									disabled: !editable,
									checked: e.active,
									onCheckedChange: (v) => toggle(e, v),
									"aria-label": "Active"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											disabled: !editable || running === e.id,
											onClick: () => test(e.id, { data: {
												target: "endpoint",
												endpointId: e.id
											} }),
											children: [running === e.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {}), results[e.id] ? `${results[e.id]?.latency} ms` : "Test"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "icon",
											variant: "ghost",
											"aria-label": "Edit",
											onClick: () => onEdit(e.id),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "icon",
											variant: "ghost",
											disabled: !editable,
											"aria-label": "Delete",
											className: "text-destructive",
											onClick: () => setDeleting(e),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
										})
									]
								})
							})
						]
					}, e.id)) })]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-10 text-center text-sm text-muted-foreground",
				children: endpoints.length ? "No endpoints match your filters." : "No SAP endpoints registered yet. Click New Endpoint to add one."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewEndpointDialog, {
				open: creating,
				onOpenChange: setCreating,
				onCreated: onEdit
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!deleting,
				onOpenChange: (o) => !o && setDeleting(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Delete ",
					deleting?.name,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This permanently removes the endpoint, its field mappings and test history." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: confirmDelete,
					className: "bg-destructive text-destructive-foreground",
					children: "Delete"
				})] })] })
			})
		]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-2",
		children
	})] });
}
function Pick({ value, onChange, options, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
		value,
		onValueChange: onChange,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
			className: "bg-card/55",
			"aria-label": label,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
			value: o,
			children: o === "oauth" ? "OAuth" : o.charAt(0).toUpperCase() + o.slice(1)
		}, o)) })]
	});
}
function NewEndpointDialog({ open, onOpenChange, onCreated }) {
	const qc = useQueryClient();
	const create = useServerFn(createSapEndpoint);
	const empty = {
		name: "",
		description: "",
		module: "COMMON",
		path: "",
		method: "GET",
		auth_type: "basic"
	};
	const [form, setForm] = (0, import_react.useState)(empty);
	const [saving, setSaving] = (0, import_react.useState)(false);
	async function save() {
		if (!form.name.trim() || !form.path.trim()) {
			toast.error("Name and endpoint path are required");
			return;
		}
		setSaving(true);
		try {
			const { id } = await create({ data: form });
			await qc.invalidateQueries({ queryKey: sapQueryKey });
			toast.success("Endpoint registered");
			setForm(empty);
			onOpenChange(false);
			onCreated(id);
		} catch (e) {
			toast.error(e.message);
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, { children: "New Endpoint" }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "bg-card/55",
							value: form.name,
							onChange: (e) => setForm({
								...form,
								name: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Module",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
							label: "Module",
							value: form.module,
							onChange: (v) => setForm({
								...form,
								module: v
							}),
							options: sapModules
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:col-span-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Description",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								className: "bg-card/55",
								value: form.description,
								onChange: (e) => setForm({
									...form,
									description: e.target.value
								})
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:col-span-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Endpoint Path",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								className: "bg-card/55 font-mono",
								placeholder: "/service_node/action?client=300",
								value: form.path,
								onChange: (e) => setForm({
									...form,
									path: e.target.value
								})
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "HTTP Method",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
							label: "HTTP Method",
							value: form.method,
							onChange: (v) => setForm({
								...form,
								method: v
							}),
							options: sapMethods
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Auth Type",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
							label: "Auth Type",
							value: form.auth_type,
							onChange: (v) => setForm({
								...form,
								auth_type: v
							}),
							options: sapAuthTypes
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => onOpenChange(false),
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: save,
				disabled: saving,
				children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save"]
			})] })
		] })
	});
}
function ConnectionTab({ settings }) {
	const editable = useScreenAccess("sap-api").edit;
	const qc = useQueryClient();
	const save = useServerFn(saveSapConnection);
	const { test, running, results } = useTest();
	const [form, setForm] = (0, import_react.useState)({
		environment: settings.environment,
		base_url: settings.base_url,
		technical_user: settings.technical_user,
		password: ""
	});
	const [saving, setSaving] = (0, import_react.useState)(false);
	async function submit() {
		setSaving(true);
		try {
			await save({ data: {
				...form,
				password: form.password || void 0
			} });
			setForm({
				...form,
				password: ""
			});
			await qc.invalidateQueries({ queryKey: sapQueryKey });
			toast.success("SAP connection saved");
		} catch (e) {
			toast.error(e.message);
		} finally {
			setSaving(false);
		}
	}
	const r = results["connection"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
		disabled: !editable,
		className: "glass-panel mt-4 rounded-2xl p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display font-bold",
				children: "Global SAP host"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-4 md:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "SAP Environment",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "bg-card/55",
							placeholder: "Development, Quality, Production",
							value: form.environment,
							onChange: (e) => setForm({
								...form,
								environment: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "SAP Base URL",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "bg-card/55 font-mono",
							placeholder: "https://sap.example.com:8000",
							value: form.base_url,
							onChange: (e) => setForm({
								...form,
								base_url: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Technical User",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "bg-card/55",
							value: form.technical_user,
							onChange: (e) => setForm({
								...form,
								technical_user: e.target.value
							}),
							autoComplete: "off"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "SAP Password" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SecretInput, {
						value: form.password,
						onChange: (v) => setForm({
							...form,
							password: v
						}),
						saved: settings.password_set
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-center gap-3 border-t border-glass-border pt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						disabled: running === "connection",
						onClick: () => test("connection", { data: { target: "connection" } }),
						children: [running === "connection" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {}), "Test SAP Connection"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
						status: r?.status,
						running: running === "connection"
					}),
					r && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted-foreground",
						children: [
							r.latency,
							" ms · ",
							r.message
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "ml-auto",
						onClick: submit,
						disabled: saving,
						children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save Connection"]
					})
				]
			})
		]
	});
}
function MiddlewareTab({ settings }) {
	const editable = useScreenAccess("sap-api").edit;
	const qc = useQueryClient();
	const save = useServerFn(saveSapConnection);
	const { test, running, results } = useTest();
	const [form, setForm] = (0, import_react.useState)({
		connection_mode: settings.connection_mode,
		deployment_mode: settings.deployment_mode,
		middleware_url: settings.middleware_url,
		middleware_port: settings.middleware_port,
		shared_secret: ""
	});
	const [saving, setSaving] = (0, import_react.useState)(false);
	async function submit() {
		setSaving(true);
		try {
			await save({ data: {
				...form,
				shared_secret: form.shared_secret || void 0
			} });
			setForm({
				...form,
				shared_secret: ""
			});
			await qc.invalidateQueries({ queryKey: sapQueryKey });
			toast.success("Middleware settings saved");
		} catch (e) {
			toast.error(e.message);
		} finally {
			setSaving(false);
		}
	}
	const seg = (value, options, set) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "inline-flex rounded-xl border border-glass-border bg-card/55 p-1",
		children: options.map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => set(v),
			className: `rounded-lg px-3 py-1.5 text-sm font-medium ${value === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-primary/10"}`,
			children: l
		}, v))
	});
	const r = results["middleware"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
		disabled: !editable,
		className: "glass-panel mt-4 rounded-2xl p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display font-bold",
				children: "Proxy & security"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Route SAP traffic through an on-premise middleware inside your corporate network."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-5 md:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Connection Mode",
						children: seg(form.connection_mode, [["direct", "Direct"], ["proxy", "Via Proxy (Node.js Middleware)"]], (v) => setForm({
							...form,
							connection_mode: v
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Deployment Mode",
						children: seg(form.deployment_mode, [["cloud", "Cloud"], ["self_hosted", "Self-Hosted"]], (v) => setForm({
							...form,
							deployment_mode: v
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Middleware URL",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "bg-card/55 font-mono",
							placeholder: "http://10.0.0.5",
							value: form.middleware_url,
							onChange: (e) => setForm({
								...form,
								middleware_url: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Middleware Port",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							className: "bg-card/55",
							value: form.middleware_port,
							onChange: (e) => setForm({
								...form,
								middleware_port: Number(e.target.value) || 3002
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Proxy Shared Secret (x-shared-secret)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SecretInput, {
							value: form.shared_secret,
							onChange: (v) => setForm({
								...form,
								shared_secret: v
							}),
							saved: settings.secret_set,
							placeholder: "Shared secret"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-center gap-3 border-t border-glass-border pt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						disabled: running === "middleware",
						onClick: () => test("middleware", { data: { target: "middleware" } }),
						children: [running === "middleware" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {}), "Test Middleware Health"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
						status: r?.status,
						running: running === "middleware"
					}),
					r && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted-foreground",
						children: [
							r.latency,
							" ms · ",
							r.message
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "ml-auto",
						onClick: submit,
						disabled: saving,
						children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save Middleware Settings"]
					})
				]
			})
		]
	});
}
sapReportFields.filter(([key]) => ![
	"ANLKL",
	"ZASSET_TYPE",
	"WERKS",
	"PLT_NAME"
].includes(key));
new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0
});
var assetStartDate = (asset) => asset.capitalization_date ?? asset.purchase_date ?? asset.created_at;
var assetAgeMonths = (asset) => Math.max(0, Math.floor((Date.now() - new Date(assetStartDate(asset)).getTime()) / 26298e5));
var formatAge = (months) => months < 12 ? `${months} mo` : `${Math.floor(months / 12)} yr${Math.floor(months / 12) === 1 ? "" : "s"} ${months % 12} mo`;
var formatDate = (value) => new Intl.DateTimeFormat("en-IN", {
	day: "2-digit",
	month: "short",
	year: "numeric"
}).format(new Date(value));
var nav = [
	{
		id: "dashboard",
		label: "Asset Dashboard",
		icon: LayoutDashboard
	},
	{
		id: "assets",
		label: "Assets",
		icon: Boxes
	},
	{
		id: "cwip-dashboard",
		label: "CWIP Dashboard",
		icon: LayoutDashboard
	},
	{
		id: "cwip",
		label: "CWIP",
		icon: Boxes
	},
	{
		id: "transfers",
		label: "Transfers",
		icon: ArrowRightLeft
	},
	{
		id: "maintenance",
		label: "Service requests",
		icon: Wrench
	},
	{
		id: "categories",
		label: "Categories",
		icon: Archive
	},
	{
		id: "locations",
		label: "Locations",
		icon: Building2
	},
	{
		id: "employees",
		label: "Employees",
		icon: Users
	},
	{
		id: "reports",
		label: "Reports",
		icon: FileSpreadsheet
	},
	{
		id: "audit",
		label: "Audit trail",
		icon: History
	},
	{
		id: "settings",
		label: "Settings",
		icon: Settings
	},
	{
		id: "sap-api",
		label: "SAP API Settings",
		icon: Plug
	},
	{
		id: "users",
		label: "Users & Access",
		icon: UserCog
	}
];
var pageCopy = {
	"cwip-dashboard": ["CWIP Dashboard", "Construction work in progress — values, ageing and insights."],
	cwip: ["CWIP", "Get IN95 series (CWIP) — search and review the register."],
	dashboard: ["Asset Dashboard", "Your asset operations at a glance."],
	assets: ["Asset master", "Search, filter, and manage every registered asset."],
	transfers: ["Asset transfers", "Track handovers and approval status."],
	maintenance: ["Service requests", "Equipment breakdowns and service records."],
	categories: ["Asset categories", "Manage identification prefixes and classes."],
	locations: ["Locations", "Navigate your company’s physical hierarchy."],
	employees: ["Employees", "Manage custodians and ownership."],
	reports: ["Reports", "Export operational insights for review."],
	audit: ["Audit trail", "Review immutable activity across the workspace."],
	users: ["Users & Access", "Invite people, manage roles and review enforced permissions."],
	settings: ["Settings", "Configure your organization and integrations."],
	"sap-api": ["SAP API Settings", "Register SAP endpoints and connection settings."]
};
function Workspace({ carPage = false, initialScreen = "dashboard" }) {
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const queryClient = useQueryClient();
	(0, import_react.useSyncExternalStore)(subscribeBulkSync, () => isBulkSyncing(user.id), () => false);
	const query = useSuspenseQuery(workspaceQueryOptions(user.id));
	const organizationId = query.data.needsOnboarding ? "" : query.data.organization?.id ?? "";
	const routeSearch = useSearch({ strict: false });
	const [active, setActive] = (0, import_react.useState)(routeSearch.screen ?? initialScreen);
	(0, import_react.useEffect)(() => {
		if (active !== "transfers") queryClient.cancelQueries({
			queryKey: [
				"workspace",
				user.id,
				"assets"
			],
			exact: true
		});
	}, [
		active,
		queryClient,
		user.id
	]);
	const assetsQuery = useQuery({
		...workspaceAssetsQueryOptions(user.id, organizationId, queryClient),
		enabled: false,
		refetchInterval: false
	});
	const previewQuery = useQuery({
		queryKey: assetPreviewKey(user.id),
		queryFn: async () => [],
		enabled: false
	});
	const totalQuery = useQuery({
		queryKey: assetTotalKey(user.id),
		queryFn: async () => 0,
		enabled: false
	});
	const progressQuery = useQuery({
		queryKey: assetProgressKey(user.id),
		queryFn: async () => ({
			loaded: 0,
			total: 0
		}),
		enabled: false
	});
	const assetOptions = useQuery({
		...assetOptionsQuery(user.id),
		enabled: Boolean(organizationId) && accessFor(query.data.needsOnboarding ? "viewer" : query.data.role, "assets", query.data.needsOnboarding ? [] : query.data.permissions).view
	});
	const canViewCwip = Boolean(organizationId) && accessFor(query.data.needsOnboarding ? "viewer" : query.data.role, "cwip", query.data.needsOnboarding ? [] : query.data.permissions).view;
	const cwipTotal = useQuery({
		queryKey: [
			"workspace",
			user.id,
			"cwip",
			"sidebar-total"
		],
		queryFn: async () => (await readCwip({ data: cwipSidebarRequest() })).total,
		enabled: canViewCwip,
		staleTime: 6e4,
		refetchInterval: 6e4
	});
	useWorkspaceSync(query.data.needsOnboarding ? void 0 : query.data.organization?.id, user.id);
	const [collapsed, setCollapsed] = (0, import_react.useState)(false);
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	const changeScreen = (id) => {
		if (id === "cwip" || id === "cwip-dashboard") navigate({
			to: id === "cwip" ? "/cwip" : "/cwip-dashboard",
			search: {}
		});
		else if (initialScreen === "cwip" || initialScreen === "cwip-dashboard") navigate({
			to: "/dashboard",
			search: { screen: id }
		});
		else setActive(id);
	};
	const [importOpen, setImportOpen] = (0, import_react.useState)(false);
	const [editingAsset, setEditingAsset] = (0, import_react.useState)(null);
	const [search, setSearch] = (0, import_react.useState)("");
	const [selectedAsset, setSelectedAsset] = (0, import_react.useState)(null);
	const filtered = assetsQuery.data ?? previewQuery.data ?? [];
	const [headingTitle, setHeadingTitle] = (0, import_react.useState)(null);
	const [headingActions, setHeadingActions] = (0, import_react.useState)(null);
	if (query.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingScreen, {});
	if (query.error && !query.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorScreen, {
		message: query.error.message,
		retry: () => query.refetch()
	});
	if (query.data?.needsOnboarding) return query.data.deactivated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeactivatedScreen, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Onboarding, {});
	const data = {
		...query.data,
		assets: assetsQuery.data ?? []
	};
	const assetsLoading = assetsQuery.data === void 0;
	const liveAssets = assetsQuery.data ?? previewQuery.data ?? [];
	assetsLoading && progressQuery.data && progressQuery.data.total > 0 && progressQuery.data;
	const allowed = (id) => accessFor(data.role, id === "maintenance" ? "service" : id, data.permissions).view;
	const current = allowed(active) ? active : nav.find((item) => allowed(item.id))?.id;
	const title = carPage ? ["QRmyCAR", "Vehicle register and parking messages."] : pageCopy[current ?? "dashboard"] ?? pageCopy["dashboard"] ?? ["Asset Dashboard", "Your asset operations at a glance."];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenAccessContext.Provider, {
		value: {
			role: data.role,
			permissions: data.permissions
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "app-backdrop min-h-screen",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sidebar, {
					data,
					cwipCount: canViewCwip ? cwipTotal.data : void 0,
					assetCount: assetOptions.data?.total ?? assetsQuery.data?.length ?? totalQuery.data ?? 0,
					active: carPage ? "qrmycar" : active,
					setActive: (id) => {
						if (carPage) navigate({ to: "/dashboard" });
						else changeScreen(id);
						setMobileOpen(false);
					},
					collapsed,
					setCollapsed,
					mobileOpen,
					setMobileOpen
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `min-h-screen transition-[margin] duration-200 ${collapsed ? "lg:ml-[76px]" : "lg:ml-[248px]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Topbar, {
						data,
						assets: liveAssets,
						syncStatus: "",
						onMenu: () => setMobileOpen(true),
						onSelectAsset: (asset) => {
							setSelectedAsset(asset);
							setActive("assets");
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspaceHeadingContext.Provider, {
						value: {
							title: editingAsset || importOpen ? null : headingTitle,
							actions: editingAsset || importOpen ? null : headingActions
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
							className: "workspace-compact mx-auto max-w-[1600px] px-4 pb-24 pt-3 sm:px-5 lg:px-6 lg:pb-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
									className: "workspace-heading mb-3",
									"aria-label": "Screen heading",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										ref: setHeadingTitle,
										className: "workspace-page-title",
										children: (carPage || editingAsset || importOpen || current !== "dashboard" && current !== "cwip-dashboard") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "font-display font-bold tracking-tight",
											children: importOpen ? "Import assets" : editingAsset ? "Edit asset" : title[0]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										ref: setHeadingActions,
										className: "workspace-page-actions",
										children: !carPage && !editingAsset && !importOpen && current !== "cwip" && current !== "cwip-dashboard" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageActions, {
											active: current ?? "",
											onImport: () => setImportOpen(true),
											data,
											assets: data.assets
										})
									})]
								}),
								assetsQuery.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "alert",
									className: "mb-4 flex items-center gap-3 text-sm text-destructive",
									children: [liveAssets.length ? "Showing your saved assets — the latest changes could not be loaded." : "Assets could not be loaded.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										onClick: () => void assetsQuery.refetch(),
										children: "Retry"
									})]
								}),
								importOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssetImport, {
									data,
									onClose: () => setImportOpen(false)
								}),
								editingAsset && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssetForm, {
									data,
									asset: editingAsset,
									onClose: () => setEditingAsset(null)
								}, editingAsset.id),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									hidden: Boolean(editingAsset) || importOpen,
									children: !current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "py-10 text-muted-foreground",
										children: "No screens are assigned to your role."
									}) : current === "dashboard" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {
										data,
										setActive,
										onAsset: setSelectedAsset
									}) : current === "assets" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Assets, {
										loading: assetsLoading,
										data,
										assets: filtered,
										search,
										setSearch,
										onAsset: setSelectedAsset,
										onEdit: (asset) => setEditingAsset(asset)
									}) : current === "cwip-dashboard" || current === "cwip" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CwipScreen, {
										dashboard: current === "cwip-dashboard",
										workspace: data.organization?.name ?? "HBL Asset360"
									}) : current === "maintenance" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceRequests, { data }) : current === "transfers" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Transfers, { data }) : current === "categories" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Categories, { data }) : current === "locations" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Locations, { data }) : current === "employees" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Employees, { data }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModulePage, {
										id: current ?? "",
										data
									})
								})
							]
						})
					})]
				}),
				carPage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-x-3 bottom-3 z-40 lg:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "secondary",
						className: "w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/dashboard",
							children: "Back to Asset360"
						})
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileNav, {
					active: current ?? "",
					setActive: changeScreen
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssetDetail, {
					printHistory: data.qrPrintHistory,
					attachments: data.attachments,
					asset: liveAssets.find((asset) => asset.id === selectedAsset?.id) ?? selectedAsset,
					onClose: () => setSelectedAsset(null),
					onEdit: (asset) => {
						setSelectedAsset(null);
						setEditingAsset(asset);
						setActive("assets");
					}
				})
			]
		})
	});
}
function DeactivatedScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-backdrop grid min-h-screen place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel max-w-md rounded-2xl p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mx-auto size-9 text-destructive" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-xl font-bold",
					children: "Your access has been deactivated"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "my-4 text-sm text-muted-foreground",
					children: "Ask a workspace administrator if you need access again."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => {
						supabase.auth.signOut().then(() => {
							window.location.href = "/auth";
						});
					},
					children: "Sign out"
				})
			]
		})
	});
}
function LoadingScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		"aria-busy": "true",
		className: "app-backdrop min-h-screen p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-64 animate-pulse rounded bg-muted/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 h-72 animate-pulse rounded bg-muted/30" })]
	});
}
function ErrorScreen({ message, retry }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-backdrop grid min-h-screen place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel max-w-md rounded-2xl p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mx-auto size-9 text-destructive" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-xl font-bold",
					children: "Workspace unavailable"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "my-4 text-sm text-muted-foreground",
					children: message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: retry,
					children: "Try again"
				})
			]
		})
	});
}
function Onboarding() {
	const queryClient = useQueryClient();
	const [name, setName] = (0, import_react.useState)("");
	const mutation = useMutation({
		mutationFn: () => bootstrapWorkspace({ data: { fullName: name } }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["workspace"] }),
		onError: (e) => toast.error(e.message)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-backdrop grid min-h-screen place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (e) => {
				e.preventDefault();
				mutation.mutate();
			},
			className: "glass-panel w-full max-w-lg rounded-2xl p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-5 grid size-12 place-items-center rounded-xl bg-primary text-white shadow-brand",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold",
					children: "Welcome to Asset360"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "We’ll create a secure demo workspace with realistic categories, locations, employees, and assets."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "my-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "onboard-name",
						children: "Your full name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "onboard-name",
						className: "mt-2 h-11 bg-glass-strong",
						value: name,
						onChange: (e) => setName(e.target.value),
						minLength: 2,
						maxLength: 100,
						required: true,
						autoFocus: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "hero",
					size: "lg",
					className: "w-full",
					disabled: mutation.isPending,
					children: [mutation.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), "Create secure workspace"]
				})
			]
		})
	});
}
function Sidebar({ data, assetCount, cwipCount, active, setActive, collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-20 items-center gap-3 px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid size-10 shrink-0 place-items-center rounded-xl bg-primary font-display text-lg font-bold text-white shadow-brand",
				children: "A"
			}), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm font-bold",
				children: "HBL Asset360"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[9px] font-semibold uppercase tracking-[.16em] text-muted-foreground",
				children: "Asset lifecycle"
			})] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "flex-1 space-y-1 overflow-y-auto px-3 pb-4",
			children: nav.filter((item) => accessFor(data.role, item.id === "maintenance" ? "service" : item.id, data.permissions).view).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [["categories", "reports"].includes(item.id) && !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 mt-5 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-muted-foreground",
				children: item.id === "categories" ? "Master data" : "Control"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setActive(item.id),
				title: collapsed ? item.label : void 0,
				className: `group flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium transition ${active === item.id ? "bg-primary text-white shadow-brand" : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-[18px] shrink-0" }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex-1 truncate",
					children: item.label
				}), ([
					"assets",
					"transfers",
					"maintenance"
				].includes(item.id) || item.id === "cwip" && cwipCount !== void 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `rounded-full px-2 py-0.5 text-[10px] ${active === item.id ? "bg-card/18" : "bg-primary/10 text-primary"}`,
					children: item.id === "assets" ? assetCount.toLocaleString() : item.id === "cwip" ? cwipCount?.toLocaleString() : item.id === "transfers" ? data.transfers.length : data.maintenance.length
				})] })]
			})] }, item.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-xl bg-card/50 p-3 ${collapsed ? "grid place-items-center" : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 text-success" }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs font-semibold",
					children: "Secure workspace"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-[10px] text-muted-foreground",
					children: "Tenant isolated · RLS active"
				})] })]
			})
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: `glass-strong fixed inset-y-0 left-0 z-40 hidden border-y-0 border-l-0 transition-[width] lg:flex lg:flex-col ${collapsed ? "w-[76px]" : "w-[248px]"}`,
		children: [content, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			"aria-label": "Toggle sidebar",
			onClick: () => setCollapsed(!collapsed),
			className: "absolute -right-3 top-24 grid size-7 place-items-center rounded-full border bg-background shadow",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: `size-4 transition ${collapsed ? "" : "rotate-180"}` })
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: mobileOpen,
		onOpenChange: setMobileOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			side: "left",
			className: "app-backdrop w-[280px] p-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, {
				className: "sr-only",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Navigation" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-full flex-col",
				children: content
			})]
		})
	})] });
}
function Topbar({ data, assets, syncStatus, onMenu, onSelectAsset }) {
	const navigate = useNavigate();
	const [search, setSearch] = (0, import_react.useState)("");
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const [debounced, setDebounced] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const t = setTimeout(() => setDebounced(search), 250);
		return () => clearTimeout(t);
	}, [search]);
	const searchResult = useQuery({
		...assetPageQuery(user.id, {
			types: [],
			plants: [],
			locations: [],
			status: [],
			q: debounced
		}, 0, 5),
		enabled: debounced.length > 1
	});
	const matches = search.length > 1 && search === debounced ? searchResult.data?.assets ?? [] : [];
	async function logout() {
		await supabase.auth.signOut();
		await navigate({ to: "/auth" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/65 px-4 backdrop-blur-2xl sm:px-6 lg:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				className: "lg:hidden",
				onClick: onMenu,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative hidden max-w-xl flex-1 sm:block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "h-10 rounded-xl bg-card/60 pl-9",
						placeholder: "Search assets, serial numbers, employees…",
						value: search,
						onChange: (e) => setSearch(e.target.value)
					}),
					matches.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "glass-strong absolute top-12 w-full rounded-xl p-2 shadow-glass",
						children: matches.map((asset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								onSelectAsset(asset);
								setSearch("");
							},
							className: "flex w-full items-center justify-between rounded-lg p-2 text-left text-sm hover:bg-primary/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: asset.asset_id }),
								" · ",
								asset.name
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
						}, asset.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ml-auto" }),
			syncStatus && syncStatus !== "Live updates" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden items-center gap-2 text-xs font-medium text-success sm:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-success" }),
					" ",
					syncStatus
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				size: "icon",
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-background" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "flex items-center gap-2 rounded-xl p-1.5 hover:bg-accent/60",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-8 place-items-center rounded-lg bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hidden text-left lg:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
								className: "block max-w-32 truncate text-xs",
								children: data.profile?.full_name ?? "Asset Manager"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[10px] text-muted-foreground",
								children: data.roleLabel
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "hidden size-4 text-muted-foreground lg:block" })
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
				align: "end",
				className: "w-56",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, { children: data.organization?.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {}), "Profile"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {}), "Settings"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						onClick: logout,
						className: "text-destructive",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), "Sign out"]
					})
				]
			})] })
		]
	});
}
function Assets({ loading, data, assets, search, setSearch, onAsset, onEdit }) {
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [labelsOpen, setLabelsOpen] = (0, import_react.useState)(false);
	const [labelAssets, setLabelAssets] = (0, import_react.useState)([]);
	const [hiddenCols, setHiddenCols] = (0, import_react.useState)(() => {
		const p = data.profile?.preferences?.asset_hidden_columns;
		return Array.isArray(p) ? p.filter((x) => typeof x === "string") : [];
	});
	const saveHidden = async (next) => {
		setHiddenCols(next);
		const { data: auth } = await supabase.auth.getUser();
		const uid = auth.user?.id;
		if (!uid) return;
		const { data: row } = await supabase.from("profiles").select("preferences").eq("id", uid).maybeSingle();
		const prefs = row?.preferences && typeof row.preferences === "object" && !Array.isArray(row.preferences) ? row.preferences : {};
		const { error } = await supabase.from("profiles").update({ preferences: {
			...prefs,
			asset_hidden_columns: next
		} }).eq("id", uid);
		if (error) toast.error("Could not save column choice");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelDialog, {
		open: labelsOpen,
		onOpenChange: setLabelsOpen,
		assets: labelAssets,
		organization: data.organization?.name ?? "HBL Asset360"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssetRegister, {
		loading,
		workspace: data.organization?.name ?? "HBL Asset360",
		assets,
		allAssets: loading ? assets : data.assets,
		search,
		setSearch,
		hidden: hiddenCols,
		onHiddenChange: saveHidden,
		selected,
		setSelected,
		onAsset,
		onEdit,
		onLabels: (rows) => {
			setLabelAssets(rows);
			setLabelsOpen(true);
		}
	})] });
}
function Status({ value }) {
	const cls = value === "active" || value === "assigned" ? "bg-success/10 text-success" : value.includes("maintenance") ? "bg-warning/10 text-warning" : value === "missing" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex rounded-full px-2 py-1 text-[10px] font-bold ${cls}`,
		children: pretty(value)
	});
}
function ModulePage({ id, data }) {
	if (id === "reports") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reports, { data });
	if (id === "audit") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditTrail, { data });
	if (id === "settings") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPage, { data });
	if (id === "sap-api") return accessFor(data.role, "sap-api", data.permissions).view ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SapApiSettings, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPage, { data });
	if (id === "users") return accessFor(data.role, "users", data.permissions).view ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersAccess, { assets: data.assets }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPage, { data });
	const rows = id === "categories" ? data.categories : id === "locations" ? data.locations : id === "employees" ? data.employees : id === "transfers" ? data.transfers : id === "maintenance" ? data.maintenance : id === "audit" ? data.events : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-panel rounded-2xl p-5 soft-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display font-bold",
				children: pageCopy[id]?.[0]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: "Live organization records"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
				variant: "outline",
				children: [rows.length, " records"]
			})]
		}), rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 md:grid-cols-2 xl:grid-cols-3",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-border bg-card/50 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-9 place-items-center rounded-lg bg-primary/10 text-primary",
							children: id === "employees" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" }) : id === "locations" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, { className: "size-4" })
						}), row.status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: row.status })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
						className: "mt-3 block text-sm",
						children: row.summary ?? row.name ?? row.full_name ?? row.title ?? row.assets?.name ?? `${pretty(id)} record`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: row.event_type ?? row.code ?? row.employee_code ?? row.reason ?? row.maintenance_type ?? row.assets?.asset_id ?? "Managed in Asset360"
					})
				]
			}, row.id))
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyModule, { id })]
	});
}
function EmptyModule({ id }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-72 place-items-center rounded-xl border border-dashed border-primary/20 bg-muted/30 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto size-9 text-success" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 font-semibold",
				children: [
					"No ",
					id,
					" records yet"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Your workspace is clear and up to date."
			})
		] })
	});
}
function SettingsPage({ data }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-5 xl:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel rounded-2xl p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display font-bold",
				children: "Organization"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Organization name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "mt-2 bg-card/55",
					value: data.organization?.name ?? "",
					readOnly: true
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Deployment mode" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "mt-2 bg-card/55 capitalize",
					value: data.organization?.mode ?? "standalone",
					readOnly: true
				})] })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel rounded-2xl p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display font-bold",
					children: "ERP integration"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "SAP and ERP credentials stay server-side. This demo workspace runs independently."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex items-center gap-3 rounded-xl bg-success/10 p-4 text-sm text-success",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}), "Secrets protected by server boundary"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePageActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "glass",
					onClick: () => toast.info("ERP setup requires an administrator and server-side credentials"),
					children: "Configure integration"
				}) })
			]
		})]
	});
}
function PageActions({ active, assets, onImport, data }) {
	if (active === "assets") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [accessFor(data.role, "sap-api", data.permissions).edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SapSyncStatus, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SapSyncButton, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			disabled: !accessFor(data.role, "excel", data.permissions).edit || !accessFor(data.role, "assets", data.permissions).edit,
			variant: "outline",
			onClick: onImport,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}), "Upload Excel"]
		})]
	});
	if (active === "dashboard" || active === "transfers" || active === "categories" || active === "locations" || active === "employees") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		variant: "glass",
		onClick: () => toast.info(`${pageCopy[active]?.[0] ?? "This area"} is ready for organization records`),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Export view"]
	});
}
function MobileNav({ active, setActive }) {
	const context = (0, import_react.useContext)(ScreenAccessContext);
	const items = nav.slice(0, 4).filter((item) => accessFor(context.role, item.id === "maintenance" ? "service" : item.id, context.permissions).view);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Workspace navigation",
		className: "glass-strong fixed inset-x-3 bottom-3 z-40 grid h-16 grid-cols-4 items-center rounded-2xl px-1 lg:hidden",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "ghost",
			size: "sm",
			onClick: () => setActive(item.id),
			className: `h-12 min-w-0 flex-col gap-1 px-1 text-[10px] ${active === item.id ? "bg-primary/10 text-primary" : "text-muted-foreground"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-normal text-center leading-tight",
				children: item.label
			})]
		}, item.id))
	});
}
function AssetDetailSections({ asset, sapFields }) {
	const row = {
		...asset,
		sap_fields: sapFields ?? asset.sap_fields
	};
	const raw = row;
	const sap = (k) => {
		const v = sapFields?.[k];
		return v == null || String(v).trim() === "" ? null : String(v).trim();
	};
	const col = (k) => {
		const v = raw[k];
		return v == null || String(v).trim() === "" ? null : String(v);
	};
	const date = (v) => v ? formatDate(String(v)) : null;
	const register = assetRegisterColumns.map((c) => [c.heading, registerDisplayValue(row, c)]);
	const seen = new Set(register.filter(([, v]) => v !== "—").map(([, v]) => v));
	const extras = [
		["Asset type", sap("ASSTYP_DESC") ?? sap("ZASSET_TYPE") ?? col("asset_type")],
		["Asset category", sap("ZASSET_CAT")],
		["SAP status", sap("ZASSET_STAT")],
		["Company code", sap("BUKRS") ?? col("company_code")],
		["Category", categoryPath(asset.parent_category_name, asset.asset_categories?.name)],
		["Sub-category", col("subcategory")],
		["Custodian", asset.employees?.full_name],
		["Department", asset.departments?.name],
		["Condition", pretty(asset.condition)],
		["Manufacturer", col("manufacturer")],
		["Model", col("model")],
		["Equipment age", formatAge(assetAgeMonths(asset))],
		["Purchase date", date(raw["purchase_date"])],
		["Warranty start", date(raw["warranty_start"])],
		["Warranty end", date(raw["warranty_end"])],
		["Invoice number", col("invoice_number")],
		["Floor", col("floor")],
		["Room", col("room")],
		["Criticality", col("criticality")],
		["Remarks", col("remarks")]
	].filter(([, v]) => {
		if (!v || v === "—" || seen.has(v)) return false;
		seen.add(v);
		return true;
	});
	const card = (title, Icon, items) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "glass-panel rounded-2xl p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
			className: "mb-4 flex items-center gap-2 font-display font-bold",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" }), title]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-1 gap-4 text-sm sm:grid-cols-2",
			children: items.map(([l, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				label: l,
				value: v
			}, l))
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [card("Asset register", FileSpreadsheet, register), extras.length > 0 && card("Other details", ClipboardCheck, extras)] });
}
function AssetDetail({ asset, attachments, printHistory, onClose, onEdit }) {
	const canEdit = useScreenAccess("assets").edit;
	const canLabel = useScreenAccess("qr").edit;
	const [labelsOpen, setLabelsOpen] = (0, import_react.useState)(false);
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const sapDetails = useQuery({
		queryKey: [
			"workspace",
			user.id,
			"asset-sap-details",
			asset?.id
		],
		queryFn: () => getWorkspaceAssetSapDetails({ data: { assetId: asset?.id ?? "" } }),
		enabled: Boolean(asset?.id && asset.source === "sap"),
		staleTime: 6e4
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: Boolean(asset),
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "app-backdrop w-full overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
				className: "font-display text-xl",
				children: "Asset details"
			}) }), asset && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "glass-panel rounded-2xl p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-sm font-bold text-foreground",
										children: asset.asset_id
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-1 break-words font-display text-xl font-bold",
										children: asset.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm text-foreground/80",
										children: [
											asset.manufacturer,
											" ",
											asset.model
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { value: asset.status })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							disabled: !canEdit,
							variant: "outline",
							className: "w-full",
							onClick: () => onEdit(asset),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), "Edit asset"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							disabled: !canLabel,
							variant: "hero",
							className: "w-full",
							onClick: () => setLabelsOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {}), "QR label"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssetDetailSections, {
						asset,
						sapFields: sapDetails.data?.sap_fields ?? asset.sap_fields
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrPrintHistory, { entries: printHistory.filter((entry) => entry.asset_id === asset.id) }, asset.id),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "border-t border-glass-border pt-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mb-2 font-display font-bold",
								children: "Asset attachments"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssetDocumentList, { documents: attachments.filter((document) => document.asset_id === asset.id) }),
							!attachments.some((document) => document.asset_id === asset.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/80",
								children: "No attachments"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelDialog, {
						open: labelsOpen,
						onOpenChange: setLabelsOpen,
						assets: [asset],
						organization: asset.company_code ?? "HBL Asset360"
					})
				]
			})]
		})
	});
}
function Info({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs font-semibold uppercase text-foreground/80",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-1 break-words font-medium",
		children: value || "—"
	})] });
}
function pretty(value) {
	return value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());
}
function SapSyncButton() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const { user } = getRouteApi("/_authenticated").useRouteContext();
	const busy = (0, import_react.useSyncExternalStore)(subscribeBulkSync, () => isBulkSyncing(user.id), () => false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		disabled: busy,
		onClick: () => setOpen(true),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {}), "Sync SAP"]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SapSyncDialog, {
		open,
		onOpenChange: setOpen
	})] });
}
//#endregion
export { Workspace as t };
