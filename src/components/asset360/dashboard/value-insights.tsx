import { additionColors } from './chart-palette';
import { DecadeAdditionsChart } from "./decade-additions-chart";
import { decadeAdditions } from "@/lib/decade-additions";
import { summaryMonths, type AssetSummary } from "@/lib/asset-read";
import { useId, useMemo, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip as ChartTooltip, XAxis, YAxis } from "recharts";
import { Building2, Car, Code2, Cog, Factory, Fuel, Hammer, Laptop, Layers, Printer, Scale, Sofa, Shapes, IndianRupee } from "lucide-react";
import { addedByMonth, addedByYear, assetClassTiles, classTileSummary, shortInr, tileForName, topByValue } from "@/lib/report-builders";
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
const tileTones = ["#2563EB", "#0EA5E9", "#10B981", "#F59E0B", "#8B5CF6", "#EC4899", "#14B8A6", "#F97316", "#6366F1", "#06B6D4", "#A855F7"];
/** Fixed colour per asset class tile, shared by the tiles and the asset table rows. */
export function classTone(tileName: string) { const i = (assetClassTiles as readonly string[]).indexOf(tileName); return i < 0 ? "#94A3B8" : tileTones[i % tileTones.length]!; }
export const assetClassTone = (className: string) => classTone(className ? tileForName(className) : "Others");

export function buildValueInsights(assets: Asset[]) {
    const rows = assets.map((a) => ({ code: assetRegisterType(a as never), className: txt(a, "Asset Class Name"), value: bookVal(a) }));
    const tiles = classTileSummary(rows);
    const totalValue = rows.reduce((s, r) => s + r.value, 0);
    const profit = topByValue(assets, (a) => withName(txt(a, "Profit Center"), txt(a, "PC Name")), bookVal);
    const cost = topByValue(assets, (a) => withName(txt(a, "Cost Center"), txt(a, "CC Name")), bookVal);
    const equipment = [...assets].sort((a, b) => bookVal(b) - bookVal(a)).slice(0, 20);
    const dated = assets.map((a) => ({ date: txt(a, "Capitalized On") || null, value: bookVal(a) }));
    const years = addedByYear(dated);
    const months = addedByMonth(dated);
    const equipmentBars = equipment.map((a) => ({ name: txt(a, "Asset Description") || a.name, count: 1, value: bookVal(a), details: [["Asset class name", txt(a, "Asset Class Name")], ["Plant", withName(txt(a, "Plant"), txt(a, "Plant Name"))], ["Location", txt(a, "Location")], ["Profit centre", withName(txt(a, "Profit Center"), txt(a, "PC Name"))], ["Cost centre", withName(txt(a, "Cost Center"), txt(a, "CC Name"))], ["Capitalized On", txt(a, "Capitalized On")]] as Array<[string, string]> }));
    const sections = [
      { title: "Asset class tiles (End book val)", headings: ["Tile", "Assets", "End book val"], rows: [["All assets", assets.length, Math.round(totalValue)], ...tiles.map((t) => [t.name, t.count, Math.round(t.value)])] as Array<Array<string | number>> },
      { title: "Top 20 profit centres", headings: ["Profit centre", "Assets", "End book val"], rows: profit.map((r) => [r.name, r.count, Math.round(r.value)]) },
      { title: "Top 20 assets", headings: ["Description", "Asset class name", "Plant", "End book val"], rows: equipment.map((a) => [txt(a, "Asset Description") || a.name, txt(a, "Asset Class Name"), txt(a, "Plant"), Math.round(bookVal(a))]) },
      { title: "Top 20 cost centres", headings: ["Cost centre", "Assets", "End book val"], rows: cost.map((r) => [r.name, r.count, Math.round(r.value)]) },
      { title: "Year wise adding", headings: ["Year", "Assets", "End book val"], rows: decadeAdditions(years).map((r) => [r.name, r.count, Math.round(r.value)]) },
      { title: `Month wise adding ${new Date().getFullYear()}`, headings: ["Month", "Assets", "End book val"], rows: months.map((r) => [r.name, r.count, Math.round(r.value)]) },
    ];
    return { tiles, totalValue, profit, cost, equipmentBars, years, dated, sections };
}
export function useValueInsights(assets: Asset[]) { return useMemo(() => buildValueInsights(assets), [assets]); }

type Insights = Omit<ReturnType<typeof buildValueInsights>, "dated"> & { dated?: Array<{date:string|null;value:number}>; monthly?: AssetSummary["months"] };


export function summaryValueInsights(s: AssetSummary): Insights {
 const months=summaryMonths(s,new Date().getFullYear());
 const sections=[
 {title:"Asset class tiles (End book val)",headings:["Tile","Assets","End book val"],rows:[["All assets",s.total,Math.round(s.totalValue)],...s.tiles.map(t=>[t.name,t.count,Math.round(t.value)])]},
 {title:"Top 20 profit centres",headings:["Profit centre","Assets","End book val"],rows:s.profit.map(r=>[r.name,r.count,Math.round(r.value)])},
 {title:"Top 20 assets",headings:["Description","Asset class name","Plant","End book val"],rows:s.equipmentBars.map(r=>[r.name,r.details?.find(d=>d[0]==="Asset class name")?.[1]??"",r.details?.find(d=>d[0]==="Plant")?.[1]??"",Math.round(r.value)])},
 {title:"Top 20 cost centres",headings:["Cost centre","Assets","End book val"],rows:s.cost.map(r=>[r.name,r.count,Math.round(r.value)])},
 {title:"Year wise adding",headings:["Year","Assets","End book val"],rows:decadeAdditions(s.years).map(r=>[r.name,r.count,Math.round(r.value)])},
 {title:`Month wise adding ${new Date().getFullYear()}`,headings:["Month","Assets","End book val"],rows:months.map(r=>[r.name,r.count,Math.round(r.value)])}
 ];
 return {tiles:s.tiles,totalValue:s.totalValue,profit:s.profit,cost:s.cost,equipmentBars:s.equipmentBars.map(r=>({...r,details:r.details??[]})),years:s.years,monthly:s.months,sections};
}

const cardWashes: Record<string, string> = {
  sky: "linear-gradient(135deg, color-mix(in oklab, #38BDF8 22%, var(--card)) 0%, color-mix(in oklab, #5EEAD4 18%, var(--card)) 100%)",
  peach: "linear-gradient(135deg, color-mix(in oklab, #FDBA74 26%, var(--card)) 0%, color-mix(in oklab, #C4B5FD 20%, var(--card)) 100%)",
  rose: "linear-gradient(135deg, color-mix(in oklab, #F9A8D4 26%, var(--card)) 0%, color-mix(in oklab, #FBCFE8 14%, var(--card)) 100%)",
  violet: "linear-gradient(135deg, color-mix(in oklab, #93C5FD 26%, var(--card)) 0%, color-mix(in oklab, #C4B5FD 26%, var(--card)) 100%)",
  mint: "linear-gradient(135deg, color-mix(in oklab, #99F6E4 24%, var(--card)) 0%, color-mix(in oklab, #BAE6FD 22%, var(--card)) 100%)",
};
const cardEdges: Record<string, string> = { sky: "#7DD3FC", peach: "#FDBA74", rose: "#F9A8D4", violet: "#A5B4FC", mint: "#5EEAD4" };

export function Card({ title, subtitle, children, action, tone = "sky" }: { title: string; subtitle: string; children: React.ReactNode; action?: React.ReactNode; tone?: keyof typeof cardWashes }) {
  return <div data-pdf-card className="insight-card relative h-full min-w-0 rounded-xl border shadow-sm transition hover:z-20 hover:shadow-lg" style={{ background: cardWashes[tone], borderColor: cardEdges[tone] }}><div className="p-3"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h2 className="inline-block border-b-2 pb-1 font-display text-sm font-bold tracking-tight" style={{ borderColor: cardEdges[tone] }}>{title}</h2><p className="mt-1 text-[11px] text-muted-foreground">{subtitle}</p></div><span data-pdf-exclude>{action}</span></div><div className="mt-2">{children}</div></div></div>;
}

type BarRow = { name: string; count: number; value: number; details?: Array<[string, string]> };
const gradients: Record<string, [string, string]> = { profit: ["#2563EB", "#7C3AED"], equip: ["#06B6D4", "#2563EB"], cost: ["#7C3AED", "#C026D3"] };
const monthSpectrum = additionColors;

const pillColors = ["#2563EB", "#14A38B", "#3E9A5C", "#E8962E", "#9B51C9", "#DC4B5C", "#3B8CF0", "#17AFC2", "#C9962F", "#6366F1"];

function BarTip({ active, payload }: { active?: boolean; payload?: Array<{ payload: BarRow }> }) {
  const row = payload?.[0]?.payload;
  if (!active || !row) return null;
  return <div className="w-[260px] max-w-[80vw] rounded-xl border border-border bg-popover p-3 text-xs text-popover-foreground shadow-lg">
    <p className="mb-1.5 break-words font-semibold text-foreground">{row.name}</p>
    {(row.details ?? [["Assets", row.count.toLocaleString("en-IN")]]).map(([k, v]) => <p key={k} className="flex justify-between gap-3"><span className="shrink-0 text-muted-foreground">{k}</span><span className="min-w-0 break-words text-right font-medium">{v || "—"}</span></p>)}
    <p className="mt-1.5 flex justify-between gap-4 border-t border-border pt-1.5"><span className="text-muted-foreground">End book val</span><span className="font-bold">{full.format(row.value)}</span></p>
  </div>;
}

function ValueBars({ data, gradient, spectrum, highlight }: { data: BarRow[]; gradient?: keyof typeof gradients; spectrum?: string[]; highlight?: number | undefined }) {
  const chartId = `month-${useId().replace(/:/g, "")}`;
  if (!data.length || (!spectrum && data.every((d) => !d.value && !d.count))) return <p className="py-10 text-center text-sm text-muted-foreground">No data yet</p>;
  if (spectrum) return <div className="h-[180px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 20, left: 4, right: 8 }}><defs>{spectrum.map((color, i) => <linearGradient key={color} id={`${chartId}-${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={`color-mix(in oklab, ${color} 70%, var(--background))`} /><stop offset="45%" stopColor={color} /><stop offset="100%" stopColor={`color-mix(in oklab, ${color} 85%, var(--foreground))`} /></linearGradient>)}</defs><CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="name" interval={0} angle={-45} textAnchor="end" height={40} tick={{ fontSize: 10, fill: "var(--foreground)" }} /><YAxis tickFormatter={shortInr} width={48} tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} /><ChartTooltip allowEscapeViewBox={{ x: false, y: true }} wrapperStyle={{ zIndex: 50 }} content={<BarTip />} cursor={{ fill: "var(--muted)", opacity: 0.4 }} />
    <Bar isAnimationActive={false} dataKey="value" radius={[4, 4, 1, 1]} maxBarSize={20}>{data.map((d, i) => <Cell key={d.name} fill={`url(#${chartId}-${i % spectrum.length})`} fillOpacity={1} stroke={i === highlight ? "var(--foreground)" : "none"} strokeWidth={i === highlight ? 2 : 0} />)}<LabelList dataKey="count" position="top" style={{ fontSize: 10, fill: "var(--foreground)", fontWeight: 600 }} /></Bar></BarChart></ResponsiveContainer></div>;
  const max = Math.max(...data.map((d) => d.value), 1);
  return <ul className="space-y-1.5">{data.map((d, i) => <li key={`${d.name}-${i}`} className="group/bar relative">
    <div className="mb-1 flex items-baseline justify-between gap-3 text-xs"><span className="min-w-0 truncate font-semibold text-foreground" title={d.name}>{d.name}</span><span className="shrink-0 font-bold tabular-nums text-foreground">{shortInr(d.value)}</span></div>
    <div className="h-3 overflow-hidden rounded-full border border-white/70 shadow-[inset_0_1px_3px_rgba(0,0,0,0.08)]" style={{ background: "color-mix(in oklab, white 75%, transparent)" }}><div className="h-full rounded-full transition-all" style={{ width: `${Math.max(4, (d.value / max) * 100)}%`, background: `linear-gradient(180deg, color-mix(in oklab, ${pillColors[i % pillColors.length]} 55%, white) 0%, ${pillColors[i % pillColors.length]} 70%)`, boxShadow: `0 2px 6px -1px color-mix(in oklab, ${pillColors[i % pillColors.length]} 55%, transparent), inset 0 1px 0 rgba(255,255,255,0.5)` }} /></div>
    <div className="pointer-events-none absolute left-0 top-full z-50 mt-1 hidden group-hover/bar:block"><BarTip active payload={[{ payload: d }]} /></div>
  </li>)}</ul>;
}

export function ValueInsights({ insights, total, selected, onSelect, onAsset, detailTile }: { insights: Insights; total: number; selected: string[]; onSelect: (codes: string[], name:string) => void; detailTile?:string; onAsset: (a: Asset) => void }) {
  const sameAs = (codes: string[]) => codes.length > 0 && codes.length === selected.length && codes.every((c) => selected.includes(c));
  const now = new Date();
  const yearOptions = [...new Set([now.getFullYear(), ...insights.years.map((y) => Number(y.name))])].sort((a, b) => b - a);
  const tiles = detailTile ? [{name:detailTile,count:total,value:insights.totalValue,codes:selected}] : [{ name: "All assets", count: total, value: insights.totalValue, codes: [] as string[] }, ...insights.tiles];
  return <>
    <section data-pdf-card aria-label="Asset class tiles" className="dashboard-tiles grid gap-2" data-single={tiles.length === 1}>
      {tiles.map((t, i) => {
        const Icon = i === 0 ? Layers : tileIcons[t.name] ?? Shapes;
        const tone = i === 0 ? "var(--primary)" : classTone(t.name);
        const active = i === 0 ? selected.length === 0 : sameAs(t.codes);
        return <button key={t.name} type="button" disabled={i > 0 && !t.codes.length} onClick={() => onSelect(i === 0 ? [] : t.codes,t.name)} title={full.format(t.value)}
          className={`group relative min-w-0 overflow-hidden dashboard-tile rounded-xl border p-2 text-left transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-default disabled:opacity-60 disabled:hover:translate-y-0 ${active ? "ring-2 ring-primary/40 shadow-lg" : "shadow-sm"}`} style={{ background: `linear-gradient(135deg, color-mix(in oklab, ${tone} 20%, var(--card)) 0%, color-mix(in oklab, ${tone} 6%, var(--card)) 100%)`, borderColor: active ? "var(--primary)" : `color-mix(in oklab, ${tone} 40%, transparent)` }}>
          <span className="absolute inset-x-0 top-0 h-1" style={{ background: tone }} />
          <div className="dashboard-tile-top"><span className="grid size-5 shrink-0 place-items-center rounded-md" style={{ background: `color-mix(in oklab, ${tone} 22%, var(--card))`, color: tone }}><Icon className="size-3.5" /></span><p className="dashboard-tile-label">{t.name}</p><p className="dashboard-tile-count">{t.count.toLocaleString("en-IN")}</p></div>
          <p className="dashboard-tile-amount" title={full.format(t.value)}><IndianRupee className="size-3 shrink-0" />{shortInr(t.value).replace("₹", "")}</p>
        </button>;
      })}
    </section>

    <section data-pdf-card className="grid gap-3 md:grid-cols-3">
      <Card tone="sky" title="Top 20 Profit Centres" subtitle="Ranked by End book val"><ValueBars data={insights.profit} gradient="profit" /></Card>
      <Card tone="peach" title="Top 20 Assets" subtitle="Assets with the highest End book val">
        <ValueBars data={insights.equipmentBars} gradient="equip" />
      </Card>
      <Card tone="rose" title="Top 20 Cost Centres" subtitle="Ranked by End book val"><ValueBars data={insights.cost} gradient="cost" /></Card>
    </section>
    <section className="dashboard-additions grid gap-3 md:grid-cols-2" aria-label="Year and month additions">
      <Card tone="violet" title="Year wise adding" subtitle="End book val by Capitalized On · up to 1999, decades to 2019, then five-year groups · tooltip shows each year"><DecadeAdditionsChart years={insights.years} /></Card>
      <MonthlyAdditionsCard months={insights.monthly ?? yearOptions.flatMap(y => addedByMonth(insights.dated ?? [], y).map((m, i) => ({key: `${y}-${String(i+1).padStart(2,"0")}`,count:m.count,value:m.value})))} years={yearOptions} title="Month wise adding" noun="Assets" />
    </section>
  </>;
}

/** Shared monthly summary presentation for both dashboards; never uses the visible table page. */
export function MonthlyAdditionsCard({months,years,title="Month-wise additions",noun="CWIP records"}:{months:AssetSummary["months"];years:number[];title?:string;noun?:string}) {
 const now=new Date();const [year,setYear]=useState(now.getFullYear());
 const options=[...new Set([now.getFullYear(),...years])].filter(Number.isFinite).sort((a,b)=>b-a);
 const rows=summaryMonths({months},year).map(row=>({...row,details:[[noun,row.count.toLocaleString("en-IN")]] as Array<[string,string]>}));
 return <Card tone="mint" title={title} subtitle={`Jan–Dec ${year} by Capitalized On · labels show record count`} action={<Select value={String(year)} onValueChange={v=>setYear(Number(v))}><SelectTrigger className="h-7 w-[90px] text-xs" aria-label="Month wise year"><SelectValue/></SelectTrigger><SelectContent>{options.map(y=><SelectItem key={y} value={String(y)}>{y}</SelectItem>)}</SelectContent></Select>}><ValueBars data={rows} spectrum={monthSpectrum} highlight={year===now.getFullYear()?now.getMonth():undefined}/></Card>;
}
