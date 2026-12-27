
CREATE OR REPLACE FUNCTION public.asset_read_number(v text) RETURNS numeric LANGUAGE plpgsql IMMUTABLE SET search_path=public AS $$
BEGIN IF v IS NULL OR trim(v)='' THEN RETURN 0; END IF; IF trim(v) ~ '^[+-]?([0-9]+([.][0-9]*)?|[.][0-9]+)([eE][+-]?[0-9]+)?$' THEN RETURN v::numeric; END IF; RETURN 0; EXCEPTION WHEN OTHERS THEN RETURN 0; END $$;
CREATE OR REPLACE FUNCTION public.asset_register_values(a jsonb) RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path=public AS $$ SELECT jsonb_build_object(
'Asset Description',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'TXT50',a->'sap_fields'->>'TXT50'),''),a->>'name')),''),'Asset Class',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'ANLKL',a->'sap_fields'->>'ANLKL'),''),a->>'subcategory')),''),'Asset Class Name',coalesce(trim(coalesce(a->'sap_fields'->>'Asstyp_Desc',a->'sap_fields'->>'ASSTYP_DESC')),''),'Plant',coalesce(trim(split_part(coalesce(nullif(coalesce(a->'sap_fields'->>'WERKS',a->'sap_fields'->>'WERKS'),''),a->>'plant'),' - ',1)),''),'Plant Name',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'PLT_NAME',a->'sap_fields'->>'PLT_NAME'),''),CASE WHEN a->>'plant' LIKE '% - %' THEN substr(a->>'plant',strpos(a->>'plant',' - ')+3) END)),''),'Location',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'STORT',a->'sap_fields'->>'STORT'),''),a->>'erp_location')),''),'Profit Center',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'PRCTR',a->'sap_fields'->>'PRCTR'),''),a->>'profit_center')),''),'PC Name',coalesce(trim(coalesce(a->'sap_fields'->>'PRCTR_NAME',a->'sap_fields'->>'PRCTR_NAME')),''),'Cost Center',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'KOSTL',a->'sap_fields'->>'KOSTL'),''),a->>'cost_center')),''),'CC Name',coalesce(trim(coalesce(a->'sap_fields'->>'KOSTL_NAME',a->'sap_fields'->>'KOSTL_NAME')),''),'Asset',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'ANLN1',a->'sap_fields'->>'ANLN1'),''),a->>'external_asset_number')),''),'Sub-number',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'ANLN2',a->'sap_fields'->>'ANLN2'),''),a->>'asset_subnumber')),''),'Serial Number',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'SERNR',a->'sap_fields'->>'SERNR'),''),a->>'serial_number')),''),'Inventory Number',coalesce(trim(coalesce(a->'sap_fields'->>'INVNR',a->'sap_fields'->>'INVNR')),''),'Supplier',coalesce(trim(coalesce(a->'sap_fields'->>'LIFNR',a->'sap_fields'->>'LIFNR')),''),'Supplier Name',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'SUP_NAME',a->'sap_fields'->>'SUP_NAME'),''),a->>'supplier')),''),'Depreciation key',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'AFASL',a->'sap_fields'->>'AFASL'),''),a->>'depreciation_key')),''),'Life',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'DAUER',a->'sap_fields'->>'DAUER'),''),a->>'planned_life')),''),'Capitalized On',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'AKTIV',a->'sap_fields'->>'AKTIV'),''),a->>'capitalization_date')),''),'Base Unit of Measure',coalesce(trim(coalesce(nullif(coalesce(a->'sap_fields'->>'MEINS',a->'sap_fields'->>'MEINS'),''),a->>'base_unit')),''),'Quantity',coalesce(trim(public.asset_read_number(coalesce(nullif(coalesce(a->'sap_fields'->>'MENGE',a->'sap_fields'->>'MENGE'),''),a->>'quantity'))::text),''),'Cum.acq.value',coalesce(trim(public.asset_read_number(coalesce(nullif(coalesce(a->'sap_fields'->>'BTR1',a->'sap_fields'->>'BTR1'),''),a->>'purchase_value'))::text),''),'Scrap value',coalesce(trim(public.asset_read_number(coalesce(a->'sap_fields'->>'ZZSCARP',a->'sap_fields'->>'ZZSCARP'))::text),''),'Accum.dep.',coalesce(trim(public.asset_read_number(coalesce(nullif(coalesce(a->'sap_fields'->>'BTR2',a->'sap_fields'->>'BTR2'),''),a->>'accumulated_depreciation'))::text),''),'Write-ups',coalesce(trim(public.asset_read_number(coalesce(nullif(coalesce(a->'sap_fields'->>'BTR3',a->'sap_fields'->>'BTR3'),''),a->>'write_ups'))::text),''),'Start book.val',coalesce(trim(public.asset_read_number(coalesce(nullif(coalesce(a->'sap_fields'->>'BTR6',a->'sap_fields'->>'BTR6'),''),a->>'starting_book_value'))::text),''),'Trns.AccDep',coalesce(trim(public.asset_read_number(coalesce(nullif(coalesce(a->'sap_fields'->>'BTR7',a->'sap_fields'->>'BTR7'),''),a->>'transferred_accumulated_depreciation'))::text),''),'End book val',coalesce(trim(public.asset_read_number(coalesce(nullif(coalesce(a->'sap_fields'->>'BTR17',a->'sap_fields'->>'BTR17'),''),a->>'current_value'))::text),'')) $$;

CREATE OR REPLACE FUNCTION public.asset_tile_name(v text) RETURNS text LANGUAGE plpgsql IMMUTABLE SET search_path=public AS $$
DECLARE n text:=regexp_replace(lower(v),'[^a-z0-9]','','g'); t text;
BEGIN
 IF coalesce(n,'')='' THEN RETURN 'Others'; END IF;
 IF n IN ('factoryequip','factoryequipment') THEN RETURN 'Factory Equimt'; END IF;
 IF n='furniturefixtures' THEN RETURN 'Fur & Fixtures'; END IF;
 IF n='officeequipment' THEN RETURN 'Ofc Equip'; END IF;
 IF n='diesjigsmoulds' THEN RETURN 'Dies&Jigs'; END IF;
 FOREACH t IN ARRAY ARRAY['Plant & Machinery','Computers','Factory Equimt','Vehicles','D G SET','Fur & Fixtures','Weighing Scales','Dies&Jigs','Ofc Equip','Software','LAND & BUILDINGS'] LOOP
 IF n=regexp_replace(lower(t),'[^a-z0-9]','','g') THEN RETURN t; END IF; END LOOP;
 FOREACH t IN ARRAY ARRAY['Plant & Machinery','Computers','Factory Equimt','Vehicles','D G SET','Fur & Fixtures','Weighing Scales','Dies&Jigs','Ofc Equip','Software','LAND & BUILDINGS'] LOOP
 IF strpos(n,regexp_replace(lower(t),'[^a-z0-9]','','g'))>0 OR strpos(regexp_replace(lower(t),'[^a-z0-9]','','g'),n)>0 THEN RETURN t; END IF; END LOOP;
 RETURN 'Others';
END $$;
-- Membership is constant for a statement, not repeated for every asset and joined QR row.
CREATE OR REPLACE FUNCTION public.asset_read_member_orgs() RETURNS uuid[] LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT coalesce(array_agg(organization_id),'{}'::uuid[]) FROM public.user_roles WHERE user_id=(select auth.uid()) AND active $$;
REVOKE ALL ON FUNCTION public.asset_read_member_orgs() FROM PUBLIC,anon; GRANT EXECUTE ON FUNCTION public.asset_read_member_orgs() TO authenticated;
ALTER POLICY "Tenant access assets" ON public.assets USING (organization_id=ANY((SELECT public.asset_read_member_orgs())::uuid[])) WITH CHECK (organization_id=ANY((SELECT public.asset_read_member_orgs())::uuid[]));
ALTER POLICY "Tenant access QR" ON public.asset_qr_codes USING (organization_id=ANY((SELECT public.asset_read_member_orgs())::uuid[])) WITH CHECK (organization_id=ANY((SELECT public.asset_read_member_orgs())::uuid[]));
CREATE OR REPLACE FUNCTION public.asset_read_data(_filters jsonb DEFAULT '{}'::jsonb,_mode text DEFAULT 'page',_offset integer DEFAULT 0,_limit integer DEFAULT 100) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY INVOKER SET search_path=public AS $$
DECLARE org uuid; r text; details jsonb; plants text[]; pcs text[]; classes text[]; result jsonb;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in required'; END IF;
 IF _mode NOT IN ('page','summary','options') OR _offset<0 OR _limit NOT BETWEEN 1 AND 1000 OR jsonb_typeof(_filters)<>'object' THEN RAISE EXCEPTION 'Invalid asset read'; END IF;
 SELECT organization_id,role::text INTO org,r FROM public.user_roles WHERE user_id=auth.uid() AND active ORDER BY organization_id LIMIT 1;
 IF org IS NULL OR NOT EXISTS(SELECT 1 FROM unnest(ARRAY['assets','dashboard','reports','excel','qr','transfers','service','users']) m WHERE public.has_screen_access(org,m,'view')) THEN RAISE EXCEPTION 'Asset view access required'; END IF;
 IF _mode='summary' AND NOT public.has_screen_access(org,'dashboard','view') THEN RAISE EXCEPTION 'Dashboard access required'; END IF;
 SELECT coalesce(preferences->'user_details','{}'::jsonb) INTO details FROM public.profiles WHERE id=auth.uid() AND organization_id=org;
 SELECT coalesce(array_agg(value),'{}'::text[]) INTO plants FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'plant_codes')='array' THEN details->'plant_codes' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 IF cardinality(plants)=0 AND coalesce(trim(details->>'plant_code'),'')<>'' THEN plants:=ARRAY[details->>'plant_code']; END IF;
 SELECT coalesce(array_agg(value),'{}'::text[]) INTO pcs FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'profit_centres')='array' THEN details->'profit_centres' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 IF cardinality(pcs)=0 AND coalesce(trim(details->>'profit_centre'),'')<>'' THEN pcs:=ARRAY[details->>'profit_centre']; END IF;
 SELECT coalesce(array_agg(value),'{}'::text[]) INTO classes FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'asset_classes')='array' THEN details->'asset_classes' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 WITH base AS MATERIALIZED (
 SELECT a.id,a.created_at,a.asset_id,public.asset_register_values(to_jsonb(a)) AS f,
 coalesce(nullif(trim(CASE WHEN a.source='sap' THEN a.sap_fields->>'ANLKL' END),''),trim(a.asset_type),'') AS code,
 coalesce(nullif(lower(trim(a.sap_fields->>'ZASSET_STAT')),''),CASE WHEN a.status::text IN ('active','assigned','in_stock') THEN 'active' ELSE 'inactive' END) AS activity,
 a.locations_name
 FROM (SELECT a.*,l.name AS locations_name FROM public.assets a LEFT JOIN public.locations l ON l.id=a.location_id AND l.organization_id=a.organization_id WHERE a.organization_id=org
 AND (r='super_admin' OR ((cardinality(plants)=0 OR a.sap_fields->>'WERKS'=ANY(plants)) AND (cardinality(pcs)=0 OR a.sap_fields->>'PRCTR'=ANY(pcs)) AND (cardinality(classes)=0 OR a.sap_fields->>'ANLKL'=ANY(classes))))) a
 ), families AS (
 SELECT DISTINCT ON(left(upper(trim(code)),4)) left(upper(trim(code)),4) AS family,f->>'Asset Class Name' AS name FROM base WHERE code<>'' AND f->>'Asset Class Name'<>''
 ORDER BY left(upper(trim(code)),4),(upper(trim(code)) LIKE '%00') DESC,
 CASE WHEN upper(trim(code)) LIKE '%00' THEN created_at END ASC, CASE WHEN upper(trim(code)) LIKE '%00' THEN id END DESC,
 created_at DESC,id ASC
 ), named AS MATERIALIZED (
 SELECT b.*,CASE WHEN b.code='' THEN 'Others' ELSE public.asset_tile_name(coalesce(fa.name,b.f->>'Asset Class Name')) END AS tile,
 coalesce(nullif(b.f->>'Plant Name',''),max(nullif(b.f->>'Plant Name','')) OVER(PARTITION BY b.f->>'Plant')) AS plant_name,
 public.asset_read_number(b.f->>'End book val') AS value FROM base b LEFT JOIN families fa ON fa.family=left(upper(trim(b.code)),4)
 ), labeled AS MATERIALIZED (
 SELECT n.*,concat_ws(' - ',nullif(f->>'Plant',''),nullif(plant_name,'')) AS plant_label,coalesce(nullif(f->>'Location',''),locations_name,'') AS location_label FROM named n
 ), matching AS MATERIALIZED (
 SELECT * FROM labeled WHERE (_mode='options' OR (
 (coalesce(jsonb_array_length(_filters->'types'),0)=0 OR code IN (SELECT jsonb_array_elements_text(_filters->'types')))
 AND (coalesce(jsonb_array_length(_filters->'plants'),0)=0 OR f->>'Plant' IN (SELECT jsonb_array_elements_text(_filters->'plants')) OR plant_label IN (SELECT jsonb_array_elements_text(_filters->'plants')))
 AND (coalesce(jsonb_array_length(_filters->'locations'),0)=0 OR location_label IN (SELECT jsonb_array_elements_text(_filters->'locations')))
 AND (coalesce(jsonb_array_length(_filters->'status'),0)=0 OR activity IN (SELECT jsonb_array_elements_text(_filters->'status')))
 AND (coalesce(_filters->>'q','')='' OR strpos(lower(asset_id||' '||f::text||' '||plant_label||' '||activity),lower(_filters->>'q'))>0)))
 ), tile_groups AS (SELECT tile AS name,count(*) AS count,sum(value) AS value,coalesce(jsonb_agg(DISTINCT code) FILTER(WHERE code<>''),'[]'::jsonb) AS codes FROM matching GROUP BY tile),
 profit AS (SELECT concat_ws(' - ',nullif(f->>'Profit Center',''),nullif(f->>'PC Name','')) AS name,count(*) AS count,sum(value) AS value FROM matching GROUP BY 1 HAVING concat_ws(' - ',nullif(f->>'Profit Center',''),nullif(f->>'PC Name',''))<>'' ORDER BY sum(value) DESC,count(*) DESC,1 LIMIT 20),
 cost AS (SELECT concat_ws(' - ',nullif(f->>'Cost Center',''),nullif(f->>'CC Name','')) AS name,count(*) AS count,sum(value) AS value FROM matching GROUP BY 1 HAVING concat_ws(' - ',nullif(f->>'Cost Center',''),nullif(f->>'CC Name',''))<>'' ORDER BY sum(value) DESC,count(*) DESC,1 LIMIT 20),
 years AS (SELECT left(f->>'Capitalized On',4) AS name,count(*) AS count,sum(value) AS value FROM matching WHERE f->>'Capitalized On' ~ '^[0-9]{4}' GROUP BY 1 ORDER BY 1),
 months AS (SELECT left(f->>'Capitalized On',7) AS key,count(*) AS count,sum(value) AS value FROM matching WHERE f->>'Capitalized On' ~ '^[0-9]{4}-[0-9]{2}' GROUP BY 1 ORDER BY 1),
 equipment AS (SELECT coalesce(nullif(f->>'Asset Description',''),asset_id) AS name,1 AS count,value,jsonb_build_array(jsonb_build_array('Asset class name',f->>'Asset Class Name'),jsonb_build_array('Plant',plant_label),jsonb_build_array('Location',location_label),jsonb_build_array('Profit centre',concat_ws(' - ',nullif(f->>'Profit Center',''),nullif(f->>'PC Name',''))),jsonb_build_array('Cost centre',concat_ws(' - ',nullif(f->>'Cost Center',''),nullif(f->>'CC Name',''))),jsonb_build_array('Capitalized On',f->>'Capitalized On')) AS details FROM matching ORDER BY value DESC,created_at DESC,id LIMIT 20)
 SELECT CASE WHEN _mode='options' THEN jsonb_build_object('total',(SELECT count(*) FROM base),
 'types',coalesce((SELECT jsonb_agg(x ORDER BY x.value) FROM (SELECT code AS value,concat_ws(' - ',nullif(code,''),nullif(max(f->>'Asset Class Name'),'')) AS label FROM labeled WHERE code<>'' GROUP BY code) x),'[]'::jsonb),
 'plants',coalesce((SELECT jsonb_agg(x ORDER BY x.value) FROM (SELECT f->>'Plant' AS value,max(plant_label) AS label FROM labeled WHERE f->>'Plant'<>'' GROUP BY f->>'Plant') x),'[]'::jsonb),
 'locations',coalesce((SELECT jsonb_agg(jsonb_build_object('value',location_label,'label',location_label) ORDER BY location_label) FROM (SELECT DISTINCT location_label FROM labeled WHERE location_label<>'') x),'[]'::jsonb),
 'profitCentres',coalesce((SELECT jsonb_agg(x ORDER BY x.value) FROM (SELECT f->>'Profit Center' AS value,concat_ws(' - ',nullif(f->>'Profit Center',''),nullif(max(f->>'PC Name'),'')) AS label FROM labeled WHERE f->>'Profit Center'<>'' GROUP BY f->>'Profit Center') x),'[]'::jsonb))
 WHEN _mode='page' THEN jsonb_build_object('total',(SELECT count(*) FROM matching),'ids',coalesce((SELECT jsonb_agg(id) FROM (SELECT id FROM matching ORDER BY created_at DESC,id LIMIT _limit OFFSET _offset) x),'[]'::jsonb))
 ELSE jsonb_build_object('total',(SELECT count(*) FROM matching),'totalValue',(SELECT coalesce(sum(value),0) FROM matching),'tiles',coalesce((SELECT jsonb_agg(t) FROM tile_groups t),'[]'::jsonb),'visible',coalesce((SELECT jsonb_agg(DISTINCT tile) FROM labeled),'[]'::jsonb),'profit',coalesce((SELECT jsonb_agg(p) FROM profit p),'[]'::jsonb),'cost',coalesce((SELECT jsonb_agg(c) FROM cost c),'[]'::jsonb),'equipmentBars',coalesce((SELECT jsonb_agg(e) FROM equipment e),'[]'::jsonb),'years',coalesce((SELECT jsonb_agg(y) FROM years y),'[]'::jsonb),'months',coalesce((SELECT jsonb_agg(m) FROM months m),'[]'::jsonb)) END INTO result;
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.asset_read_data(jsonb,text,integer,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.asset_read_data(jsonb,text,integer,integer) TO authenticated;
