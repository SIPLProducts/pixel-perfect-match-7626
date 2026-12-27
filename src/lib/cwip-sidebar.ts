import { defaultCwipFilters } from './cwip';
// Sidebar badges describe the accessible register, not the current table filters.
export function cwipSidebarRequest(){return {mode:'page' as const,filters:{...defaultCwipFilters(),status:[]},offset:0,limit:1};}
