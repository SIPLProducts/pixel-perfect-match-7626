import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decadeAdditions } from './decade-additions';
const row = (name: string, count = 1, value = 100) => ({ name, count, value });

test('pre-2000, decade and five-year boundaries are ordered and non-overlapping', () => {
  const result = decadeAdditions([
    row('2030'), row('2025'), row('2024'), row('2020'), row('2019'),
    row('2010'), row('2009'), row('2000'), row('1999'),
  ]);
  assert.deepEqual(result.map(r => r.name), ['Up to 1999', '2000–2009', '2010–2019', '2020–2024', '2025–2029', '2030–2034']);
  assert.deepEqual(result.map(r => r.count), [1, 2, 2, 2, 1, 1]);
  assert.deepEqual(result.map(r => r.value), [100, 200, 200, 200, 100, 100]);
});

test('decade groups retain ten chronological years with zero for missing years', () => {
  const result = decadeAdditions([row('2014', 2, 300), row('2014', 3, 200), row('2015', 1, 50)])[0]!;
  assert.equal(result.years.length, 10);
  assert.deepEqual(result.years[4], row('2014', 5, 500));
  assert.deepEqual(result.years[0], row('2010', 0, 0));
  assert.equal(result.years[9]?.name, '2019');
  assert.equal(result.count, 6);
  assert.equal(result.value, 550);
});

test('five-year groups retain five chronological years with zero for missing years', () => {
  const result = decadeAdditions([row('2020', 2, 300), row('2024', 1, 50)])[0]!;
  assert.deepEqual(result.years.map(year => year.name), ['2020', '2021', '2022', '2023', '2024']);
  assert.deepEqual(result.years[1], row('2021', 0, 0));
  assert.deepEqual(result.years[4], row('2024', 1, 50));
  assert.equal(result.count, 3);
  assert.equal(result.value, 350);
});

test('the pre-2000 group combines duplicate years without inventing centuries of empty rows', () => {
  const result = decadeAdditions([row('1998'), row('1998', 2, 200), row('1980', 1, 50)])[0]!;
  assert.equal(result.name, 'Up to 1999');
  assert.deepEqual(result.years, [row('1980', 1, 50), row('1998', 3, 300)]);
  assert.equal(result.count, 4);
  assert.equal(result.value, 350);
});

test('zero and negative values retain real counts and signed totals', () => {
  const result = decadeAdditions([row('2014', 2, 0), row('2015', 3, -100), row('2016', 1, 50)])[0]!;
  assert.equal(result.count, 6);
  assert.equal(result.value, -50);
  assert.equal(result.years[5]?.value, -100);
  assert.equal(decadeAdditions([row('2020', 4, 0)])[0]?.count, 4);
});

test('empty summaries and invalid year labels produce no invented group', () => {
  assert.deepEqual(decadeAdditions([]), []);
  assert.deepEqual(decadeAdditions([row('Unknown'), row('2010x'), row('0000'), row('2015', 1, NaN)]), []);
});
