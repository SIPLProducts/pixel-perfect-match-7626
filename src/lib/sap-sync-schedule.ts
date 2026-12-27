import { isCwipEndpoint } from "./cwip";
/** Pure scheduling and endpoint-selection rules shared by manual and automatic SAP sync. */
export const SAP_AUTO_SYNC_INTERVAL_MS = 6 * 60 * 60 * 1000;
export const SAP_SYNC_STALE_MS = 45 * 60 * 1000;

/** Returns the next strict 00:00/06:00/12:00/18:00 UTC boundary. */
export function nextSapSyncBoundary(after: Date): Date {
  const next = new Date(after);
  next.setUTCMinutes(0, 0, 0);
  next.setUTCHours((Math.floor(next.getUTCHours() / 6) + 1) * 6);
  return next;
}

export function sapSyncDelay(after: Date): number {
  return Math.max(1000, nextSapSyncBoundary(after).getTime() - after.getTime());
}

export function isSapSyncRunStale(startedAt: string, now: Date): boolean {
  return now.getTime() - new Date(startedAt).getTime() > SAP_SYNC_STALE_MS;
}

export type SapSyncEndpointChoice = { id: string; name: string; path?: string };

/** Keeps the existing Asset QR API selection order used by the manual sync dialog. */
export function selectAssetQrEndpoint<T extends SapSyncEndpointChoice>(endpoints: T[]): T | undefined {
  const assets = endpoints.filter(e => !isCwipEndpoint(e));
  return assets.find(e => e.name.trim().toLowerCase() === "asset qr api")
    ?? assets.find(e => String(e.path ?? "").includes("/asset/qr/report"))
    ?? assets.find(e => /asset\s*qr/i.test(e.name))
    ?? assets[0];
}

/** Weekly SAP sync slots chosen in SAP API Settings (days 0=Sunday, time "HH:MM" India time, UTC+05:30, no DST). */
export type SapWeeklySchedule = { enabled: boolean; days: number[]; time_of_day: string };
export const DEFAULT_SAP_SCHEDULE: SapWeeklySchedule = { enabled: true, days: [0], time_of_day: "22:00" };
const IST_OFFSET_MS = 330 * 60 * 1000;
const DAY_MS = 86_400_000;

function slotsAround(s: SapWeeklySchedule, now: Date): Date[] {
  const [h, m] = s.time_of_day.split(":").map(Number);
  const istNow = new Date(now.getTime() + IST_OFFSET_MS);
  const istMidnight = Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate());
  const out: Date[] = [];
  for (let d = -8; d <= 8; d++) {
    const dayStart = istMidnight + d * DAY_MS;
    if (!s.days.includes(new Date(dayStart).getUTCDay())) continue;
    out.push(new Date(dayStart + ((h ?? 0) * 60 + (m ?? 0)) * 60_000 - IST_OFFSET_MS));
  }
  return out;
}

/** Next time the weekly schedule fires strictly after `now`, or null when off/no days. */
export function nextScheduledRun(s: SapWeeklySchedule, now: Date): Date | null {
  if (!s.enabled || !s.days.length) return null;
  return slotsAround(s, now).find(d => d.getTime() > now.getTime()) ?? null;
}

/** The slot that should run now: the latest past slot within 6 hours that has not run since. */
export function dueScheduledSlot(s: SapWeeklySchedule, now: Date, lastRunAt: string | null): Date | null {
  if (!s.enabled || !s.days.length) return null;
  const past = slotsAround(s, now).filter(d => d.getTime() <= now.getTime()).pop();
  if (!past || now.getTime() - past.getTime() > 6 * 3_600_000) return null;
  if (lastRunAt && new Date(lastRunAt).getTime() >= past.getTime()) return null;
  return past;
}
