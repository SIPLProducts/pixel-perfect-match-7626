# HBL login presentation

## Goal
Refresh the login page using the uploaded corporate brochure and the soft-shadow login references, without changing account access or password recovery.

## Design and wording
- Keep the login form on the left and replace the current right-side campus picture with `Corporate_Brochure_01.jpg`.
- Display **HBL** as the login brand and **Workspace access to Assets web portal management** as the supporting text. Limit this rename to the login page, not the rest of the app.
- Keep the existing field labels exactly **Email or username** and **Password**, and retain other control labels unless explicitly requested otherwise.
- Replace **Sign in to your HBL Asset360 workspace.** with **Sign in to your Asset web portal**.
- Use a rounded, softly raised login card with recessed rounded inputs, restrained shadows and clear typography inspired by the screenshots.
- Start in light mode and provide an accessible sun/moon switch for the matching dark charcoal appearance. This switch affects the login page only.
- Use the existing blue-to-violet brand accents instead of introducing the reference’s orange as an app-wide color.
- Provide **Sign in** and **Forgot password** controls in the reference’s segmented style. The reference’s Join position opens password recovery, not registration.
- Keep both identifier and password fields visible together for sign-in. Do not copy the reference’s fingerprint artwork as a working biometric feature or show a successful sign-in until authentication succeeds.
- Preserve the brochure’s complete collage and bottom caption with a contained image treatment, rather than cropping it to a tall photograph.
- On narrow screens, prioritize the login form and show a compact brochure section without squeezing fields or requiring horizontal scrolling.
- Use brief focus, press and theme transitions; respect reduced-motion preferences. Do not embed the Instagram reel or add an autoplay video.

## Existing behavior to preserve
The current public `/auth` page supports email/username sign-in, Google sign-in and SAP-code/username-or-email recovery. Keep these handlers, existing Cloud accounts and profiles unchanged.

Forgot password continues to send a secure recovery link to the account email with a generic confirmation. Keep the existing reset-password page and its secure-link requirements. Retain password visibility, Caps Lock guidance, errors, pending states and the administrator-invitation message.

## Implementation order
1. Register the uploaded brochure as an app asset; use the other screenshots only as design references.
2. Apply login-scoped light/dark colors, raised-card shadows and recessed-control treatments.
3. Update the left-side layout, HBL wording and segmented Sign in/Forgot password controls.
4. Replace the campus artwork with the brochure and adapt the layout for smaller screens.
5. Preserve Google sign-in behavior while rendering its official multicolor logo and compliant button appearance.
6. Check the revised page and prepare the complete deployment folder.

## Technical details
- Presentation changes stay in `src/routes/auth.tsx`, login-specific styles in `src/styles.css`, and an asset pointer under `src/assets`.
- Use semantic design tokens and isolate login theme state so it does not change workspace screens.
- Load the first-screen brochure with reserved dimensions and high priority. Verify the asset URL also resolves in the self-hosted deployment; package a supported self-hosted image path if necessary.
- Update the login page’s title and description to match HBL wording without rebranding unrelated pages.
- No account-system changes, schema migrations, authentication settings or recovery-server changes are planned.

## Verification
- Check light and dark appearance, theme switching and legibility at desktop and narrow widths.
- Confirm the unchanged **Email or username** and **Password** labels and exact **Sign in to your Asset web portal** introduction.
- Check Sign in/Forgot password switching, keyboard focus, password visibility, error and confirmation messages.
- Confirm SAP code and email recovery retain generic confirmation and missing recovery links still cannot open a usable reset form.
- Verify the brochure is complete, sharp and reachable, with no missing assets or overflow.
- Run relevant existing tests and confirm the latest build checks are clean.
- A real recovery email, real Google sign-in and private Quality/Production deployment remain dependent on those environments and accounts.

## Deployment
Prepare a complete visible `dist` folder using the existing `npm run build:static` workflow. Deploy both public and server contents together to Quality/Production after renaming the old folder to a dated backup and restarting the app. No SQL is required.

## Reference limitation
The uploaded screenshots establish the visual direction. The Instagram page exposed the description mentioning soft shadows, micro-interactions and light-to-dark mode, but did not expose playable video, so exact reel timing is not confirmed.
