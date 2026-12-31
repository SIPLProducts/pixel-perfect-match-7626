import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { loginRequest } from "./login-request";

describe("bounded login requests", () => {
  it("returns completed authentication without altering its result", async () => {
    assert.deepEqual(await loginRequest(Promise.resolve({ ok: true }), 50), { ok: true });
  });
  it("preserves authentication failure instead of showing success", async () => {
    await assert.rejects(loginRequest(Promise.reject(new Error("Invalid login credentials")), 50), /Invalid login credentials/);
  });
  it("ends a stalled request with a retryable error", async () => {
    await assert.rejects(loginRequest(new Promise<never>(() => {}), 5), /The request took too long. Please try again./);
  });
});