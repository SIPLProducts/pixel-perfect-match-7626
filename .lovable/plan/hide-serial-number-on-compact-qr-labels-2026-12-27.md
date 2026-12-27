# Hide serial number on compact QR labels

## Change
When Compact · 50 × 25 mm is selected, hide the S.NO line in:
- The QR labels preview.
- Printed labels.
- Download PDF, so it matches the preview and printer output.

Keep the QR code, Asset ID, asset name, Plant and Capitalized on date. Standard and Large labels retain S.NO. Do not delete or change the asset's stored serial number. QR PNG remains unchanged because it contains only the QR code.

## Implementation
The current preview, printer document and PDF all call labelMetaLines, which currently includes S.NO regardless of size. Make this shared metadata helper size-aware and pass the selected size from all three renderers. Leave dimensions, wrapping, QR identity and output tracking unchanged.

## Verification
- Test Compact metadata and print output with a populated serial number: S.NO and its value must be absent.
- Test Standard and Large retain the serial-number line.
- Verify the compact PDF text omits it while retaining the other metadata.
- Check the running QR labels dialog while switching sizes, and inspect the compact print document.
- Run the relevant label tests and confirm the build result.

## Deployment
No database migration or middleware changes. Separately hosted Quality and Production need the rebuilt app output and an app restart.
