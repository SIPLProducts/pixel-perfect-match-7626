# QR sticker text consistency and user password guidance

## Requested result
- Make every text line on Asset and CWIP QR stickers use the same bold weight and the same font size on a given label, so no line looks lighter than another.
- Keep the existing 2px gap after each text block: asset number, complete description, Plant, Capitalized on, and serial number where that size includes it.
- Keep preview, downloaded PDF and browser printing visually consistent, without changing the seven-field direct-text QR payload.
- In Create user and Edit user, explain that a saved password cannot be displayed. Make clear that a password can be set while creating a user and changed while editing a user.

## Confirmed current behavior
- `labelTextLayout` already marks every sticker block bold and applies a shared 2px gap, but the asset number, description and metadata use different font sizes. Long metadata can also be reduced separately, making those lines look thinner.
- The preview, PDF and print document all consume the shared label layout, so the text-size rule can be corrected in one place.
- Create user and Edit user share `CreateUserDialog`. Creation requires Password and Confirm password; editing provides optional New password and Confirm new password, and leaving them blank keeps the current password.
- The existing update function changes a password only when a new one is supplied. It does not read or return the current password, so no backend change is needed to add the explanatory message.

## Implementation order
1. Replace the separate asset-number, description and metadata font sizes with one shared text size per label. Apply bold weight 700 to every block in preview, PDF and print. If a long record needs fitting, adjust the common size for the whole label or wrap within the existing layout; do not shrink only Plant, Capitalized on or serial number.
2. Preserve the 2px block gap, current sticker dimensions, QR size, plant/date wording and full record values. Keep the direct-text QR content and legacy URL scan behavior unchanged.
3. Add one clear password note to the shared user form in both modes: saved passwords cannot be displayed; a password can be set during creation and changed during editing. Retain the existing password fields, show/hide buttons for typed text, confirmation validation, optional blank edit behavior and required-change-at-sign-in option.
4. Extend the label tests to require identical font size and bold weight across every block, while retaining the existing 2px-gap, wrapping, metadata and QR-payload checks. Do not add copy or styling snapshot tests for the password message.
5. Verify in the running app: Create user and Edit user show the message and their respective password fields; Asset and CWIP labels show uniformly bold text at all three sizes; downloaded PDFs and generated print documents use the same treatment. Physical printing remains a separate on-site check.

## Technical details
- Update `src/lib/asset-labels.ts` for the shared text sizing and `src/components/asset360/label-dialog.tsx` only if the preview needs to consume the revised shared values.
- Update the shared form in `src/components/asset360/users.tsx`; do not add password storage, password retrieval, a second account system or a new authentication flow.
- Keep all existing authorization, workspace isolation and user-management safeguards unchanged.
- No database migration or SQL deployment is required.

## Deployment
Prepare the updated complete `dist` for Quality/Production using the existing dated-backup, upload and restart procedure. Report private-server deployment and physical printer verification as pending until they are performed there.
