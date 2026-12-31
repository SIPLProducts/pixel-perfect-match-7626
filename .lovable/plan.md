# End book value visibility and HBL sidebar

## Goal
Hide End book val below 1.00 consistently on Asset Dashboard, Assets, CWIP Dashboard and CWIP, and replace sidebar branding with the existing HBL logo and “Asset Portal”.

## Confirmed findings
- The supplied screenshot is from Quality at `10.10.4.165:8085/cwip`. It shows 0.02, 0.20, 0.48 and 0.24, which must be hidden under the agreed rule.
- The matching records in Lovable Cloud contain these exact values in both the typed End book value and SAP BTR17 field. This is not a formatting or rounding problem.
- Lovable Cloud's current `cwip_read_data` filters on `a.end_book_value >= 1`. The table's `cwip_qr_page_data` delegates to that function, so it retains the cutoff.
- Quality's active function and deployed version cannot be inspected from here. Missing/overwritten SQL or an older deployed read path remain possibilities, not confirmed causes.
- The sidebar currently uses a blue A icon, “HBL Asset360” and “Asset lifecycle”. The uploaded HBL wordmark and matching favicon already exist.

## Implementation order
1. Verify Quality's active cutoff before changing it. Check both the Asset and CWIP read functions and confirm the CWIP table wrapper delegates to the filtered read function.
2. If Quality lacks the minimum-one rule, apply the existing migration 0060 as the authorized function owner, with 0059 first only if required. Preserve the monthly summary added by 0061. Do not delete low-value rows or modify SAP values.
3. If the cutoff is present, inspect Quality's table request and deployed server read path to identify why it bypasses the rule. Fix the confirmed path rather than hiding rows only in the browser, which would leave counts and downloads incorrect.
4. Replace the sidebar's blue A icon and old product text with the existing maroon HBL wordmark and “Asset Portal”. Preserve the wordmark proportions. Keep it visible in collapsed navigation and the phone menu, with accessible naming. Reuse the existing matching favicon.
5. Check all four screens, pagination, counts, charts and Excel exports: 0.02 and 0.99 are excluded; 1.00 and 1.01 are included. Retain existing tenant and role restrictions.
6. Check sidebar expanded/collapsed, desktop/phone and light/dark appearances. Prepare the complete deployment output for the branding update. Quality deployment and verification wait on access or the user's supplied server output.

## Quality verification query
Run in Quality's SQL Editor:

```sql
SELECT
 position('AND public.asset_read_number(f."End book val") >= 1'
   in pg_get_functiondef('public.asset_read_data(jsonb,text,integer,integer)'::regprocedure)) > 0
   AS assets_minimum_one_rule,
 position('a.end_book_value >= 1 AND'
   in pg_get_functiondef('public.cwip_read_data(jsonb,text,integer,integer)'::regprocedure)) > 0
   AS cwip_minimum_one_rule;

SELECT pg_get_functiondef(
 'public.cwip_qr_page_data(jsonb,integer,integer)'::regprocedure
);
```

Both cutoff flags should be true. The wrapper should call `public.cwip_read_data` for page data.

## Technical scope
- Sidebar presentation: `src/components/asset360/workspace.tsx`, reusing `src/assets/hbl-wordmark.png.asset.json`.
- Existing cutoff deployment: `drizzle/migrations/0059_positive_end_book_value_visibility.sql` and `0060_end_book_value_minimum_one.sql`.
- No new schema change is planned unless the Quality verification identifies a different read path requiring a correction.
- No login, QR sticker, authentication, sync or permission changes.
