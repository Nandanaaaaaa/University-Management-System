export interface NavigationItem {
  label: string;
  path: string;
  image?: string;
}

export interface NavigationButtonsProps {
  items: NavigationItem[];
  columns?: number;
  rows?: number;
  buttonColor?: string;
  textColor?: string;
  buttonHeight?: number;
  gap?: number;
  width?: string | number;
  borderRadius?: number;
  buttonFontSize?: number;
}
