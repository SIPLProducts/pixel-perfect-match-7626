CREATE OR REPLACE FUNCTION public.cwip_read_scope() RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE org uuid; r text; details jsonb; plants jsonb; profits jsonb; classes jsonb;
BEGIN
 SELECT organization_id,role::text INTO org,r FROM public.user_roles WHERE user_id=(select auth.uid()) AND active ORDER BY organization_id LIMIT 1;
 SELECT coalesce(preferences->'user_details','{}'::jsonb) INTO details FROM public.profiles WHERE id=(select auth.uid());
 SELECT coalesce(jsonb_agg(value),'[]'::jsonb) INTO plants FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'plant_codes')='array' THEN details->'plant_codes' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 IF plants='[]'::jsonb AND coalesce(trim(details->>'plant_code'),'')<>'' THEN plants:=jsonb_build_array(details->>'plant_code'); END IF;
 SELECT coalesce(jsonb_agg(value),'[]'::jsonb) INTO profits FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'profit_centres')='array' THEN details->'profit_centres' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 IF profits='[]'::jsonb AND coalesce(trim(details->>'profit_centre'),'')<>'' THEN profits:=jsonb_build_array(details->>'profit_centre'); END IF;
 SELECT coalesce(jsonb_agg(value),'[]'::jsonb) INTO classes FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'asset_classes')='array' THEN details->'asset_classes' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 RETURN jsonb_build_object('org',org,'unrestricted',r='super_admin','plants',plants,'profits',profits,'classes',classes);
END $$;
REVOKE ALL ON FUNCTION public.cwip_read_scope() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.cwip_read_scope() TO authenticated,service_role;

CREATE OR REPLACE FUNCTION public.user_scope_choices() RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE org uuid; result jsonb;
BEGIN
 SELECT organization_id INTO org FROM public.user_roles WHERE user_id=(select auth.uid()) AND active ORDER BY organization_id LIMIT 1;
 IF org IS NULL OR NOT public.has_screen_access(org,'users','view') THEN RAISE EXCEPTION 'User administration view access required'; END IF;
 WITH codes AS (
 SELECT 'plants' kind,asset_register_snapshot->>'Plant' code,asset_register_snapshot->>'Plant Name' name FROM public.assets WHERE organization_id=org
 UNION ALL SELECT 'profitCentres',asset_register_snapshot->>'Profit Center',asset_register_snapshot->>'PC Name' FROM public.assets WHERE organization_id=org
 UNION ALL SELECT 'assetClasses',asset_register_snapshot->>'Asset Class',asset_register_snapshot->>'Asset Class Name' FROM public.assets WHERE organization_id=org
 UNION ALL SELECT 'plants',plant_code,sap_fields->>'PLT_NAME' FROM public.cwip_assets WHERE organization_id=org
 UNION ALL SELECT 'profitCentres',profit_center,sap_fields->>'PRCTR_NAME' FROM public.cwip_assets WHERE organization_id=org
 UNION ALL SELECT 'assetClasses',asset_class,asset_class_name FROM public.cwip_assets WHERE organization_id=org
 ), grouped AS (SELECT kind,trim(code) code,max(nullif(trim(name),'')) name FROM codes WHERE coalesce(trim(code),'')<>'' GROUP BY kind,trim(code)), lists AS (
 SELECT kind,jsonb_agg(jsonb_build_object('value',code,'label',concat_ws(' - ',code,name)) ORDER BY code) options FROM grouped GROUP BY kind
 ) SELECT jsonb_build_object('plants',coalesce((SELECT options FROM lists WHERE kind='plants'),'[]'::jsonb),'profitCentres',coalesce((SELECT options FROM lists WHERE kind='profitCentres'),'[]'::jsonb),'assetClasses',coalesce((SELECT options FROM lists WHERE kind='assetClasses'),'[]'::jsonb)) INTO result;
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.user_scope_choices() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.user_scope_choices() TO authenticated;
NOTIFY pgrst, 'reload schema';