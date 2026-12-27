# CWIP QR labels matching Assets

## Goal
Add the same two QR printing entry points to the CWIP screen that Assets provides: selecting records with table checkboxes and opening QR labels from an individual record’s details.

## Confirmed current behaviour
- Assets has row checkboxes, a page-selection checkbox and a **QR labels (count)** button. Asset details has a **QR label** button.
- The existing shared label dialog supports Compact, Standard and Large previews, PDF download, printing and QR PNG for a single record.
- CWIP currently opens a details panel from a row, but has no row-selection checkboxes or QR label button.
- CWIP records are stored separately from Assets. The current Assets output-history table references Assets records, so CWIP output tracking must not send CWIP IDs into it.

## Changes
### 1. CWIP table selection
- Add a checkbox beside each CWIP Asset ID and a header checkbox that selects or clears the displayed page, matching Assets’ behaviour.
- Checkbox clicks select records without opening the details panel.
- Add **QR labels (count)** beside the table actions. Disable it when nothing is selected or the user lacks QR printing permission.
- Preserve selections across pages; keep the selected records available to the label dialog. Revalidate access and refresh label data before output so selections cannot bypass changed permissions.
- Limit a label output batch to 500 records, as in Assets.

### 2. QR labels from CWIP details
- Add **QR label** near the top of CWIP details, opening the same dialog for that record.
- Both entry points use the same label layouts and output actions.
- Show the CWIP asset number, including a nonzero sub-number, description, Plant and Capitalized on.
- Compact 50 × 25 mm labels omit S.NO in preview, print and PDF. Standard and Large retain it.
- QR PNG remains a QR-only download and is available for one selected record.

### 3. Persistent QR identities and tracking
- Give CWIP records persistent QR tokens without copying records into Assets or changing existing IDs.
- Provision tokens for existing CWIP records and future synced records. Repeated syncs and retries preserve tokens.
- Record print, PDF and PNG actions in a separate immutable CWIP history, once per record per operation; previewing does not increase the count.
- Add **QR prints** to the CWIP table and output history to CWIP details, showing date/time, action and initiating user.
- Refresh CWIP counts and history after outputs without loading the whole register.

### 4. Safe scan destination
- Provide a working CWIP-specific scan destination rather than sending CWIP tokens to the Assets-only lookup.
- Require sign-in and existing CWIP record access before displaying scanned details. Public CWIP access and breakdown reporting are not part of this request.
- Preserve the shared public-origin resolution for printed links so labels made in preview do not require editor access.

## Technical details
- Reuse `LabelDialog` and the shared label utilities with an explicit Assets/CWIP output adapter; Assets remains the default and its behaviour stays unchanged.
- Add CWIP-specific token and output-history storage through a forward migration, with tenant isolation, existing profile scope checks and server-side QR edit permission checks for output operations.
- Resolve record identity from persistent tokens server-side. Do not expose raw SAP payloads or another workspace’s records through a scan.
- Add authenticated CWIP label-data, output-recording and history reads. Keep collection reads paginated and selected-record requests bounded.
- Integrate token provisioning into CWIP sync atomically, including unchanged rows that do not yet have a token.
- Keep CWIP and Assets tokens, output histories and cached queries separate.

## Verification
- Tests: page selection and cross-page selections; single and batch label mapping; Compact versus Standard/Large serial-number rules; stable tokens through sync/retry; idempotent output counts; denied QR permissions and cross-tenant/profile-scoped access.
- Browser: select CWIP rows, open batch labels, open labels from details, change sizes, download a PDF and single-record PNG, and check print-document contents.
- Check counts/history after output and verify the signed-in CWIP scan destination plus denied access.
- Recheck Assets QR labels to prevent regressions, and check controls at the user’s 1188 × 679 screen size.
- Physical printer completion cannot be verified here; output history records the app’s print/download actions.

## Unchanged
CWIP API, middleware, Dashboard charts, filters, financial calculations, SAP source separation and Assets QR identities remain unchanged.

## Deployment
Quality and Production will need the new migration, rebuilt complete app output and an app restart. No middleware change is planned.
