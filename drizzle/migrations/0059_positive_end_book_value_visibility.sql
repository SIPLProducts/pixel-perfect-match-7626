-- Filter reads, never delete or rewrite the saved SAP records.
DO $asset_positive$
DECLARE definition text; anchor text := 'WHERE a.organization_id=org'; predicate text := 'AND public.asset_read_number(f."End book val") > 0';
BEGIN
 definition := pg_get_functiondef('public.asset_read_data(jsonb,text,integer,integer)'::regprocedure);
 IF strpos(definition,predicate)=0 THEN
  IF strpos(definition,anchor)=0 THEN RAISE EXCEPTION 'Expected asset read query is missing; apply migration 0052 first'; END IF;
  EXECUTE replace(definition,anchor,anchor || E'\n ' || predicate);
 END IF;
END $asset_positive$;
--> statement-breakpoint
DO $cwip_positive$
DECLARE definition text; anchor text := 'SELECT a.* FROM public.cwip_assets a WHERE'; predicate text := 'a.end_book_value > 0 AND';
BEGIN
 definition := pg_get_functiondef('public.cwip_read_data(jsonb,text,integer,integer)'::regprocedure);
 IF strpos(definition,predicate)=0 THEN
  IF strpos(definition,anchor)=0 THEN RAISE EXCEPTION 'Expected CWIP read query is missing; apply migration 0055 first'; END IF;
  EXECUTE replace(definition,anchor,anchor || E'\n ' || predicate);
 END IF;
END $cwip_positive$;
--> statement-breakpoint
NOTIFY pgrst, 'reload schema';