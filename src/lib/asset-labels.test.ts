import { test } from "node:test";
import assert from "node:assert/strict";
import { assetVerificationUrl, buildLabelsPrintDocument, labelMetaLines, labelScanText, labelSizes, type LabelAsset } from "./asset-labels";

const token = "11111111-1111-4111-8111-111111111111";
const serialAsset: LabelAsset = { id: "test", asset_id: "600000439", name: "MARUTHI EECO AMBULANCE", plant: "1200", company_code: "1000", serial_number: "AON 7/25.12.24", capitalization_date: "2025-03-21", asset_qr_codes: { token } };

test("Asset QR text contains the seven requested fields without a server URL", () => {
  const asset = {
    ...serialAsset,
    sap_fields: {
      TXT50: "HYDRAULIC PRESS_ 20 Tons",
      Asstyp_Desc: "CWIP- Plant & Machinery",
      PLT_NAME: "Plant One",
      PRCTR: "P100",
      KOSTL: "C100",
      SUP_NAME: "Supplier One",
      AKTIV: "2025-03-21",
    },
  };
  const text = labelScanText(asset);
  assert.equal(text, [
    "Asset Description: HYDRAULIC PRESS_ 20 Tons",
    "Asset Class Name: CWIP- Plant & Machinery",
    "Plant Name: Plant One",
    "Profit Center: P100",
    "Cost Center: C100",
    "Supplier Name: Supplier One",
    "Capitalized On: 21-03-2025",
  ].join("\n"));
  assert.doesNotMatch(text, /https?:\/\//);
});

test("Asset QR text uses fallbacks and marks unavailable fields", () => {
  const text = labelScanText(serialAsset);
  assert.match(text, /^Asset Description: MARUTHI EECO AMBULANCE/m);
  assert.match(text, /^Asset Class Name: —$/m);
  assert.match(text, /^Capitalized On: 21-03-2025$/m);
});

test("Compact metadata omits only serial number", () => {
  assert.deepEqual(labelMetaLines(serialAsset, "HBL", "compact"), ["Plant: 1200", "Capitalized on: 21/03/2025"]);
});
test("Standard and Large metadata retain serial number", () => {
  for (const size of ["standard", "large"] as const) assert.ok(labelMetaLines(serialAsset, "HBL", size).includes("S.NO: AON 7/25.12.24"));
});
test("Compact print omits serial while other print sizes retain it", async () => {
  const compact = await buildLabelsPrintDocument([serialAsset], "compact", "HBL");
  assert.doesNotMatch(compact, /S.NO|AON 7\/25.12.24/);
  assert.match(compact, /Plant: 1200/); assert.match(compact, /Capitalized on: 21\/03\/2025/);
  for (const size of ["standard", "large"] as const) assert.match(await buildLabelsPrintDocument([serialAsset], size, "HBL"), /S.NO: AON 7\/25.12.24/);
});
test("preview and local dev hosts fall back to the canonical public asset origin", () => {
  for (const origin of [
    "https://id-preview--7dc2fda9-8481-4a39-8a5b-00318a1132c0.lovable.app",
    "http://localhost:8080",
    "https://pixel-perfect-match-7626.lovable.app",
    "https://qrmyassets.siplproducts.com",
  ]) {
    assert.equal(assetVerificationUrl(origin, token), `https://qrmyassets.siplproducts.com/a/${token}`);
  }
});
test("self-hosted browser origin is used when VITE_PUBLIC_ASSET_ORIGIN is not set", () => {
  assert.equal(assetVerificationUrl("http://10.10.4.165:8085", token), `http://10.10.4.165:8085/a/${token}`);
  assert.equal(assetVerificationUrl("https://assets.hbl.in", token), `https://assets.hbl.in/a/${token}`);
});
test("configured VITE_PUBLIC_ASSET_ORIGIN overrides browser origin", () => {
  assert.equal(
    assetVerificationUrl("http://10.10.4.165:8085", token, "https://qr.hbl.in/"),
    `https://qr.hbl.in/a/${token}`,
  );
});
test("compact label size is 50 x 25 mm", () => {
  assert.equal(labelSizes.compact.width, 50);
  assert.equal(labelSizes.compact.height, 25);
});
test("print document outputs one 50 x 25 mm page per selected asset", async () => {
  const assets: LabelAsset[] = [
    { id: "1", asset_id: "500003990", name: "DELL DESKTOP", plant: "1100", company_code: "1000", serial_number: null, capitalization_date: "2024-01-01", asset_qr_codes: { token } },
    { id: "2", asset_id: "500004006", name: "Laptop Workstations", plant: "1100", company_code: "1000", serial_number: null, capitalization_date: "2024-01-01", asset_qr_codes: { token } },
  ];
  const html = await buildLabelsPrintDocument(assets, "compact", "Sharvi Infotech Demo");
  assert.match(html, /@page\s*\{\s*size:\s*50mm 25mm;\s*margin:\s*0;\s*\}/);
  assert.equal((html.match(/<article class="label">/g) ?? []).length, 2);
});