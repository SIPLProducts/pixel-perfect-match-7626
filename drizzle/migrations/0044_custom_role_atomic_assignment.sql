CREATE INDEX custom_role_permissions_workspace_role_idx ON public.custom_role_permissions(organization_id,custom_role_id);
CREATE OR REPLACE FUNCTION public.update_workspace_user_role(_organization_id uuid,_user_id uuid,_full_name text,_role app_role,_custom_role_id uuid,_active boolean,_details jsonb) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE old_custom uuid;
BEGIN
 PERFORM 1 FROM public.organizations WHERE id=_organization_id FOR UPDATE;
 IF NOT public.has_screen_access(_organization_id,'users','edit') THEN RAISE EXCEPTION 'User administration required'; END IF;
 SELECT custom_role_id INTO old_custom FROM public.user_roles WHERE organization_id=_organization_id AND user_id=_user_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'User not found in workspace'; END IF;
 IF _user_id=(select auth.uid()) AND old_custom IS DISTINCT FROM _custom_role_id THEN RAISE EXCEPTION 'You cannot change your own role or status'; END IF;
 IF _custom_role_id IS NOT NULL AND (_role<>'viewer' OR NOT EXISTS(SELECT 1 FROM public.custom_roles WHERE id=_custom_role_id AND organization_id=_organization_id)) THEN RAISE EXCEPTION 'Invalid workspace role'; END IF;
 UPDATE public.user_roles SET custom_role_id=NULL WHERE organization_id=_organization_id AND user_id=_user_id;
 PERFORM public.update_workspace_user(_organization_id,_user_id,_full_name,_role,_active,_details);
 UPDATE public.user_roles SET custom_role_id=_custom_role_id WHERE organization_id=_organization_id AND user_id=_user_id;
END $$;