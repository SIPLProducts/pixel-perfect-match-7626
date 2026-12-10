import { test as it } from "node:test";
import assert from "node:assert/strict";
import { addedByMonth, addedByYear, classTileSummary, tileForName, topByValue } from "./report-builders";

it("maps SAP Factoryequip names to Factory Equimt counts and End book val", () => {
  const tiles = classTileSummary([
    { code: "IN3000", className: "Factoryequip", value: 125 },
    { code: "IN3010", className: "Leased equipment", value: 75 },
  ]);
  const factory = tiles.find((tile) => tile.name === "Factory Equimt");
  assert.equal(factory?.count, 2);
  assert.equal(factory?.value, 200);
  assert.deepEqual(factory?.codes, ["IN3000", "IN3010"]);
  assert.equal(tileForName("Factory Equipment"), "Factory Equimt");
});

it("maps SAP Furniture&fixtures to Fur & Fixtures", () => {
  assert.equal(tileForName("Furniture&fixtures"), "Fur & Fixtures");
  const tile = classTileSummary([{ code: "IN6000", className: "Furniture&fixtures", value: 90 }]).find((row) => row.name === "Fur & Fixtures");
  assert.equal(tile?.count, 1);
  assert.equal(tile?.value, 90);
});

it("maps SAP Office Equipment to Ofc Equip", () => {
  assert.equal(tileForName("Office Equipment"), "Ofc Equip");
  const tile = classTileSummary([{ code: "IN7000", className: "Office Equipment", value: 60 }]).find((row) => row.name === "Ofc Equip");
  assert.equal(tile?.count, 1);
  assert.equal(tile?.value, 60);
});

it("maps SAP Dies Jigs& Moulds to Dies&Jigs without moving unknown names", () => {
  assert.equal(tileForName("Dies Jigs& Moulds"), "Dies&Jigs");
  assert.equal(tileForName("Miscellaneous"), "Others");
});

it("groups related class codes into the main class tile and the rest into Others", () => {
  const tiles = classTileSummary([
    { code: "IN2000", className: "Plant & Machinery", value: 100 },
    { code: "IN2010", className: "P&M Lease", value: 50 },
    { code: "IN5000", className: "Computers", value: 10 },
    { code: "IN9000", className: "Misc", value: 1 },
    { code: "", className: "", value: 2 },
  ]);
  const get = (n: string) => tiles.find((t) => t.name === n)!;
  assert.deepEqual([get("Plant & Machinery").count, get("Plant & Machinery").value], [2, 150]);
  assert.deepEqual(get("Plant & Machinery").codes, ["IN2000", "IN2010"]);
  assert.equal(get("Computers").value, 10);
  assert.deepEqual([get("Others").count, get("Others").value], [2, 3]);
});

it("ranks by total End book val and keeps 20", () => {
  const items = Array.from({ length: 25 }, (_, i) => ({ k: `PC${i}`, v: i }));
  const top = topByValue(items, (x) => x.k, (x) => x.v);
  assert.equal(top.length, 20);
  assert.equal(top[0]?.name, "PC24");
});

it("buckets capitalization by year and last 12 months", () => {
  const rows = [{ date: "2024-03-01", value: 5 }, { date: "2024-07-09", value: 5 }, { date: "2025-01-01", value: 1 }, { date: null, value: 9 }];
  assert.deepEqual(addedByYear(rows).map((y) => [y.name, y.count, y.value]), [["2024", 2, 10], ["2025", 1, 1]]);
  const months = addedByMonth(rows, 2024);
  assert.equal(months.length, 12);
  assert.deepEqual([months[2]?.count, months[6]?.value, months.reduce((s, m) => s + m.count, 0)], [1, 5, 2]);
});
