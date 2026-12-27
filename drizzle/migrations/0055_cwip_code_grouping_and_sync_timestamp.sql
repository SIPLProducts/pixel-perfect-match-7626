CREATE OR REPLACE FUNCTION public.cwip_read_data(_filters jsonb DEFAULT '{}',_mode text DEFAULT 'page',_offset integer DEFAULT 0,_limit integer DEFAULT 100) RETURNS jsonb LANGUAGE plpgsql STABLE SET search_path=public AS $$
DECLARE result jsonb;
BEGIN
 IF _mode NOT IN ('page','summary','options') OR _offset<0 OR _limit NOT BETWEEN 1 AND 1000 THEN RAISE EXCEPTION 'Invalid CWIP read'; END IF;
 WITH matching AS (
 SELECT a.* FROM public.cwip_assets a WHERE
 (coalesce(_filters->'plants','[]')='[]'::jsonb OR _filters->'plants' ? plant_code) AND
 (coalesce(_filters->'profits','[]')='[]'::jsonb OR _filters->'profits' ? profit_center) AND
 (coalesce(_filters->'costs','[]')='[]'::jsonb OR _filters->'costs' ? cost_center) AND
 (coalesce(_filters->'classes','[]')='[]'::jsonb OR _filters->'classes' ? asset_class) AND
 (coalesce(_filters->'status','[]')='[]'::jsonb OR _filters->'status' ? lower(status)) AND
 (coalesce(_filters->>'q','')='' OR strpos(lower(sap_fields::text),lower(_filters->>'q'))>0)
 ), groups AS (
 SELECT 'classes' kind,asset_class code,max(asset_class_name) label,count(*) count,sum(end_book_value) value FROM matching GROUP BY asset_class
 UNION ALL SELECT 'plants',plant_code,coalesce(max(nullif(sap_fields->>'PLT_NAME','')),plant_code),count(*),sum(end_book_value) FROM matching GROUP BY plant_code
 UNION ALL SELECT 'profits',profit_center,coalesce(max(nullif(sap_fields->>'PRCTR_NAME','')),profit_center),count(*),sum(end_book_value) FROM matching GROUP BY profit_center
 UNION ALL SELECT 'costs',cost_center,coalesce(max(nullif(sap_fields->>'KOSTL_NAME','')),cost_center),count(*),sum(end_book_value) FROM matching GROUP BY cost_center
 UNION ALL SELECT 'suppliers',coalesce(sap_fields->>'LIFNR',''),coalesce(max(nullif(sap_fields->>'SUP_NAME','')),'Unknown'),count(*),sum(end_book_value) FROM matching GROUP BY sap_fields->>'LIFNR'
 UNION ALL SELECT 'years',coalesce(extract(year from capitalized_on)::text,'Unknown'),'Year',count(*),sum(end_book_value) FROM matching GROUP BY extract(year from capitalized_on)
 UNION ALL SELECT 'ageing',CASE WHEN capitalized_on IS NULL THEN 'Unknown date' WHEN capitalized_on>current_date THEN 'Future date' WHEN capitalized_on>current_date-interval '1 year' THEN '0–1 yr' WHEN capitalized_on>current_date-interval '2 years' THEN '1–2 yrs' WHEN capitalized_on>current_date-interval '3 years' THEN '2–3 yrs' WHEN capitalized_on>current_date-interval '5 years' THEN '3–5 yrs' ELSE '5+ yrs' END,'Age',count(*),sum(end_book_value) FROM matching GROUP BY 2
 ) SELECT CASE _mode
 WHEN 'page' THEN jsonb_build_object('total',(SELECT count(*) FROM matching),'rows',coalesce((SELECT jsonb_agg(to_jsonb(p)) FROM (SELECT * FROM matching ORDER BY asset_number,id OFFSET _offset LIMIT _limit)p),'[]'::jsonb))
 WHEN 'summary' THEN jsonb_build_object('total',(SELECT count(*) FROM matching),'value',coalesce((SELECT sum(end_book_value) FROM matching),0),'groups',coalesce((SELECT jsonb_agg(to_jsonb(g) ORDER BY value DESC,code) FROM groups g),'[]'::jsonb),'lastSyncedAt',(SELECT max(synced_at) FROM public.cwip_assets))
 ELSE jsonb_build_object('groups',coalesce((SELECT jsonb_agg(to_jsonb(g) ORDER BY code) FROM groups g WHERE kind IN ('classes','plants','profits','costs')),'[]'::jsonb)) END INTO result;
 RETURN result;
END $$;

CREATE OR REPLACE FUNCTION public.sync_cwip_batch(_organization_id uuid,_rows jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r jsonb; old_id uuid; old_fields jsonb; ins integer:=0; upd integer:=0; skipped integer:=0;
BEGIN
 IF NOT public.has_screen_access(_organization_id,'cwip','edit') THEN RAISE EXCEPTION 'CWIP edit access required'; END IF;
 IF jsonb_typeof(_rows)<>'array' OR jsonb_array_length(_rows)>100 THEN RAISE EXCEPTION 'Maximum 100 CWIP rows per batch'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(_organization_id::text||':cwip',0));
 FOR r IN SELECT value FROM jsonb_array_elements(_rows) LOOP
 IF coalesce(r->>'ANLN1','')='' OR coalesce(r->>'ANLKL','') NOT LIKE 'IN95%' THEN RAISE EXCEPTION 'Invalid IN95 CWIP record'; END IF;
 SELECT id,sap_fields INTO old_id,old_fields FROM public.cwip_assets WHERE organization_id=_organization_id AND company_code=coalesce(r->>'BUKRS','') AND asset_number=r->>'ANLN1' AND sub_number=coalesce(nullif(r->>'ANLN2',''),'0');
 IF old_id IS NOT NULL AND old_fields=r THEN UPDATE public.cwip_assets SET synced_at=now() WHERE id=old_id AND organization_id=_organization_id; skipped:=skipped+1; ELSE
 INSERT INTO public.cwip_assets(organization_id,company_code,asset_number,sub_number,plant_code,profit_center,cost_center,asset_class,asset_class_name,description,status,capitalized_on,end_book_value,sap_fields)
 VALUES(_organization_id,coalesce(r->>'BUKRS',''),r->>'ANLN1',coalesce(nullif(r->>'ANLN2',''),'0'),coalesce(r->>'WERKS',''),coalesce(r->>'PRCTR',''),coalesce(r->>'KOSTL',''),r->>'ANLKL',coalesce(r->>'ASSTYP_DESC',r->>'Asstyp_Desc',''),coalesce(r->>'TXT50',''),coalesce(r->>'ZASSET_STAT','Active'),nullif(r->>'AKTIV','')::date,coalesce(nullif(r->>'BTR17','')::numeric,0),r)
 ON CONFLICT(organization_id,company_code,asset_number,sub_number) DO UPDATE SET plant_code=excluded.plant_code,profit_center=excluded.profit_center,cost_center=excluded.cost_center,asset_class=excluded.asset_class,asset_class_name=excluded.asset_class_name,description=excluded.description,status=excluded.status,capitalized_on=excluded.capitalized_on,end_book_value=excluded.end_book_value,sap_fields=excluded.sap_fields,synced_at=now();
 IF old_id IS NULL THEN ins:=ins+1; ELSE upd:=upd+1; END IF; END IF;
 END LOOP; RETURN jsonb_build_object('inserted',ins,'updated',upd,'skipped',skipped);
END $$;
