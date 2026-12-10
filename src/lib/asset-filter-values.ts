import { assetRegisterColumns, registerDisplayValue, registerFilterOptions } from './asset-register-columns';

/** Preserve the code as the filter identity; the description is only its label. */
export function assetClassFilterOptions(assets: ({ sap_fields?: unknown } & Record<string, unknown>)[]) {
  const codeColumn = assetRegisterColumns.find(c => c.heading === 'Asset Class');
  const nameColumn = assetRegisterColumns.find(c => c.heading === 'Asset Class Name');
  if (!codeColumn) return [];
  const names = new Map<string, string>();
  for (const asset of assets) {
    const code = registerDisplayValue(asset, codeColumn);
    const name = nameColumn ? registerDisplayValue(asset, nameColumn) : '—';
    if (code !== '—' && name !== '—' && !names.has(code)) names.set(code, name);
  }
  return registerFilterOptions(assets, codeColumn).map(value => ({ value, label: names.has(value) ? `${value} - ${names.get(value)}` : value }));
}

export function matchesSelected(values: readonly string[], value: string) {
  return values.length === 0 || values.includes(value);
}

export function selectedFilterSummary(label: string, allLabel: string, values: readonly string[]) {
  return values.length ? `${label}: ${values.join(', ')}` : allLabel;
}
