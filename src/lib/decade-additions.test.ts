import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decadeAdditions } from './decade-additions';
const row = (name: string, count = 1, value = 100) => ({ name, count, value });
test('calendar boundaries and order put 2009/2010 and 2019/2020 in separate decades', () => {
  const result = decadeAdditions([row('2020'), row('2019'), row('2009'), row('2010')]);
  assert.deepEqual(result.map(r => [r.name, r.count, r.value]), [['2000–2009',1,100],['2010–2019',2,200],['2020–2029',1,100]]);
});
test('each decade has ten chronological years with zero for missing years', () => {
  const result = decadeAdditions([row('2014',2,300),row('2014',3,200),row('2015',1,50)])[0]!;
  assert.equal(result.years.length,10);
  assert.deepEqual(result.years[4],row('2014',5,500));
  assert.deepEqual(result.years[0],row('2010',0,0));
  assert.equal(result.years[9]?.name,'2019');
  assert.equal(result.count,6); assert.equal(result.value,550);
});
test('zero and negative values retain real counts and signed totals', () => {
  const result = decadeAdditions([row('2014',2,0),row('2015',3,-100),row('2016',1,50)])[0]!;
  assert.equal(result.count,6); assert.equal(result.value,-50);
  assert.equal(result.years[5]?.value,-100);
  assert.equal(decadeAdditions([row('2020',4,0)])[0]?.count,4);
});
test('empty summaries and invalid year labels produce no invented decade', () => {
  assert.deepEqual(decadeAdditions([]),[]);
  assert.deepEqual(decadeAdditions([row('Unknown'),row('2010x'),row('0000'),row('2015',1,NaN)]),[]);
});
