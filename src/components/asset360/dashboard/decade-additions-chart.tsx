import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useHydrated } from '@tanstack/react-router';
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { decadeAdditions, type DecadeAddition, type YearAddition } from '@/lib/decade-additions';
import { shortInr } from '@/lib/report-builders';
const spectrum = ['#2563EB', '#06B6D4', '#6366F1', '#7C3AED', '#A855F7'];
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
function DecadeTip({ row, noun }: { row: DecadeAddition; noun: string }) {
  const hydrated = useHydrated();
  if (!hydrated) return null;
  return createPortal(<div role="tooltip" aria-label={`${row.name} yearly breakdown`} className="fixed right-4 top-4 z-[100] w-[340px] max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover p-4 text-xs text-popover-foreground shadow-xl" style={{ maxHeight: 'calc(100vh - 2rem)', overflowY: 'auto' }}>
    <p className="mb-2 font-bold">{row.name}</p>
    <div className="mb-3 flex justify-between gap-3"><span>{noun}</span><strong>{row.count.toLocaleString('en-IN')}</strong></div>
    <table className="w-full tabular-nums"><thead><tr className="text-muted-foreground"><th className="pb-2 text-left">Year</th><th className="pb-2 text-right">Count</th><th className="pb-2 text-right">End book val</th></tr></thead><tbody>{row.years.map(year => <tr key={year.name}><td className="py-1">{year.name}</td><td className="text-right">{year.count.toLocaleString('en-IN')}</td><td className="text-right">{currency.format(year.value)}</td></tr>)}</tbody></table>
    <p className="mt-3 flex justify-between gap-3 border-t border-border pt-2"><span>Total End book val</span><strong>{currency.format(row.value)}</strong></p>
  </div>, document.body);
}
export function DecadeAdditionsChart({ years, noun = 'Assets' }: { years: readonly YearAddition[]; noun?: string }) {
  const data = useMemo(() => decadeAdditions(years), [years]);
  const [focused, setFocused] = useState<string | null>(null);
  const focusedRow = data.find(row => row.name === focused);
  if (!data.length) return <p className="py-10 text-center text-sm text-muted-foreground">No dated records in this selection.</p>;
  return <div role="region" aria-label="Decade additions chart">
    <div className="h-[320px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 24, left: 4, right: 12 }} accessibilityLayer>
      <CartesianGrid vertical={false} stroke="var(--border)"/><XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--foreground)' }}/><YAxis width={80} tickFormatter={shortInr} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}/>
      <Tooltip allowEscapeViewBox={{ x: true, y: true }} wrapperStyle={{ zIndex: 100, pointerEvents: 'none' }} content={({ active, payload }) => active && payload?.[0]?.payload && !focusedRow ? <DecadeTip row={payload[0].payload as DecadeAddition} noun={noun}/> : null}/>
      <Bar dataKey="value" radius={[10, 10, 3, 3]} maxBarSize={64}>{data.map((row, i) => <Cell key={row.name} fill={spectrum[i % spectrum.length]}/>) }<LabelList dataKey="count" position="top" style={{ fontSize: 11, fill: 'var(--foreground)', fontWeight: 600 }}/></Bar>
    </BarChart></ResponsiveContainer></div>
    <div className="mt-2 flex flex-wrap justify-center gap-2">{data.map((row, i) => <button type="button" key={row.name} aria-label={`${row.name} yearly breakdown`} className="rounded-lg border border-border bg-background/50 px-3 py-1.5 text-xs tabular-nums focus-visible:outline-2 focus-visible:outline-ring" onMouseEnter={() => setFocused(row.name)} onMouseLeave={() => setFocused(null)} onFocus={() => setFocused(row.name)} onBlur={() => setFocused(null)} onClick={() => setFocused(focused === row.name ? null : row.name)}><span className="mr-2 inline-block size-2 rounded-full" style={{ background: spectrum[i % spectrum.length] }}/>{row.name} · {row.count.toLocaleString('en-IN')} {noun.toLowerCase()}</button>)}</div>
    {focusedRow && <DecadeTip row={focusedRow} noun={noun}/>}
  </div>;
}
