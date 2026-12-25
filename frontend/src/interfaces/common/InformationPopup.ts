export interface InformationPopupProps {
  open: boolean;
  title: string;
  image: string;
  description: string;
  closePath: string;
  onClose: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}
