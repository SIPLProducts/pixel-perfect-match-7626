# HBL login logo update

## Changes
- Replace the blue app icon and separate “HBL” heading in the left login header with the uploaded maroon HBL logo.
- Display the complete logo without stretching or cropping, at a size that preserves the screen-height fit.
- Keep “Workspace access to Assets web portal management” below the logo and retain the light/dark switch.
- Remove “New to Asset360? Ask your workspace administrator for an invitation.” from the login card.
- Keep the Forgot password view’s “Back to sign in” button.
- Use the same uploaded logo for the browser-tab icon, padded to a square without distorting the wordmark.

## Preserve
- The 40% left / 60% right desktop layout, complete brochure and surrounding space.
- Existing field labels, stepped sign-in, Google sign-in and secure password recovery.
- Existing accounts, permissions and other workspace branding.

## Technical details
- Register the upload as a Lovable asset and reference its pointer from the public auth page, using the existing private-deployment asset URL approach.
- Update only the login header and invitation-message presentation, plus the favicon image. The root page already references `/favicon.png`.
- Adjust login-only logo sizing for compact screens and ensure visibility in both appearance modes without recoloring the logo.
- No SQL or authentication changes are required.

## Verification and deployment
- Check logo loading and proportions, absence of the old icon/heading and invitation sentence, and preservation of the subtitle and recovery Back button.
- Check light/dark views at 949 × 495 and desktop sizes without scrolling; check the stacked mobile layout and full brochure.
- Run the existing login regression tests and application checks.
- Prepare the complete updated `dist` folder and refresh Quality/Production deployment instructions.