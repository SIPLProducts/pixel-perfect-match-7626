CREATE TABLE public.sap_sync_schedules (
  organization_id uuid PRIMARY KEY REFERENCES public.organizations(id) ON DELETE CASCADE,
  enabled boolean NOT NULL DEFAULT true,
  days smallint[] NOT NULL DEFAULT '{0}',
  time_of_day text NOT NULL DEFAULT '22:00',
  timezone text NOT NULL DEFAULT 'Asia/Kolkata',
  last_run_at timestamptz,
  updated_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.sap_sync_schedules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read schedule" ON public.sap_sync_schedules FOR SELECT TO authenticated USING ((select public.is_org_admin(organization_id)));
CREATE POLICY "Admins add schedule" ON public.sap_sync_schedules FOR INSERT TO authenticated WITH CHECK ((select public.is_org_admin(organization_id)));
CREATE POLICY "Admins change schedule" ON public.sap_sync_schedules FOR UPDATE TO authenticated USING ((select public.is_org_admin(organization_id))) WITH CHECK ((select public.is_org_admin(organization_id)));
CREATE TRIGGER sap_sync_schedules_updated_at BEFORE UPDATE ON public.sap_sync_schedules FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();