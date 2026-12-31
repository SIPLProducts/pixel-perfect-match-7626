# HBL login deployment

Deploy the complete dist folder (public and server together) to Quality and Production. Rename the existing dist folder to a dated backup before replacement, then restart the existing application process and refresh the browser. No SQL or authentication-setting changes are required.

The login uses HBL branding, the requested wording and unchanged Email or username / Password labels. It starts light and has a login-only dark-mode pill toggle. The form follows the uploaded reel frames with coral progress rings, fingerprint/checkmark, step dots and circular arrow; identifier, password and authenticated success are separate steps. Desktop uses 40% form / 60% brochure with 16–32px surrounding space and the complete image visible; mobile stacks the panels. Forgot password keeps the secure email-link recovery flow.

The uploaded maroon HBL wordmark replaces the blue header icon and separate HBL heading; its padded square copy is the browser-tab icon. The invitation sentence and duplicate Forgot password link beside Password are removed. Hover or keyboard focus expands the sign-in arrow into a green “Login →” button; the separate Forgot password tab and its Back control remain.

Login and recovery requests now have a 30-second deadline with a retryable error. The fingerprint arc is a step indicator, not a loading spinner. Controlled browser responses exercised pending, failure, timeout and success (using a real temporary session for session installation), confirming the spinner clears and controls are re-enabled. No cause for the previously reported stuck spinner was reproduced; real password entry and Google sign-in remain unverified. Eleven login regression tests passed.

The complete corporate brochure is served from a stable absolute asset URL on the published Lovable host, so private deployments do not require a local asset proxy. Those servers must be able to reach that HTTPS host; private-server connectivity has not been checked here.

Verified: desktop and mobile light/dark views, brochure image loading, field wording, password visibility, generic recovery confirmation and rejection of a reset page without a recovery link. 36 account/recovery/step tests passed. Sequential identifier/password entry, Back and the 40/60 cover-image layout were checked in the browser. The complete server build succeeded.

Real password and Google sign-in, recovery-email delivery and deployment on private Quality/Production servers remain unverified.

The Instagram reel could not be played directly here; the three uploaded video frames were used as the visual reference. The brochure now displays completely without cropping, including the outer columns and bottom caption. The 40/60 split applies from 768px width, with tighter spacing and a fingerprint beside the heading on short laptop/preview screens; narrower phones keep stacked panels. Browser checks confirmed no scrolling in identifier, password, recovery and dark views at 949×495, 1280×720 and 1280×1800; mobile retains vertical scrolling for the stacked panels. Complete dist rebuilt successfully.
