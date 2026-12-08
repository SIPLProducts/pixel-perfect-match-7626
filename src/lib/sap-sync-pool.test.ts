import { test } from "node:test";
import assert from "node:assert/strict";
import { saveSapBatches } from "./sap-sync-pool";

test("three saves maximum, no skipped or duplicate indexes", async () => {
  let active = 0; let peak = 0; const saved: number[] = [];
  await saveSapBatches({ count: 9, committed: [0, 2, 5], stopped: () => false, save: async index => {
    active++; peak = Math.max(peak, active);
    await new Promise(resolve => setTimeout(resolve, 2));
    saved.push(index); active--;
  } });
  assert.equal(peak, 3);
  assert.deepEqual(saved.sort((a, b) => a - b), [1, 3, 4, 6, 7, 8]);
  assert.equal(active, 0);
});

test("failure drains in-flight saves and stops scheduling new ones", async () => {
  const finished: number[] = [];
  await assert.rejects(saveSapBatches({ count: 8, committed: [], stopped: () => false, save: async index => {
    if (index === 0) throw new Error("save failed");
    await new Promise(resolve => setTimeout(resolve, 5)); finished.push(index);
  } }), /save failed/);
  assert.deepEqual(finished.sort(), [1, 2]);
});

test("stop drains active saves without starting another batch", async () => {
  let stopped = false; const saved: number[] = [];
  await saveSapBatches({ count: 10, committed: [], stopped: () => stopped, save: async index => {
    await new Promise(resolve => setTimeout(resolve, 1)); saved.push(index); stopped = true;
  } });
  assert.deepEqual(saved.sort(), [0, 1, 2]);
});