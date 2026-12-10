import { assetRegisterColumns, registerDisplayValue } from "./asset-register-columns";

export type ScopeOption = { value: string; label: string };
const col = (h: string) => assetRegisterColumns.find((c) => c.heading === h)!;
const clean = (v: unknown) => { const s = String(v ?? "").trim(); return s === "—" ? "" : s; };

/** Plant, profit centre and asset class choices taken from the workspace's loaded assets. */
export function userScopeOptions(assets: ReadonlyArray<Record<string, unknown>>) {
  const maps = { plants: new Map<string, string>(), profitCentres: new Map<string, string>(), assetClasses: new Map<string, string>() };
  const add = (m: Map<string, string>, code: string, name: string) => { if (code && (!m.get(code) || m.get(code) === code)) m.set(code, name ? `${code} - ${name}` : code); };
  for (const a of assets) {
    add(maps.plants, clean(registerDisplayValue(a as never, col("Plant"))), clean(registerDisplayValue(a as never, col("Plant Name"))));
    add(maps.profitCentres, clean(registerDisplayValue(a as never, col("Profit Center"))), clean(registerDisplayValue(a as never, col("PC Name"))));
    add(maps.assetClasses, clean(registerDisplayValue(a as never, col("Asset Class"))), clean(registerDisplayValue(a as never, col("Asset Class Name"))));
  }
  const list = (m: Map<string, string>): ScopeOption[] => [...m].map(([value, label]) => ({ value, label })).sort((x, y) => x.value.localeCompare(y.value));
  return { plants: list(maps.plants), profitCentres: list(maps.profitCentres), assetClasses: list(maps.assetClasses) };
}

const arr = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.trim() !== "") : []);
/** Reads saved scope, turning older single plant / profit centre values into one ticked item. */
export function readUserScope(details: Record<string, unknown>) {
  const one = (k: string) => (typeof details[k] === "string" && String(details[k]).trim() ? [String(details[k]).trim()] : []);
  const plantCodes = arr(details["plant_codes"]);
  const profitCentres = arr(details["profit_centres"]);
  return { plantCodes: plantCodes.length ? plantCodes : one("plant_code"), profitCentres: profitCentres.length ? profitCentres : one("profit_centre"), assetClasses: arr(details["asset_classes"]) };
}

const pgList = (v: string[]) => `(${v.map((x) => `"${x.replace(/["\\]/g, "")}"`).join(",")})`;
/** PostgREST `in` filters on the SAP keys that limit which assets a user may read; empty when unrestricted. */
export function assetScopeFilters(scope: ReturnType<typeof readUserScope>, role?: string | null) {
  if (role === "super_admin") return [];
  const out: Array<{ column: string; list: string }> = [];
  if (scope.plantCodes.length) out.push({ column: "sap_fields->>WERKS", list: pgList(scope.plantCodes) });
  if (scope.profitCentres.length) out.push({ column: "sap_fields->>PRCTR", list: pgList(scope.profitCentres) });
  if (scope.assetClasses.length) out.push({ column: "sap_fields->>ANLKL", list: pgList(scope.assetClasses) });
  return out;
}
