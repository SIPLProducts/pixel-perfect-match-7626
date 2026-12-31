# HBL login logo and controls update

## Changes
- Replace the blue app icon and separate “HBL” heading in the left login header with the uploaded maroon HBL logo.
- Display the complete logo without stretching or cropping, at a size that preserves the screen-height fit.
- Keep “Workspace access to Assets web portal management” below the logo and retain the light/dark switch.
- Remove “New to Asset360? Ask your workspace administrator for an invitation.” from the login card.
- Keep the Forgot password view’s “Back to sign in” button.
- Remove the duplicate “Forgot password?” link next to Password in the Sign in step; retain the separate Forgot password tab.
- On hover or keyboard focus, expand the sign-in arrow to show “Login →” with a green background and readable contrasting text. Preserve the identifier-to-password action and actual authentication action; keep the recovery button’s recovery wording.
- Use the same uploaded logo for the browser-tab icon, padded to a square without distorting the wordmark.

## Spinner investigation
- The supplied screenshot shows the password-step fingerprint ring with a coral arc and an arrow button, not the loading spinner. The current ring represents progress through the login steps and is not a continuously spinning loader.
- The recorded username sign-in and subsequent account request both returned successfully. These results do not establish why a spinner might remain on the page.
- First reproduce actual sign-in completion in the running app and trace the loading state through authentication, session installation and the success screen. Fix any confirmed issue rather than assuming the fingerprint arc means authentication is stuck.
- Ensure pending requests end in success or a clear retryable error, never an indefinitely disabled button. Keep progress and pending indicators visually distinct, and do not show success before authentication completes.

## Preserve
- The 40% left / 60% right desktop layout, complete brochure and surrounding space.
- Existing field labels, stepped sign-in, Google sign-in and secure password recovery.
- Existing accounts, permissions and other workspace branding.

## Technical details
- Register the upload as a Lovable asset and reference its pointer from the public auth page, using the existing private-deployment asset URL approach.
- Update the login header, invitation-message presentation, duplicate recovery link and arrow feedback, plus the favicon image. The root page already references `/favicon.png`.
- Adjust login-only logo sizing for compact screens and ensure visibility in both appearance modes without recoloring the logo.
- No SQL, account-system or authentication-setting changes are planned. Any spinner fix must preserve existing sign-in and secure recovery behavior.

## Verification and deployment
- Check logo loading and proportions, absence of the old icon/heading and invitation sentence, and preservation of the subtitle and recovery Back button.
- Check that Password has no duplicate Forgot password link, while the separate tab still opens recovery.
- Check “Login →” and green feedback on hover and keyboard focus, plus usable touch controls.
- Exercise pending, failed and successful sign-in; add a small regression test for any confirmed loading-state fix and verify it in the running app.
- Check light/dark views at 949 × 495 and desktop sizes without scrolling; check the stacked mobile layout and full brochure.
- Run the existing login regression tests and application checks.
- Prepare the complete updated `dist` folder and refresh Quality/Production deployment instructions.