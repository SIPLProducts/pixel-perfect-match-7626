import { createFileRoute, useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { useSuspenseQuery, queryOptions } from '@tanstack/react-query';
import { getCwipScan } from '@/lib/cwip-qr.functions';
import { cwipColumns,cwipAssetId } from '@/lib/cwip';
import { registerDisplayValue } from '@/lib/asset-register-columns';
import { Button } from '@/components/ui/button';
const scanOptions=(userId:string,token:string)=>queryOptions({queryKey:['workspace',userId,'cwip','scan',token],queryFn:()=>getCwipScan({data:{token}}),staleTime:0});
export const Route=createFileRoute('/_authenticated/cwip-qr/$token')({
 loader:async({context,params})=>{await context.queryClient.ensureQueryData(scanOptions(context.user.id,params.token));},
 head:()=>({meta:[{title:'CWIP QR details | HBL Asset360'},{name:'description',content:'Signed-in CWIP QR record details.'},{property:'og:title',content:'CWIP QR details | HBL Asset360'},{property:'og:description',content:'Signed-in CWIP QR record details.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 errorComponent:Failure,notFoundComponent:()=> <p>CWIP label not found.</p>,component:Page,
});
function Page(){const {token}=Route.useParams();const {user}=Route.useRouteContext();const {data:row}=useSuspenseQuery(scanOptions(user.id,token));const adapted={...row,asset_id:cwipAssetId(row)};return <main className="app-backdrop min-h-screen p-5"><section className="glass-panel mx-auto max-w-3xl rounded-2xl p-6"><p className="text-xs font-semibold text-muted-foreground">CWIP digital profile</p><h1 className="mt-3 font-display text-xl font-bold">{cwipAssetId(row)} · {row.description}</h1><div className="mt-6 grid gap-4 sm:grid-cols-2">{cwipColumns.map(c=><div key={c.heading}><p className="text-xs text-muted-foreground">{c.heading}</p><p className="mt-1 break-words text-sm">{registerDisplayValue(adapted,c)}</p></div>)}</div></section></main>;}
function Failure({error,reset}:ErrorComponentProps){const router=useRouter();return <main className="p-8"><h1 className="font-bold">CWIP label unavailable</h1><p className="mt-3">{error instanceof Error?error.message:'Check your CWIP access.'}</p><Button className="mt-4" onClick={()=>{void router.invalidate();reset();}}>Retry</Button></main>;}
