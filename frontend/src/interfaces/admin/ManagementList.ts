import type { ReactNode } from "react";

export interface ManagementListProps {
  title: string;
  columns: string[];
  rows?: ReactNode[][];
}
