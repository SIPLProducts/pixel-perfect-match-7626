import { test as it } from "node:test";
import assert from "node:assert/strict";
import { mapSapRow, mapSapRows, sapAssetId, sapDate, SAP_SYNC_BATCH } from "./sap-asset-sync";
it("uses the SAP asset number as the register ID", () => assert.equal(sapAssetId({ ANLN1: "1000123", ANLN2: "0000" }), "1000123"));
it("adds a non-zero sub-number so sub-assets stay separate", () => assert.equal(sapAssetId({ ANLN1: "1000123", ANLN2: "0001" }), "1000123-0001"));
it("skips rows without an SAP asset number", () => assert.equal(mapSapRows([{ TXT50: "x" }, { ANLN1: "5" }]).length, 1));
it("reads SAP dates in common formats and ignores empty ones", () => { assert.equal(sapDate("20200131"), "2020-01-31"); assert.equal(sapDate("31.01.2020"), "2020-01-31"); assert.equal(sapDate("00000000"), null); });
it("maps plant, description and book value", () => { const r = mapSapRow({ ANLN1: "7", TXT50: "Pump", WERKS: "1100", BUCHWERT: "1,250.50" }); assert.ok(r); assert.deepEqual([r.name, r.plant, r.current_value], ["Pump", "1100", 1250.5]); });
it("combines WERKS and PLT_NAME in the synced plant", () => {
  const row = { ANLN1: "7", WERKS: " 1000 ", PLT_NAME: " Hyderabad " };
  const mapped = mapSapRow(row);
  assert.ok(mapped);
  assert.equal(mapped.plant, "1000 - Hyderabad");
  assert.equal(mapped.sap_fields["WERKS"], " 1000 ");
  assert.equal(mapped.sap_fields["PLT_NAME"], " Hyderabad ");
  assert.equal(mapped.asset_id, "7");
});
it("keeps the plant code when PLT_NAME is missing or blank", () => {
  for (const PLT_NAME of [undefined, null, "", "   "]) {
    assert.equal(mapSapRow({ ANLN1: "7", WERKS: "0010", PLT_NAME })?.plant, "0010");
  }
});
it("keeps the plant name when WERKS is missing", () => {
  assert.equal(mapSapRow({ ANLN1: "7", PLT_NAME: " Hyderabad " })?.plant, "Hyderabad");
  assert.equal(mapSapRow({ ANLN1: "7", WERKS: " ", PLT_NAME: null })?.plant, null);
});
it("limits SAP sync batches to 100", () => assert.equal(SAP_SYNC_BATCH, 100));
it("maps ZASSET_TYPE", () => assert.equal(mapSapRow({ ANLN1: "7", ZASSET_TYPE: " Equipment " })?.asset_type, "Equipment"));
it("maps ZASSET_CAT ahead of the legacy asset class", () => assert.equal(mapSapRow({ ANLN1: "7", ZASSET_CAT: "0010", ANLKL: "0020" })?.subcategory, "0010"));
it("ignores ZASSET_CAT when 0 and falls back to the legacy asset class", () => assert.equal(mapSapRow({ ANLN1: "7", ZASSET_CAT: 0, ANLKL: "0020" })?.subcategory, "0020"));
it("retains the asset class when the new category is absent", () => assert.equal(mapSapRow({ ANLN1: "7", ANLKL: "0020" })?.subcategory, "0020"));
it("preserves the original SAP status without setting application status", () => {
  const mapped = mapSapRow({ ANLN1: "7", ZASSET_STAT: " REL " });
  assert.ok(mapped);
  assert.equal(mapped.sap_fields["ZASSET_STAT"], " REL ");
  assert.equal("status" in mapped, false);
});
it("maps SERNR to serial_number and ignores blank values", () => {
  assert.equal(mapSapRow({ ANLN1: "7", SERNR: " SN-9901 " })?.serial_number, "SN-9901");
  assert.equal(mapSapRow({ ANLN1: "7", SERNR: "   " })?.serial_number, null);
});
