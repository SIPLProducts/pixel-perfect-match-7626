CREATE OR REPLACE FUNCTION public.list_workspace_users() RETURNS TABLE(user_id uuid,email text,full_name text,role public.app_role,active boolean,invited boolean,last_sign_in_at timestamptz,created_at timestamptz) LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
SELECT r.user_id,u.email::text,coalesce(p.full_name,''),r.role,r.active,(u.last_sign_in_at IS NULL),u.last_sign_in_at,r.created_at
FROM public.user_roles me JOIN public.user_roles r ON r.organization_id=me.organization_id JOIN auth.users u ON u.id=r.user_id LEFT JOIN public.profiles p ON p.id=r.user_id AND p.organization_id=r.organization_id
WHERE me.user_id=auth.uid() AND me.active AND public.has_screen_access(me.organization_id,'users','view') ORDER BY r.created_at
$$;
REVOKE ALL ON FUNCTION public.list_workspace_users() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.list_workspace_users() TO authenticated,service_role;