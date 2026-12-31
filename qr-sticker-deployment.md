# Asset and CWIP QR sticker update

No SQL migration is needed. This change updates sticker presentation only; existing records, QR identities, access rules and settled output history remain unchanged.

## Complete server build

```bash
npm run build:static
```

Deploy both `dist/server/index.mjs` and `dist/public/` together. In Quality first, then Production, upload as `dist-new`, keep the server's existing `.env`, rename the old `dist` to a dated backup, rename `dist-new` to `dist`, and restart the existing PM2 app. Do not replace this with a static-only nginx upload.

## Verification

- Open Assets and CWIP; check both a single record's QR label and selected-row batch labels.
- Every text block on a label uses the same bold font size, including the asset number, description, Plant, Capitalized on and serial number. The gap after each text block is two CSS pixels at physical sticker scale. Preview scales it proportionally; a wrapped description receives the gap after its last line.
- For CWIP 950001599, confirm `Plant: 2100 - HBL JANAMPET` and `Capitalized on: 30/12/2022` match in preview, PDF and print.
- Use actual-size printing (100%, no fit-to-page), the selected paper size, and no extra browser headers/footers.
- Scan a regenerated label on your phone without VPN. New labels encode seven text fields rather than a server link. The scanner controls how that text is displayed.
- Previously printed URL-based labels must be regenerated. Their existing scan pages are not changed by this update.

## Checks completed here

Asset and CWIP previews were checked at Compact, Standard and Large sizes, with identical bold font sizes and proportional 2px gaps in every block. Downloaded Asset/CWIP PDFs and all three generated print/PDF sizes were checked for full text, one bold font size and correct spacing. Earlier checks also covered single-record/batch labels, mobile layouts and seven-field QR decoding. Shared gap/fit/payload/print-history tests pass.

Physical printer output, phone scanner presentation and private Quality/Production deployment remain unverified; these require the owner's devices and servers.
