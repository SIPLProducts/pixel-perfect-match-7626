import { createContext, useContext, type ReactNode } from "react";
import { createPortal } from "react-dom";

// Screen-owned controls retain their handlers and state while sharing the page heading.
export const WorkspaceHeadingContext = createContext<{
  title: HTMLElement | null;
  actions: HTMLElement | null;
} | null>(null);

export function WorkspacePageTitle({ children }: { children: ReactNode }) {
  const slots = useContext(WorkspaceHeadingContext);
  if (!slots) return <div className="workspace-page-title">{children}</div>;
  return slots.title ? createPortal(children, slots.title) : null;
}

export function WorkspacePageActions({ children }: { children: ReactNode }) {
  const slots = useContext(WorkspaceHeadingContext);
  if (!slots) return <div className="workspace-page-actions">{children}</div>;
  return slots.actions ? createPortal(children, slots.actions) : null;
}