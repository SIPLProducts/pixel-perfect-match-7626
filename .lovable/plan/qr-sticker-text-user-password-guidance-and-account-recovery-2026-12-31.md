# QR sticker text, user password guidance and account recovery

## Requested result
- Make every text line on Asset and CWIP QR stickers use the same bold weight and the same font size on a given label, so no line looks lighter than another.
- Keep the existing 2px gap after each text block: asset number, complete description, Plant, Capitalized on, and serial number where that size includes it.
- Keep preview, downloaded PDF and browser printing visually consistent, without changing the seven-field direct-text QR payload.
- In Create user and Edit user, explain that a saved password cannot be displayed. Make clear that a password can be set while creating a user and changed while editing a user.
- On Forgot password, accept the user’s SAP code (the existing Username, such as `0056`) or email. Send a recovery link to that account’s email; clicking the link opens the existing reset-password screen, where the user sets a new password. Entering an identifier alone must never reset a password.

## Confirmed current behavior
- `labelTextLayout` already marks every sticker block bold and applies a shared 2px gap, but the asset number, description and metadata use different font sizes. Long metadata can also be reduced separately, making those lines look thinner.
- The preview, PDF and print document all consume the shared label layout, so the text-size rule can be corrected in one place.
- Create user and Edit user share `CreateUserDialog`. Creation requires Password and Confirm password; editing provides optional New password and Confirm new password, and leaving them blank keeps the current password.
- The existing update function changes a password only when a new one is supplied. It does not read or return the current password, so no backend change is needed to add the explanatory message.
- Forgot password currently accepts only an email and calls the recovery-email request directly. A value such as `0056` is therefore treated as an email and cannot start recovery.
- Sign-in already accepts email or username. Its server-side username lookup resolves the account without exposing its email to the browser.
- The public `/reset-password` route already exists. It recognizes recovery links, requires the resulting valid session and lets the user set a new password.

## Implementation order
1. Replace the separate asset-number, description and metadata font sizes with one shared text size per label. Apply bold weight 700 to every block in preview, PDF and print. If a long record needs fitting, adjust the common size for the whole label or wrap within the existing layout; do not shrink only Plant, Capitalized on or serial number.
2. Preserve the 2px block gap, current sticker dimensions, QR size, plant/date wording and full record values. Keep the direct-text QR content and legacy URL scan behavior unchanged.
3. Add one clear password note to the shared user form in both modes: saved passwords cannot be displayed; a password can be set during creation and changed during editing. Retain the existing password fields, show/hide buttons for typed text, confirmation validation, optional blank edit behavior and required-change-at-sign-in option.
4. Change the Forgot password input to accept “SAP code (username) or email”, using a text input rather than email-only validation. Keep the current enterprise sign-in presentation and Back to sign in action.
5. Add a public recovery-request server function that parses the identifier with the existing email/username rules. For a username, resolve one matching account through the existing server-side profile lookup and obtain its email only on the server. For an email, use the supplied address directly. Request the Cloud Auth recovery email with a `/reset-password` redirect based on the request origin and the existing canonical fallback.
6. Return the same generic confirmation whether the identifier is unknown, ambiguous or valid, and never return the resolved email or account details. Keep the recovery link and reset page as the only way to set the password; do not add a direct reset after entering SAP code or email.
7. Preserve the existing `/reset-password` recovery validation and password update. Do not require the current password on a recovery-link reset. Keep first-login and invitation behavior unchanged.
8. Extend label tests for identical font size and bold weight across every block, retaining the 2px-gap, wrapping, metadata and QR-payload checks. Add identifier tests confirming `0056` is treated as a username and emails remain emails; do not add copy or styling snapshot tests.
9. Verify in the running app: Create user and Edit user show the message and their respective password fields; Forgot password accepts SAP code/username or email and shows the generic confirmation; Asset and CWIP labels show uniformly bold text at all three sizes; downloaded PDFs and generated print documents use the same treatment. Check the reset page with a valid recovery link where available. Physical printing and private-server email delivery remain separate deployment checks.

## Technical details
- Update `src/lib/asset-labels.ts` for the shared text sizing and `src/components/asset360/label-dialog.tsx` only if the preview needs to consume the revised shared values.
- Update the shared form in `src/components/asset360/users.tsx`; do not add password storage, password retrieval, a second account system or a new authentication flow.
- Update `src/routes/auth.tsx` for the recovery input and use a server function in `src/lib/sign-in.functions.ts`, with server-only account resolution in `src/lib/sign-in.server.ts`. Reuse `parseSignInIdentifier`; do not expose a profile-to-email lookup to anonymous browser code.
- Keep `src/routes/reset-password.tsx` public and its recovery-link checks intact; no new reset route is needed.
- Keep all existing authorization, workspace isolation and user-management safeguards unchanged.
- No database migration, SQL deployment or auth-setting change is required.

## Deployment
Prepare the updated complete `dist` for Quality/Production using the existing dated-backup, upload and restart procedure. Report private-server deployment, recovery-email delivery and physical printer verification as pending until they are performed there.
