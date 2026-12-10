import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { dueScheduledSlot, nextScheduledRun, isSapSyncRunStale, nextSapSyncBoundary, SAP_AUTO_SYNC_INTERVAL_MS, sapSyncDelay, selectAssetQrEndpoint } from "./sap-sync-schedule";

describe("SAP automatic sync schedule", () => {
  it("runs every six hours on UTC boundaries", () => {
    assert.equal(SAP_AUTO_SYNC_INTERVAL_MS, 21_600_000);
    assert.equal(nextSapSyncBoundary(new Date("2026-11-18T05:59:59Z")).toISOString(), "2026-11-18T06:00:00.000Z");
    assert.equal(nextSapSyncBoundary(new Date("2026-11-18T06:00:00Z")).toISOString(), "2026-11-18T12:00:00.000Z");
    assert.equal(nextSapSyncBoundary(new Date("2026-11-18T23:00:00Z")).toISOString(), "2026-11-19T00:00:00.000Z");
  });

  it("returns a positive delay to the next boundary", () => {
    assert.equal(sapSyncDelay(new Date("2026-11-18T05:59:59Z")), 1000);
    assert.equal(sapSyncDelay(new Date("2026-11-18T06:00:00Z")), SAP_AUTO_SYNC_INTERVAL_MS);
  });

  it("marks only runs older than two hours as interrupted", () => {
    assert.equal(isSapSyncRunStale("2026-11-18T10:00:00Z", new Date("2026-11-18T10:44:59Z")), false);
    assert.equal(isSapSyncRunStale("2026-11-18T10:00:00Z", new Date("2026-11-18T10:45:01Z")), true);
  });

  it("selects the configured Asset QR API before other active endpoints", () => {
    const endpoints = [
      { id: "other", name: "Material API", path: "/material" },
      { id: "report", name: "Asset QR Report", path: "/asset/qr/report?sap-client=234" },
      { id: "named", name: "Asset QR API", path: "/different" },
    ];
    assert.equal(selectAssetQrEndpoint(endpoints)?.id, "named");
    assert.equal(selectAssetQrEndpoint(endpoints.slice(0, 2))?.id, "report");
    assert.equal(selectAssetQrEndpoint([endpoints[0]!])?.id, "other");
  });
});

describe("weekly SAP schedule", () => {
  const sunday10pm = { enabled: true, days: [0], time_of_day: "22:00" };
  it("next run is Sunday 10 pm India time", () => {
    // Wed 10 Dec 2026 20:00 IST
    assert.equal(nextScheduledRun(sunday10pm, new Date("2026-12-10T14:30:00Z"))?.toISOString(), "2026-12-13T16:30:00.000Z");
  });
  it("is due just after the slot and only once", () => {
    const now = new Date("2026-12-13T16:40:00Z");
    assert.equal(dueScheduledSlot(sunday10pm, now, null)?.toISOString(), "2026-12-13T16:30:00.000Z");
    assert.equal(dueScheduledSlot(sunday10pm, now, "2026-12-13T16:31:00Z"), null);
  });
  it("off schedule never runs", () => {
    assert.equal(nextScheduledRun({ ...sunday10pm, enabled: false }, new Date()), null);
  });
});
