import { describe, expect, it } from "bun:test";
import { loginStepAction } from "./login-step";

describe("reference login steps", () => {
  it("identifier entry proceeds to password, not authentication", () => {
    expect(loginStepAction("identifier")).toBe("continue");
  });
  it("password step uses authentication before success", () => {
    expect(loginStepAction("password")).toBe("authenticate");
  });
  it("authenticated success opens the workspace", () => {
    expect(loginStepAction("success")).toBe("open-workspace");
  });
});