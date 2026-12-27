import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CalendarClock, LoaderCircle, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MultiSelectFilter } from "../shared/plant-multi-select";
import { getSapSchedule, saveSapSchedule } from "@/lib/sap-api.functions";

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const times = Array.from({ length: 96 }, (_, i) => `${String(Math.floor(i / 4)).padStart(2, "0")}:${String((i % 4) * 15).padStart(2, "0")}`);
const label12 = (t: string) => { const [h = 0, m = 0] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
const fmt = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });

/** Weekly automatic sync for the Asset QR Report API (India time). */
export function SapScheduleTab({ editable }: { editable: boolean }) {
  const load = useServerFn(getSapSchedule); const saveFn = useServerFn(saveSapSchedule); const qc = useQueryClient();
  const query = useQuery({ queryKey: ["sap-schedule"], queryFn: () => load() });
  const [enabled, setEnabled] = useState(true); const [days, setDays] = useState<string[]>(["0"]); const [time, setTime] = useState("22:00");
  useEffect(() => { if (query.data) { setEnabled(query.data.enabled); setDays(query.data.days.map(String)); setTime(query.data.time_of_day); } }, [query.data]);
  const save = useMutation({
    mutationFn: () => saveFn({ data: { enabled, days: days.map(Number), time_of_day: time } }),
    onSuccess: () => { toast.success("Schedule saved"); void qc.invalidateQueries({ queryKey: ["sap-schedule"] }); void qc.invalidateQueries({ queryKey: ["sap-sync-status"] }); },
    onError: (e) => toast.error(e.message),
  });
  if (query.isLoading) return <div aria-busy="true" className="space-y-4"><div className="h-10 w-64 animate-pulse rounded bg-muted/40"/><div className="h-48 animate-pulse rounded bg-muted/30"/></div>;
  return <div className="glass-panel mt-4 space-y-5 rounded-2xl p-6">
    <div className="flex items-center gap-3"><CalendarClock className="size-5 text-primary" /><div><h3 className="font-display font-bold">Automatic sync</h3><p className="text-sm text-muted-foreground">At the chosen days and time (India time) all plants are fetched; new assets are added and existing ones updated.</p></div></div>
    <div className="flex items-center gap-2"><Switch id="sched-on" disabled={!editable} checked={enabled} onCheckedChange={setEnabled} /><Label htmlFor="sched-on">{enabled ? "On" : "Off"}</Label></div>
    <div className="grid gap-4 sm:grid-cols-2 lg:max-w-2xl">
      <div className="space-y-1.5"><Label>Days</Label><MultiSelectFilter ariaLabel="Days" allLabel="Choose days" pluralNoun="days" searchable={false} options={dayNames.map((n, i) => ({ value: String(i), label: n }))} value={days} onChange={setDays} disabled={!editable || !enabled} /></div>
      <div className="space-y-1.5"><Label>Time</Label><Select value={time} onValueChange={setTime} disabled={!editable || !enabled}><SelectTrigger aria-label="Time"><SelectValue /></SelectTrigger><SelectContent className="max-h-72">{times.map(t => <SelectItem key={t} value={t}>{label12(t)}</SelectItem>)}</SelectContent></Select></div>
    </div>
    <p className="text-sm">{enabled && query.data?.nextRunAt ? <>Next run: <span className="font-semibold">{fmt.format(new Date(query.data.nextRunAt))}</span></> : "Automatic sync is off."}</p>
    <Button disabled={!editable || save.isPending || (enabled && !days.length)} onClick={() => save.mutate()}>{save.isPending ? <LoaderCircle className="animate-spin" /> : <Save />}Save schedule</Button>
  </div>;
}
