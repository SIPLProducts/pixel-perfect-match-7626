CREATE OR REPLACE FUNCTION public.sync_sap_asset_rows(_organization_id uuid, _rows jsonb)
 RETURNS jsonb LANGUAGE plpgsql SET search_path TO 'public'
AS $function$
DECLARE inserted integer := 0; updated integer := 0; total integer;
BEGIN
 IF current_user <> 'service_role' AND coalesce(current_setting('role', true), '') <> 'service_role' AND (auth.uid() IS NULL OR NOT public.is_org_admin(_organization_id)) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF _rows IS NULL OR jsonb_typeof(_rows) <> 'array' THEN RAISE EXCEPTION 'Sync between 1 and 250 assets'; END IF;
 total := jsonb_array_length(_rows);
 IF total NOT BETWEEN 1 AND 250 THEN RAISE EXCEPTION 'Sync between 1 and 250 assets'; END IF;
 WITH sap AS MATERIALIZED (
  SELECT DISTINCT ON (r.asset_id) r.* FROM jsonb_to_recordset(_rows) AS r(
   asset_id text, name text, plant text, company_code text, serial_number text, purchase_value numeric, current_value numeric,
   capitalization_date date, cost_center text, supplier text, quantity numeric, base_unit text, erp_location text,
   wbs_element text, planned_life text, depreciation_key text, depreciation_start_date date, external_asset_number text,
   asset_subnumber text, currency text, accumulated_depreciation numeric, special_depreciation numeric, planned_depreciation numeric,
   subcategory text, asset_type text, sap_fields jsonb)
  WHERE r.asset_id IS NOT NULL AND length(trim(r.asset_id)) BETWEEN 1 AND 60
  ORDER BY r.asset_id, to_jsonb(r)::text
 ), up AS (
  INSERT INTO public.assets AS a (organization_id, source, asset_id, name, plant, company_code, serial_number, purchase_value, current_value, capitalization_date, cost_center, supplier, quantity, base_unit, erp_location, wbs_element, planned_life, depreciation_key, depreciation_start_date, external_asset_number, asset_subnumber, currency, accumulated_depreciation, special_depreciation, planned_depreciation, subcategory, asset_type, sap_fields, created_by, updated_by)
  SELECT _organization_id, 'sap', s.asset_id, left(coalesce(nullif(trim(s.name),''),s.asset_id),120), s.plant, s.company_code,
   coalesce(nullif(trim(s.serial_number),''), nullif(trim(s.sap_fields->>'SERNR'),'')),
   s.purchase_value, s.current_value, s.capitalization_date, s.cost_center, s.supplier, s.quantity, s.base_unit, s.erp_location, s.wbs_element, s.planned_life, s.depreciation_key, s.depreciation_start_date, s.external_asset_number, s.asset_subnumber, s.currency, s.accumulated_depreciation, s.special_depreciation, s.planned_depreciation,
   coalesce(nullif(trim(s.sap_fields->>'ZASSET_CAT'),''),s.subcategory), coalesce(nullif(trim(s.sap_fields->>'ZASSET_TYPE'),''),s.asset_type), s.sap_fields, auth.uid(), auth.uid()
  FROM sap s
  ON CONFLICT (organization_id, asset_id) DO UPDATE SET
   name=EXCLUDED.name, plant=EXCLUDED.plant, company_code=EXCLUDED.company_code,
   serial_number=coalesce(nullif(EXCLUDED.serial_number,''), a.serial_number),
   purchase_value=EXCLUDED.purchase_value, current_value=EXCLUDED.current_value,
   capitalization_date=EXCLUDED.capitalization_date, cost_center=EXCLUDED.cost_center, supplier=EXCLUDED.supplier, quantity=EXCLUDED.quantity, base_unit=EXCLUDED.base_unit,
   erp_location=EXCLUDED.erp_location, wbs_element=EXCLUDED.wbs_element, planned_life=EXCLUDED.planned_life, depreciation_key=EXCLUDED.depreciation_key,
   depreciation_start_date=EXCLUDED.depreciation_start_date, external_asset_number=EXCLUDED.external_asset_number, asset_subnumber=EXCLUDED.asset_subnumber,
   currency=EXCLUDED.currency, accumulated_depreciation=EXCLUDED.accumulated_depreciation, special_depreciation=EXCLUDED.special_depreciation,
   planned_depreciation=EXCLUDED.planned_depreciation, subcategory=EXCLUDED.subcategory, asset_type=coalesce(EXCLUDED.asset_type,a.asset_type),
   sap_fields=EXCLUDED.sap_fields, updated_by=auth.uid(), updated_at=now()
  WHERE a.source='sap' AND (
   a.name, a.plant, a.company_code, a.purchase_value, a.current_value, a.capitalization_date, a.cost_center, a.supplier, a.quantity, a.base_unit,
   a.erp_location, a.wbs_element, a.planned_life, a.depreciation_key, a.depreciation_start_date, a.external_asset_number, a.asset_subnumber,
   a.currency, a.accumulated_depreciation, a.special_depreciation, a.planned_depreciation, a.subcategory, a.sap_fields,
   coalesce(nullif(EXCLUDED.serial_number,''), a.serial_number), coalesce(EXCLUDED.asset_type,a.asset_type)
  ) IS DISTINCT FROM (
   EXCLUDED.name, EXCLUDED.plant, EXCLUDED.company_code, EXCLUDED.purchase_value, EXCLUDED.current_value, EXCLUDED.capitalization_date, EXCLUDED.cost_center, EXCLUDED.supplier, EXCLUDED.quantity, EXCLUDED.base_unit,
   EXCLUDED.erp_location, EXCLUDED.wbs_element, EXCLUDED.planned_life, EXCLUDED.depreciation_key, EXCLUDED.depreciation_start_date, EXCLUDED.external_asset_number, EXCLUDED.asset_subnumber,
   EXCLUDED.currency, EXCLUDED.accumulated_depreciation, EXCLUDED.special_depreciation, EXCLUDED.planned_depreciation, EXCLUDED.subcategory, EXCLUDED.sap_fields,
   a.serial_number, a.asset_type
  )
  RETURNING (xmax = 0) AS is_new, a.id
 ), qr AS (
  INSERT INTO public.asset_qr_codes(organization_id,asset_id,generated_by)
  SELECT _organization_id,id,auth.uid() FROM up WHERE is_new
  ON CONFLICT(asset_id) DO NOTHING RETURNING 1
 )
 SELECT count(*) FILTER(WHERE is_new),count(*) FILTER(WHERE NOT is_new) INTO inserted,updated FROM up;
 RETURN jsonb_build_object('inserted',inserted,'updated',updated,'skipped',total-inserted-updated);
END $function$;

CREATE OR REPLACE FUNCTION public.sync_sap_asset_batch(_organization_id uuid, _rows jsonb, _run_id uuid, _batch_index integer)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE run public.sap_sync_runs%ROWTYPE; receipt public.sap_sync_batches%ROWTYPE; saved jsonb; fingerprint text; trusted boolean;
BEGIN
 trusted := coalesce(current_setting('role',true),'')='service_role';
 IF NOT trusted AND (auth.uid() IS NULL OR NOT public.is_org_admin(_organization_id)) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF _rows IS NULL OR jsonb_typeof(_rows)<>'array' THEN RAISE EXCEPTION 'Sync between 1 and 250 assets'; END IF;
 IF jsonb_array_length(_rows) NOT BETWEEN 1 AND 250 OR _batch_index IS NULL OR _batch_index<0 THEN RAISE EXCEPTION 'Invalid SAP batch'; END IF;
 SELECT * INTO run FROM public.sap_sync_runs WHERE id=_run_id AND organization_id=_organization_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'SAP sync run unavailable'; END IF;
 IF NOT trusted AND (run.trigger_type<>'manual' OR run.created_by IS DISTINCT FROM auth.uid()) THEN RAISE EXCEPTION 'SAP sync run belongs to another initiator'; END IF;
 fingerprint := md5(_rows::text);
 SELECT * INTO receipt FROM public.sap_sync_batches WHERE run_id=_run_id AND batch_index=_batch_index;
 IF FOUND THEN
  IF receipt.payload_hash<>fingerprint THEN RAISE EXCEPTION 'A committed batch cannot be replaced with different records'; END IF;
  RETURN receipt.result;
 END IF;
 IF run.status<>'running' THEN RAISE EXCEPTION 'SAP sync run is no longer active'; END IF;
 IF _batch_index >= ceil(run.total_records / 250.0) THEN RAISE EXCEPTION 'SAP batch index exceeds run total'; END IF;
 IF run.processed_records+jsonb_array_length(_rows)>run.total_records THEN RAISE EXCEPTION 'SAP batch exceeds run total'; END IF;
 saved := public.sync_sap_asset_rows(_organization_id,_rows);
 INSERT INTO public.sap_sync_batches(run_id,organization_id,batch_index,payload_hash,processed_records,result)
 VALUES(_run_id,_organization_id,_batch_index,fingerprint,jsonb_array_length(_rows),saved);
 UPDATE public.sap_sync_runs SET processed_records=processed_records+jsonb_array_length(_rows),
  inserted_count=inserted_count+(saved->>'inserted')::integer,
  updated_count=updated_count+(saved->>'updated')::integer,
  skipped_count=skipped_count+(saved->>'skipped')::integer
 WHERE id=_run_id AND organization_id=_organization_id;
 RETURN saved;
END $function$;

CREATE INDEX IF NOT EXISTS asset_transfers_asset_idx ON public.asset_transfers(asset_id);
CREATE INDEX IF NOT EXISTS maintenance_requests_asset_idx ON public.maintenance_requests(asset_id);
CREATE INDEX IF NOT EXISTS asset_events_asset_idx ON public.asset_events(asset_id, created_at DESC);