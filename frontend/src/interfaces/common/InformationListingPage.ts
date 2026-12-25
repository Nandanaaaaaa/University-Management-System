export interface InformationItem {
  id: number;
  category: string;
  image: string;
  title: string;
  description: string;
}

export interface InformationListingPageProps {
  items: InformationItem[];
  clickable?: boolean;
  closePath: string;
}
