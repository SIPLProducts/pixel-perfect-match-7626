<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the authentication presentation in the public auth route and reuse existing Cloud accounts and profiles; visual redesigns must not introduce a second account system.
- Import PWA startup directly and catch failures so optional offline support cannot interrupt sign-in.
- Generate Asset and CWIP labels client-side via the shared label utility in fixed millimeter layouts; new QR payloads contain the seven scan fields as text, while legacy URL labels keep the existing origin resolution and scan pages.
- Use one inline asset form and shared validation for creation and editing; edits update the existing asset row without replacing its asset ID or QR identity.
- Store ERP register values in typed asset columns and share field metadata across the inline form and display; external asset numbers and location codes never replace application IDs or workspace references.
- Asset attachments use private tenant-and-asset-scoped storage, authenticated upload validation and fresh signed downloads; retrying failed attachments reuses the saved asset rather than creating another row.
- Parse Excel workbooks only in the browser and validate preview rows with the shared asset schema; bulk imports use an authenticated, tenant-scoped transaction to create assets and persistent QR tokens together without overwriting existing records.
- Define Excel template columns and upload mappings together, reuse shared ERP field metadata, and preserve legacy template headings as aliases; the import transaction must explicitly persist every editable asset field while generating fresh application identities.
- QR breakdown submissions derive asset and tenant identity from an active persistent token server-side; a restricted transaction records requests and events, and private photos are visible only to workspace members through expiring links.
- All workspace views share a user-keyed Query cache and a tenant-filtered Realtime subscription with reconnect/focus refresh and periodic fallback; this synchronizes saved records without exposing another user's cached workspace.
- Workspace collection reads paginate in stable order and server requests run in batches of at most six; this avoids truncated figures and the published runtime's connection limit.
- QR print counts and per-asset history come from an immutable tenant-scoped output ledger written by an idempotent authenticated transaction (print/PDF/PNG once per asset, not previews); names resolve via tenant-scoped profile reads, keeping the initiator ID when missing.
- Service request edits use an inline page with shared validation and tenant-scoped updated_at-checked saves; preserve asset, reporter, source and photo, reject stale saves, and keep the dialog read-only.
- Use one inline transfer form with shared validation; transfer edits lock the existing row, enforce tenant manager permissions and updated_at, preserve the asset and origin, reset approval, and record an asset event atomically.
- Transfer register, history and the Asset register's latest-transfer columns derive from live tenant-filtered transfers; completion stays in the assignment transaction, and current location/custodian come from the asset row so pending moves never look completed.
- Category, location and employee writes use authenticated server functions that derive the tenant from user_roles and restrict to manager roles; database delete triggers block removing referenced rows because ON DELETE SET NULL foreign keys would silently unlink them. Locations and employees are deactivated, never deleted, and inactive ones are filtered only from new choices via selectableLocations/selectableEmployees.
- Subdirectories may have their own AGENTS.md (e.g. src/components/qrmycar); read it before changing files there.
- Categories are two levels (parent_id on asset_categories); database triggers block loops, deeper nesting, cross-tenant parents and assets on parent categories, so assets and imports always use subcategories while existing IDs, prefixes and QR tokens stay untouched.
- Category Excel formats are fixed CDN files registered by stable template keys; workspaces link categories to keys (subcategories inherit the parent's link) and unmapped categories get a message, never a fallback file, so client category renames need no code changes.
- Add Asset is manual-only; SAP assets enter the register solely through Sync SAP on the Assets screen, keeping one entry path per source.
- User admin uses tenant-scoped has_screen_access and role_screen_permissions for UI and server checks. update_workspace_user atomically saves profiles and membership under an organization lock; preserve self/last-admin safeguards and separate account credentials.
- Dashboard figures use authenticated, profile-scoped SQL summaries; tables load visible pages and exports collect every matching row on demand, so opening a screen never requires the full register.
- Dashboard remains in src/components/asset360/dashboard/; dashboard Excel exports complete matching table rows, while PDF captures the shared tile/card renderers only, so selected-detail screens and downloads stay aligned.
- Asset read projections are generated from SAP/typed values on every asset write and decoded once per row; this preserves freshness while avoiding repeated SAP processing.
- SAP API Settings (src/lib/sap-api*.ts, components/asset360/sap-api/) is Super Admin/Admin only; SAP passwords and proxy secrets live in sap_secrets (service-role only) and the browser only sees saved flags, so credentials never reach the client.
- SAP sync uses ≤100-row CTE upserts and atomic tenant/run/index receipts for retries. Preserve SAP-number keys, manual assets and QR tokens; generate QR only on insert. Raw SAP status stays in sap_fields.
- Auto SAP sync follows sap_sync_schedules weekly slots (IST) via dueScheduledSlot, checked every 15 min (hosted cron / Node plugin) so each slot fires once.

- Use asset-filter-values.ts for code-based filter labels, matching and download summaries to keep selections consistent.
- CWIP QR tokens remain on CWIP rows and outputs use a separate immutable ledger; shared label renderers accept an explicit record kind so CWIP IDs never enter Assets tracking, and legacy URL scan details stay authenticated and profile-scoped.
- Workspace heading slots receive screen-owned titles and actions through React portals; keep action state and permission checks in their owning screens to avoid duplicate handlers.
