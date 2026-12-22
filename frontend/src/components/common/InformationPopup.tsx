import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";

export type InformationPopupProps = {
  open: boolean;
  title: string;
  image: string;
  description: string;
  closePath: string;
  onClose: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

export default function InformationPopup({
  open,
  title,
  image,
  description,
  closePath,
  onClose,
  onEdit,
  onDelete,
}: InformationPopupProps) {
  const navigate = useNavigate();

  const closePopup = () => {
    onClose();
    if (closePath) navigate(closePath);
  };

  return (
    <Dialog
      open={open}
      onClose={closePopup}
      onClick={(event) => event.stopPropagation()}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <IconButton
          onClick={closePopup}
          sx={{ position: "absolute", top: 1, right: 8, fontSize: 50 }}
        >
          ×
        </IconButton>
        {image && <Box component="img" src={image} alt={title} sx={{ width: "100%", mb: 2 }} />}
        <Typography>{description}</Typography>
        {(onEdit || onDelete) && <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
          {onEdit && <Button onClick={onEdit}>Edit</Button>}
          {onDelete && <Button color="error" onClick={onDelete}>Delete</Button>}
        </Box>}
      </DialogContent>
    </Dialog>
  );
}
