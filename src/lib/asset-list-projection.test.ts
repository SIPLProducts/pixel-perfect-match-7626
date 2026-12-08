import { test } from "node:test";
import assert from "node:assert/strict";
import { assetSapSelect, assetListSapKeys, restoreListSapFields } from "./asset-list-projection";
import { assetRegisterColumns, registerRawValue } from "./asset-register-columns";

test("all 27 exported SAP values survive the lean register projection", () => {
  const input: Record<string, unknown> = { id: "asset-a", asset_id: "00017" };
  for (const column of assetRegisterColumns) input[`sap_${column.sapKey}`] = column.kind === "number" ? 1250.5 : `000-${column.sapKey}`;
  const row = restoreListSapFields(input);
  for (const column of assetRegisterColumns) assert.equal(registerRawValue(row, column), column.kind === "number" ? 1250.5 : `000-${column.sapKey}`);
  assert.equal(row["asset_id"], "00017");
  assert.equal(Object.keys(row).some(key => key.startsWith("sap_") && key !== "sap_fields"), false);
  assert.ok(assetSapSelect.includes("sap_WERKS:sap_fields->WERKS"));
});

test("status and classification remain available for reports; zero values remain zero", () => {
  assert.ok(assetListSapKeys.includes("ZASSET_STAT"));
  assert.ok(assetListSapKeys.includes("ZASSET_CAT"));
  const row = restoreListSapFields({ sap_BTR1: 0, sap_PLT_NAME: null, sap_ZASSET_STAT: "ACTIVE" });
  assert.deepEqual(row.sap_fields, { BTR1: 0, ZASSET_STAT: "ACTIVE" });
});