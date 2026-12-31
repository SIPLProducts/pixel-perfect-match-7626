# HBL sidebar and four-screen minimum value
- [x] Reuse HBL wordmark and Asset Portal label in shared sidebar.
- [x] Verified HBL sidebar expanded/collapsed, dark and mobile; 28 cutoff regressions passed including 0.02, and complete dist prepared.
- [ ] Verify Quality active read functions and apply existing cutoff migration if missing — waits on owner’s Quality SQL output/access.

# Fixed CWIP selection columns
- [x] Keep checkbox and Asset ID fixed side by side in the shared CWIP table.
- [x] Verified register and dashboard detail horizontal scrolling, no overlap, individual selection and Select all at 1280×1800, 949×495 and 390×844, plus dark mode; 10 CWIP regressions passed and complete dist prepared.

# Chart labels and table Edit column
- [x] Remove bottom year/count pills and retain accessible chart tooltips.
- [x] Remove Asset master Edit column; retain detail editing and table alignment.
- [x] Verify both overview/detail charts, four PDFs, keyboard tooltips, detail editing, selection, table export and empty alignment; 55 tests passed and complete dist prepared.

# Screen-fit visibility update
- [x] Group three CWIP charts in one laptop row and use distinct slim year/month bars.
- [x] Tighten workspace typography and spacing without hiding data.
- [x] Verify twelve workspace screens, overview/detail charts, eight downloads and 55 regressions; prepare complete dist.

# Consistent headings and naturally wrapping tiles
- [x] Keep one screen name on the left and existing main actions on the right across workspace screens.
- [x] Fill tile rows by available width, with All assets first and extra tiles wrapping naturally.
- [x] Verify all screen headings, right-side controls, Add/Create/Upload/Export, desktop/mobile and sidebar layouts, eight dashboard downloads and 59 regressions; prepare complete dist.

# Compact workspace presentation
- [x] Add complete, scoped CWIP monthly summaries (0061).
- [x] Compact filters, two-row dashboard tiles, paired year/month cards and workspace tables.
- [x] Verify 64 monthly/dashboard/QR regressions, all workspace lists, 13-tile stress, desktop/mobile/dark layouts and eight overview/detail downloads.
- [x] Prepare complete dist and Quality/Production migration instructions.

# Login header and success feedback
- [x] Remove subtitle, update success wording and green Sign in arrow; remove final decorative arc.
- [x] Add green success and red failure ring/icon; clear failures on edit/retry.
- [x] Verify full brochure, desktop/mobile layouts, 11 login regressions and prepare complete dist.

# HBL logo and login controls
- [x] Replace header logo and favicon; remove invitation text and duplicate recovery link.
- [x] Add green Login arrow hover/focus feedback; verify controlled pending/failure/30-second timeout/success completion with real session installation.
- [x] Check desktop/mobile layouts and 11 login regressions; prepare complete dist.

# Screen-fit HBL login
- [x] Fit laptop/desktop login without scrolling and show the entire brochure with surrounding space.
- [x] Verify 949×495, 1280×720 and 1280×1800 login/password/recovery/light-dark views, mobile stacking and complete brochure; prepare complete dist.

# Reel-style HBL login
- [x] Match reference-frame stepped login, coral ring, dots, circular action and theme slider.
- [x] Apply 40/60 desktop panels and full-cover brochure with space on all four sides.
- [x] Verify login/recovery, desktop/mobile layouts and prepare complete dist; 36 regression tests passed.

# HBL login presentation
- [x] Apply HBL wording, unchanged field labels, light/dark soft-shadow form and corporate brochure.
- [x] Verify desktop/mobile light and dark login, brochure loading, password visibility and recovery; 33 regression tests passed and complete dist prepared.

# QR sticker consistency, password guidance and account recovery
- [x] Use one bold font size for every Asset/CWIP sticker block while preserving 2px gaps and all outputs.
- [x] Add Create/Edit user password guidance and SAP-code-or-email recovery through secure email links.
- [x] Run 48 regression tests, verify both user forms and recovery, check all label outputs and prepare the complete dist folder.

# Bold QR stickers with 2px spacing
- [x] Make every sticker text block bold with 2px spacing in Assets and CWIP preview, PDF and print.
- [x] Verify both registers and generated printer/PDF output; 23 tests passed and updated complete dist prepared.

# QR sticker consistency
- [x] Match 1px text-block gaps and shared wrapping in Asset/CWIP preview, PDF and print.
- [x] Verify both registers’ single/batch labels, mobile previews, PDF downloads, all print sizes and seven-field QR decoding; 23 tests passed and complete dist prepared.
- [ ] Physical printer/scanner and private Quality/Production checks require the owner’s devices and servers (not available here).

# Dashboard tile detail screens and downloads
- [x] Add selected-tile screens with related cards, matching tables and Back restoration on both dashboards.
- [x] Separate complete-table Excel from cards-only PDF downloads on overview and detail screens.
- [x] Test navigation/export rules (70 tests passed), verify both detail screens and all eight downloads, inspect PDF/workbook output, and prepare the complete dist folder.

# End book val cutoff: 1.00 and above
- [x] Apply the shared Asset and CWIP minimum-value rule without deleting records.
- [x] Test 0.99, exactly 1.00 and 1.01 across summaries, pages, options and QR reads (26 tests passed).
- [x] Verify all four running screens and document Quality/Production SQL deployment.

# Dashboard and direct-text QR updates
- [x] Rename Top 20 Equipments and align its report/download wording.
- [x] Group Asset and CWIP year-wise cards into pre-2000, decade and five-year bars.
- [x] Encode seven Asset/CWIP details directly in every QR preview and output.
- [x] Run regression tests and verify the dashboard cards and QR labels in the running app (47 tests passed).

# Positive End book val visibility
- [x] Filter shared Asset and CWIP reads before pagination and summaries without deleting records.
- [x] Test positive, zero, negative and missing values, counts, pages and retained scope (26 tests passed).
- [x] Verify application checks and document Quality/Production SQL deployment; all four running screens checked as the affected user.

# Completed: IN95 scope for every permitted role
- [x] Apply IN95-only CWIP class scope while preserving Plants, Profit centres and screen permissions.
- [x] Test summaries, pages, counts, QR access and user choices for system/custom roles (50 regression tests passed).
- [x] Update Quality/Production deployment instructions; verify database change, dropdown in the running app and successful application checks.

## Completed: CWIP access parity for Quality and Production
- [x] Align empty/legacy CWIP scope with Assets without clearing explicit assignments.
- [x] Include both registers in user access choices and distinguish explicit selections from unrestricted access.
- [x] Verify viewer reads, cross-tenant safety, UI and typecheck; document both server deployments.

## Completed: asset table gateway request size
- [x] Split shared Dashboard/Assets/export row lookups into bounded ID batches while preserving scope and order.
- [x] Verify short responses, gateway-sized requests, failed batches, and typecheck (9 tests passed).

## Completed: visible dist server deployment
- [x] Add cross-platform server build scripts targeting dist without changing hosted builds.
- [x] Document Quality/Production folder backups and safe PM2 entry-point switching.
- [x] Verify a complete Node server build, browser assets, final offline-support files and successful typecheck.

## Completed: CWIP count and Asset Dashboard name
- [x] Add the accessible CWIP total beside its sidebar entry.
- [x] Rename main Dashboard labels to Asset Dashboard without changing navigation or permissions.
- [x] Verify count scope and all-status totals with 11 CWIP tests; browser checks confirmed 475 records, filter independence, renamed labels/title and collapsed sidebar.

## Completed: CWIP QR labels
- [x] Add stable CWIP QR identities and separate protected output history.
- [x] Match Assets table selection and details QR label actions.
- [x] Reuse label sizes, PDF/PNG/print outputs and verify counts/history.
- [x] Add and verify sign-in-protected CWIP scan details.
- [x] Run 26 QR/CWIP regression tests and browser checks; deployment guidance saved in cwip-qr-deployment.md.

## Blocked external checks
- Quality/Production deployment and private-network SAP sync require the owner's servers.
- WhatsApp automatic notifications require a business connection, owner consent and approved templates.
