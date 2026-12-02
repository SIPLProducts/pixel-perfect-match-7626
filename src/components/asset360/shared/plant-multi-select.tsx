import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export interface MultiSelectOption {
  value: string;
  label: string;
}

/** Checkbox multi-select filter. An empty selection means all items. */
export function MultiSelectFilter({
  options,
  value,
  onChange,
  allLabel,
  pluralNoun,
  ariaLabel,
  emptyLabel = "No options available",
  searchable,
  disabled,
  className,
}: {
  options: MultiSelectOption[];
  value: string[];
  onChange: (v: string[]) => void;
  allLabel: string;
  pluralNoun: string;
  ariaLabel?: string;
  emptyLabel?: string;
  searchable?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  const [query, setQuery] = useState("");
  const showSearch = searchable ?? options.length > 8;
  const visible = query.trim()
    ? options.filter(o => o.label.toLowerCase().includes(query.trim().toLowerCase()))
    : options;
  const single = value.length === 1 ? options.find(o => o.value === value[0])?.label ?? value[0] : "";
  const label = value.length === 0 || (options.length > 0 && value.length === options.length)
    ? allLabel
    : value.length === 1
      ? single
      : `${value.length} ${pluralNoun}`;
  const toggle = (v: string) => onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v]);
  return <Popover>
    <PopoverTrigger asChild><Button type="button" variant="outline" disabled={disabled} aria-label={ariaLabel ?? allLabel} className={`w-full justify-between font-normal ${className ?? ""}`}><span className="truncate">{label}</span><ChevronDown className="size-4 shrink-0 opacity-50" /></Button></PopoverTrigger>
    <PopoverContent align="start" className="w-64 p-2">
      <div className="mb-2 flex justify-between gap-2"><Button type="button" size="sm" variant="ghost" onClick={() => onChange(options.map(o => o.value))}>Select all</Button><Button type="button" size="sm" variant="ghost" onClick={() => onChange([])}>Clear</Button></div>
      {showSearch && <Input className="mb-2 h-8 text-xs" placeholder="Search…" value={query} onChange={e => setQuery(e.target.value)} />}
      <div className="max-h-64 overflow-y-auto">{visible.length === 0 && <p className="p-2 text-xs text-muted-foreground">{emptyLabel}</p>}{visible.map(o => <label key={o.value} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent"><Checkbox checked={value.includes(o.value)} onCheckedChange={() => toggle(o.value)} /><span className="truncate">{o.label}</span></label>)}</div>
    </PopoverContent>
  </Popover>;
}

/** Checkbox plant picker. An empty selection means "All plants". */
export function PlantMultiSelect({ plants, value, onChange, disabled, className, prefix = "" }: { plants: string[]; value: string[]; onChange: (v: string[]) => void; disabled?: boolean; className?: string; prefix?: string }) {
  return <MultiSelectFilter options={plants.map(p => ({ value: p, label: `${prefix}${p}` }))} value={value} onChange={onChange} allLabel="All plants" pluralNoun="plants selected" ariaLabel="Filter by plant" emptyLabel="No plants available" {...(disabled !== undefined ? { disabled } : {})} {...(className !== undefined ? { className } : {})} />;
}
