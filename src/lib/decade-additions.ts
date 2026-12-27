export type YearAddition = { name: string; count: number; value: number };
export type DecadeAddition = YearAddition & { years: YearAddition[] };

/** Aggregate already-scoped yearly summaries; never reads the asset register. */
export function decadeAdditions(rows: readonly YearAddition[]): DecadeAddition[] {
  const decades = new Map<number, DecadeAddition>();
  for (const row of rows) {
    if (!/^\d{4}$/.test(row.name) || !Number.isFinite(row.count) || !Number.isFinite(row.value)) continue;
    const year = Number(row.name);
    if (year < 1) continue;
    const start = Math.floor(year / 10) * 10;
    let decade = decades.get(start);
    if (!decade) {
      decade = { name: `${start}–${start + 9}`, count: 0, value: 0,
        years: Array.from({ length: 10 }, (_, i) => ({ name: String(start + i), count: 0, value: 0 })) };
      decades.set(start, decade);
    }
    const entry = decade.years[year - start];
    if (!entry) continue;
    entry.count += row.count;
    entry.value += row.value;
    decade.count += row.count;
    decade.value += row.value;
  }
  return [...decades.entries()].sort(([a], [b]) => a - b).map(([, row]) => row);
}
