/** Optional URL state, shared by both CWIP routes. */
export function validateCwipSearch(s:Record<string,unknown>): {cwipPlants?:string[]|undefined;cwipProfits?:string[]|undefined;cwipCosts?:string[]|undefined;cwipClasses?:string[]|undefined;cwipStatus?:string[]|undefined;cwipQ?:string|undefined;cwipPage?:number|undefined} {
 const list=(key:string)=>Array.isArray(s[key])?(s[key] as unknown[]).filter((v):v is string=>typeof v==='string'):undefined;
 return {cwipPlants:list('cwipPlants'),cwipProfits:list('cwipProfits'),cwipCosts:list('cwipCosts'),cwipClasses:list('cwipClasses'),cwipStatus:list('cwipStatus'),cwipQ:typeof s['cwipQ']==='string'?s['cwipQ']:undefined,cwipPage:typeof s['cwipPage']==='number'&&Number.isFinite(s['cwipPage'])?s['cwipPage']:undefined};
}
