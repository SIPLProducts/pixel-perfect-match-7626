# QR sticker text, spacing and scan verification

## Requested result
Apply the same sticker presentation to both Assets and CWIP, keeping the current label sizes and QR identity.

The example sticker will read:

```text
950001599
[1px gap]
Establishment of Green Field Mfg Facility-Phase1
[1px gap]
Plant: 2100 - HBL JANAMPET
[1px gap]
Capitalized on: 30/12/2022
[1px gap]
```

Use the actual number, description, plant and date for each record. A wrapped description remains one text block: place its gap after the last description line, not between wrapped lines. Keep serial numbers on the label sizes that currently include them.

## Confirmed current behavior
- New QR codes are generated from seven direct-text fields, rather than a server URL.
- Preview, PDF, print and QR PNG call the shared QR generator.
- CWIP sticker preparation combines plant code and name; sticker dates already use day/month/year.
- Preview and browser printing currently define their own text margins; PDF separately positions its text. These need a shared spacing rule to match.
- Physical scanner behavior and the version deployed on private Production have not been verified.

## Implementation order
1. Define one shared text-spacing and vertical-fit rule for all label sizes. Use a 1 CSS-pixel gap at actual sticker scale, converted to millimeters for PDF and scaled proportionally in the enlarged preview.
2. Apply that rule after the asset number, description and metadata rows in preview, browser print and PDF. Keep both Plant and Capitalized on visible on Compact 50 × 25 mm labels; preserve existing QR size and readable text.
3. Ensure sticker text uses the same record values across preview and final outputs, including plant code plus name where available and the date in DD/MM/YYYY. Do not invent missing plant names or change stored records.
4. Verify regenerated Asset and CWIP QR images decode to all seven requested fields without a server link: Asset Description, Asset Class Name, Plant Name, Profit Center, Cost Center, Supplier Name and Capitalized On. Preserve existing legacy URL scan pages and account/access rules.
5. Check the running preview, downloaded PDF and generated print document with the example text and a long description. Compare all three label sizes for clipping, spacing and QR decoding. Retain small tests for shared spacing calculations and existing payload/metadata behavior; do not add styling snapshots.

## Technical details
- Update the shared label utility in `src/lib/asset-labels.ts` and the preview in `src/components/asset360/label-dialog.tsx`.
- Reuse common line limits, spacing and vertical-fit calculations across the three renderers rather than adjusting each independently.
- One CSS pixel equals 25.4/96 millimeters at actual print scale; the enlarged preview scales that physical gap with the rest of the sticker.
- Keep the seven-field QR payload unchanged unless verification identifies an actual mismatch. QR PNG remains a QR-only image.
- No database migration or account-system change is required.

## Deployment and physical check
Prepare the updated complete `dist` for Quality/Production with dated backups and the existing restart procedure. Previously printed URL-based labels must be regenerated; changing the app cannot change their printed QR content.

The final physical check requires printing at actual size (100%, without fit-to-page) and scanning the sticker using the user's device. Confirm the seven text details appear without VPN. A phone's scanner determines how plain text is presented; the app does not control its scanner interface. Report private-server deployment and physical printer/scanner verification as pending until checked there.
