/** Asset Master columns, in the exact order of the client's "Format for Asset register" Excel. Shared by table, filters and Excel download. */
export type RegisterKind = "text" | "number" | "date";
export type RegisterColumn = { heading: string; sapKey: string; kind: RegisterKind; fallback?: string };
type RegisterAsset = { sap_fields?: unknown } & Record<string, unknown>;

export const assetRegisterColumns: ReadonlyArray<RegisterColumn> = [
  { heading: "Asset Description", sapKey: "TXT50", kind: "text", fallback: "name" },
  { heading: "Asset Class", sapKey: "ANLKL", kind: "text", fallback: "subcategory" },
  { heading: "Asset Class Name", sapKey: "Asstyp_Desc", kind: "text" },
  { heading: "Plant", sapKey: "WERKS", kind: "text", fallback: "plant" },
  { heading: "Plant Name", sapKey: "PLT_NAME", kind: "text" },
  { heading: "Location", sapKey: "STORT", kind: "text", fallback: "erp_location" },
  { heading: "Profit Center", sapKey: "PRCTR", kind: "text", fallback: "profit_center" },
  { heading: "PC Name", sapKey: "PRCTR_NAME", kind: "text" },
  { heading: "Cost Center", sapKey: "KOSTL", kind: "text", fallback: "cost_center" },
  { heading: "CC Name", sapKey: "KOSTL_NAME", kind: "text" },
  { heading: "Asset", sapKey: "ANLN1", kind: "text", fallback: "external_asset_number" },
  { heading: "Sub-number", sapKey: "ANLN2", kind: "text", fallback: "asset_subnumber" },
  { heading: "Serial Number", sapKey: "SERNR", kind: "text", fallback: "serial_number" },
  { heading: "Inventory Number", sapKey: "INVNR", kind: "text" },
  { heading: "Supplier", sapKey: "LIFNR", kind: "text" },
  { heading: "Supplier Name", sapKey: "SUP_NAME", kind: "text", fallback: "supplier" },
  { heading: "Depreciation key", sapKey: "AFASL", kind: "text", fallback: "depreciation_key" },
  { heading: "Life", sapKey: "DAUER", kind: "text", fallback: "planned_life" },
  { heading: "Capitalized On", sapKey: "AKTIV", kind: "date", fallback: "capitalization_date" },
  { heading: "Base Unit of Measure", sapKey: "MEINS", kind: "text", fallback: "base_unit" },
  { heading: "Quantity", sapKey: "MENGE", kind: "number", fallback: "quantity" },
  { heading: "Cum.acq.value", sapKey: "BTR1", kind: "number", fallback: "purchase_value" },
  { heading: "Scrap value", sapKey: "ZZSCARP", kind: "number" },
  { heading: "Accum.dep.", sapKey: "BTR2", kind: "number", fallback: "accumulated_depreciation" },
  { heading: "Write-ups", sapKey: "BTR3", kind: "number", fallback: "write_ups" },
  { heading: "Start book.val", sapKey: "BTR6", kind: "number", fallback: "starting_book_value" },
  { heading: "Trns.AccDep", sapKey: "BTR7", kind: "number", fallback: "transferred_accumulated_depreciation" },
  { heading: "End book val", sapKey: "BTR17", kind: "number", fallback: "current_value" },
];

/** Raw value: SAP response first, then the typed asset column for manual/imported assets. */
export function registerRawValue(asset: RegisterAsset, column: RegisterColumn): string | number | null {
  const fields = asset.sap_fields && typeof asset.sap_fields === "object" ? (asset.sap_fields as Record<string, unknown>) : null;
  let value: unknown = fields ? (fields[column.sapKey] ?? fields[column.sapKey.toUpperCase()]) : undefined;
  if ((value === undefined || value === null || value === "") && column.fallback) value = asset[column.fallback];
  if (column.heading === "Plant" && typeof value === "string" && value.includes(" - ")) value = value.split(" - ")[0];
  if (column.heading === "Plant Name" && (value == null || value === "") && typeof asset["plant"] === "string" && (asset["plant"] as string).includes(" - ")) value = (asset["plant"] as string).split(" - ").slice(1).join(" - ");
  if (value === undefined || value === null || String(value).trim() === "") return null;
  if (column.kind === "number") { const n = Number(value); return Number.isFinite(n) ? n : null; }
  return String(value).trim();
}

const amount = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const qty = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 3 });
/** Display text: Indian number format, dates DD-MM-YYYY. */
export function registerDisplayValue(asset: RegisterAsset, column: RegisterColumn): string {
  const value = registerRawValue(asset, column);
  if (value === null) return "—";
  if (column.kind === "number") return column.heading === "Quantity" ? qty.format(value as number) : amount.format(value as number);
  if (column.kind === "date") { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value)); return m ? `${m[3]}-${m[2]}-${m[1]}` : String(value); }
  return String(value);
}

/** Distinct filter values for a column, each listed once. */
export function registerFilterOptions(assets: RegisterAsset[], column: RegisterColumn): string[] {
  const set = new Set<string>();
  for (const a of assets) { const v = registerDisplayValue(a, column); if (v !== "—") set.add(v); }
  return Array.from(set).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

export type RegisterExportOptions = { columns?: ReadonlyArray<RegisterColumn>; workspace?: string; status?: (a: RegisterAsset) => string; filename?: string; title?: string };
/** Export headings: Asset ID, the visible register columns in table order, then Status when provided. */
export function registerExportHeadings(columns: ReadonlyArray<RegisterColumn>, withStatus: boolean): string[] {
  return ["Asset ID", ...columns.map((c) => c.heading), ...(withStatus ? ["Status"] : [])];
}

const STATUS_FILL: Record<string, string> = { active: "FFD1FAE5", assigned: "FFDBEAFE", in_stock: "FFE0E7FF", under_maintenance: "FFFEF3C7", under_repair: "FFFEF3C7", damaged: "FFFEE2E2", missing: "FFFEE2E2", retired: "FFE5E7EB", disposed: "FFE5E7EB" };

export async function exportAssetRegisterXlsx(assets: RegisterAsset[], options: RegisterExportOptions = {}) {
  const columns = options.columns ?? assetRegisterColumns;
  const { Workbook } = await import("exceljs");
  const workbook = new Workbook();
  const sheet = workbook.addWorksheet(options.title ?? "Asset Register");
  const headings = registerExportHeadings(columns, Boolean(options.status));
  const n = headings.length;
  sheet.mergeCells(1, 1, 1, n); sheet.mergeCells(2, 1, 2, n);
  const title = sheet.getCell(1, 1); title.value = options.title ?? "Asset Register";
  title.font = { bold: true, size: 16, color: { argb: "FFFFFFFF" } };
  title.fill = { type: "gradient", gradient: "angle", degree: 0, stops: [{ position: 0, color: { argb: "FF2563EB" } }, { position: 1, color: { argb: "FF7C3AED" } }] };
  title.alignment = { vertical: "middle", horizontal: "left", indent: 1 }; sheet.getRow(1).height = 30;
  const sub = sheet.getCell(2, 1);
  sub.value = `${options.workspace ? `${options.workspace}  •  ` : ""}Exported ${new Date().toLocaleString("en-IN")}  •  ${assets.length} asset${assets.length === 1 ? "" : "s"}`;
  sub.font = { italic: true, size: 10, color: { argb: "FF4C1D95" } }; sub.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEEF2FF" } };
  sub.alignment = { indent: 1 }; sheet.getRow(2).height = 20;
  const head = sheet.getRow(4); head.values = headings; head.height = 28;
  head.eachCell((cell, i) => {
    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: i <= n / 3 ? "FF2563EB" : i <= (2 * n) / 3 ? "FF4F46E5" : "FF7C3AED" } };
    cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
    cell.border = { bottom: { style: "medium", color: { argb: "FF06B6D4" } } };
  });
  const border = { style: "thin" as const, color: { argb: "FFE2E8F0" } };
  assets.forEach((a, r) => {
    const values: (string | number | Date)[] = [String(a["asset_id"] ?? "")];
    for (const c of columns) { const v = registerRawValue(a, c); if (v !== null && c.kind === "date") { const d = new Date(String(v)); values.push(Number.isNaN(d.getTime()) ? v : d); } else values.push(v ?? ""); }
    const st = options.status?.(a); if (options.status) values.push((st ?? "").replace(/_/g, " ").replace(/^\w/, (x) => x.toUpperCase()));
    const row = sheet.addRow(values);
    row.eachCell({ includeEmpty: true }, (cell, i) => {
      cell.border = { top: border, bottom: border, left: border, right: border };
      if (r % 2 === 1) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF5F7FF" } };
      cell.alignment = { vertical: "top", wrapText: headings[i - 1] === "Asset Description" };
      if (i === 1) cell.font = { bold: true, color: { argb: "FF1E3A8A" } };
      if (options.status && i === n && st) { cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: STATUS_FILL[st] ?? "FFE5E7EB" } }; cell.alignment = { horizontal: "center" }; }
    });
  });
  sheet.getColumn(1).width = 18;
  columns.forEach((c, i) => { const col = sheet.getColumn(i + 2); col.width = c.heading === "Asset Description" ? 48 : Math.max(14, c.heading.length + 4); if (c.kind === "date") col.numFmt = "dd-mm-yyyy"; if (c.kind === "number") col.numFmt = c.heading === "Quantity" ? "#,##0.###" : "#,##,##0.00;[Red]-#,##,##0.00"; });
  if (options.status) sheet.getColumn(n).width = 18;
  sheet.views = [{ state: "frozen", xSplit: 1, ySplit: 4 }];
  sheet.autoFilter = { from: { row: 4, column: 1 }, to: { row: 4 + assets.length, column: n } };
  const buffer = await workbook.xlsx.writeBuffer();
  const url = URL.createObjectURL(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
  const link = document.createElement("a"); link.href = url; link.download = `${options.filename ?? "asset-register"}-${new Date().toISOString().slice(0, 10)}.xlsx`; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
