DO $cwip_monthly$
DECLARE definition text; anchor text := 'UNION ALL SELECT ''years'','; monthly text := 'UNION ALL SELECT ''months'',to_char(capitalized_on,''YYYY-MM''),''Month'',count(*),sum(end_book_value) FROM matching WHERE capitalized_on IS NOT NULL GROUP BY to_char(capitalized_on,''YYYY-MM'')
 ';
BEGIN
 definition := pg_get_functiondef('public.cwip_read_data(jsonb,text,integer,integer)'::regprocedure);
 IF strpos(definition,'UNION ALL SELECT ''months'',')=0 THEN
  IF strpos(definition,anchor)=0 OR strpos(definition,'a.end_book_value >= 1 AND')=0 THEN RAISE EXCEPTION 'Expected scoped CWIP summary with minimum value 1 is missing'; END IF;
  EXECUTE replace(definition,anchor,monthly||anchor);
 END IF;
END $cwip_monthly$;
--> statement-breakpoint
NOTIFY pgrst, 'reload schema';