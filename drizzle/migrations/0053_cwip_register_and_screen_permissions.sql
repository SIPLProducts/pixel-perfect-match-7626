CREATE OR REPLACE FUNCTION public.has_screen_access(_organization_id uuid,_module text,_action text DEFAULT 'view') RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.app_role; c uuid; v boolean; e boolean;
BEGIN
 IF _action NOT IN ('view','edit') OR _module NOT IN ('cwip-dashboard','cwip','dashboard','assets','qr','excel','categories','locations','employees','templates','transfers','service','reports','audit','settings','sap-api','users') THEN RETURN false; END IF;
 SELECT role,custom_role_id INTO r,c FROM public.user_roles WHERE organization_id=_organization_id AND user_id=(select auth.uid()) AND active LIMIT 1;
 IF r IS NULL THEN RETURN false; END IF;
 IF c IS NOT NULL THEN
 SELECT can_view,can_edit INTO v,e FROM public.custom_role_permissions WHERE organization_id=_organization_id AND custom_role_id=c AND module=_module;
 RETURN coalesce(v,false) AND (_action='view' OR (coalesce(e,false) AND _module NOT IN ('cwip-dashboard','dashboard','reports','audit','settings')));
 END IF;
 IF r IN ('super_admin','admin') THEN RETURN _action='view' OR _module NOT IN ('cwip-dashboard','dashboard','reports','audit','settings'); END IF;
 SELECT can_view,can_edit INTO v,e FROM public.role_screen_permissions WHERE organization_id=_organization_id AND role=r AND module=_module;
 IF FOUND THEN RETURN v AND (_action='view' OR e); END IF;
 IF _action='view' THEN RETURN _module NOT IN ('users','sap-api'); END IF;
 RETURN _module IN ('cwip','assets','qr','excel','service') OR (_module IN ('categories','templates') AND r='asset_manager') OR (_module IN ('locations','employees') AND r IN ('asset_manager','facility_manager')) OR (_module='transfers' AND r IN ('asset_manager','facility_manager','it_manager'));
END $$;
CREATE OR REPLACE FUNCTION public.save_custom_role(_organization_id uuid,_id uuid,_name text,_description text,_permissions jsonb) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE result uuid; p record;
BEGIN
 PERFORM 1 FROM public.organizations WHERE id=_organization_id FOR UPDATE;
 IF NOT public.has_screen_access(_organization_id,'users','edit') THEN RAISE EXCEPTION 'User administration required'; END IF;
 IF _name IS NULL OR length(trim(_name)) NOT BETWEEN 2 AND 80 OR coalesce(length(_description),0)>500 OR _permissions IS NULL OR jsonb_typeof(_permissions)<>'array' OR jsonb_array_length(_permissions)>17 THEN RAISE EXCEPTION 'Check role details'; END IF;
 IF _id IS NULL THEN INSERT INTO public.custom_roles(organization_id,name,description) VALUES(_organization_id,trim(_name),coalesce(trim(_description),'')) RETURNING id INTO result;
 ELSE UPDATE public.custom_roles SET name=trim(_name),description=coalesce(trim(_description),''),updated_at=now() WHERE id=_id AND organization_id=_organization_id RETURNING id INTO result;
 IF NOT FOUND THEN RAISE EXCEPTION 'Role not in workspace'; END IF; END IF;
 DELETE FROM public.custom_role_permissions WHERE custom_role_id=result AND organization_id=_organization_id;
 FOR p IN SELECT * FROM jsonb_to_recordset(_permissions) AS x(module text,can_view boolean,can_edit boolean) LOOP
 IF p.module IS NULL OR p.module NOT IN ('cwip-dashboard','cwip','dashboard','assets','qr','excel','categories','locations','employees','templates','transfers','service','reports','audit','settings','sap-api','users') OR p.can_view IS NULL OR p.can_edit IS NULL OR (p.can_edit AND (NOT p.can_view OR p.module IN ('cwip-dashboard','dashboard','reports','audit','settings'))) THEN RAISE EXCEPTION 'Invalid screen permissions'; END IF;
 INSERT INTO public.custom_role_permissions VALUES(_organization_id,result,p.module,p.can_view,p.can_edit);
 END LOOP;
 RETURN result;
END $$;
CREATE TABLE public.cwip_assets (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES public.organizations(id),
 company_code text NOT NULL DEFAULT '', asset_number text NOT NULL, sub_number text NOT NULL DEFAULT '0',
 plant_code text NOT NULL DEFAULT '', profit_center text NOT NULL DEFAULT '', cost_center text NOT NULL DEFAULT '',
 asset_class text NOT NULL, asset_class_name text NOT NULL DEFAULT '', description text NOT NULL DEFAULT '',
 status text NOT NULL DEFAULT 'Active', capitalized_on date, end_book_value numeric NOT NULL DEFAULT 0,
 sap_fields jsonb NOT NULL DEFAULT '{}', synced_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(organization_id,company_code,asset_number,sub_number)
);
COMMENT ON TABLE public.cwip_assets IS 'Get IN95 series (CWIP): separate SAP CWIP register';
CREATE INDEX cwip_assets_org_order_idx ON public.cwip_assets(organization_id,asset_number,id);
CREATE INDEX cwip_assets_org_scope_idx ON public.cwip_assets(organization_id,plant_code,profit_center,asset_class);
GRANT SELECT ON public.cwip_assets TO authenticated; GRANT ALL ON public.cwip_assets TO service_role;
ALTER TABLE public.cwip_assets ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.cwip_read_scope() RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT jsonb_build_object('org',u.organization_id,'unrestricted',u.role='super_admin',
 'plants',coalesce(p.preferences->'user_details'->'plant_codes',CASE WHEN coalesce(p.preferences->'user_details'->>'plant_code','')<>'' THEN jsonb_build_array(p.preferences->'user_details'->>'plant_code') ELSE '[]'::jsonb END),
 'profits',coalesce(p.preferences->'user_details'->'profit_centres',CASE WHEN coalesce(p.preferences->'user_details'->>'profit_centre','')<>'' THEN jsonb_build_array(p.preferences->'user_details'->>'profit_centre') ELSE '[]'::jsonb END),
 'classes',coalesce(p.preferences->'user_details'->'asset_classes','[]'::jsonb))
 FROM public.user_roles u LEFT JOIN public.profiles p ON p.id=u.user_id WHERE u.user_id=(select auth.uid()) AND u.active ORDER BY u.organization_id LIMIT 1
$$;
REVOKE ALL ON FUNCTION public.cwip_read_scope() FROM public,anon; GRANT EXECUTE ON FUNCTION public.cwip_read_scope() TO authenticated,service_role;
CREATE POLICY cwip_read ON public.cwip_assets FOR SELECT TO authenticated USING (
 organization_id IN (SELECT unnest(public.screen_access_orgs('cwip','view')) UNION SELECT unnest(public.screen_access_orgs('cwip-dashboard','view'))) AND
 organization_id=((select public.cwip_read_scope())->>'org')::uuid AND (
 coalesce(((select public.cwip_read_scope())->>'unrestricted')::boolean,false) OR (
 ((select public.cwip_read_scope())->'plants'='[]'::jsonb OR (select public.cwip_read_scope())->'plants' ? plant_code) AND
 ((select public.cwip_read_scope())->'profits'='[]'::jsonb OR (select public.cwip_read_scope())->'profits' ? profit_center) AND
 ((select public.cwip_read_scope())->'classes'='[]'::jsonb OR (select public.cwip_read_scope())->'classes' ? asset_class))));
CREATE FUNCTION public.cwip_read_data(_filters jsonb DEFAULT '{}',_mode text DEFAULT 'page',_offset integer DEFAULT 0,_limit integer DEFAULT 100) RETURNS jsonb LANGUAGE plpgsql STABLE SET search_path=public AS $$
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
 SELECT 'classes' kind,asset_class code,asset_class_name label,count(*) count,sum(end_book_value) value FROM matching GROUP BY asset_class,asset_class_name
 UNION ALL SELECT 'plants',plant_code,coalesce(sap_fields->>'PLT_NAME',plant_code),count(*),sum(end_book_value) FROM matching GROUP BY plant_code,sap_fields->>'PLT_NAME'
 UNION ALL SELECT 'profits',profit_center,coalesce(sap_fields->>'PRCTR_NAME',profit_center),count(*),sum(end_book_value) FROM matching GROUP BY profit_center,sap_fields->>'PRCTR_NAME'
 UNION ALL SELECT 'costs',cost_center,coalesce(sap_fields->>'KOSTL_NAME',cost_center),count(*),sum(end_book_value) FROM matching GROUP BY cost_center,sap_fields->>'KOSTL_NAME'
 UNION ALL SELECT 'suppliers',coalesce(sap_fields->>'LIFNR',''),coalesce(sap_fields->>'SUP_NAME','Unknown'),count(*),sum(end_book_value) FROM matching GROUP BY sap_fields->>'LIFNR',sap_fields->>'SUP_NAME'
 UNION ALL SELECT 'years',coalesce(extract(year from capitalized_on)::text,'Unknown'),'Year',count(*),sum(end_book_value) FROM matching GROUP BY extract(year from capitalized_on)
 UNION ALL SELECT 'ageing',CASE WHEN capitalized_on IS NULL THEN 'Unknown date' WHEN capitalized_on>current_date THEN 'Future date' WHEN capitalized_on>current_date-interval '1 year' THEN '0–1 yr' WHEN capitalized_on>current_date-interval '2 years' THEN '1–2 yrs' WHEN capitalized_on>current_date-interval '3 years' THEN '2–3 yrs' WHEN capitalized_on>current_date-interval '5 years' THEN '3–5 yrs' ELSE '5+ yrs' END,'Age',count(*),sum(end_book_value) FROM matching GROUP BY 2
 ) SELECT CASE _mode
 WHEN 'page' THEN jsonb_build_object('total',(SELECT count(*) FROM matching),'rows',coalesce((SELECT jsonb_agg(to_jsonb(p)) FROM (SELECT * FROM matching ORDER BY asset_number,id OFFSET _offset LIMIT _limit)p),'[]'::jsonb))
 WHEN 'summary' THEN jsonb_build_object('total',(SELECT count(*) FROM matching),'value',coalesce((SELECT sum(end_book_value) FROM matching),0),'groups',coalesce((SELECT jsonb_agg(to_jsonb(g) ORDER BY value DESC,code) FROM groups g),'[]'::jsonb),'lastSyncedAt',(SELECT max(synced_at) FROM public.cwip_assets))
 ELSE jsonb_build_object('groups',coalesce((SELECT jsonb_agg(to_jsonb(g) ORDER BY code) FROM groups g WHERE kind IN ('classes','plants','profits','costs')),'[]'::jsonb)) END INTO result;
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.cwip_read_data(jsonb,text,integer,integer) FROM public,anon; GRANT EXECUTE ON FUNCTION public.cwip_read_data(jsonb,text,integer,integer) TO authenticated;
CREATE FUNCTION public.sync_cwip_batch(_organization_id uuid,_rows jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r jsonb; old_id uuid; old_fields jsonb; ins integer:=0; upd integer:=0; skipped integer:=0;
BEGIN
 IF NOT public.has_screen_access(_organization_id,'cwip','edit') THEN RAISE EXCEPTION 'CWIP edit access required'; END IF;
 IF jsonb_typeof(_rows)<>'array' OR jsonb_array_length(_rows)>100 THEN RAISE EXCEPTION 'Maximum 100 CWIP rows per batch'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(_organization_id::text||':cwip',0));
 FOR r IN SELECT value FROM jsonb_array_elements(_rows) LOOP
 IF coalesce(r->>'ANLN1','')='' OR coalesce(r->>'ANLKL','') NOT LIKE 'IN95%' THEN RAISE EXCEPTION 'Invalid IN95 CWIP record'; END IF;
 SELECT id,sap_fields INTO old_id,old_fields FROM public.cwip_assets WHERE organization_id=_organization_id AND company_code=coalesce(r->>'BUKRS','') AND asset_number=r->>'ANLN1' AND sub_number=coalesce(nullif(r->>'ANLN2',''),'0');
 IF old_id IS NOT NULL AND old_fields=r THEN skipped:=skipped+1; ELSE
 INSERT INTO public.cwip_assets(organization_id,company_code,asset_number,sub_number,plant_code,profit_center,cost_center,asset_class,asset_class_name,description,status,capitalized_on,end_book_value,sap_fields)
 VALUES(_organization_id,coalesce(r->>'BUKRS',''),r->>'ANLN1',coalesce(nullif(r->>'ANLN2',''),'0'),coalesce(r->>'WERKS',''),coalesce(r->>'PRCTR',''),coalesce(r->>'KOSTL',''),r->>'ANLKL',coalesce(r->>'ASSTYP_DESC',r->>'Asstyp_Desc',''),coalesce(r->>'TXT50',''),coalesce(r->>'ZASSET_STAT','Active'),nullif(r->>'AKTIV','')::date,coalesce(nullif(r->>'BTR17','')::numeric,0),r)
 ON CONFLICT(organization_id,company_code,asset_number,sub_number) DO UPDATE SET plant_code=excluded.plant_code,profit_center=excluded.profit_center,cost_center=excluded.cost_center,asset_class=excluded.asset_class,asset_class_name=excluded.asset_class_name,description=excluded.description,status=excluded.status,capitalized_on=excluded.capitalized_on,end_book_value=excluded.end_book_value,sap_fields=excluded.sap_fields,synced_at=now();
 IF old_id IS NULL THEN ins:=ins+1; ELSE upd:=upd+1; END IF; END IF;
 END LOOP; RETURN jsonb_build_object('inserted',ins,'updated',upd,'skipped',skipped);
END $$;
REVOKE ALL ON FUNCTION public.sync_cwip_batch(uuid,jsonb) FROM public,anon; GRANT EXECUTE ON FUNCTION public.sync_cwip_batch(uuid,jsonb) TO authenticated;

ALTER TABLE public.role_screen_permissions DROP CONSTRAINT role_screen_permissions_module_check;
ALTER TABLE public.role_screen_permissions ADD CONSTRAINT role_screen_permissions_module_check CHECK(module IN ('cwip-dashboard','cwip','dashboard','assets','qr','excel','categories','locations','employees','templates','transfers','service','reports','audit','settings','sap-api','users'));
