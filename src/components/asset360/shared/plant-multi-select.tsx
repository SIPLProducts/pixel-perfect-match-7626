import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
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
  allSelectedLabel,
  pluralNoun,
  label: fieldLabel,
  ariaLabel,
  emptyLabel = "No options available",
  searchable = true,
  disabled,
  className,
}: {
  options: MultiSelectOption[];
  value: string[];
  onChange: (v: string[]) => void;
  allLabel: string;
  allSelectedLabel?: string;
  pluralNoun?: string;
  label?: string;
  ariaLabel?: string;
  emptyLabel?: string;
  searchable?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  const [query, setQuery] = useState("");
  const showSearch = searchable;
  const visible = query.trim()
    ? options.filter(o => o.label.toLowerCase().includes(query.trim().toLowerCase()))
    : options;
  const single = value.length === 1 ? options.find(o => o.value === value[0])?.label ?? value[0] : "";
  const isFiltered = value.length > 0 && value.length < options.length;
  const buttonLabel = value.length === 0
    ? allLabel
    : options.length > 0 && value.length === options.length
      ? allSelectedLabel ?? allLabel
    : value.length === 1
      ? single
      : `${value.length} selected`;
  const toggle = (v: string) => onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v]);
  const selectVisible = () => onChange(Array.from(new Set([...value, ...visible.map(o => o.value)])));
  const deselectVisible = () => {
    const visibleSet = new Set(visible.map(o => o.value));
    onChange(value.filter(v => !visibleSet.has(v)));
  };
  const trigger = <Popover>
    <PopoverTrigger asChild>
      <Button
        type="button"
        variant="outline"
        disabled={disabled}
        aria-label={ariaLabel ?? fieldLabel ?? allLabel}
        className={`w-full justify-between font-normal ${isFiltered ? "border-primary bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary" : ""} ${className ?? ""}`}
      >
        <span className="truncate">{buttonLabel}</span>
        <ChevronDown className={`size-4 shrink-0 ${isFiltered ? "text-primary" : "opacity-50"}`} />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start" className="min-w-64 w-[var(--radix-popover-trigger-width)] p-0">
      {showSearch && (
        <div className="border-b border-border p-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
            <Input className="h-9 pl-8 text-sm" placeholder="Search values" value={query} onChange={e => setQuery(e.target.value)} />
          </div>
        </div>
      )}
      <div className="grid grid-cols-2 border-b border-border">
        <button type="button" onClick={selectVisible} className="px-3 py-2 text-center text-xs font-semibold text-foreground transition-colors hover:bg-accent">Select All</button>
        <button type="button" onClick={deselectVisible} className="border-l border-border px-3 py-2 text-center text-xs font-semibold text-foreground transition-colors hover:bg-accent">Deselect All</button>
      </div>
      <div className="max-h-64 overflow-y-auto p-1.5">
        {visible.length === 0 && <p className="p-2 text-xs text-muted-foreground">{emptyLabel}</p>}
        {visible.map(o => (
          <label key={o.value} className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm hover:bg-accent">
            <Checkbox className="rounded-[3px]" checked={value.includes(o.value)} onCheckedChange={() => toggle(o.value)} />
            <span className="truncate" title={o.label}>{o.label}</span>
          </label>
        ))}
      </div>
    </PopoverContent>
  </Popover>;
  if (!fieldLabel) return trigger;
  return <div className="flex flex-col gap-1"><span className="text-xs font-medium text-muted-foreground">{fieldLabel}</span>{trigger}</div>;
}

/** Checkbox plant picker. An empty selection means "All plants". */
export function PlantMultiSelect({ plants, plantNames, value, onChange, label, disabled, className, prefix = "" }: { plants: string[]; plantNames?: Record<string, string>; value: string[]; onChange: (v: string[]) => void; label?: string; disabled?: boolean; className?: string; prefix?: string }) {
  const options = plants.map(p => {
    const name = plantNames?.[p]?.trim();
    return { value: p, label: name ? `${p} — ${name}` : `${prefix}${p}` };
  });
  return <MultiSelectFilter options={options} value={value} onChange={onChange} allLabel="All plants" ariaLabel="Filter by plant" emptyLabel="No plants available" {...(label !== undefined ? { label } : {})} {...(disabled !== undefined ? { disabled } : {})} {...(className !== undefined ? { className } : {})} />;
}
