CREATE FUNCTION public.screen_access_orgs(_module text,_action text) RETURNS uuid[] LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT coalesce(array_agg(DISTINCT organization_id),'{}'::uuid[]) FROM public.user_roles WHERE user_id=auth.uid() AND active AND public.has_screen_access(organization_id,_module,_action)
$$;
REVOKE ALL ON FUNCTION public.screen_access_orgs(text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.screen_access_orgs(text,text) TO authenticated,service_role;
DO $$
DECLARE p record; q text; c text;
BEGIN
 FOR p IN SELECT * FROM pg_policies WHERE schemaname='public' AND (policyname LIKE 'Screen % gate' OR policyname LIKE 'Delegated screen %' OR policyname LIKE 'Delegated SAP %') LOOP
 q:=regexp_replace(p.qual,'has_screen_access\(organization_id, ([^,]+), ([^)]+)\)','organization_id = ANY ((SELECT public.screen_access_orgs(\1,\2))::uuid[])','g');
 c:=regexp_replace(p.with_check,'has_screen_access\(organization_id, ([^,]+), ([^)]+)\)','organization_id = ANY ((SELECT public.screen_access_orgs(\1,\2))::uuid[])','g');
 EXECUTE format('ALTER POLICY %I ON public.%I%s%s',p.policyname,p.tablename,CASE WHEN q IS NULL THEN '' ELSE ' USING ('||q||')' END,CASE WHEN c IS NULL THEN '' ELSE ' WITH CHECK ('||c||')' END);
 END LOOP;
END $$;