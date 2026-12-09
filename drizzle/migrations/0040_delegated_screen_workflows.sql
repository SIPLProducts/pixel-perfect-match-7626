DROP TRIGGER screen_write_guard ON public.assets;
DO $$
DECLARE d text; f record;
BEGIN
 SELECT pg_get_functiondef('public.process_asset_transfer(uuid,text)'::regprocedure) INTO d;
 d:=regexp_replace(d,'IF NOT \(\s*public.has_role\(auth.uid\(\), ''super_admin''\).*?END IF;', 'IF NOT public.has_screen_access(_transfer.organization_id,''transfers'',''edit'') THEN RAISE EXCEPTION ''You do not have permission to process transfers''; END IF;', 's');
 EXECUTE d;
 FOR f IN SELECT p.oid FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND p.proname IN ('sync_sap_asset_rows','sync_sap_asset_batch') LOOP
 d:=pg_get_functiondef(f.oid);
 d:=replace(d,'public.is_org_admin(_organization_id)','public.has_screen_access(_organization_id,''sap-api'',''edit'')');
 EXECUTE d;
 END LOOP;
END $$;
CREATE POLICY "Delegated SAP run reads" ON public.sap_sync_runs FOR SELECT TO authenticated USING(public.has_screen_access(organization_id,'sap-api','view'));
CREATE POLICY "Delegated SAP receipt reads" ON public.sap_sync_batches FOR SELECT TO authenticated USING(public.has_screen_access(organization_id,'sap-api','view'));