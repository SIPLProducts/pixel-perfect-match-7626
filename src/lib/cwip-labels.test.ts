import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cwipLabel,selectCwipPage } from './cwip-labels';
import { labelMetaLines,labelScanText } from './asset-labels';
const row={id:'row',asset_number:'000950',sub_number:'001',company_code:'1000',asset_class:'IN95',asset_class_name:'CWIP',description:'Pump',status:'Active',capitalized_on:'2025-03-21',end_book_value:5,sap_fields:{TXT50:'HYDRAULIC PRESS_ 20 Tons',ASSTYP_DESC:'CWIP- Plant & Machinery',WERKS:'1200',PLT_NAME:'Plant One',PRCTR:'P100',KOSTL:'C100',SUP_NAME:'Supplier One',SERNR:'000012',AKTIV:'2025-03-21'},synced_at:'2026-01-01',qr_token:'11111111-1111-4111-8111-111111111111'};
test('CWIP label retains ERP identity, plant, serial and persistent token',()=>{const label=cwipLabel(row);assert.equal(label.asset_id,'000950-001');assert.equal(label.plant,'1200 - Plant One');assert.equal(label.serial_number,'000012');assert.equal(label.asset_qr_codes?.token,row.qr_token);assert.equal(label.qr_kind,'cwip');});

test('CWIP QR text uses the same seven fields and contains no server URL',()=>{
 const text=labelScanText(cwipLabel(row));
 assert.equal(text,[
  'Asset Description: HYDRAULIC PRESS_ 20 Tons',
  'Asset Class Name: CWIP- Plant & Machinery',
  'Plant Name: Plant One',
  'Profit Center: P100',
  'Cost Center: C100',
  'Supplier Name: Supplier One',
  'Capitalized On: 21-03-2025',
 ].join('\n'));
 assert.doesNotMatch(text,/https?:\/\//);
});
test('CWIP Compact omits serial only; other sizes retain it',()=>{const label=cwipLabel(row);assert.deepEqual(labelMetaLines(label,'HBL','compact'),['Plant: 1200 - Plant One','Capitalized on: 21/03/2025']);for(const size of ['standard','large'] as const)assert.ok(labelMetaLines(label,'HBL',size).includes('S.NO: 000012'));});
test('page selection retains other pages, avoids duplicates and clears only displayed rows',()=>{assert.deepEqual(selectCwipPage(['a','b'],['b','c'],true),['a','b','c']);assert.deepEqual(selectCwipPage(['a','b','c'],['b','c'],false),['a']);});
test('zero sub-number does not change label ID and missing token is not invented',()=>{const {qr_token,...noToken}=row;assert.equal(cwipLabel({...noToken,sub_number:'000'}).asset_id,'000950');assert.equal(cwipLabel(noToken).asset_qr_codes,null);});
