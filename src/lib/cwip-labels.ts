import type { CwipRow } from './cwip';
import { cwipAssetId } from './cwip';
import type { LabelAsset } from './asset-labels';
export function cwipLabel(row:CwipRow):LabelAsset {
 const plant=String(row.sap_fields['WERKS']??'').trim();const name=String(row.sap_fields['PLT_NAME']??'').trim();
 return Object.assign({id:row.id,asset_id:cwipAssetId(row),name:row.description,plant:plant&&name?`${plant} - ${name}`:plant||name||null,company_code:row.company_code,serial_number:String(row.sap_fields['SERNR']??'')||null,capitalization_date:row.capitalized_on,asset_qr_codes:row.qr_token?{token:row.qr_token}:null,qr_kind:'cwip'} as LabelAsset,{sap_fields:row.sap_fields});
}
export function selectCwipPage(selected:string[],pageIds:string[],checked:boolean):string[]{return checked?[...new Set([...selected,...pageIds])]:selected.filter(id=>!pageIds.includes(id));}
