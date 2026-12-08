CREATE OR REPLACE FUNCTION public.sync_sap_asset_batch(_organization_id uuid, _rows jsonb, _run_id uuid, _batch_index integer)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE run public.sap_sync_runs%ROWTYPE; receipt public.sap_sync_batches%ROWTYPE; saved jsonb; fingerprint text; trusted boolean;
BEGIN
 trusted := coalesce(current_setting('role',true),'')='service_role';
 IF NOT trusted AND (auth.uid() IS NULL OR NOT public.is_org_admin(_organization_id)) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF _rows IS NULL OR jsonb_typeof(_rows)<>'array' THEN RAISE EXCEPTION 'Sync between 1 and 100 assets'; END IF;
 IF jsonb_array_length(_rows) NOT BETWEEN 1 AND 100 OR _batch_index IS NULL OR _batch_index<0 THEN RAISE EXCEPTION 'Invalid SAP batch'; END IF;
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
 IF _batch_index >= ceil(run.total_records / 100.0) THEN RAISE EXCEPTION 'SAP batch index exceeds run total'; END IF;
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
END $$;
REVOKE ALL ON FUNCTION public.sync_sap_asset_batch(uuid,jsonb,uuid,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.sync_sap_asset_batch(uuid,jsonb,uuid,integer) TO authenticated,service_role;