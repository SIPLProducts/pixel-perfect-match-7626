import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { getRouteApi } from '@tanstack/react-router';
import { getCwipQrHistory } from '@/lib/cwip-qr.functions';
import { Button } from '@/components/ui/button';
export function CwipQrHistory({assetId}:{assetId:string}){
 const [page,setPage]=useState(0);const {user}=getRouteApi('/_authenticated').useRouteContext();const load=useServerFn(getCwipQrHistory);
 const result=useQuery({queryKey:['workspace',user.id,'cwip','qr-history',assetId,page],queryFn:()=>load({data:{assetId,page}}),refetchInterval:60000});
 return <section className="mt-6 border-t border-border pt-5"><h3 className="font-display font-bold">QR print and download history</h3>{result.error?<p role="alert" className="mt-3 text-sm text-destructive">{result.error.message}<Button variant="outline" onClick={()=>void result.refetch()}>Retry</Button></p>:<><p className="mt-2 text-xs text-muted-foreground">{result.data?.total??'—'} outputs · previews are not counted</p><ul className="mt-3 space-y-3">{result.data?.entries.map(p=><li key={p.id} className="rounded-lg border border-border p-3 text-sm"><p className="font-semibold">{p.action==='print'?'Print labels':p.action==='pdf'?'Download PDF':'QR PNG'}</p><p className="mt-1 break-words text-xs text-muted-foreground">{new Date(p.created_at).toLocaleString('en-IN')} · {p.created_by_name}</p></li>)}</ul>{result.data?.total===0&&<p className="mt-3 text-sm text-muted-foreground">No QR outputs yet.</p>}<div className="mt-3 flex gap-2"><Button size="sm" variant="outline" disabled={page===0} onClick={()=>setPage(page-1)}>Previous history</Button><Button size="sm" variant="outline" disabled={!result.data||(page+1)*25>=result.data.total} onClick={()=>setPage(page+1)}>Next history</Button></div></>}</section>;
}
