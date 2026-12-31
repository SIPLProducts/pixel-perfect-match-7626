import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseSignInIdentifier, sameUsername } from "./sign-in-identifier";
describe("sign-in identifier", () => {
  it("treats values with @ as email", () => assert.deepEqual(parseSignInIdentifier(" A@B.com "), { kind: "email", email: "a@b.com" }));
  it("treats other values as username, ignoring case", () => assert.deepEqual(parseSignInIdentifier("Sunil.K"), { kind: "username", username: "sunil.k" }));
  it("treats a numeric SAP code as a username", () => assert.deepEqual(parseSignInIdentifier("0056"), { kind: "username", username: "0056" }));
  it("rejects invalid usernames", () => assert.equal(parseSignInIdentifier("a b"), null));
  it("duplicate check ignores case", () => assert.equal(sameUsername("SunilK", "sunilk"), true));
});
