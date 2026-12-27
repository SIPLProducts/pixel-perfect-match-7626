# CWIP sidebar count and Asset Dashboard name

## Changes
1. Add a count badge beside **CWIP** in the sidebar, matching the existing **Assets** badge’s appearance and number formatting.
2. Show the total CWIP records accessible to the signed-in user, across all statuses—not just the displayed page or current table filters. This follows the Assets badge’s total-register behaviour.
3. Load the count through the existing protected CWIP read, requesting only one row plus its total; do not download the register or add loading text/cards. Leave the badge blank until the count arrives rather than displaying a misleading zero, and display zero when the confirmed total is zero.
4. Keep the count in the existing user-scoped CWIP cache and refresh after CWIP sync, normal workspace refresh and the existing periodic refresh pattern. Do not fetch CWIP counts for users without CWIP View access.
5. Rename the main **Dashboard** to **Asset Dashboard** in the sidebar, page heading, displayed filter heading and Users & Access screen label. Update the browser-page title to match.
6. Keep **CWIP Dashboard** unchanged. Keep the existing dashboard address, permission identifiers, charts, figures, exports and navigation behaviour unchanged.

## Confirmed current state
- Assets already displays a sidebar badge sourced from the accessible register total.
- CWIP has a sidebar entry but no badge.
- The existing CWIP page read returns an exact total alongside paged rows and applies workspace/user access restrictions.
- The main Dashboard name appears in the sidebar, page heading, filter heading, Users & Access labels and page metadata.

## Verification
- Browser-check the CWIP badge against the existing CWIP read total, including after navigating away from CWIP.
- Confirm changing CWIP table filters does not change the total-register sidebar badge.
- Check the renamed sidebar item and main page heading, browser title and Users & Access label.
- Check sidebar readability at the user’s 1188 × 679 screen size and in the collapsed sidebar.
- Run relevant CWIP access/count tests and confirm a clean build.

## Deployment
No migration or middleware change is needed. The hosted live app receives the change on the next publish; self-hosted Quality and Production need the updated complete app output and an app restart.
