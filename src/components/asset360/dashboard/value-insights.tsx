import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip as ChartTooltip, XAxis, YAxis } from "recharts";
import { Building2, Car, Code2, Cog, Factory, Fuel, Hammer, Laptop, Layers, Printer, Scale, Sofa, Shapes, IndianRupee } from "lucide-react";
import { addedByMonth, addedByYear, classTileSummary, shortInr, topByValue } from "@/lib/report-builders";
import { assetRegisterColumns, registerRawValue } from "@/lib/asset-register-columns";
import { assetRegisterType } from "@/lib/sap-report-fields";
import type { WorkspaceData } from "../workspace";

type Asset = WorkspaceData["assets"][number];
const col = (h: string) => assetRegisterColumns.find((c) => c.heading === h)!;
const txt = (a: Asset, h: string) => { const v = registerRawValue(a as never, col(h)); return v == null ? "" : String(v); };
const bookVal = (a: Asset) => Number(registerRawValue(a as never, col("End book val")) ?? 0) || 0;
const full = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const withName = (code: string, name: string) => (code && name ? `${code} - ${name}` : code || name);

const tileIcons: Record<string, typeof Factory> = { "Plant & Machinery": Factory, Computers: Laptop, "Factory Equimt": Cog, Vehicles: Car, "D G SET": Fuel, "Fur & Fixtures": Sofa, "Weighing Scales": Scale, "Dies&Jigs": Hammer, "Ofc Equip": Printer, Software: Code2, "LAND & BUILDINGS": Building2, Others: Shapes };
const tileTones = ["var(--primary)", "var(--info)", "var(--success)", "var(--warning)", "var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--destructive)"];
const tooltipStyle = { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--popover-foreground)", fontSize: 12 };

export function useValueInsights(assets: Asset[]) {
  return useMemo(() => {
    const rows = assets.map((a) => ({ code: assetRegisterType(a as never), className: txt(a, "Asset Class Name"), value: bookVal(a) }));
    const tiles = classTileSummary(rows);
    const totalValue = rows.reduce((s, r) => s + r.value, 0);
    const profit = topByValue(assets, (a) => withName(txt(a, "Profit Center"), txt(a, "PC Name")), bookVal);
    const cost = topByValue(assets, (a) => withName(txt(a, "Cost Center"), txt(a, "CC Name")), bookVal);
    const equipment = [...assets].sort((a, b) => bookVal(b) - bookVal(a)).slice(0, 20);
    const dated = assets.map((a) => ({ date: txt(a, "Capitalized On") || null, value: bookVal(a) }));
    const years = addedByYear(dated);
    const months = addedByMonth(dated);
    const sections = [
      { title: "Asset class tiles (End book val)", headings: ["Tile", "Assets", "End book val"], rows: [["All assets", assets.length, Math.round(totalValue)], ...tiles.map((t) => [t.name, t.count, Math.round(t.value)])] as Array<Array<string | number>> },
      { title: "Top 20 profit centres", headings: ["Profit centre", "Assets", "End book val"], rows: profit.map((r) => [r.name, r.count, Math.round(r.value)]) },
      { title: "Top 20 equipments", headings: ["Asset", "Description", "Asset class name", "Plant", "End book val"], rows: equipment.map((a) => [txt(a, "Asset") || a.asset_id, txt(a, "Asset Description") || a.name, txt(a, "Asset Class Name"), txt(a, "Plant"), Math.round(bookVal(a))]) },
      { title: "Top 20 cost centres", headings: ["Cost centre", "Assets", "End book val"], rows: cost.map((r) => [r.name, r.count, Math.round(r.value)]) },
      { title: "Year wise adding", headings: ["Year", "Assets", "End book val"], rows: years.map((r) => [r.name, r.count, Math.round(r.value)]) },
      { title: "Month wise adding", headings: ["Month", "Assets", "End book val"], rows: months.map((r) => [r.name, r.count, Math.round(r.value)]) },
    ];
    return { tiles, totalValue, profit, cost, equipment, years, months, sections };
  }, [assets]);
}

type Insights = ReturnType<typeof useValueInsights>;

function Card({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <div className="glass-panel min-w-0 overflow-hidden rounded-2xl"><div className="h-1 bg-linear-to-r from-primary to-accent" /><div className="p-5"><h2 className="font-display text-base font-bold tracking-tight">{title}</h2><p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p><div className="mt-4">{children}</div></div></div>;
}

function ValueBars({ data, fill, horizontal = true }: { data: { name: string; count: number; value: number }[]; fill: string; horizontal?: boolean }) {
  if (!data.length || data.every((d) => !d.value && !d.count)) return <p className="py-10 text-center text-sm text-muted-foreground">No data yet</p>;
  const tip = <ChartTooltip contentStyle={tooltipStyle} formatter={(v: number, _n, p) => [`${full.format(v)} · ${(p.payload as { count: number }).count.toLocaleString("en-IN")} assets`, "End book val"]} />;
  if (!horizontal) return <div className="h-[260px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 20, left: 4, right: 8 }}><CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} /><YAxis tickFormatter={shortInr} width={80} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />{tip}<Bar dataKey="value" fill={fill} radius={[6, 6, 0, 0]}><LabelList dataKey="count" position="top" style={{ fontSize: 10, fill: "var(--foreground)" }} /></Bar></BarChart></ResponsiveContainer></div>;
  return <div style={{ height: Math.max(200, data.length * 28 + 20) }}><ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{ left: 4, right: 70 }}><CartesianGrid horizontal={false} stroke="var(--border)" /><XAxis type="number" tickFormatter={shortInr} tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} /><YAxis type="category" dataKey="name" width={170} tick={{ fontSize: 11, fill: "var(--foreground)" }} />{tip}<Bar dataKey="value" fill={fill} radius={[0, 6, 6, 0]}><LabelList dataKey="value" position="right" formatter={(v: number) => shortInr(v)} style={{ fontSize: 10, fill: "var(--foreground)", fontWeight: 600 }} /></Bar></BarChart></ResponsiveContainer></div>;
}

export function ValueInsights({ insights, total, selected, onSelect, onAsset }: { insights: Insights; total: number; selected: string[]; onSelect: (codes: string[]) => void; onAsset: (a: Asset) => void }) {
  const sameAs = (codes: string[]) => codes.length > 0 && codes.length === selected.length && codes.every((c) => selected.includes(c));
  const tiles = [{ name: "All assets", count: total, value: insights.totalValue, codes: [] as string[] }, ...insights.tiles];
  return <>
    <section aria-label="Asset class tiles" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-7">
      {tiles.map((t, i) => {
        const Icon = i === 0 ? Layers : tileIcons[t.name] ?? Shapes;
        const tone = i === 0 ? "var(--primary)" : tileTones[(i - 1) % tileTones.length];
        const active = i === 0 ? selected.length === 0 : sameAs(t.codes);
        return <button key={t.name} type="button" disabled={i > 0 && !t.codes.length} onClick={() => onSelect(i === 0 || active ? [] : t.codes)} title={full.format(t.value)}
          className={`group relative min-w-0 overflow-hidden rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-default disabled:opacity-60 disabled:hover:translate-y-0 ${active ? "border-primary bg-primary/5 ring-2 ring-primary/30" : "border-border bg-card"}`}>
          <span className="absolute inset-x-0 top-0 h-1" style={{ background: tone }} />
          <div className="flex items-center justify-between gap-2"><p className="min-w-0 truncate text-xs font-semibold uppercase tracking-wide text-foreground/80">{t.name}</p><span className="grid size-8 shrink-0 place-items-center rounded-lg" style={{ background: `color-mix(in oklab, ${tone} 15%, transparent)`, color: tone }}><Icon className="size-4" /></span></div>
          <p className="mt-2 font-display text-2xl font-bold tabular-nums text-foreground">{t.count.toLocaleString("en-IN")}</p>
          <p className="mt-0.5 flex items-center gap-1 text-sm font-semibold tabular-nums text-foreground/80"><IndianRupee className="size-3.5" />{shortInr(t.value).replace("₹", "")}</p>
        </button>;
      })}
    </section>

    <section className="grid gap-5 xl:grid-cols-2">
      <Card title="Top 20 Profit Centres" subtitle="Ranked by End book val"><ValueBars data={insights.profit} fill="var(--primary)" /></Card>
      <Card title="Top 20 Equipments" subtitle="Assets with the highest End book val">
        {insights.equipment.length ? <div className="max-h-[600px] overflow-auto"><table className="w-full text-sm"><thead className="sticky top-0 bg-background text-left text-xs uppercase text-foreground/80"><tr><th className="py-2 pr-2">#</th><th className="py-2 pr-2">Asset</th><th className="py-2 pr-2">Class name</th><th className="py-2 pr-2">Plant</th><th className="py-2 text-right">End book val</th></tr></thead>
          <tbody>{insights.equipment.map((a, i) => <tr key={a.id} onClick={() => onAsset(a)} className="cursor-pointer border-t border-border hover:bg-muted/50"><td className="py-2 pr-2 tabular-nums text-muted-foreground">{i + 1}</td><td className="max-w-[260px] py-2 pr-2"><p className="truncate font-medium">{txt(a, "Asset Description") || a.name}</p><p className="font-mono text-xs text-foreground/70">{txt(a, "Asset") || a.asset_id}</p></td><td className="py-2 pr-2 text-foreground/80">{txt(a, "Asset Class Name") || assetRegisterType(a as never) || "—"}</td><td className="py-2 pr-2">{txt(a, "Plant") || "—"}</td><td className="py-2 text-right font-semibold tabular-nums">{full.format(bookVal(a))}</td></tr>)}</tbody></table></div>
          : <p className="py-10 text-center text-sm text-muted-foreground">No data yet</p>}
      </Card>
      <Card title="Top 20 Cost Centres" subtitle="Ranked by End book val"><ValueBars data={insights.cost} fill="var(--info)" /></Card>
      <Card title="Year wise adding" subtitle="End book val by Capitalized On year · labels show asset count"><ValueBars data={insights.years} fill="var(--success)" horizontal={false} /></Card>
      <Card title="Month wise adding" subtitle="Last 12 months by Capitalized On · labels show asset count"><ValueBars data={insights.months} fill="var(--warning)" horizontal={false} /></Card>
    </section>
  </>;
}
