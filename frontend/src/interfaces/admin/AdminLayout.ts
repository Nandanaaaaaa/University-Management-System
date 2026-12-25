import type { ReactNode } from "react";

export interface AdminLayoutProps {
  headerLabel: string;
  main: ReactNode;
  fields?:string[],
  navigationItems?:string[],
  formTitle?:string,
}
