# Sharvi Asset360 roadmap

- [x] Show ANLKL Asset Type in the Asset Master filter/table and combined plant filter with separate plant code/name columns; verified live filtering and 23 tests without syncing or deploying (existing plant names await SAP data)

- [x] Optimize SAP sync to 100-record CTE batches, preserve identities/manual assets, map new SAP fields, and verify atomic retry checkpoints without a full sync

- [x] Add six-hour all-plant SAP sync for every configured workspace, with overlap protection, run history, Assets status, manual-sync tracking, and self-hosted scheduling

- [x] Resolve SAP fetch failure and verify large report loading in the signed-in workspace without syncing records.

- [x] Add adjustable car sticker dimensions, QR size and branding; verify matching preview, PDF dimensions and scannability

- [x] Match car QR print stickers to the charcoal-and-gold reference and verify the downloaded PDF and QR destination

- [x] Restore public car-number privacy in the page and data access; verify no owner-number exposure and saved private reports in the live inbox
- [ ] Enable private communication through Sharvi’s WhatsApp Business account — connection declined; requires business connection, owner consent and approved templates

- [x] Match public car contact to the supplied screenshot; verify contact choices, location, call and WhatsApp links; keep saved-message confirmation truthful
- [ ] Connect WhatsApp Business and implement verified automatic owner notifications — connection skipped; requires business connection, owner consent and approved template

- [x] Review official QRmyCAR features and implement emergency alerts, consent-based location sharing, and inbox search/status/reason filters; retain direct contact
- [x] Verify QRmyCAR reference-inspired workflows and retain existing identities and live updates

- [x] Verify QRmyCAR database persistence and automatic updates across signed-in screens

- [x] Place QRmyCAR after Service requests and add fictional sample cars; verify the register

- [x] Add QRmyCAR creation, editing, list, persistent QR labels and private parking-message inbox
- [x] Verify car identity, public phone privacy and saved edits
- [x] Enable and verify direct Call and WhatsApp on active public car pages with masked display and clear number disclosure

- [x] Add inline transfer creation and editing with safe status actions
- [x] Improve the transfer register, filters, and per-asset history
- [x] Verify transfer saves, permissions, history, and live updates

- [x] Align Excel template, validation, and saved imports with all Asset screen fields

- [x] Make service-request editing inline and verify save and cancel

- [x] Add and verify service request editing and persistent status updates

- [x] Add per-asset QR output history with request time and initiating user; verify tenant isolation and display

- [x] Add persistent QR print counts to the asset register and verify single and batch label outputs

- [x] Add private warranty certificate, equipment manual, and drawing attachments to asset forms and details; verify upload and download

- [x] Add all uploaded ASSET_TEST_CASE_3 fields to asset creation, editing, and display; verify saved values

- [x] Enable and verify automatic tenant-scoped updates across workspace screens while preserving existing records

- [x] Approve product and design direction
- [x] Connect Lovable Cloud and configure secure sign-in
- [x] Create tenant-isolated core data model
- [x] Build authentication and onboarding
- [x] Build responsive workspace and dashboard
- [x] Build asset registration, secure QR generation, scanning, and public verification
- [x] Add lifecycle overview modules and downloadable reports
- [x] Add guarded offline support for published installs
- [x] Validate database security, dependency exposure, and signed-out responsive behavior
- [x] Add asset cost, installation-age, and active/inactive dashboard reporting
- [x] Add category, location, status, and installation-age dashboard filters
- [x] Export filtered dashboard figures, chart summaries, and asset list to CSV or PDF
- [x] Enable asset transfer creation, approval, rejection, completion, and tracking
- [x] Add serial, plant, company code, acquisition/book values, and filters to the Asset register
- [x] Show plant, cost center, equipment, and capitalization year on public QR pages
- [x] Redesign the enterprise login screen and verify its controls
- [x] Add filtered asset selection, QR preview, PNG download, and printable PDF label sheets
- [ ] Review the next equipment QR-label requirements — awaiting user feedback on the Assets screen
- [ ] Review standalone and SAP/other ERP connection screens — awaiting screen-by-screen requirements and integration access
- [ ] Review user management, settings, support, and help screens — awaiting screen-by-screen requirements
- [x] Validate signed-in asset selection and QR-label PDF download
- [x] Build and verify inline Add asset and Edit asset screens
- [x] Add and verify Excel asset upload with a template and validation preview
- [x] Make the Excel template directly downloadable from Asset Master and verify filled-template upload
- [x] Remove the Scan QR screen and navigation while preserving asset QR labels and public details
- [x] Connect QR digital profiles to Asset details and photographed breakdown reports in Service requests
- [ ] Validate remaining onboarding and lifecycle workflows — awaiting their screen-by-screen review

- [x] Improve Service requests totals, filters, request register, and detailed photo review without changing request workflows
- [x] Categories module: searchable list, add/edit, delete blocked when assets reference it (race-safe database guard)

- [x] Locations module: add, edit, deactivate, hierarchy checks, delete safeguard, inactive locations hidden from new choices
- [x] Employees module: add, edit, search, deactivate/reactivate, duplicate codes, manager loops, delete safeguard, inactive employees hidden from new choices
