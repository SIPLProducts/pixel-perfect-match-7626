# HBL login deployment

Deploy the complete dist folder (public and server together) to Quality and Production. Rename the existing dist folder to a dated backup before replacement, then restart the existing application process and refresh the browser. No SQL or authentication-setting changes are required.

The login uses HBL branding, the requested wording and unchanged Email or username / Password labels. It starts light and has a login-only dark-mode toggle. Forgot password keeps the secure email-link recovery flow.

The complete corporate brochure is served from a stable absolute asset URL on the published Lovable host, so private deployments do not require a local asset proxy. Those servers must be able to reach that HTTPS host; private-server connectivity has not been checked here.

Verified: desktop and mobile light/dark views, brochure image loading, field wording, password visibility, generic recovery confirmation and rejection of a reset page without a recovery link. 33 existing account/recovery tests passed. The complete server build succeeded.

Real Google sign-in, recovery-email delivery and deployment on private Quality/Production servers remain unverified.
