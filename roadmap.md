# Current request: faster SAP sync and Asset Master

## Current request: laptop Dashboard tiles and SAP class names
- [x] Show five tiles per row on laptop screens without clipped labels or values; verified at 1048 × 597.
- [x] Match SAP class-name variants and retain related-code grouping across tiles and exports.
- [x] Eleven regression tests passed; verified signed-in test-workspace Dashboard at laptop and mobile sizes (demo assets do not contain SAP class names).

- [x] Prevent repeated asset reloads during batch saves and refresh once after completion/stop/failure.
- [x] Safe three-request sync pipeline with gap-aware receipts and settled failures.
- [x] Fetch elapsed timer and saving progress.
- [x] Lean paged asset loading, first-page display, and user/tenant-scoped device cache.
- [x] Verify existing load index, tests, and signed-in screen behaviour.

## Existing blocked items
- WhatsApp Business automatic notifications: business connection, owner consent and approved templates are still required.
- Remaining screen-by-screen reviews: awaiting requirements for equipment labels, integrations, support/help and remaining lifecycle workflows.

## Current request: full user and screen access
- [x] Full Admin management with self/last-admin safeguards.
- [x] Edit and persist all existing user profile fields.
- [x] Save tenant-scoped screen permissions and enforce them on server and screens.
- [x] Test permissions and signed-in editing flows.
- [x] Enable Users & Access actions for every role with screen Edit; keep self/last-admin safeguards. Verified with 29 tests and a temporary-user create/edit/deactivate/delete cycle.
- [x] Add clear View/Edit borders to the Screen permissions matrix; verified in the running app.

## Current request: dropdowns and Asset details
- [x] Pair Asset Class codes and names in the Asset master filter.
- [x] Use checkbox multi-selection for all Dashboard filters and downloads.
- [x] Move Asset details actions to the top and darken faint text.
- [x] Verify multi-plant selection and CSV summaries in a signed-in test workspace; verify top Asset details actions and dark text on desktop/mobile. Class code/name mapping verified by tests.

## Current request: custom roles and full screen-authorised access
- [x] Add persistent workspace custom roles, atomic saves and permission enforcement.
- [x] Enable custom-role forms, assignment and permission matrix.
- [x] Test authorised/denied rules (42 tests), custom-role login, role create/edit/assignment and user CRUD; deployment notes saved in custom-roles-deployment.md.

- [ ] Verify separately hosted local, Quality and Production after the owner applies migrations 0043–0046 and deploys the new app output; these environments are not accessible here.

## Current request: fast screens without loading cards
- [x] Measure authenticated asset loading and query plans; baseline Dashboard completion 45 seconds / 28 requests.
- [x] Remove automatic loading cards/banners from every screen and top navigation; all 12 navigation screens verified.
- [x] Load complete scoped Dashboard summaries and visible asset pages without downloading the register; derived fields stay synchronized on writes.
- [x] Preserve scope, filters, exports and quiet updates; 113 regression tests passed.
- [x] Verify scoped Dashboard, pagination, details and real Excel downloads; repeat Dashboard 0.32 seconds, Asset master first page 2.58 seconds, cold scoped Dashboard 8.79 seconds. Deployment guidance saved in asset-loading-deployment.md.
- [ ] Verify separate Quality/Production deployments after migrations 0047–0052 and the complete app output are installed; no access from this sandbox.

## Current request: CWIP Dashboard and register
- [x] Add separate scoped CWIP storage, summary/page reads and idempotent sync.
- [x] Add CWIP Dashboard, ageing, register filters/search/Excel and navigation.
- [x] Extend system/custom role permissions and separate SAP endpoint selection.
- [x] Test rules and running screens; 47 tests and real summary/ageing/search/details/Excel/API registration checks passed; temporary data removed. Deployment instructions are in cwip-deployment.md.
- [ ] Verify real CWIP SAP sync on the private network and separate Quality/Production after migrations 0053–0055 and app deployment; inaccessible from hosted preview.

## Current request: decade year charts
- [x] Share decade grouping and year-by-year tooltips across Dashboard and CWIP Dashboard.
- [x] Match full-width chart presentation, preserve scoped summaries and other cards.
- [x] Test decade totals and verify both charts and tooltip visibility in the browser; 29 tests and real-data Dashboard/CWIP/filter/zero-value/laptop checks passed.

## Current request: Compact QR label metadata
- [x] Omit serial number only from Compact preview, print and PDF; keep all other details and other sizes.
- [x] Verify label tests, real preview size switching, print document and PDF output; 12 tests passed and PDF text/visual checks confirmed retained metadata.
