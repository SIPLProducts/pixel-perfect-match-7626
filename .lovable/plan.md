# Login header and final arrow update

## Changes
- Remove “Workspace access to Assets web portal management” from beneath the HBL logo.
- Keep “You’re in” and change its supporting text to “Click to Sign in securely”.
- On the final success screen, keep the circular arrow at rest and expand it to a green “Sign in →” button on hover or keyboard focus. This wording matches “Click to Sign in securely”; earlier arrows keep their existing behavior.
- Remove the decorative partial circle around the final arrow. Keep the checkmark ring above the heading.
- After successful authentication, make both the checkmark and its complete surrounding circle green.
- When a username/password sign-in attempt fails, show a red failure icon and red surrounding circle with a clear error message. Do not identify which credential is wrong. Clear the failure feedback when the user edits the credentials or retries.
- Preserve the existing action: the final arrow opens the workspace after successful authentication.
- Size the right-side brochure as large as possible within its 60% panel while showing every photo and the bottom caption without cropping or stretching. Keep space around it; unused space above or below is acceptable.

## Preserve
- Uploaded HBL logo, full uncropped brochure, 40% / 60% desktop layout and screen-height fit.
- Email or username and Password labels, stepped sign-in, light/dark switch, Google sign-in and separate Forgot password tab.
- Existing authentication, request deadline and retry behavior. No account or database changes.

## Technical details
- Update the header and success copy in the public auth page.
- Enable the existing green expanding arrow style for the success step, using the label “Sign in”.
- Remove the success-arrow SVG and its unused arc styles.
- Give the fingerprint/checkmark indicator explicit neutral, pending, success and failure presentations, using the existing authentication result. Success uses a green checkmark/full ring; failure uses a red failure icon/full ring. Keep pending distinct from the decorative step progress.
- Keep proportional image containment in the right panel, fitting the complete brochure within the available width and height.

## Verification
- Check the header and both appearance modes at 949 × 495 and 1280 × 1800; confirm no desktop scrolling or brochure cropping.
- Check the final arrow at rest, on hover and keyboard focus; confirm green “Sign in →”, no partial arc and working workspace navigation.
- Check green success and red failure indicators in light and dark modes. Exercise rejected email and username sign-in attempts, then edit/retry to confirm the error presentation clears.
- Verify pending and failed sign-in still clear correctly, and success is shown only after authentication.
- Run the existing login tests and check the latest build results.
- Prepare the complete deployment output for Quality/Production; no SQL is required.