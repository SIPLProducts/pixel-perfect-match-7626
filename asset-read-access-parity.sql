CREATE OR REPLACE FUNCTION public.asset_read_data(_filters jsonb DEFAULT '{}'::jsonb,_mode text DEFAULT 'page',_offset integer DEFAULT 0,_limit integer DEFAULT 100) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY INVOKER SET search_path=public AS $$
DECLARE org uuid; r text; details jsonb; plants text[]; pcs text[]; classes text[]; result jsonb;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in required'; END IF;
 IF _mode NOT IN ('page','summary','options') OR _offset<0 OR _limit NOT BETWEEN 1 AND 1000 OR jsonb_typeof(_filters)<>'object' THEN RAISE EXCEPTION 'Invalid asset read'; END IF;
 SELECT organization_id,role::text INTO org,r FROM public.user_roles WHERE user_id=auth.uid() AND active ORDER BY organization_id LIMIT 1;
 IF org IS NULL OR NOT EXISTS(SELECT 1 FROM unnest(ARRAY['assets','dashboard','reports','excel','qr','transfers','service','users']) m WHERE public.has_screen_access(org,m,'view')) THEN RAISE EXCEPTION 'Asset view access required'; END IF;
 IF _mode='summary' AND NOT public.has_screen_access(org,'dashboard','view') THEN RAISE EXCEPTION 'Dashboard access required'; END IF;
 IF _mode='page' AND NOT EXISTS(SELECT 1 FROM unnest(ARRAY['assets','dashboard','reports','excel','qr','transfers','service']) m WHERE public.has_screen_access(org,m,'view')) THEN RAISE EXCEPTION 'Asset view access required'; END IF;
 SELECT coalesce(preferences->'user_details','{}'::jsonb) INTO details FROM public.profiles WHERE id=auth.uid() AND organization_id=org;
 SELECT coalesce(array_agg(value),'{}'::text[]) INTO plants FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'plant_codes')='array' THEN details->'plant_codes' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 IF cardinality(plants)=0 AND coalesce(trim(details->>'plant_code'),'')<>'' THEN plants:=ARRAY[details->>'plant_code']; END IF;
 SELECT coalesce(array_agg(value),'{}'::text[]) INTO pcs FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'profit_centres')='array' THEN details->'profit_centres' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 IF cardinality(pcs)=0 AND coalesce(trim(details->>'profit_centre'),'')<>'' THEN pcs:=ARRAY[details->>'profit_centre']; END IF;
 SELECT coalesce(array_agg(value),'{}'::text[]) INTO classes FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'asset_classes')='array' THEN details->'asset_classes' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 WITH base AS MATERIALIZED (
 SELECT a.id,a.created_at,a.asset_id,f."Asset Class" AS register_class,f."Type" AS code,f."Asset Class Name" AS class_name,f."Plant" AS plant_code,f."Plant Name" AS plant_name,
 coalesce(nullif(f."Location",''),l.name,'') AS location_label,
 f."Profit Center" AS profit_code,f."PC Name" AS profit_name,
 f."Cost Center" AS cost_code,f."CC Name" AS cost_name,
 f."Capitalized On" AS capitalized,f."Asset Description" AS description,
 public.asset_read_number(f."End book val") AS value,f."Activity" AS activity,
 CASE WHEN _mode='page' AND coalesce(_filters->>'q','')<>'' THEN public.asset_read_search(jsonb_build_object('Asset Description',f."Asset Description",'Asset Class',f."Asset Class",'Asset Class Name',f."Asset Class Name",'Plant',f."Plant",'Plant Name',f."Plant Name",'Location',f."Location",'Profit Center',f."Profit Center",'PC Name',f."PC Name",'Cost Center',f."Cost Center",'CC Name',f."CC Name",'Asset',f."Asset",'Sub-number',f."Sub-number",'Serial Number',f."Serial Number",'Inventory Number',f."Inventory Number",'Supplier',f."Supplier",'Supplier Name',f."Supplier Name",'Depreciation key',f."Depreciation key",'Life',f."Life",'Capitalized On',f."Capitalized On",'Base Unit of Measure',f."Base Unit of Measure",'Quantity',f."Quantity",'Cum.acq.value',f."Cum.acq.value",'Scrap value',f."Scrap value",'Accum.dep.',f."Accum.dep.",'Write-ups',f."Write-ups",'Start book.val',f."Start book.val",'Trns.AccDep',f."Trns.AccDep",'End book val',f."End book val")) ELSE '' END AS search_text
 FROM public.assets a CROSS JOIN LATERAL jsonb_to_record(a.asset_register_snapshot) AS f("Type" text,"Asset Class Name" text,"Plant" text,"Plant Name" text,"Location" text,"Profit Center" text,"PC Name" text,"Cost Center" text,"CC Name" text,"Capitalized On" text,"Asset Description" text,"End book val" text,"Activity" text,"Scope Plant" text,"Scope Profit" text,"Scope Class" text,"Asset Class" text,"Asset" text,"Sub-number" text,"Serial Number" text,"Inventory Number" text,"Supplier" text,"Supplier Name" text,"Depreciation key" text,"Life" text,"Base Unit of Measure" text,"Quantity" text,"Cum.acq.value" text,"Scrap value" text,"Accum.dep." text,"Write-ups" text,"Start book.val" text,"Trns.AccDep" text) LEFT JOIN public.locations l ON l.id=a.location_id AND l.organization_id=a.organization_id WHERE a.organization_id=org
 AND (r='super_admin' OR ((cardinality(plants)=0 OR f."Scope Plant"=ANY(plants)) AND (cardinality(pcs)=0 OR f."Scope Profit"=ANY(pcs)) AND (cardinality(classes)=0 OR f."Scope Class"=ANY(classes))))
 ), families AS MATERIALIZED (
 SELECT DISTINCT ON(left(upper(trim(code)),4)) left(upper(trim(code)),4) AS family,class_name AS name FROM base WHERE code<>'' AND class_name<>''
 ORDER BY left(upper(trim(code)),4),(upper(trim(code)) LIKE '%00') DESC,
 CASE WHEN upper(trim(code)) LIKE '%00' THEN created_at END ASC, CASE WHEN upper(trim(code)) LIKE '%00' THEN id END DESC,
 created_at DESC,id ASC
 ), code_tiles AS MATERIALIZED (
 SELECT codes.code,public.asset_tile_name(coalesce(fa.name,codes.name)) AS tile FROM (SELECT code,max(class_name) AS name FROM base WHERE code<>'' GROUP BY code) codes LEFT JOIN families fa ON fa.family=left(upper(trim(codes.code)),4)
 ), labeled AS MATERIALIZED (
 SELECT b.*,coalesce(ct.tile,'Others') AS tile,
 concat_ws(' - ',nullif(b.plant_code,''),nullif(coalesce(nullif(b.plant_name,''),max(nullif(b.plant_name,'')) OVER(PARTITION BY b.plant_code)),'')) AS plant_label
 FROM base b LEFT JOIN code_tiles ct ON ct.code=b.code
 ), matching AS MATERIALIZED (
 SELECT * FROM labeled WHERE (_mode='options' OR (
 (coalesce(jsonb_array_length(_filters->'types'),0)=0 OR CASE WHEN coalesce((_filters->>'register')::boolean,false) THEN register_class ELSE code END IN (SELECT jsonb_array_elements_text(_filters->'types')))
 AND (coalesce(jsonb_array_length(_filters->'plants'),0)=0 OR plant_code IN (SELECT jsonb_array_elements_text(_filters->'plants')) OR plant_label IN (SELECT jsonb_array_elements_text(_filters->'plants')))
 AND (coalesce(jsonb_array_length(_filters->'locations'),0)=0 OR location_label IN (SELECT jsonb_array_elements_text(_filters->'locations')))
 AND (coalesce(jsonb_array_length(_filters->'status'),0)=0 OR activity IN (SELECT jsonb_array_elements_text(_filters->'status')))
 AND (coalesce(_filters->>'q','')='' OR strpos(lower(asset_id||' '||search_text||' '||plant_label||' '||activity),lower(_filters->>'q'))>0)))
 ), tile_groups AS (SELECT l.tile AS name,count(m.id) AS count,coalesce(sum(m.value),0) AS value,coalesce(jsonb_agg(DISTINCT l.code) FILTER(WHERE l.code<>''),'[]'::jsonb) AS codes FROM labeled l LEFT JOIN matching m ON m.id=l.id GROUP BY l.tile),
 profit AS (SELECT concat_ws(' - ',nullif(profit_code,''),nullif(profit_name,'')) AS name,count(*) AS count,sum(value) AS value FROM matching GROUP BY 1 HAVING concat_ws(' - ',nullif(profit_code,''),nullif(profit_name,''))<>'' ORDER BY sum(value) DESC,count(*) DESC,1 LIMIT 20),
 cost AS (SELECT concat_ws(' - ',nullif(cost_code,''),nullif(cost_name,'')) AS name,count(*) AS count,sum(value) AS value FROM matching GROUP BY 1 HAVING concat_ws(' - ',nullif(cost_code,''),nullif(cost_name,''))<>'' ORDER BY sum(value) DESC,count(*) DESC,1 LIMIT 20),
 years AS (SELECT left(capitalized,4) AS name,count(*) AS count,sum(value) AS value FROM matching WHERE capitalized ~ '^[0-9]{4}' GROUP BY 1 ORDER BY 1),
 months AS (SELECT left(capitalized,7) AS key,count(*) AS count,sum(value) AS value FROM matching WHERE capitalized ~ '^[0-9]{4}-[0-9]{2}' GROUP BY 1 ORDER BY 1),
 equipment AS (SELECT coalesce(nullif(description,''),asset_id) AS name,1 AS count,value,jsonb_build_array(jsonb_build_array('Asset class name',class_name),jsonb_build_array('Plant',plant_label),jsonb_build_array('Location',location_label),jsonb_build_array('Profit centre',concat_ws(' - ',nullif(profit_code,''),nullif(profit_name,''))),jsonb_build_array('Cost centre',concat_ws(' - ',nullif(cost_code,''),nullif(cost_name,''))),jsonb_build_array('Capitalized On',capitalized)) AS details FROM matching ORDER BY value DESC,created_at DESC,id LIMIT 20)
 SELECT CASE WHEN _mode='options' THEN jsonb_build_object('total',(SELECT count(*) FROM base),
 'assetClasses',coalesce((SELECT jsonb_agg(x ORDER BY x.value) FROM (SELECT register_class AS value,concat_ws(' - ',nullif(register_class,''),nullif(max(class_name),'')) AS label FROM base WHERE register_class<>'' GROUP BY register_class) x),'[]'::jsonb),
 'types',coalesce((SELECT jsonb_agg(x ORDER BY x.value) FROM (SELECT code AS value,concat_ws(' - ',nullif(code,''),nullif(max(class_name),'')) AS label FROM labeled WHERE code<>'' GROUP BY code) x),'[]'::jsonb),
 'plants',coalesce((SELECT jsonb_agg(x ORDER BY x.value) FROM (SELECT plant_code AS value,max(plant_label) AS label FROM labeled WHERE plant_code<>'' GROUP BY plant_code) x),'[]'::jsonb),
 'locations',coalesce((SELECT jsonb_agg(jsonb_build_object('value',location_label,'label',location_label) ORDER BY location_label) FROM (SELECT DISTINCT location_label FROM labeled WHERE location_label<>'') x),'[]'::jsonb),
 'profitCentres',coalesce((SELECT jsonb_agg(x ORDER BY x.value) FROM (SELECT profit_code AS value,concat_ws(' - ',nullif(profit_code,''),nullif(max(profit_name),'')) AS label FROM labeled WHERE profit_code<>'' GROUP BY profit_code) x),'[]'::jsonb))
 WHEN _mode='page' THEN jsonb_build_object('qrCounts',coalesce((SELECT jsonb_object_agg(asset_id,cnt) FROM (SELECT p.asset_id,count(*) AS cnt FROM public.asset_qr_prints p WHERE p.organization_id=org AND p.asset_id IN (SELECT id FROM matching ORDER BY created_at DESC,id LIMIT _limit OFFSET _offset) GROUP BY p.asset_id) q),'{}'::jsonb),'total',(SELECT count(*) FROM matching),'ids',coalesce((SELECT jsonb_agg(id) FROM (SELECT id FROM matching ORDER BY created_at DESC,id LIMIT _limit OFFSET _offset) x),'[]'::jsonb))
 ELSE jsonb_build_object('total',(SELECT count(*) FROM matching),'totalValue',(SELECT coalesce(sum(value),0) FROM matching),'tiles',coalesce((SELECT jsonb_agg(t) FROM tile_groups t),'[]'::jsonb),'visible',coalesce((SELECT jsonb_agg(DISTINCT tile) FROM labeled),'[]'::jsonb),'profit',coalesce((SELECT jsonb_agg(p) FROM profit p),'[]'::jsonb),'cost',coalesce((SELECT jsonb_agg(c) FROM cost c),'[]'::jsonb),'equipmentBars',coalesce((SELECT jsonb_agg(e) FROM equipment e),'[]'::jsonb),'years',coalesce((SELECT jsonb_agg(y) FROM years y),'[]'::jsonb),'months',coalesce((SELECT jsonb_agg(m) FROM months m),'[]'::jsonb)) END INTO result;
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.asset_read_data(jsonb,text,integer,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.asset_read_data(jsonb,text,integer,integer) TO authenticated;
