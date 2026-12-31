-- Raise the existing visibility cutoff without deleting or rewriting saved records.
DO $asset_minimum_one$
DECLARE definition text; previous text := 'AND public.asset_read_number(f."End book val") > 0'; predicate text := 'AND public.asset_read_number(f."End book val") >= 1';
BEGIN
 definition := pg_get_functiondef('public.asset_read_data(jsonb,text,integer,integer)'::regprocedure);
 IF strpos(definition,predicate)=0 THEN
  IF strpos(definition,previous)=0 THEN RAISE EXCEPTION 'Expected positive Asset read rule is missing; apply migration 0059 first'; END IF;
  EXECUTE replace(definition,previous,predicate);
 END IF;
END $asset_minimum_one$;
--> statement-breakpoint
DO $cwip_minimum_one$
DECLARE definition text; previous text := 'a.end_book_value > 0 AND'; predicate text := 'a.end_book_value >= 1 AND';
BEGIN
 definition := pg_get_functiondef('public.cwip_read_data(jsonb,text,integer,integer)'::regprocedure);
 IF strpos(definition,predicate)=0 THEN
  IF strpos(definition,previous)=0 THEN RAISE EXCEPTION 'Expected positive CWIP read rule is missing; apply migration 0059 first'; END IF;
  EXECUTE replace(definition,previous,predicate);
 END IF;
END $cwip_minimum_one$;
--> statement-breakpoint
NOTIFY pgrst, 'reload schema';