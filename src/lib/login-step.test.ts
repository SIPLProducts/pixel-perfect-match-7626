import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { loginStepAction } from "./login-step";

describe("reference login steps", () => {
  it("identifier entry proceeds to password, not authentication", () => {
    assert.equal(loginStepAction("identifier"), "continue");
  });
  it("password step uses authentication before success", () => {
    assert.equal(loginStepAction("password"), "authenticate");
  });
  it("authenticated success opens the workspace", () => {
    assert.equal(loginStepAction("success"), "open-workspace");
  });
});