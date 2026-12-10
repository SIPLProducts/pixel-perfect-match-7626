import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { assetRegisterColumns, registerRawValue, registerDisplayValue } from "./asset-register-columns";

const sap = { BUKRS: "1000", ANLN1: "20005720", ANLN2: "0", ANLKL: "IN2000", TXT50: "CONNECTOR BLOCK MOULD", AKTIV: "2015-06-27", WERKS: "1100", PLT_NAME: "HBL NCPP-SHPT", STORT: "SH28", KOSTL: "NL11002999", KOSTL_NAME: "Non Cost", PRCTR: "PGNLB11002", PRCTR_NAME: "NCSP-Shameerpet (M)", LIFNR: "2001422", SUP_NAME: "SRI SAI BABA", AFASL: "ZLIS", DAUER: "015/000", MENGE: 2, MEINS: "NOS", BTR1: 51500, BTR2: -35106, BTR6: 16394, BTR17: 13131, ZZSCARP: 0 };
const col = (h: string) => assetRegisterColumns.find((c) => c.heading === h)!;

describe("asset register columns", () => {
  it("follows the Excel format headings in order", () => {
    assert.equal(assetRegisterColumns.length, 28);
    assert.equal(assetRegisterColumns[0]?.heading, "Asset Description");
    assert.equal(assetRegisterColumns[27]?.heading, "End book val");
  });
  it("shows Asset Class Name from Asstyp_Desc after Asset Class", () => {
    assert.deepEqual(assetRegisterColumns.slice(0, 4).map((c) => c.heading), ["Asset Description", "Asset Class", "Asset Class Name", "Plant"]);
    assert.equal(registerRawValue({ sap_fields: { Asstyp_Desc: "Moulds" } }, col("Asset Class Name")), "Moulds");
    assert.equal(registerRawValue({ sap_fields: { ASSTYP_DESC: "Moulds" } }, col("Asset Class Name")), "Moulds");
  });
  it("maps the latest SAP response", () => {
    const a = { sap_fields: sap };
    assert.equal(registerRawValue(a, col("Plant")), "1100");
    assert.equal(registerRawValue(a, col("Plant Name")), "HBL NCPP-SHPT");
    assert.equal(registerRawValue(a, col("CC Name")), "Non Cost");
    assert.equal(registerRawValue(a, col("Cum.acq.value")), 51500);
    assert.equal(registerRawValue(a, col("Accum.dep.")), -35106);
    assert.equal(registerRawValue(a, col("Start book.val")), 16394);
    assert.equal(registerRawValue(a, col("End book val")), 13131);
    assert.equal(registerDisplayValue(a, col("Capitalized On")), "27-06-2015");
  });
  it("falls back to manual asset fields", () => {
    const a = { sap_fields: null, plant: "1100 - HBL NCPP-SHPT", serial_number: "S1", purchase_value: 100 };
    assert.equal(registerRawValue(a, col("Plant")), "1100");
    assert.equal(registerRawValue(a, col("Plant Name")), "HBL NCPP-SHPT");
    assert.equal(registerRawValue(a, col("Serial Number")), "S1");
    assert.equal(registerRawValue(a, col("Cum.acq.value")), 100);
  });
});

describe("asset register export headings", () => {
  it("keeps only the visible columns in table order, with Asset ID first and Status last", async () => {
    const { registerExportHeadings } = await import("./asset-register-columns");
    assert.deepEqual(registerExportHeadings([col("Location"), col("Plant")], true), ["Asset ID", "Location", "Plant", "Status"]);
    assert.deepEqual(registerExportHeadings([col("Asset Class")], false), ["Asset ID", "Asset Class"]);
  });
});
