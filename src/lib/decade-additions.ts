export type YearAddition = { name: string; count: number; value: number };
export type DecadeAddition = YearAddition & { years: YearAddition[] };

type Group = { name: string; start: number | null; end: number | null; years: Map<number, YearAddition> };

function groupFor(year: number): Pick<Group, 'name' | 'start' | 'end'> {
  if (year < 2000) return { name: 'Up to 1999', start: null, end: 1999 };
  if (year < 2020) {
    const start = Math.floor(year / 10) * 10;
    return { name: `${start}–${start + 9}`, start, end: start + 9 };
  }
  const start = 2020 + Math.floor((year - 2020) / 5) * 5;
  return { name: `${start}–${start + 4}`, start, end: start + 4 };
}

/** Aggregate already-scoped yearly summaries; never reads the asset register. */
export function decadeAdditions(rows: readonly YearAddition[]): DecadeAddition[] {
  const groups = new Map<string, Group>();
  for (const row of rows) {
    if (!/^\d{4}$/.test(row.name) || !Number.isFinite(row.count) || !Number.isFinite(row.value)) continue;
    const year = Number(row.name);
    if (year < 1) continue;
    const spec = groupFor(year);
    let group = groups.get(spec.name);
    if (!group) {
      group = { ...spec, years: new Map<number, YearAddition>() };
      groups.set(spec.name, group);
    }
    const current = group.years.get(year) ?? { name: String(year), count: 0, value: 0 };
    current.count += row.count;
    current.value += row.value;
    group.years.set(year, current);
  }
  return [...groups.values()]
    .sort((a, b) => (a.start ?? -1) - (b.start ?? -1))
    .map(group => {
      const years = group.start === null
        ? [...group.years.values()].sort((a, b) => Number(a.name) - Number(b.name))
        : Array.from({ length: (group.end ?? group.start) - group.start + 1 }, (_, i) => {
            const year = group.start! + i;
            return group.years.get(year) ?? { name: String(year), count: 0, value: 0 };
          });
      return {
        name: group.name,
        count: years.reduce((sum, year) => sum + year.count, 0),
        value: years.reduce((sum, year) => sum + year.value, 0),
        years,
      };
    });
}
