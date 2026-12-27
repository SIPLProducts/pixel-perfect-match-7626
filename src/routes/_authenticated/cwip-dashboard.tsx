import { createFileRoute, useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { Workspace } from '@/components/asset360/workspace';
import { workspaceQueryOptions } from '@/lib/workspace-query';
import { validateCwipSearch } from '@/lib/cwip-search';
import { Button } from '@/components/ui/button';
export const Route=createFileRoute('/_authenticated/cwip-dashboard')({
 validateSearch:validateCwipSearch,
 loader:async({context})=>{await context.queryClient.ensureQueryData(workspaceQueryOptions(context.user.id));},
 errorComponent:Failure,notFoundComponent:()=> <p>CWIP screen not found.</p>,
 head:()=>({meta:[{title:'CWIP Dashboard | HBL Asset360'},{name:'description',content:'Review IN95 construction work in progress, values and ageing.'},{property:'og:title',content:'CWIP Dashboard | HBL Asset360'},{property:'og:description',content:'Review IN95 construction work in progress, values and ageing.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Page,
});
function Page(){return <Workspace initialScreen="cwip-dashboard"/>;}
function Failure({error,reset}:ErrorComponentProps){const router=useRouter();return <div className="p-8"><p>{error instanceof Error?error.message:'CWIP unavailable'}</p><Button onClick={()=>{void router.invalidate();reset();}}>Retry</Button></div>;}
