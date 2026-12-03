import { test } from "node:test";
import assert from "node:assert/strict";
import { retrySapBatch } from "./sap-asset-sync";

test("retries the same batch after a transient timeout", async () => {
  let calls = 0;
  const result = await retrySapBatch(async () => { calls++; if (calls === 1) throw new Error("canceling statement due to statement timeout"); return { inserted: 0, updated: 100 }; });
  assert.equal(calls, 2);
  assert.deepEqual(result, { inserted: 0, updated: 100 });
});
test("stops after three transient save attempts", async () => {
  let calls = 0;
  await assert.rejects(retrySapBatch(async () => { calls++; throw new Error("statement timeout"); }), /statement timeout/);
  assert.equal(calls, 3);
});
test("does not retry permissions or invalid data", async () => {
  let calls = 0;
  await assert.rejects(retrySapBatch(async () => { calls++; throw new Error("Administrator access required"); }), /Administrator/);
  assert.equal(calls, 1);
});