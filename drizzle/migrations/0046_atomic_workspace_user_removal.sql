CREATE OR REPLACE FUNCTION public.remove_workspace_user(_organization_id uuid,_user_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE target public.user_roles%ROWTYPE;
BEGIN
 PERFORM 1 FROM public.organizations WHERE id=_organization_id FOR UPDATE;
 IF NOT public.has_screen_access(_organization_id,'users','edit') THEN RAISE EXCEPTION 'User administration required'; END IF;
 IF _user_id=(select auth.uid()) THEN RAISE EXCEPTION 'You cannot delete your own account'; END IF;
 SELECT * INTO target FROM public.user_roles WHERE organization_id=_organization_id AND user_id=_user_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'User not found in workspace'; END IF;
 IF target.role='super_admin' AND target.active AND (SELECT count(*) FROM public.user_roles WHERE organization_id=_organization_id AND role='super_admin' AND active)<=1 THEN RAISE EXCEPTION 'The workspace must keep at least one active Super admin'; END IF;
 DELETE FROM public.user_roles WHERE id=target.id;
END $$;
REVOKE ALL ON FUNCTION public.remove_workspace_user(uuid,uuid) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.remove_workspace_user(uuid,uuid) TO authenticated,service_role;