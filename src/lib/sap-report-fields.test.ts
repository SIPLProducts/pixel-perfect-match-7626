import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { sapReportFields, sapFieldValue, assetRegisterType, assetRegisterPlant } from "./sap-report-fields";
import { mapSapRow } from "./sap-asset-sync";
describe("SAP report fields", () => {
  it("lists the legacy keys, new API keys and plant name without duplicates", () => { assert.equal(sapReportFields.length, 73); assert.equal(new Set(sapReportFields.map(f => f[0])).size, 73); assert.ok(sapReportFields.some(([key]) => key === "PLT_NAME")); });
  it("sync keeps the full raw row", () => { const row = { ANLN1: "20005720", BTR17: 13131 }; assert.deepEqual(mapSapRow(row)?.sap_fields, row); });
  it("formats values", () => { assert.equal(sapFieldValue({ BTR21: 51500 }, "BTR21"), "51,500"); assert.equal(sapFieldValue(null, "X"), "—"); });
});
describe("Asset register classification", () => {
  it("uses ANLKL for SAP Asset Type rather than ZASSET_TYPE", () => {
    assert.equal(assetRegisterType({ source: "sap", asset_type: "Old type", sap_fields: { ANLKL: " IN1000 ", ZASSET_TYPE: "Other" } }), "IN1000");
  });
  it("preserves manual asset types and falls back when ANLKL is absent", () => {
    assert.equal(assetRegisterType({ source: "manual", asset_type: "Laptop", sap_fields: { ANLKL: "IN1000" } }), "Laptop");
    assert.equal(assetRegisterType({ source: "sap", asset_type: "Equipment", sap_fields: { ANLKL: "" } }), "Equipment");
  });
  it("combines WERKS and PLT_NAME for filtering while keeping separate column values", () => {
    assert.deepEqual(assetRegisterPlant({ source: "sap", plant: "Old", sap_fields: { WERKS: "1000", PLT_NAME: "Hyderabad" } }), { code: "1000", name: "Hyderabad", label: "1000 - Hyderabad" });
  });
  it("keeps plant code when the SAP short name is missing", () => {
    assert.deepEqual(assetRegisterPlant({ source: "sap", plant: "1000", sap_fields: { WERKS: "1000" } }), { code: "1000", name: "", label: "1000" });
  });
  it("splits stored combined plants without truncating hyphenated names", () => {
    assert.deepEqual(assetRegisterPlant({ plant: "1000 - Hyderabad - Unit 2" }), { code: "1000", name: "Hyderabad - Unit 2", label: "1000 - Hyderabad - Unit 2" });
  });
  it("does not mislabel a name-only SAP plant as a code", () => {
    assert.deepEqual(assetRegisterPlant({ source: "sap", plant: "Hyderabad", sap_fields: { PLT_NAME: "Hyderabad" } }), { code: "", name: "Hyderabad", label: "Hyderabad" });
  });
});

import { plantNamesByCode, resolvedPlant } from "./sap-report-fields";
it("code-only plant rows reuse the short name from another asset with the same code", () => {
  const assets = [{ plant: "1100" }, { plant: "1100 - HBL NCPP-SHPT" }];
  const names = plantNamesByCode(assets);
  const labels = new Set(assets.map(a => resolvedPlant(a, names).label));
  assert.deepEqual([...labels], ["1100 - HBL NCPP-SHPT"]);
  assert.equal(resolvedPlant({ plant: "1100" }, names).key, "1100");
});
