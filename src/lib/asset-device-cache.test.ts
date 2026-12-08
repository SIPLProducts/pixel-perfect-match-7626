import { test } from "node:test";
import assert from "node:assert/strict";
import { registerCacheKey, readRegisterCache, writeRegisterCache, clearRegisterCache, registerCacheEpoch } from "./asset-device-cache";

test("device cache is isolated by both account and workspace", () => {
  assert.notEqual(registerCacheKey("user-a", "org-a"), registerCacheKey("user-b", "org-a"));
  assert.notEqual(registerCacheKey("user-a", "org-a"), registerCacheKey("user-a", "org-b"));
});

test("unavailable device storage cannot break data loading or logout", async () => {
  assert.equal(await readRegisterCache("missing"), null);
  await writeRegisterCache("missing", [{ id: 1 }], registerCacheEpoch());
  const before = registerCacheEpoch(); await clearRegisterCache();
  assert.equal(registerCacheEpoch(), before + 1);
});