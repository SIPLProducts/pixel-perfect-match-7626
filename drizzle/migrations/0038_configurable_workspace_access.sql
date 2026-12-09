CREATE TABLE public.role_screen_permissions (organization_id uuid NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,role public.app_role NOT NULL,module text NOT NULL,can_view boolean NOT NULL,can_edit boolean NOT NULL,updated_by uuid,updated_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(organization_id,role,module),CHECK(NOT can_edit OR can_view),CHECK(role NOT IN ('super_admin','admin')),CHECK(module IN ('dashboard','assets','qr','excel','categories','locations','employees','templates','transfers','service','reports','audit','settings','sap-api','users')));
GRANT SELECT ON public.role_screen_permissions TO authenticated;
GRANT ALL ON public.role_screen_permissions TO service_role;
ALTER TABLE public.role_screen_permissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Members read workspace permissions" ON public.role_screen_permissions FOR SELECT TO authenticated USING(public.is_org_member(organization_id));
CREATE FUNCTION public.has_screen_access(_organization_id uuid,_module text,_action text DEFAULT 'view') RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.app_role; saved public.role_screen_permissions%ROWTYPE;
BEGIN
 IF _action NOT IN ('view','edit') OR _module NOT IN ('dashboard','assets','qr','excel','categories','locations','employees','templates','transfers','service','reports','audit','settings','sap-api','users') THEN RETURN false; END IF;
 SELECT role INTO r FROM public.user_roles WHERE organization_id=_organization_id AND user_id=auth.uid() AND active LIMIT 1;
 IF r IS NULL THEN RETURN false; END IF;
 IF r IN ('super_admin','admin') THEN RETURN _action='view' OR _module NOT IN ('dashboard','reports','audit','settings'); END IF;
 SELECT * INTO saved FROM public.role_screen_permissions WHERE organization_id=_organization_id AND role=r AND module=_module;
 IF FOUND THEN RETURN saved.can_view AND (_action='view' OR saved.can_edit); END IF;
 IF _action='view' THEN RETURN _module NOT IN ('users','sap-api'); END IF;
 RETURN _module IN ('assets','qr','excel','service') OR (_module IN ('categories','templates') AND r='asset_manager') OR (_module IN ('locations','employees') AND r IN ('asset_manager','facility_manager')) OR (_module='transfers' AND r IN ('asset_manager','facility_manager','it_manager'));
END $$;
REVOKE ALL ON FUNCTION public.has_screen_access(uuid,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.has_screen_access(uuid,text,text) TO authenticated,service_role;
CREATE FUNCTION public.save_screen_permissions(_organization_id uuid,_permissions jsonb) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE p record;
BEGIN
 PERFORM 1 FROM public.organizations WHERE id=_organization_id FOR UPDATE;
 IF NOT public.has_screen_access(_organization_id,'users','edit') THEN RAISE EXCEPTION 'User administration required'; END IF;
 IF _permissions IS NULL OR jsonb_typeof(_permissions)<>'array' OR jsonb_array_length(_permissions)>200 THEN RAISE EXCEPTION 'Invalid permissions'; END IF;
 FOR p IN SELECT * FROM jsonb_to_recordset(_permissions) AS x(role public.app_role,module text,can_view boolean,can_edit boolean) LOOP
 IF p.module IN ('dashboard','reports','audit','settings') AND p.can_edit THEN RAISE EXCEPTION 'This screen is read only'; END IF;
 IF p.role IN ('super_admin','admin') THEN RAISE EXCEPTION 'Admin access stays full'; END IF;
 INSERT INTO public.role_screen_permissions(organization_id,role,module,can_view,can_edit,updated_by) VALUES(_organization_id,p.role,p.module,p.can_view,p.can_edit,auth.uid()) ON CONFLICT(organization_id,role,module) DO UPDATE SET can_view=excluded.can_view,can_edit=excluded.can_edit,updated_by=auth.uid(),updated_at=now();
 END LOOP;
END $$;
REVOKE ALL ON FUNCTION public.save_screen_permissions(uuid,jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.save_screen_permissions(uuid,jsonb) TO authenticated;
CREATE FUNCTION public.update_workspace_user(_organization_id uuid,_user_id uuid,_full_name text,_role public.app_role,_active boolean,_details jsonb) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE target public.user_roles%ROWTYPE;
BEGIN
 PERFORM 1 FROM public.organizations WHERE id=_organization_id FOR UPDATE;
 IF NOT public.has_screen_access(_organization_id,'users','edit') THEN RAISE EXCEPTION 'User administration required'; END IF;
 SELECT * INTO target FROM public.user_roles WHERE organization_id=_organization_id AND user_id=_user_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'User not found in workspace'; END IF;
 IF _role IS NULL OR _active IS NULL OR _full_name IS NULL OR _details IS NULL THEN RAISE EXCEPTION 'User values required'; END IF;
 IF _user_id=auth.uid() AND (_role<>target.role OR _active<>target.active) THEN RAISE EXCEPTION 'You cannot change your own role or status'; END IF;
 IF target.role='super_admin' AND target.active AND (_role<>'super_admin' OR NOT _active) AND (SELECT count(*) FROM public.user_roles WHERE organization_id=_organization_id AND role='super_admin' AND active)<=1 THEN RAISE EXCEPTION 'The workspace must keep at least one active Super admin'; END IF;
 IF length(trim(_full_name)) NOT BETWEEN 1 AND 100 OR jsonb_typeof(_details)<>'object' THEN RAISE EXCEPTION 'Invalid user details'; END IF;
 IF _details->>'plant_id' IS NOT NULL AND NOT EXISTS(SELECT 1 FROM public.locations WHERE id=(_details->>'plant_id')::uuid AND organization_id=_organization_id AND type='plant' AND status='active') THEN RAISE EXCEPTION 'Invalid workspace plant'; END IF;
 IF _details->>'department_id' IS NOT NULL AND NOT EXISTS(SELECT 1 FROM public.departments WHERE id=(_details->>'department_id')::uuid AND organization_id=_organization_id AND status='active') THEN RAISE EXCEPTION 'Invalid workspace department'; END IF;
 UPDATE public.profiles SET full_name=trim(_full_name),preferences=jsonb_set(preferences,'{user_details}',coalesce(preferences->'user_details','{}'::jsonb)||_details),updated_at=now() WHERE id=_user_id AND organization_id=_organization_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile not found in workspace'; END IF;
 UPDATE public.user_roles SET role=_role,active=_active WHERE id=target.id;
END $$;
REVOKE ALL ON FUNCTION public.update_workspace_user(uuid,uuid,text,public.app_role,boolean,jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.update_workspace_user(uuid,uuid,text,public.app_role,boolean,jsonb) TO authenticated;
DO $policies$
DECLARE t record; read_expr text; edit_expr text;
BEGIN
 FOR t IN SELECT * FROM (VALUES ('assets','assets'),('asset_categories','categories'),('locations','locations'),('employees','employees'),('category_templates','templates'),('asset_transfers','transfers'),('maintenance_requests','service'),('asset_attachments','assets'),('asset_qr_codes','qr'),('asset_qr_prints','qr'),('asset_events','audit'),('sap_endpoints','sap-api'),('sap_connection_settings','sap-api'),('sap_test_logs','sap-api'),('sap_audit_log','sap-api')) AS x(tbl,module) LOOP
 read_expr:=format('public.has_screen_access(organization_id,%L,''view'')',t.module);
 IF t.tbl IN ('assets','asset_categories','locations','employees','asset_qr_codes','asset_attachments') THEN read_expr:=read_expr||' OR public.has_screen_access(organization_id,''dashboard'',''view'') OR public.has_screen_access(organization_id,''reports'',''view'') OR public.has_screen_access(organization_id,''assets'',''view'') OR public.has_screen_access(organization_id,''excel'',''view'') OR public.has_screen_access(organization_id,''qr'',''view'') OR public.has_screen_access(organization_id,''users'',''view'') OR public.has_screen_access(organization_id,''transfers'',''view'') OR public.has_screen_access(organization_id,''service'',''view'')'; END IF;
 EXECUTE format('CREATE POLICY "Screen read gate" ON public.%I AS RESTRICTIVE FOR SELECT TO authenticated USING (%s)',t.tbl,read_expr);
 IF t.tbl IN ('asset_events','sap_audit_log') THEN CONTINUE; END IF;
 edit_expr:=format('public.has_screen_access(organization_id,%L,''edit'')',t.module);
 IF t.tbl='asset_qr_codes' THEN edit_expr:=edit_expr||' OR public.has_screen_access(organization_id,''assets'',''edit'')'; END IF;
 EXECUTE format('CREATE POLICY "Screen insert gate" ON public.%I AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (%s)',t.tbl,edit_expr);
 EXECUTE format('CREATE POLICY "Screen update gate" ON public.%I AS RESTRICTIVE FOR UPDATE TO authenticated USING (%s) WITH CHECK (%s)',t.tbl,edit_expr,edit_expr);
 EXECUTE format('CREATE POLICY "Screen delete gate" ON public.%I AS RESTRICTIVE FOR DELETE TO authenticated USING (%s)',t.tbl,edit_expr);
 IF t.tbl IN ('category_templates','sap_endpoints','sap_connection_settings','sap_test_logs') THEN
 EXECUTE format('CREATE POLICY "Delegated screen reads" ON public.%I FOR SELECT TO authenticated USING (%s)',t.tbl,read_expr);
 EXECUTE format('CREATE POLICY "Delegated screen writes" ON public.%I FOR ALL TO authenticated USING (%s) WITH CHECK (%s)',t.tbl,edit_expr,edit_expr);
 END IF;
 END LOOP;
END $policies$;
CREATE FUNCTION public.enforce_screen_write() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE org uuid;
BEGIN
 IF coalesce(current_setting('role',true),'')='authenticated' THEN
 IF TG_OP='DELETE' THEN org:=OLD.organization_id; ELSE org:=NEW.organization_id; END IF;
 IF NOT public.has_screen_access(org,TG_ARGV[0],'edit') THEN RAISE EXCEPTION 'Screen edit access denied'; END IF;
 END IF;
 IF TG_OP='DELETE' THEN RETURN OLD; END IF; RETURN NEW;
END $$;
CREATE TRIGGER screen_write_guard BEFORE INSERT OR UPDATE OR DELETE ON public.assets FOR EACH ROW EXECUTE FUNCTION public.enforce_screen_write('assets');
CREATE TRIGGER screen_write_guard BEFORE INSERT OR UPDATE OR DELETE ON public.asset_transfers FOR EACH ROW EXECUTE FUNCTION public.enforce_screen_write('transfers');
CREATE TRIGGER screen_write_guard BEFORE INSERT OR UPDATE OR DELETE ON public.asset_qr_prints FOR EACH ROW EXECUTE FUNCTION public.enforce_screen_write('qr');
DO $patch$
DECLARE f record; d text;
BEGIN
 FOR f IN SELECT p.oid,p.proname FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND p.proname IN ('process_asset_transfer','edit_asset_transfer','import_asset_rows') LOOP
 d:=pg_get_functiondef(f.oid);
 IF f.proname IN ('process_asset_transfer','edit_asset_transfer') THEN d:=regexp_replace(d,'role IN \(''super_admin'',\s*''admin'',\s*''asset_manager'',\s*''facility_manager'',\s*''it_manager''\)','active AND public.has_screen_access(organization_id,''transfers'',''edit'')','g');
 ELSE d:=regexp_replace(d,'BEGIN','BEGIN IF NOT public.has_screen_access(_organization_id,''excel'',''edit'') THEN RAISE EXCEPTION ''Excel import access denied''; END IF;'); END IF;
 EXECUTE d;
 END LOOP;
END $patch$;