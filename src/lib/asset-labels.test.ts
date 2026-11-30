import { test } from "node:test";
import assert from "node:assert/strict";
import { assetVerificationUrl, buildLabelsPrintDocument, labelSizes, type LabelAsset } from "./asset-labels";

const token = "11111111-1111-4111-8111-111111111111";
test("QR labels open the public asset profile even when generated in preview", () => {
  assert.equal(assetVerificationUrl("https://id-preview--7dc2fda9-8481-4a39-8a5b-00318a1132c0.lovable.app", token), `https://qrmyassets.siplproducts.com/a/${token}`);
});
test("local and published label generation preserve the same public QR identity", () => {
  for (const origin of ["http://localhost:8080", "https://pixel-perfect-match-7626.lovable.app", "https://qrmyassets.siplproducts.com"]) {
    assert.equal(assetVerificationUrl(origin, token), `https://qrmyassets.siplproducts.com/a/${token}`);
  }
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