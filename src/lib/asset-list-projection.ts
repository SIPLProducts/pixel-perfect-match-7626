import { assetRegisterColumns } from './asset-register-columns';
import type { Json } from '@/integrations/supabase/types';
export const assetListSapKeys = [...new Set([...assetRegisterColumns.map(column => column.sapKey), 'ZASSET_TYPE', 'ZASSET_CAT', 'ZASSET_STAT', 'ASSTYP_DESC'])];
export const assetSapSelect = assetListSapKeys.map(key => `sap_${key}:sap_fields->${key}`).join(',');
/** Keep the consumer shape unchanged while projecting only the register keys in the DB read. */
export function restoreListSapFields<T extends object>(row: T): T & { sap_fields: Json } {
  const fields: Record<string, Json> = {};
  const result = { ...row } as Record<string, unknown>;
  for (const key of assetListSapKeys) {
    const value = result[`sap_${key}`];
    if (value !== undefined && value !== null) fields[key] = value as Json;
    delete result[`sap_${key}`];
  }
  return { ...result, sap_fields: fields } as T & { sap_fields: Json };
}
