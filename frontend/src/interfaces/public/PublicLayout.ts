import type { InformationItem } from "../common/InformationListingPage";
import type { NavigationItem } from "../common/NavigationButtons";

export interface PublicLayoutProps {
  headerLabel: string;
  images?: string[];
  image?: string;
  alt?: string;
  navigationItems?: NavigationItem[];
  listingItems?: InformationItem[];
  closePath?: string;
}
