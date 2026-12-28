CREATE OR REPLACE FUNCTION public.cwip_read_scope() RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE org uuid; r text; details jsonb; plants jsonb; profits jsonb; classes jsonb;
BEGIN
 SELECT organization_id,role::text INTO org,r FROM public.user_roles WHERE user_id=(select auth.uid()) AND active ORDER BY organization_id LIMIT 1;
 SELECT coalesce(preferences->'user_details','{}'::jsonb) INTO details FROM public.profiles WHERE id=(select auth.uid());
 SELECT coalesce(jsonb_agg(value),'[]'::jsonb) INTO plants FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'plant_codes')='array' THEN details->'plant_codes' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 IF plants='[]'::jsonb AND coalesce(trim(details->>'plant_code'),'')<>'' THEN plants:=jsonb_build_array(details->>'plant_code'); END IF;
 SELECT coalesce(jsonb_agg(value),'[]'::jsonb) INTO profits FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'profit_centres')='array' THEN details->'profit_centres' ELSE '[]'::jsonb END) WHERE trim(value)<>'';
 IF profits='[]'::jsonb AND coalesce(trim(details->>'profit_centre'),'')<>'' THEN profits:=jsonb_build_array(details->>'profit_centre'); END IF;
 SELECT coalesce(jsonb_agg(DISTINCT upper(trim(value))),'[]'::jsonb) INTO classes FROM jsonb_array_elements_text(CASE WHEN jsonb_typeof(details->'asset_classes')='array' THEN details->'asset_classes' ELSE '[]'::jsonb END) WHERE upper(trim(value)) LIKE 'IN95%';
 RETURN jsonb_build_object('org',org,'unrestricted',r='super_admin','plants',plants,'profits',profits,'classes',classes);
END $$;
REVOKE ALL ON FUNCTION public.cwip_read_scope() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.cwip_read_scope() TO authenticated,service_role;
COMMENT ON FUNCTION public.cwip_read_scope() IS 'CWIP scope: Plants and Profit centres remain shared; only selected IN95 asset classes restrict CWIP. Non-IN95 selections do not restrict CWIP classes. Screen and tenant permissions remain required.';
NOTIFY pgrst, 'reload schema';