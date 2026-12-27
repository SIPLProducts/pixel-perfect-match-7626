CREATE TABLE public.custom_roles (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES public.organizations(id),
 name text NOT NULL, description text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(organization_id,id)
);
CREATE UNIQUE INDEX custom_roles_name_idx ON public.custom_roles(organization_id,lower(trim(name)));
GRANT SELECT ON public.custom_roles TO authenticated;
GRANT ALL ON public.custom_roles TO service_role;
ALTER TABLE public.custom_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY custom_roles_read ON public.custom_roles FOR SELECT TO authenticated USING (organization_id IN (SELECT organization_id FROM public.user_roles WHERE user_id=(select auth.uid()) AND active));
CREATE TABLE public.custom_role_permissions (
 organization_id uuid NOT NULL, custom_role_id uuid NOT NULL, module text NOT NULL, can_view boolean NOT NULL DEFAULT false, can_edit boolean NOT NULL DEFAULT false,
 PRIMARY KEY(custom_role_id,module), FOREIGN KEY(organization_id,custom_role_id) REFERENCES public.custom_roles(organization_id,id) ON DELETE CASCADE
);
CREATE INDEX custom_role_permissions_org_idx ON public.custom_role_permissions(organization_id);
GRANT SELECT ON public.custom_role_permissions TO authenticated;
GRANT ALL ON public.custom_role_permissions TO service_role;
ALTER TABLE public.custom_role_permissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY custom_role_permissions_read ON public.custom_role_permissions FOR SELECT TO authenticated USING (organization_id IN (SELECT organization_id FROM public.user_roles WHERE user_id=(select auth.uid()) AND active));
ALTER TABLE public.user_roles ADD COLUMN custom_role_id uuid;
ALTER TABLE public.user_roles ADD CONSTRAINT user_roles_custom_role_fk FOREIGN KEY(organization_id,custom_role_id) REFERENCES public.custom_roles(organization_id,id);
CREATE INDEX user_roles_custom_role_idx ON public.user_roles(organization_id,custom_role_id);
CREATE OR REPLACE FUNCTION public.has_screen_access(_organization_id uuid,_module text,_action text DEFAULT 'view') RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.app_role; c uuid; v boolean; e boolean;
BEGIN
 IF _action NOT IN ('view','edit') OR _module NOT IN ('dashboard','assets','qr','excel','categories','locations','employees','templates','transfers','service','reports','audit','settings','sap-api','users') THEN RETURN false; END IF;
 SELECT role,custom_role_id INTO r,c FROM public.user_roles WHERE organization_id=_organization_id AND user_id=(select auth.uid()) AND active LIMIT 1;
 IF r IS NULL THEN RETURN false; END IF;
 IF c IS NOT NULL THEN
 SELECT can_view,can_edit INTO v,e FROM public.custom_role_permissions WHERE organization_id=_organization_id AND custom_role_id=c AND module=_module;
 RETURN coalesce(v,false) AND (_action='view' OR (coalesce(e,false) AND _module NOT IN ('dashboard','reports','audit','settings')));
 END IF;
 IF r IN ('super_admin','admin') THEN RETURN _action='view' OR _module NOT IN ('dashboard','reports','audit','settings'); END IF;
 SELECT can_view,can_edit INTO v,e FROM public.role_screen_permissions WHERE organization_id=_organization_id AND role=r AND module=_module;
 IF FOUND THEN RETURN v AND (_action='view' OR e); END IF;
 IF _action='view' THEN RETURN _module NOT IN ('users','sap-api'); END IF;
 RETURN _module IN ('assets','qr','excel','service') OR (_module IN ('categories','templates') AND r='asset_manager') OR (_module IN ('locations','employees') AND r IN ('asset_manager','facility_manager')) OR (_module='transfers' AND r IN ('asset_manager','facility_manager','it_manager'));
END $$;
CREATE OR REPLACE FUNCTION public.save_custom_role(_organization_id uuid,_id uuid,_name text,_description text,_permissions jsonb) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE result uuid; p record;
BEGIN
 PERFORM 1 FROM public.organizations WHERE id=_organization_id FOR UPDATE;
 IF NOT public.has_screen_access(_organization_id,'users','edit') THEN RAISE EXCEPTION 'User administration required'; END IF;
 IF _name IS NULL OR length(trim(_name)) NOT BETWEEN 2 AND 80 OR coalesce(length(_description),0)>500 OR _permissions IS NULL OR jsonb_typeof(_permissions)<>'array' OR jsonb_array_length(_permissions)>15 THEN RAISE EXCEPTION 'Check role details'; END IF;
 IF _id IS NULL THEN INSERT INTO public.custom_roles(organization_id,name,description) VALUES(_organization_id,trim(_name),coalesce(trim(_description),'')) RETURNING id INTO result;
 ELSE UPDATE public.custom_roles SET name=trim(_name),description=coalesce(trim(_description),''),updated_at=now() WHERE id=_id AND organization_id=_organization_id RETURNING id INTO result;
 IF NOT FOUND THEN RAISE EXCEPTION 'Role not in workspace'; END IF; END IF;
 DELETE FROM public.custom_role_permissions WHERE custom_role_id=result AND organization_id=_organization_id;
 FOR p IN SELECT * FROM jsonb_to_recordset(_permissions) AS x(module text,can_view boolean,can_edit boolean) LOOP
 IF p.module IS NULL OR p.module NOT IN ('dashboard','assets','qr','excel','categories','locations','employees','templates','transfers','service','reports','audit','settings','sap-api','users') OR p.can_view IS NULL OR p.can_edit IS NULL OR (p.can_edit AND (NOT p.can_view OR p.module IN ('dashboard','reports','audit','settings'))) THEN RAISE EXCEPTION 'Invalid screen permissions'; END IF;
 INSERT INTO public.custom_role_permissions VALUES(_organization_id,result,p.module,p.can_view,p.can_edit);
 END LOOP;
 RETURN result;
END $$;
CREATE OR REPLACE FUNCTION public.delete_custom_role(_organization_id uuid,_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 PERFORM 1 FROM public.organizations WHERE id=_organization_id FOR UPDATE;
 IF NOT public.has_screen_access(_organization_id,'users','edit') THEN RAISE EXCEPTION 'User administration required'; END IF;
 IF EXISTS(SELECT 1 FROM public.user_roles WHERE organization_id=_organization_id AND custom_role_id=_id) THEN RAISE EXCEPTION 'Reassign all users before deleting this role'; END IF;
 DELETE FROM public.custom_roles WHERE id=_id AND organization_id=_organization_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'Role not in workspace'; END IF;
END $$;
CREATE OR REPLACE FUNCTION public.update_workspace_user_role(_organization_id uuid,_user_id uuid,_full_name text,_role app_role,_custom_role_id uuid,_active boolean,_details jsonb) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE old_custom uuid;
BEGIN
 PERFORM 1 FROM public.organizations WHERE id=_organization_id FOR UPDATE;
 IF NOT public.has_screen_access(_organization_id,'users','edit') THEN RAISE EXCEPTION 'User administration required'; END IF;
 SELECT custom_role_id INTO old_custom FROM public.user_roles WHERE organization_id=_organization_id AND user_id=_user_id FOR UPDATE;
 IF _user_id=(select auth.uid()) AND old_custom IS DISTINCT FROM _custom_role_id THEN RAISE EXCEPTION 'You cannot change your own role or status'; END IF;
 IF _custom_role_id IS NOT NULL AND (_role<>'viewer' OR NOT EXISTS(SELECT 1 FROM public.custom_roles WHERE id=_custom_role_id AND organization_id=_organization_id)) THEN RAISE EXCEPTION 'Invalid workspace role'; END IF;
 PERFORM public.update_workspace_user(_organization_id,_user_id,_full_name,_role,_active,_details);
 UPDATE public.user_roles SET custom_role_id=_custom_role_id WHERE organization_id=_organization_id AND user_id=_user_id;
END $$;
CREATE OR REPLACE FUNCTION public.guard_custom_role_membership() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF NEW.custom_role_id IS NOT NULL AND NEW.role<>'viewer' THEN RAISE EXCEPTION 'Custom role compatibility must be viewer'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER guard_custom_role_membership BEFORE INSERT OR UPDATE ON public.user_roles FOR EACH ROW EXECUTE FUNCTION public.guard_custom_role_membership();
REVOKE ALL ON FUNCTION public.save_custom_role(uuid,uuid,text,text,jsonb),public.delete_custom_role(uuid,uuid),public.update_workspace_user_role(uuid,uuid,text,app_role,uuid,boolean,jsonb) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.save_custom_role(uuid,uuid,text,text,jsonb),public.delete_custom_role(uuid,uuid),public.update_workspace_user_role(uuid,uuid,text,app_role,uuid,boolean,jsonb) TO authenticated,service_role;