import { test } from "node:test";
import assert from "node:assert/strict";
import { readUserScope , assetScopeFilters } from "./user-scope";

test("older single plant and profit centre are read as one ticked item", () => {
  assert.deepEqual(readUserScope({ plant_code: "1106", profit_centre: "PG1" }), { plantCodes: ["1106"], profitCentres: ["PG1"], assetClasses: [] });
});
test("saved lists win over the older single values", () => {
  assert.deepEqual(readUserScope({ plant_code: "1106", plant_codes: ["1200", "1300"], asset_classes: ["IN2000"] }).plantCodes, ["1200", "1300"]);
});

test("plant scope limits assets to the user's plants; empty scope and super admin are unrestricted", () => {
  const scope = readUserScope({ plant_codes: ["1300", "1400"] });
  assert.deepEqual(assetScopeFilters(scope, "viewer"), [{ column: "sap_fields->>WERKS", list: '("1300","1400")' }]);
  assert.deepEqual(assetScopeFilters(readUserScope({}), "viewer"), []);
  assert.deepEqual(assetScopeFilters(scope, "super_admin"), []);
});
