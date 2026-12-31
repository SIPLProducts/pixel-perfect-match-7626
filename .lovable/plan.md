# End book val cutoff: 1.00 and above

## Rule
- Apply the same cutoff to **Asset Dashboard**, **Assets**, **CWIP Dashboard**, and **CWIP**.
- Show records whose **End book val is 1.00 or greater**, including decimal values such as 1.00, 1.01, and 2.50.
- Hide values from 0.01 through 0.99, as well as zero, negative, blank, and invalid values.
- Keep hidden records saved in the database; do not change SAP sync or delete any records.
- Apply the cutoff consistently to screen counts, charts, tables, pagination, and matching downloads.
- Keep existing sign-in, role, Plant, Profit centre, and Asset class restrictions unchanged.

## Technical implementation
- Add a forward-only database migration, `0060_end_book_value_minimum_one.sql`, after migration 0059.
- Replace the current strictly-greater-than-zero predicates in the shared `asset_read_data` and `cwip_read_data` functions with greater-than-or-equal-to-one predicates.
- Use the existing numeric conversion for Assets and the stored numeric value for CWIP; make no frontend-only duplicate filter.
- Reload the API schema cache after replacing the functions.
- Update the existing Asset and CWIP database tests to prove that 0.99 and smaller values are hidden, exactly 1.00 is shown, and larger decimal values are shown on all relevant read paths.
- Verify that hidden rows and their QR tokens remain saved and that user-scope restrictions still apply.

## Deployment and verification
- Run migration 0060 in the Quality and Production SQL editors using the existing function-owner deployment method; migration 0059 must already be applied.
- No new `dist` upload, PM2 restart, or nginx reload is required for this database-only change.
- Verify both installed functions contain the new `>= 1` rule, then check all four screens and their totals as an affected user.
- Confirm that a 1.00 record appears and a 0.99 record does not, without relying only on a formatting test.
