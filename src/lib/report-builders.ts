// Pure report helpers built only from live, tenant-scoped workspace rows.
export const closedServiceStatuses = new Set(["completed", "cancelled", "closed", "rejected"]);

/** Presentation grouping only; never rewrites stored lifecycle statuses. */
export function assetActivityStatus(status: string): "active" | "inactive" {
  return ["active", "assigned", "in_stock"].includes(status) ? "active" : "inactive";
}

function sapFieldText(sapFields: unknown, key: string): string | null {
  if (!sapFields || typeof sapFields !== "object" || Array.isArray(sapFields)) return null;
  const raw = (sapFields as Record<string, unknown>)[key];
  if (raw === null || raw === undefined) return null;
  const text = String(raw).trim();
  return text || null;
}

/** Uses SAP ZASSET_STAT when present, falling back to app Active/Inactive grouping. */
export function assetSapStatus(asset: { status: string; sap_fields?: unknown }): string {
  const sapStatus = sapFieldText(asset.sap_fields, "ZASSET_STAT");
  return sapStatus ? sapStatus.toLowerCase() : assetActivityStatus(asset.status);
}

/** Uses SAP ZASSET_CAT (ignoring "0" and blanks), falling back to the app category name. */
export function assetSapCategory(asset: { sap_fields?: unknown; asset_categories?: { name?: string | null } | null }): string | null {
  const sapCat = sapFieldText(asset.sap_fields, "ZASSET_CAT");
  if (sapCat && sapCat !== "0") return sapCat;
  return asset.asset_categories?.name?.trim() || null;
}

export function openServiceRequestCount(rows: readonly { status: string }[]) {
  return rows.filter((row) => !closedServiceStatuses.has(String(row.status).toLowerCase())).length;
}

/** Hierarchy-aware: a parent category name matches its own assets and its subcategories' assets. */
export function categoryMatches(asset: { asset_categories?: { name?: string | null } | null; parent_category_name?: string | null }, category: string) {
  return category === "all" || asset.asset_categories?.name === category || asset.parent_category_name === category;
}

export function countBy<T>(rows: readonly T[], key: (row: T) => string | null | undefined, top?: number) {
  const counts = new Map<string, number>();
  for (const row of rows) { const k = key(row) || "Unassigned"; counts.set(k, (counts.get(k) ?? 0) + 1); }
  const sorted = [...counts].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
  return top ? sorted.slice(0, top) : sorted;
}

/** Warranty ends today or within the next `days` days (inclusive). */
export function warrantyWithin(end: string | null | undefined, days: number, now = new Date()) {
  if (!end) return false;
  const start = new Date(now); start.setHours(0, 0, 0, 0);
  const limit = new Date(start); limit.setDate(limit.getDate() + days);
  const date = new Date(`${end.slice(0, 10)}T00:00:00`);
  return date >= start && date <= limit;
}

export function inDateRange(value: string | null | undefined, from: string, to: string) {
  if (!from && !to) return true;
  if (!value) return false;
  const day = value.slice(0, 10);
  return (!from || day >= from) && (!to || day <= to);
}

export type ReportTable = { title: string; headings: string[]; rows: Array<Array<string | number | null>> };

const monthLabel = new Intl.DateTimeFormat("en-IN", { month: "short", year: "2-digit" });

/** Counts per calendar month for the last `months` months (oldest first), using YYYY-MM of each date. */
export function monthlyCounts(dates: readonly (string | null | undefined)[], months = 12, now = new Date()) {
  const buckets: { key: string; name: string; value: number }[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({ key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, name: monthLabel.format(d), value: 0 });
  }
  const index = new Map(buckets.map((b, i) => [b.key, i]));
  for (const value of dates) { const i = value ? index.get(value.slice(0, 7)) : undefined; if (i !== undefined) buckets[i]!.value++; }
  return buckets;
}

export const warrantyBandNames = ["Expired", "0–30 days", "31–60 days", "61–90 days", "Over 90 days", "Not recorded"] as const;

/** Groups warranty end dates into expiry bands relative to today. */
export function warrantyBands(ends: readonly (string | null | undefined)[], now = new Date()) {
  const counts = new Map<string, number>(warrantyBandNames.map((n) => [n, 0]));
  const today = new Date(now); today.setHours(0, 0, 0, 0);
  for (const end of ends) {
    let band: string = "Not recorded";
    if (end) {
      const days = Math.round((new Date(`${end.slice(0, 10)}T00:00:00`).getTime() - today.getTime()) / 86400000);
      band = days < 0 ? "Expired" : days <= 30 ? "0–30 days" : days <= 60 ? "31–60 days" : days <= 90 ? "61–90 days" : "Over 90 days";
    }
    counts.set(band, (counts.get(band) ?? 0) + 1);
  }
  return warrantyBandNames.map((name) => ({ name, value: counts.get(name) ?? 0 }));
}

type QrAsset = { qr_print_count?: number | null; asset_qr_codes?: { active?: boolean | null }[] | { active?: boolean | null } | null };

/** QR figures from stored QR identities and the print ledger only; scans are not logged so are never counted. */
export function qrInsights(assets: readonly QrAsset[], requests: readonly { source?: string | null }[]) {
  const codes = (a: QrAsset) => (Array.isArray(a.asset_qr_codes) ? a.asset_qr_codes : a.asset_qr_codes ? [a.asset_qr_codes] : []);
  return {
    activeQrCodes: assets.filter((a) => codes(a).some((c) => c.active !== false)).length,
    labelsPrinted: assets.reduce((n, a) => n + Number(a.qr_print_count ?? 0), 0),
    neverPrinted: assets.filter((a) => !Number(a.qr_print_count ?? 0)).length,
    qrBreakdownReports: requests.filter((r) => r.source === "qr").length,
  };
}

/** Per-plant totals; open requests are matched by asset code. */
export function plantSummary(
  assets: readonly { asset_id: string; plant?: string | null; status: string }[],
  requests: readonly { status: string; assets?: { asset_id?: string | null } | null }[],
) {
  const rows = new Map<string, { plant: string; total: number; active: number; maintenance: number; missing: number; openRequests: number }>();
  const plantOf = new Map<string, string>();
  for (const a of assets) {
    const plant = a.plant?.trim() || "Unassigned"; plantOf.set(a.asset_id, plant);
    const row = rows.get(plant) ?? { plant, total: 0, active: 0, maintenance: 0, missing: 0, openRequests: 0 };
    row.total++;
    if (a.status === "active" || a.status === "assigned" || a.status === "in_stock") row.active++;
    if (a.status === "under_maintenance" || a.status === "under_repair") row.maintenance++;
    if (a.status === "missing") row.missing++;
    rows.set(plant, row);
  }
  for (const r of requests) {
    if (closedServiceStatuses.has(String(r.status).toLowerCase())) continue;
    const plant = plantOf.get(r.assets?.asset_id ?? ""); if (plant) rows.get(plant)!.openRequests++;
  }
  return [...rows.values()].sort((a, b) => b.total - a.total || a.plant.localeCompare(b.plant));
}

// ---- Asset class value tiles and End book val rankings (Dashboard) ----
export const assetClassTiles = ["Plant & Machinery", "Computers", "Factory Equimt", "Vehicles", "D G SET", "Fur & Fixtures", "Weighing Scales", "Dies&Jigs", "Ofc Equip", "Software", "LAND & BUILDINGS"] as const;
export const otherTile = "Others";
export type ValueRow = { code: string; className: string; value: number };
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const sapClassNameAliases = new Map<string, string>([
  ["factoryequip", "Factory Equimt"],
  ["factoryequipment", "Factory Equimt"],
  ["furniturefixtures", "Fur & Fixtures"],
  ["officeequipment", "Ofc Equip"],
  ["diesjigsmoulds", "Dies&Jigs"],
]);

/** Related codes (IN2000, IN2010, IN2020) share a family; the main "00" code names it. */
export function classFamily(code: string) { return code.trim().toUpperCase().slice(0, 4); }

export function tileForName(name: string): string {
  const n = norm(name);
  if (!n) return otherTile;
  const alias = sapClassNameAliases.get(n);
  if (alias) return alias;
  return assetClassTiles.find((t) => norm(t) === n) ?? assetClassTiles.find((t) => n.includes(norm(t)) || norm(t).includes(n)) ?? otherTile;
}

/** Map every asset class code to a tile via its family's class name. */
export function classTileMap(rows: Array<{ code: string; className: string }>): Map<string, string> {
  const familyName = new Map<string, string>();
  for (const r of rows) {
    if (!r.code || !r.className) continue;
    const fam = classFamily(r.code);
    if (r.code.trim().toUpperCase().endsWith("00") || !familyName.has(fam)) familyName.set(fam, r.className);
  }
  const map = new Map<string, string>();
  for (const r of rows) map.set(r.code, r.code ? tileForName(familyName.get(classFamily(r.code)) ?? r.className) : otherTile);
  return map;
}

export function classTileSummary(rows: ValueRow[]) {
  const map = classTileMap(rows);
  const tiles = [...assetClassTiles, otherTile].map((name) => ({ name, count: 0, value: 0, codes: [] as string[] }));
  for (const r of rows) {
    const t = tiles.find((x) => x.name === (map.get(r.code) ?? otherTile));
    if (!t) continue;
    t.count += 1; t.value += r.value;
    if (r.code && !t.codes.includes(r.code)) t.codes.push(r.code);
  }
  return tiles;
}

/** Group by key, rank by total value descending. */
export function topByValue<T>(items: T[], key: (x: T) => string, value: (x: T) => number, limit = 20) {
  const m = new Map<string, { name: string; count: number; value: number }>();
  for (const x of items) { const k = key(x).trim(); if (!k) continue; const g = m.get(k) ?? { name: k, count: 0, value: 0 }; g.count += 1; g.value += value(x); m.set(k, g); }
  return [...m.values()].sort((a, b) => b.value - a.value || b.count - a.count).slice(0, limit);
}

export function addedByYear(rows: Array<{ date: string | null; value: number }>) {
  const m = new Map<string, { name: string; count: number; value: number }>();
  for (const r of rows) { const y = /^(\d{4})/.exec(r.date ?? "")?.[1]; if (!y) continue; const g = m.get(y) ?? { name: y, count: 0, value: 0 }; g.count += 1; g.value += r.value; m.set(y, g); }
  return [...m.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/** Jan–Dec of one year (defaults to the current year). */
export function addedByMonth(rows: Array<{ date: string | null; value: number }>, year = new Date().getFullYear()) {
  const months = Array.from({ length: 12 }, (_, i) => ({ key: `${year}-${String(i + 1).padStart(2, "0")}`, name: new Date(year, i, 1).toLocaleString("en-IN", { month: "short" }), count: 0, value: 0 }));
  for (const r of rows) { const k = /^(\d{4}-\d{2})/.exec(r.date ?? "")?.[1]; const g = months.find((m) => m.key === k); if (g) { g.count += 1; g.value += r.value; } }
  return months.map(({ name, count, value }) => ({ name, count, value }));
}

/** ₹ short form: 1.25 Cr, 4.50 L. */
export function shortInr(v: number) {
  const a = Math.abs(v);
  if (a >= 1e7) return `₹${(v / 1e7).toFixed(2)} Cr`;
  if (a >= 1e5) return `₹${(v / 1e5).toFixed(2)} L`;
  return `₹${Math.round(v).toLocaleString("en-IN")}`;
}
