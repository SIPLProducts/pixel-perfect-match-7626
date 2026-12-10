import { test } from "node:test";
import assert from "node:assert/strict";
import { readUserScope } from "./user-scope";

test("older single plant and profit centre are read as one ticked item", () => {
  assert.deepEqual(readUserScope({ plant_code: "1106", profit_centre: "PG1" }), { plantCodes: ["1106"], profitCentres: ["PG1"], assetClasses: [] });
});
test("saved lists win over the older single values", () => {
  assert.deepEqual(readUserScope({ plant_code: "1106", plant_codes: ["1200", "1300"], asset_classes: ["IN2000"] }).plantCodes, ["1200", "1300"]);
});
