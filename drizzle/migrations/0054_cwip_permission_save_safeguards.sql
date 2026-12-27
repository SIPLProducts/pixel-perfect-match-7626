CREATE OR REPLACE FUNCTION public.save_screen_permissions(_organization_id uuid,_permissions jsonb) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE p record;
BEGIN
 PERFORM 1 FROM public.organizations WHERE id=_organization_id FOR UPDATE;
 IF NOT public.has_screen_access(_organization_id,'users','edit') THEN RAISE EXCEPTION 'User administration required'; END IF;
 IF _permissions IS NULL OR jsonb_typeof(_permissions)<>'array' OR jsonb_array_length(_permissions)>200 THEN RAISE EXCEPTION 'Invalid permissions'; END IF;
 FOR p IN SELECT * FROM jsonb_to_recordset(_permissions) AS x(role public.app_role,module text,can_view boolean,can_edit boolean) LOOP
 IF p.module IN ('cwip-dashboard','dashboard','reports','audit','settings') AND p.can_edit THEN RAISE EXCEPTION 'This screen is read only'; END IF;
 IF p.role IN ('super_admin','admin') THEN RAISE EXCEPTION 'Admin access stays full'; END IF;
 INSERT INTO public.role_screen_permissions(organization_id,role,module,can_view,can_edit,updated_by) VALUES(_organization_id,p.role,p.module,p.can_view,p.can_edit,auth.uid()) ON CONFLICT(organization_id,role,module) DO UPDATE SET can_view=excluded.can_view,can_edit=excluded.can_edit,updated_by=auth.uid(),updated_at=now();
 END LOOP;
END $$;