import { test } from 'node:test';
import assert from 'node:assert/strict';
import { collectAssetPages,summaryMonths,orderedSummary } from './asset-read';
test('exports follow short response pages and include every matching asset',async()=>{const all=Array.from({length:9},(_,i)=>i);const offsets:number[]=[];assert.deepEqual(await collectAssetPages(async offset=>{offsets.push(offset);return {assets:all.slice(offset,offset+2),total:9};},1000),all);assert.deepEqual(offsets,[0,2,4,6,8]);});
test('failed or incomplete export does not produce partial success',async()=>{await assert.rejects(collectAssetPages(async offset=>({assets:offset?[]:[1],total:4})),/incomplete/);await assert.rejects(collectAssetPages(async()=>{throw new Error('page failed');}),/page failed/);});
test('changing matching count aborts export',async()=>{await assert.rejects(collectAssetPages(async offset=>({assets:[offset],total:offset?3:2})),/changed/);});
test('month chart has all twelve months for the chosen year only',()=>{const months=summaryMonths({months:[{key:'2025-02',count:5,value:125},{key:'2026-02',count:3,value:80}]},2025);assert.equal(months.length,12);assert.deepEqual(months[1],{name:'Feb',count:5,value:125});assert.deepEqual(months[0],{name:'Jan',count:0,value:0});});

test("duplicate asset identities abort an export instead of hiding a missing row",async()=>{await assert.rejects(collectAssetPages(async()=>({assets:[{id:"same"}],total:2})),/changed/);});
