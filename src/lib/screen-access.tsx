import { createContext, useContext } from "react";
import { accessFor, type PermissionOverride } from "./user-management";

export const ScreenAccessContext = createContext<{ role: string; permissions: PermissionOverride[] }>({ role: "viewer", permissions: [] });
export function useScreenAccess(module: string) {
  const { role, permissions } = useContext(ScreenAccessContext);
  return accessFor(role, module, permissions);
}