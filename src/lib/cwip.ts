import { z } from 'zod';
import type { RegisterColumn } from './asset-register-columns';
export const CWIP_API_NAME = 'Get IN95 series (CWIP)';
export const CWIP_API_URL = 'http://10.10.4.18:8000/asset/qr/report?sap-client=234';
export const isCwipEndpoint = (e:{name:string;path?:string}) => /cwip|in95/i.test(e.name);
export const cwipFiltersSchema = z.object({plants:z.array(z.string()).max(500).default([]),profits:z.array(z.string()).max(500).default([]),costs:z.array(z.string()).max(500).default([]),classes:z.array(z.string()).max(500).default([]),status:z.array(z.string()).max(50).default(['active']),q:z.string().max(200).default('')});
export type CwipFilters = z.infer<typeof cwipFiltersSchema>;
export const defaultCwipFilters = ():CwipFilters=>({plants:[],profits:[],costs:[],classes:[],status:['active'],q:''});
export type CwipRow = {qr_token?:string;qr_print_count?:number;id:string;asset_number:string;sub_number:string;company_code:string;asset_class:string;asset_class_name:string;description:string;status:string;capitalized_on:string|null;end_book_value:number;sap_fields:Record<string,string|number|null>;synced_at:string};
export type CwipGroup = {kind:string;code:string;label:string;count:number;value:number};
export type CwipRead = {total:number;value:number;rows:CwipRow[];groups:CwipGroup[];lastSyncedAt:string|null};
const column=(heading:string,sapKey:string,kind:RegisterColumn['kind']='text'):RegisterColumn=>({heading,sapKey,kind});
export const cwipColumns:ReadonlyArray<RegisterColumn>=[
 column('Asset Description','TXT50'),column('Asset Class','ANLKL'),column('Asset Class Name','ASSTYP_DESC'),column('Plant','WERKS'),column('Plant Name','PLT_NAME'),column('Company Code','BUKRS'),column('Profit Center','PRCTR'),column('PC Name','PRCTR_NAME'),column('Cost Center','KOSTL'),column('CC Name','KOSTL_NAME'),column('Asset','ANLN1'),column('Sub-number','ANLN2'),column('Serial Number','SERNR'),column('Inventory Number','INVNR'),column('Supplier','LIFNR'),column('Supplier Name','SUP_NAME'),column('Depreciation key','AFASL'),column('Life','DAUER'),column('Capitalized On','AKTIV','date'),column('Base Unit of Measure','MEINS'),column('Quantity','MENGE','number'),column('BTR21','BTR21','number'),column('ZZDSCARP','ZZDSCARP','number'),column('Scrap value','ZZSCARP','number'),column('BTR22','BTR22','number'),column('Write-ups','BTR3','number'),column('Start book.val','BTR6','number'),column('BTR4','BTR4','number'),column('End book val','BTR17','number')];
export const cwipAssetId=(r:Pick<CwipRow,'asset_number'|'sub_number'>)=>r.sub_number&&/[1-9]/.test(r.sub_number)?`${r.asset_number}-${r.sub_number}`:r.asset_number;
export function cwipAgeBand(date:string|null,now:Date):string {if(!date||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date)))return 'Unknown date';const d=new Date(`${date}T00:00:00Z`);if(d>now)return 'Future date';for(const n of [1,2,3,5]){const cutoff=new Date(now);cutoff.setUTCFullYear(now.getUTCFullYear()-n);if(d>cutoff)return n===1?'0–1 yr':n===2?'1–2 yrs':n===3?'2–3 yrs':'3–5 yrs';}return '5+ yrs';}
export function normalizeCwipRows(rows:Record<string,unknown>[]):Record<string,string|number|null>[] {
 const seen=new Map<string,Record<string,string|number|null>>();
 for(const row of rows){if(!String(row['ANLKL']??'').trim().toUpperCase().startsWith('IN95'))continue;
 const r=Object.fromEntries(Object.entries(row).filter(([,v])=>v===null||typeof v==='string'||typeof v==='number').map(([k,v])=>[k.toUpperCase(),v])) as Record<string,string|number|null>;
 r['ANLKL']=String(r['ANLKL']).trim().toUpperCase();r['ANLN1']=String(r['ANLN1']??'').trim();if(!r['ANLN1'])throw new Error('CWIP response contains a missing asset number');
 r['ANLN2']=String(r['ANLN2']??'0').trim()||'0'; const raw=String(r['AKTIV']??'').trim();if(raw==='0000-00-00'||raw==='00000000'||!raw)r['AKTIV']=null;else{const iso=raw.replace(/^(\d{4})(\d{2})(\d{2})$/,'$1-$2-$3');if(!/^\d{4}-\d{2}-\d{2}$/.test(iso)||new Date(iso).toISOString().slice(0,10)!==iso)throw new Error('CWIP response contains an invalid capitalization date');r['AKTIV']=iso;}
 const value=String(r['BTR17']??0).replace(/,/g,'').trim();const n=Number(value.endsWith('-')?`-${value.slice(0,-1)}`:value);if(!Number.isFinite(n))throw new Error('CWIP response contains an invalid book value');r['BTR17']=n;
 seen.set(JSON.stringify([r['BUKRS']??'',r['ANLN1'],r['ANLN2']]),r);
 }return [...seen.values()];
}
