import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { assetClassFilterOptions, matchesSelected, selectedFilterSummary } from './asset-filter-values';

describe('asset filter values', () => {
  it('pairs Asset Class with Asstyp_Desc while filtering by code', () => {
    assert.deepEqual(assetClassFilterOptions([{ sap_fields: { ANLKL: 'IN6000' } }, { sap_fields: { ANLKL: 'IN6000', Asstyp_Desc: 'Vehicles' } }, { sap_fields: { ANLKL: 'IN2000' } }]), [
      { value: 'IN2000', label: 'IN2000' }, { value: 'IN6000', label: 'IN6000 - Vehicles' },
    ]);
  });
  it('allows any selected plant but rejects an unselected plant', () => {
    assert.equal(matchesSelected(['1100', '1200'], '1100'), true);
    assert.equal(matchesSelected(['1100', '1200'], '1200'), true);
    assert.equal(matchesSelected(['1100', '1200'], '1300'), false);
  });
  it('treats no selection as all values', () => {
    assert.equal(matchesSelected([], '1300'), true);
  });
  it('includes every selected value in download summaries', () => {
    assert.equal(selectedFilterSummary('Plant', 'All plants', ['1100', '1200']), 'Plant: 1100, 1200');
    assert.equal(selectedFilterSummary('Plant', 'All plants', []), 'All plants');
  });
});
