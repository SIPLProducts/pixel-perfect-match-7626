/** Asset Master columns, in the exact order of the client's "Format for Asset register" Excel. Shared by table, filters and Excel download. */
export type RegisterKind = "text" | "number" | "date";
export type RegisterColumn = { heading: string; sapKey: string; kind: RegisterKind; fallback?: string };
type RegisterAsset = { sap_fields?: unknown } & Record<string, unknown>;

export const assetRegisterColumns: ReadonlyArray<RegisterColumn> = [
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
  { heading: "Asset Class", sapKey: "ANLKL", kind: "text", fallback: "subcategory" },
  { heading: "Asset Description", sapKey: "TXT50", kind: "text", fallback: "name" },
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
  let value: unknown = fields ? fields[column.sapKey] : undefined;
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

export async function exportAssetRegisterXlsx(assets: RegisterAsset[], filename = "asset-register") {
  const { Workbook } = await import("exceljs");
  const workbook = new Workbook();
  const sheet = workbook.addWorksheet("Data");
  const head = sheet.addRow(assetRegisterColumns.map((c) => c.heading));
  head.font = { bold: true };
  sheet.views = [{ state: "frozen", ySplit: 1 }];
  for (const a of assets) sheet.addRow(assetRegisterColumns.map((c) => { const v = registerRawValue(a, c); if (v !== null && c.kind === "date") { const d = new Date(String(v)); return Number.isNaN(d.getTime()) ? v : d; } return v ?? ""; }));
  assetRegisterColumns.forEach((c, i) => { const col = sheet.getColumn(i + 1); col.width = c.heading === "Asset Description" ? 48 : Math.max(12, c.heading.length + 2); if (c.kind === "date") col.numFmt = "dd-mm-yyyy"; if (c.kind === "number" && c.heading !== "Quantity") col.numFmt = "#,##0.00"; });
  const buffer = await workbook.xlsx.writeBuffer();
  const url = URL.createObjectURL(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
  const link = document.createElement("a"); link.href = url; link.download = `${filename}.xlsx`; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
