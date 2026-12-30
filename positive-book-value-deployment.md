# Positive End book val — Quality and Production

Asset Dashboard, Assets, CWIP Dashboard and CWIP now show only records with End book val strictly greater than zero. Their counts, charts, pages and matching downloads use the same rule. Zero, negative and missing values remain saved and SAP sync is unchanged. Existing role, Plant, Profit centre and Asset class restrictions still apply.

This changes the shared Asset read function, so downloads in Reports that use that function also exclude nonpositive records. User administration choices still use the full saved registers.

## Deploy

Upload only `drizzle/migrations/0059_positive_end_book_value_visibility.sql` to the respective Quality/Production migrations folders. This requires the existing Asset read function from 0052 and CWIP read function from 0055; retain the later CWIP scope updates 0057 and 0058.

Run the file in each environment's SQL Editor, as the database function owner. On these self-hosted servers the earlier ownership check reported `supabase_admin`. Do not alter function ownership or access rules to bypass that requirement. Running as `postgres` previously failed with “must be owner of function”; use the SQL Editor's privileged connection instead, or an authorized owner connection without sharing its password.

The migration reloads the API schema cache. No new dist upload, PM2 restart, middleware restart or nginx reload is needed for this change. Refresh all four screens after applying it.

## Verify

```sql
SELECT
 position('AND public.asset_read_number(f."End book val") > 0' in pg_get_functiondef('public.asset_read_data(jsonb,text,integer,integer)'::regprocedure)) > 0 AS assets_positive_rule,
 position('a.end_book_value > 0 AND' in pg_get_functiondef('public.cwip_read_data(jsonb,text,integer,integer)'::regprocedure)) > 0 AS cwip_positive_rule;
```

Both should return true. Check the four screens as an affected user, including counts and Excel downloads. Private Quality and Production servers cannot be verified from this workspace.
