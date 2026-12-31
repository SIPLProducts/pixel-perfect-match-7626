# End book val 1.00 and above — Quality and Production

Asset Dashboard, Assets, CWIP Dashboard and CWIP now show only records with End book val greater than or equal to 1.00. This includes decimal values such as 1.00, 1.01 and 2.50. Values from 0.01 through 0.99, zero, negative, blank and invalid values are hidden but remain saved. SAP sync and existing role, Plant, Profit centre and Asset class restrictions are unchanged.

Counts, charts, tables, pagination and matching downloads use the same cutoff. Because this changes the shared Asset read function, Reports downloads that use that function follow the same rule. User administration choices still use the full saved registers.

## Deploy

Upload `drizzle/migrations/0060_end_book_value_minimum_one.sql` to the respective Quality/Production migrations folders and run it in each environment's SQL Editor as the database function owner. Migration 0059 must already be applied; if it is not, run `0059_positive_end_book_value_visibility.sql` first.

On these self-hosted servers the earlier ownership check reported `supabase_admin`. Do not alter function ownership or access rules to bypass that requirement. Running as `postgres` previously failed with “must be owner of function”; use the SQL Editor's privileged connection instead, or an authorized owner connection without sharing its password.

The migration reloads the API schema cache. No new dist upload, PM2 restart, middleware restart or nginx reload is needed. Refresh all four screens after applying it.

## Verify

```sql
SELECT
 position('AND public.asset_read_number(f."End book val") >= 1' in pg_get_functiondef('public.asset_read_data(jsonb,text,integer,integer)'::regprocedure)) > 0 AS assets_minimum_one_rule,
 position('a.end_book_value >= 1 AND' in pg_get_functiondef('public.cwip_read_data(jsonb,text,integer,integer)'::regprocedure)) > 0 AS cwip_minimum_one_rule;
```

Both should return true. Check all four screens as an affected user: exactly 1.00 and larger decimal values must appear, while 0.99 and smaller values must not. Also check counts and Excel downloads. Private Quality and Production servers cannot be verified from this workspace.
