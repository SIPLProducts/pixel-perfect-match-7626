import { useMemo, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip as ChartTooltip, XAxis, YAxis } from "recharts";
import { Archive, BadgeCheck, Boxes, CalendarClock, CheckCircle2, ChevronRight, Download, FileSpreadsheet, Filter, Printer, QrCode, RotateCcw, SearchX, ShieldAlert, Trash2, UserRound, Wrench } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MultiSelectFilter } from "../shared/plant-multi-select";
import { assetClassFilterOptions, matchesSelected, selectedFilterSummary } from "@/lib/asset-filter-values";
import { ValueInsights, useValueInsights } from "./value-insights";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { categoryPath } from "@/lib/category-schema";
import { exportDashboardCsv, exportDashboardPdf, exportDashboardXlsx, type DashboardReport } from "@/lib/dashboard-export";
import { assetSapStatus, categoryMatches, closedServiceStatuses, countBy, inDateRange, monthlyCounts, openServiceRequestCount, plantSummary, qrInsights, warrantyBands, warrantyWithin } from "@/lib/report-builders";
import { assetRegisterType, plantNamesByCode, resolvedPlant } from "@/lib/sap-report-fields";
import { assetRegisterColumns, registerRawValue } from "@/lib/asset-register-columns";
import { Kpi, EmptyState, type Tone } from "../kpi-card";
import type { WorkspaceData } from "../workspace";

type Asset = WorkspaceData["assets"][number];

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const assetStartDate = (a: Asset) => a.capitalization_date ?? a.purchase_date ?? a.created_at;
const assetAgeMonths = (a: Asset) => Math.max(0, Math.floor((Date.now() - new Date(assetStartDate(a)).getTime()) / 2629800000));
const formatAge = (m: number) => (m < 12 ? `${m} mo` : `${Math.floor(m / 12)} yr${Math.floor(m / 12) === 1 ? "" : "s"} ${m % 12} mo`);
const formatDate = (v: string) => new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(v));
const pretty = (v: string) => v.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
const statusColor: Record<string, string> = {
  active: "var(--success)", assigned: "var(--primary)", in_stock: "var(--info)", under_maintenance: "var(--warning)", under_repair: "var(--warning)",
  missing: "var(--destructive)", damaged: "var(--chart-1)", retired: "var(--muted-foreground)", disposed: "var(--chart-4)",
};
const bandColor = ["var(--destructive)", "var(--chart-1)", "var(--warning)", "var(--info)", "var(--success)", "var(--muted-foreground)"];
const tooltipStyle = { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--popover-foreground)", fontSize: 12 };

function Panel({ title, subtitle, children, action }: { title: string; subtitle?: string; children: React.ReactNode; action?: React.ReactNode }) {
  return <div className="glass-panel min-w-0 rounded-2xl p-5"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h2 className="truncate font-display font-bold">{title}</h2>{subtitle && <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>}</div>{action}</div><div className="mt-4">{children}</div></div>;
}

function HBars({ data, fill }: { data: { name: string; value: number }[]; fill: string }) {
  if (!data.length) return <EmptyState icon={SearchX} title="No data yet" />;
  return <div style={{ height: Math.max(180, data.length * 30 + 20) }}><ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{ left: 8, right: 24 }}><CartesianGrid horizontal={false} stroke="var(--border)" /><XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} /><YAxis type="category" dataKey="name" width={150} interval={0} tick={{ fontSize: 11, fill: "var(--foreground)" }} /><ChartTooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--accent)" }} /><Bar dataKey="value" name="Assets" fill={fill} radius={[0, 6, 6, 0]} barSize={16} /></BarChart></ResponsiveContainer></div>;
}

function Donut({ data, colors, centre }: { data: { name: string; value: number }[]; colors: string[]; centre: string }) {
  const shown = data.filter((d) => d.value > 0);
  if (!shown.length) return <EmptyState icon={SearchX} title="No data yet" />;
  return <div className="grid items-center gap-4 sm:grid-cols-[180px_1fr]"><div className="relative h-[180px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={shown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={82} paddingAngle={2} stroke="none">{shown.map((d) => <Cell key={d.name} fill={colors[data.indexOf(d)]} />)}</Pie><ChartTooltip contentStyle={tooltipStyle} /></PieChart></ResponsiveContainer><div className="pointer-events-none absolute inset-0 grid place-items-center text-center"><span className="font-display text-xl font-bold">{centre}</span></div></div><ul className="space-y-1.5 text-sm">{data.map((d, i) => <li key={d.name} className="flex items-center gap-2"><span className="size-2.5 shrink-0 rounded-full" style={{ background: colors[i] }} /><span className="flex-1 truncate text-muted-foreground">{d.name}</span><b className="tabular-nums">{d.value}</b></li>)}</ul></div>;
}

export function Dashboard({ data, setActive, onAsset, partial = false }: { data: WorkspaceData; setActive: (s: string) => void; onAsset: (a: Asset) => void; partial?: boolean }) {
  const [assetType, setAssetType] = useState<string[]>([]);
  const [location, setLocation] = useState<string[]>([]);
  const [plant, setPlant] = useState<string[]>([]);
  const [status, setStatus] = useState<string[]>([]);

  const plantNames = useMemo(() => plantNamesByCode(data.assets as never), [data.assets]);
  const plantOf = (a: Asset) => resolvedPlant(a as never, plantNames).label;
  const locationColumn = assetRegisterColumns.find((c) => c.heading === "Location");
  const locationOf = (a: Asset) => { const v = locationColumn ? registerRawValue(a as never, locationColumn) : null; return v == null ? (a.locations?.name ?? "") : String(v); };
  const options = useMemo(() => { const uniq = (f: (a: Asset) => string) => [...new Set(data.assets.map(f).filter(Boolean))].sort((x, y) => x.localeCompare(y, "en", { numeric: true })); return { types: uniq((a) => assetRegisterType(a as never)), plants: uniq(plantOf), locations: uniq(locationOf) }; }, [data.assets, plantNames]);
  const assets = useMemo(() => data.assets.filter((a) => matchesSelected(assetType, assetRegisterType(a as never)) && matchesSelected(plant, plantOf(a)) && matchesSelected(location, locationOf(a)) && matchesSelected(status, assetSapStatus(a))), [assetType, data.assets, location, plant, plantNames, status]);
  const classLabels = useMemo(() => new Map(assetClassFilterOptions(data.assets as never).map((o) => [o.value, o.label])), [data.assets]);
  const hasFilters = assetType.length > 0 || location.length > 0 || plant.length > 0 || status.length > 0;
  const codes = useMemo(() => new Set(assets.map((a) => a.asset_id)), [assets]);
  const requests = useMemo(() => (hasFilters ? data.maintenance.filter((r) => codes.has(r.assets?.asset_id ?? "")) : data.maintenance), [codes, data.maintenance, hasFilters]);

  const total = assets.length;
  const by = (s: string) => assets.filter((a) => a.status === s).length;
  const kpis = { active: by("active"), assigned: by("assigned"), maintenance: by("under_maintenance") + by("under_repair"), missing: by("missing"), disposed: by("disposed"), retired: by("retired") };
  const openRequests = openServiceRequestCount(requests);
  const warranty90 = assets.filter((a) => warrantyWithin(a.warranty_end, 90)).length;
  const purchaseCost = assets.reduce((n, a) => n + Number(a.purchase_value ?? 0), 0);
  const currentValue = assets.reduce((n, a) => n + Number(a.current_value ?? 0), 0);

  const plantRows = plantSummary(assets, requests);

  const insights = useValueInsights(assets);
  const reset = () => { setAssetType([]); setLocation([]); setPlant([]); setStatus([]); };

  const report = (): DashboardReport => {
    const ages = assets.map(assetAgeMonths);
    const avg = ages.length ? Math.round(ages.reduce((s, x) => s + x, 0) / ages.length) : 0;
    const ageData: Array<[string, number]> = [["< 1 year", ages.filter((x) => x < 12).length], ["1–3 years", ages.filter((x) => x >= 12 && x < 36).length], ["3–5 years", ages.filter((x) => x >= 36 && x < 60).length], ["5+ years", ages.filter((x) => x >= 60).length]];
    const active = assets.filter((a) => assetSapStatus(a) === "active").length;
    return {
      organization: data.organization?.name ?? "Organization",
      generatedAt: new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date()),
      filters: [selectedFilterSummary("Asset type", "All asset types", assetType), selectedFilterSummary("Plant", "All plants", plant), selectedFilterSummary("Location", "All locations", location), selectedFilterSummary("Status", "All statuses", status.map(pretty))],
      metrics: [["Total assets", String(total)], ["Total acquisition cost", money.format(purchaseCost)], ["Current value", money.format(currentValue)], ["Average equipment life", formatAge(avg)], ["Active / inactive", `${active} / ${total - active}`]],
      ageProfile: ageData,
      statusProfile: [["Active", active], ["Inactive", total - active]],
      attention: [["Inactive assets", total - active], ["Maintenance due", kpis.maintenance], ["Warranties expiring", warranty90], ["Open service requests", openRequests]],
      assets: assets.map((a) => [a.asset_id, a.name, categoryPath(a.parent_category_name, a.asset_categories?.name), a.locations?.name ?? "—", a.employees?.full_name ?? "—", formatDate(assetStartDate(a)), formatAge(assetAgeMonths(a)), pretty(a.status), money.format(Number(a.purchase_value ?? 0)), money.format(Number(a.current_value ?? 0))]),
      sections: [
        ...insights.sections,
        { title: "Plant summary", headings: ["Plant", "Total", "Active", "Maintenance", "Missing", "Open requests"], rows: plantRows.map((r) => [r.plant, r.total, r.active, r.maintenance, r.missing, r.openRequests]) },
      ],
    };
  };
  const runExport = (format: "csv" | "pdf" | "xlsx") => {
    if (!total) { toast.error("No filtered assets to export"); return; }
    const current = report();
    if (format === "csv") { exportDashboardCsv(current); toast.success("Filtered dashboard CSV exported"); return; }
    (format === "xlsx" ? exportDashboardXlsx(current) : exportDashboardPdf(current)).then(() => toast.success(`Filtered dashboard ${format === "xlsx" ? "Excel" : "PDF"} exported`)).catch(() => toast.error("Could not create the file"));
  };


  return <div className="space-y-5 soft-enter">
    <section className="glass-panel p-4 sm:p-5" aria-label="Dashboard filters">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Filter className="size-4" /></span><div className="min-w-0"><h2 className="truncate font-display text-sm font-bold">Dashboard filters</h2><p className="text-xs text-muted-foreground">{hasFilters ? `${total} of ${data.assets.length} assets match` : `All ${data.assets.length} assets in ${data.organization?.name ?? "this workspace"}`}</p></div></div>
        <div className="flex items-center gap-1">
          {hasFilters && <Button variant="ghost" size="sm" onClick={reset}><RotateCcw className="size-4" />Reset</Button>}
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="glass" size="sm" disabled={!total || partial}><Download className="size-4" />Export</Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuLabel>Filtered dashboard</DropdownMenuLabel><DropdownMenuSeparator /><DropdownMenuItem onClick={() => runExport("xlsx")}><FileSpreadsheet />Excel (.xlsx)</DropdownMenuItem><DropdownMenuItem onClick={() => runExport("csv")}><FileSpreadsheet />CSV</DropdownMenuItem><DropdownMenuItem onClick={() => runExport("pdf")}><Download />PDF</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MultiSelectFilter value={assetType} onChange={setAssetType} options={options.types.map(x => ({ value: x, label: classLabels.get(x) ?? x }))} allLabel="All asset types" ariaLabel="Filter by asset type" className="bg-glass-strong" />
        <MultiSelectFilter value={plant} onChange={setPlant} options={options.plants.map(x => ({ value: x, label: x }))} allLabel="All plants" ariaLabel="Filter by plant" className="bg-glass-strong" />
        <MultiSelectFilter value={location} onChange={setLocation} options={options.locations.map(x => ({ value: x, label: x }))} allLabel="All locations" ariaLabel="Filter by location" className="bg-glass-strong" />
        <MultiSelectFilter value={status} onChange={setStatus} options={[{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} allLabel="All statuses" ariaLabel="Filter by status" className="bg-glass-strong" />
        </div>
    </section>

    <ValueInsights insights={insights} total={total} selected={assetType} onSelect={setAssetType} onAsset={onAsset} />


    <Panel title="Plant summary" subtitle="Asset health per plant">
      {plantRows.length ? <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-sm"><thead className="sticky top-0 z-10 bg-brand-gradient text-[11px] uppercase tracking-wider text-primary-foreground shadow-md"><tr className="text-left [&>th]:px-3 [&>th]:py-3.5 [&>th]:font-bold"><th className="py-2 pr-3">Plant</th><th className="py-2 pr-3 text-right">Total</th><th className="py-2 pr-3 text-right">Active</th><th className="py-2 pr-3 text-right">Maintenance</th><th className="py-2 pr-3 text-right">Missing</th><th className="py-2 text-right">Open requests</th></tr></thead><tbody>{plantRows.map((r) => <tr key={r.plant} className="border-b border-border/60 last:border-0 odd:bg-background even:bg-muted/40 hover:bg-primary/5 [&>td]:px-3"><td className="py-2 pr-3 font-medium">{r.plant}</td><td className="py-2 pr-3 text-right tabular-nums">{r.total}</td><td className="py-2 pr-3 text-right tabular-nums text-success">{r.active}</td><td className="py-2 pr-3 text-right tabular-nums text-warning">{r.maintenance}</td><td className="py-2 pr-3 text-right tabular-nums text-destructive">{r.missing}</td><td className="py-2 text-right tabular-nums">{r.openRequests}</td></tr>)}</tbody></table></div> : <EmptyState icon={SearchX} title="No data yet" />}
    </Panel>

  </div>;
}
