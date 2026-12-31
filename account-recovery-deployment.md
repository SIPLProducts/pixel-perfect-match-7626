# User password guidance and account recovery

No SQL migration or authentication-setting change is required. Deploy the complete `dist` together with `dist/server/index.mjs` and `dist/public/`, using the existing dated-backup and PM2 restart procedure.

## Behavior to verify

- Create user and Edit user both explain that saved passwords cannot be displayed. Creation still requires a password; editing can set a new password, and blank fields keep the current password.
- On the sign-in page, choose **Forgot password?** and enter the user's SAP code (the existing Username, such as `0056`) or email.
- The app shows the same confirmation for known and unknown identifiers. It does not display the account email or whether the account exists.
- The recovery link goes to the account's email. Opening it must show the public `/reset-password` screen, where the user chooses a new password. Entering only a SAP code or email never resets a password directly.
- Previously issued recovery links and first-login/invitation behavior remain unchanged.

## Checks completed here

The running app accepted a nonexistent SAP code and a non-account email with the same generic confirmation; the public reset page refused a missing recovery link. Create user and Edit user showed the new guidance and their correct password fields, and the edit show/hide control worked without saving changes. Identifier, recovery-link, user-validation and label regression tests passed.

A real recovery email and its final reset on Quality/Production remain unverified here. Test those with a known account whose mailbox you can access after deployment.
